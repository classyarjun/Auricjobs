'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  Trash2,
  UserCheck,
  UsersRound,
  X,
} from 'lucide-react';

const getIstDateString = (daysOffset = 0) => {
  const now = new Date();
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000 + daysOffset * 24 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
};

const PaymentBadge = ({ status }) => {
  const paid = status === 'paid';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        paid
          ? 'bg-[#ecfdf5] text-[#066f4b] ring-1 ring-[#a7f3d0]'
          : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${paid ? 'bg-[#0b9162]' : 'bg-amber-500'}`} />
      {paid ? 'Paid' : 'Pending'}
    </span>
  );
};

const ApplicationStatusBadge = ({ status }) => {
  const submitted = status === 'submitted';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        submitted
          ? 'bg-[#edf4eb] text-[#234c3b]'
          : 'bg-[#f1f5f9] text-[#475569]'
      }`}
    >
      {submitted ? 'Submitted' : 'Pending payment'}
    </span>
  );
};

export default function ApplicationsTab({
  applications,
  pagination,
  applicationsQuery,
  applicationFrom,
  applicationTo,
  applicationDateRangeReady,
  applicationsPage,
  applicationsNotice,
  exportingApplications,
  deletingApplicationId,
  onFromChange,
  onToChange,
  onApplyPreset,
  onPageChange,
  onExportCsv,
  onDelete,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState('');

  useEffect(() => {
    if (!selectedApplication) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedApplication(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedApplication]);

  const filteredApplications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return applications.filter((app) => {
      if (paymentFilter !== 'all' && app.paymentStatus !== paymentFilter) return false;
      if (!query) return true;
      return (
        app.applicantName?.toLowerCase().includes(query) ||
        app.email?.toLowerCase().includes(query) ||
        app.phone?.toLowerCase().includes(query) ||
        app.jobTitle?.toLowerCase().includes(query) ||
        app.qualification?.toLowerCase().includes(query)
      );
    });
  }, [applications, searchTerm, paymentFilter]);

  const todayIst = getIstDateString(0);
  const weekAgoIst = getIstDateString(-6);
  const monthAgoIst = getIstDateString(-29);

  const pageSize = pagination?.pageSize || 25;
  const totalCount = pagination?.total || 0;
  const startItem = totalCount === 0 ? 0 : (applicationsPage - 1) * pageSize + 1;
  const endItem = Math.min(applicationsPage * pageSize, totalCount);

  return (
    <section className="rounded-3xl border border-[#e1e8e2] bg-white p-5 shadow-md shadow-[#18362c]/[0.04] sm:p-6">
      {/* Section Header & Export CTA */}
      <div className="flex flex-col gap-4 border-b border-[#edf1ed] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16a36a] to-[#234c3b] text-white shadow-md shadow-emerald-200">
            <UsersRound className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52715f]">Candidate management</p>
            <h2 className="text-lg font-semibold text-[#18362c]">Candidate submissions</h2>
            <p className="mt-0.5 text-sm text-[#65756d]">
              Filter by IST submission date, inspect encrypted applicant records, and export masked CSV reports.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExportCsv}
          disabled={!applicationFrom || !applicationTo || applicationFrom > applicationTo || exportingApplications}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:-translate-y-0.5 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {exportingApplications ? (
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4" aria-hidden="true" />
          )}
          Export CSV
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="mt-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
              From (IST)
              <div className="relative mt-1.5">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718078]" aria-hidden="true" />
                <input
                  type="date"
                  value={applicationFrom}
                  onChange={(event) => onFromChange(event.target.value)}
                  className="w-full rounded-lg border border-[#d6dfd8] bg-white py-2 pl-9 pr-3 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                />
              </div>
            </label>

            <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
              To (IST)
              <div className="relative mt-1.5">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718078]" aria-hidden="true" />
                <input
                  type="date"
                  value={applicationTo}
                  onChange={(event) => onToChange(event.target.value)}
                  className="w-full rounded-lg border border-[#d6dfd8] bg-white py-2 pl-9 pr-3 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                />
              </div>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#718078]">Quick range:</span>
            {[
              { label: 'Today', from: todayIst, to: todayIst },
              { label: 'Last 7 days', from: weekAgoIst, to: todayIst },
              { label: 'Last 30 days', from: monthAgoIst, to: todayIst },
            ].map((preset) => {
              const active = applicationFrom === preset.from && applicationTo === preset.to;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onApplyPreset(preset.from, preset.to)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-[#234c3b] bg-gradient-to-r from-[#16a36a] to-[#234c3b] text-white'
                      : 'border-[#d6dfd8] bg-[#fafcfa] text-[#34483c] hover:bg-[#edf4eb]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            {(applicationFrom || applicationTo) && (
              <button
                type="button"
                onClick={() => onApplyPreset('', '')}
                className="rounded-lg border border-transparent px-2.5 py-1.5 text-xs font-semibold text-[#65756d] hover:bg-[#f4f7f4] hover:text-[#18362c]"
              >
                Clear dates
              </button>
            )}
          </div>
        </div>

        {/* Page Search & Payment Filter */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#edf1ed] bg-[#fafcfa] p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718078]" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Filter current page by name, email, mobile, or job…"
              aria-label="Filter loaded applications"
              className="w-full rounded-lg border border-[#d6dfd8] bg-white py-2 pl-9 pr-3 text-sm text-[#18362c] outline-none transition placeholder:text-[#8c9a92] focus:border-[#52715f]"
            />
          </div>

          <div className="inline-flex rounded-lg border border-[#e1e8e2] bg-white p-1" role="group" aria-label="Filter by payment status">
            {[
              ['all', 'All'],
              ['paid', 'Paid'],
              ['pending', 'Pending'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setPaymentFilter(value)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  paymentFilter === value
                    ? 'bg-gradient-to-r from-[#16a36a] to-[#234c3b] text-white'
                    : 'text-[#52645a] hover:text-[#18362c]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notices & Privacy Banner */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#65756d]">
        <p className="inline-flex items-center gap-1.5">
          <ShieldAlert className="h-3.5 w-3.5 text-[#315d43]" aria-hidden="true" />
          Aadhaar, PAN, and UAN are masked in this view and CSV exports.
        </p>
        {(!applicationFrom || !applicationTo) && (
          <p className="text-[#718078]">Select both From and To dates to enable CSV export.</p>
        )}
      </div>

      {!applicationDateRangeReady && (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-800">
          {applicationFrom && applicationTo
            ? 'The start date must be on or before the end date.'
            : 'Choose both dates to filter, or clear both dates to see recent applications.'}
        </p>
      )}

      {applicationsNotice && (
        <p
          role="status"
          className="mt-3 rounded-lg border border-[#c8dfd5] bg-[#f2f9f6] px-3.5 py-2.5 text-sm font-medium text-[#066f4b]"
        >
          {applicationsNotice}
        </p>
      )}

      {/* Table / Empty / Loading States */}
      {!applicationDateRangeReady ? null : applicationsQuery.isLoading ? (
        <div className="mt-6 space-y-2.5">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="h-16 animate-pulse rounded-xl border border-[#edf1ed] bg-[#f4f7f4]" />
          ))}
        </div>
      ) : applicationsQuery.isError ? (
        <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-[#8f3d37]">
          <p className="font-medium">Could not load applicant data.</p>
          <button
            type="button"
            onClick={() => applicationsQuery.refetch()}
            className="mt-2 font-semibold underline"
          >
            Try again
          </button>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#d6dfd8] bg-[#fafcfa] p-10 text-center">
          <UsersRound className="mx-auto h-8 w-8 text-[#8c9a92]" aria-hidden="true" />
          <p className="mt-2 text-sm font-medium text-[#34483c]">
            {applications.length === 0
              ? 'No applications found for this date range'
              : 'No applications on this page match your filter'}
          </p>
          <p className="mt-1 text-xs text-[#65756d]">
            {applications.length === 0
              ? 'Try clearing the IST date filter to view recent submissions.'
              : 'Reset the search box or payment status filter.'}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-[#e1e8e2] shadow-sm">
            <table className="min-w-[820px] w-full divide-y divide-[#e1e8e2] text-left text-sm text-[#34483c]">
              <thead className="bg-[#f4f7f4] text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                <tr>
                  <th scope="col" className="px-4 py-3.5">Applicant</th>
                  <th scope="col" className="px-4 py-3.5">Role &amp; submitted</th>
                  <th scope="col" className="px-4 py-3.5">Identity &amp; qual.</th>
                  <th scope="col" className="px-4 py-3.5">Payment &amp; status</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf1ed] bg-white">
                {filteredApplications.map((application) => (
                  <tr key={application.id} className="transition hover:bg-[#fafcfa]">
                    <td className="px-4 py-3.5 align-top">
                      <p className="font-semibold text-[#18362c]">{application.applicantName || '—'}</p>
                      <p className="mt-0.5 break-all text-xs text-[#52645a]">{application.email || '—'}</p>
                      <p className="mt-0.5 text-xs text-[#718078]">{application.phone || '—'}</p>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <p className="font-medium text-[#18362c]">{application.jobTitle || '—'}</p>
                      <p className="mt-1 text-xs text-[#718078]">{application.submittedAt || '—'}</p>
                    </td>

                    <td className="px-4 py-3.5 align-top text-xs">
                      <p className="font-medium text-[#34483c]">{application.qualification || '—'}</p>
                      <p className="mt-1 font-mono text-[11px] text-[#65756d]">
                        Aadhaar: {application.aadhaarMasked || '—'}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#65756d]">
                        PAN: {application.panMasked || '—'}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 align-top">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <PaymentBadge status={application.paymentStatus} />
                        <ApplicationStatusBadge status={application.applicationStatus} />
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-[#52645a]">
                        INR {Number(application.amount ?? 299).toFixed(2)}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 text-right align-top">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedApplication(application)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6dfd8] bg-white px-3 py-1.5 text-xs font-semibold text-[#234c3b] transition hover:bg-[#edf4eb]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          View
                        </button>
                        {confirmDeleteId === application.id ? (
                          <>
                            <button
                              type="button"
                              disabled={Boolean(deletingApplicationId)}
                              onClick={() => {
                                onDelete(application.id);
                                setConfirmDeleteId('');
                                setSelectedApplication(null);
                              }}
                              className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
                            >
                              {deletingApplicationId === application.id ? 'Deleting…' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId('')}
                              className="rounded-lg border border-[#d6dfd8] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#52645a] transition hover:bg-[#f4f7f4]"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(application.id)}
                            aria-label={`Delete ${application.applicantName || 'applicant'} application`}
                            title="Delete application"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-200 bg-white text-rose-700 transition hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-300"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#65756d]">
              Showing <span className="font-semibold text-[#18362c]">{startItem}–{endItem}</span> of{' '}
              <span className="font-semibold text-[#18362c]">{totalCount}</span> application{totalCount === 1 ? '' : 's'}
              {pagination?.pages ? ` · Page ${pagination.page} of ${pagination.pages}` : ''}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={applicationsPage <= 1 || applicationsQuery.isFetching}
                onClick={() => onPageChange(applicationsPage - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#d6dfd8] bg-white px-3 py-2 text-sm font-medium text-[#315d43] transition hover:bg-[#f4f7f4] disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={!pagination || applicationsPage >= pagination.pages || applicationsQuery.isFetching}
                onClick={() => onPageChange(applicationsPage + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#d6dfd8] bg-white px-3 py-2 text-sm font-medium text-[#315d43] transition hover:bg-[#f4f7f4] disabled:opacity-50"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Applicant Detail Slide-Over Drawer */}
      {selectedApplication && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#18362c]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="applicant-drawer-title"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e1e8e2] bg-[#f7f9f7] px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#52715f]">
                  Application record
                </p>
                <h3 id="applicant-drawer-title" className="mt-1 text-xl font-semibold text-[#18362c]">
                  {selectedApplication.applicantName || 'Applicant'}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#65756d]">ID: {selectedApplication.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                aria-label="Close application details"
                className="rounded-lg border border-[#d6dfd8] bg-white p-2 text-[#52645a] hover:bg-[#edf4eb] hover:text-[#18362c]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#c8dfd5] bg-[#f2f9f6] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <PaymentBadge status={selectedApplication.paymentStatus} />
                  <ApplicationStatusBadge status={selectedApplication.applicationStatus} />
                </div>
                <p className="text-sm font-semibold text-[#18362c]">
                  INR {Number(selectedApplication.amount ?? 299).toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl border border-[#e1e8e2] p-4">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#52645a]">
                  <UserCheck className="h-4 w-4 text-[#315d43]" aria-hidden="true" />
                  Role &amp; Contact
                </h4>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">Position</dt>
                    <dd className="text-right font-medium text-[#18362c]">{selectedApplication.jobTitle || '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">Submitted (IST)</dt>
                    <dd className="text-right font-medium text-[#18362c]">{selectedApplication.submittedAt || '—'}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="inline-flex items-center gap-1.5 text-[#65756d]">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Email
                    </dt>
                    <dd className="break-all text-right font-medium text-[#18362c]">{selectedApplication.email || '—'}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="inline-flex items-center gap-1.5 text-[#65756d]">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Mobile
                    </dt>
                    <dd className="text-right font-medium text-[#18362c]">{selectedApplication.phone || '—'}</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-[#e1e8e2] p-4">
                <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#52645a]">
                  <MapPin className="h-4 w-4 text-[#315d43]" aria-hidden="true" />
                  Identity &amp; Address
                </h4>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">Date of birth</dt>
                    <dd className="font-medium text-[#18362c]">{selectedApplication.dateOfBirth || '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">Qualification</dt>
                    <dd className="font-medium text-[#18362c]">{selectedApplication.qualification || '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">Aadhaar (masked)</dt>
                    <dd className="font-mono text-xs font-semibold text-[#18362c]">{selectedApplication.aadhaarMasked || '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">PAN (masked)</dt>
                    <dd className="font-mono text-xs font-semibold text-[#18362c]">{selectedApplication.panMasked || '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#65756d]">UAN (masked)</dt>
                    <dd className="font-mono text-xs font-semibold text-[#18362c]">{selectedApplication.uanMasked || '—'}</dd>
                  </div>
                  <div className="border-t border-[#edf1ed] pt-2.5">
                    <dt className="text-xs font-medium text-[#65756d]">Address</dt>
                    <dd className="mt-1 text-sm leading-6 text-[#18362c]">{selectedApplication.address || '—'}</dd>
                  </div>
                </dl>
              </div>

            </div>

            <div className="border-t border-[#e1e8e2] bg-[#f7f9f7] px-6 py-4">
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="w-full rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
