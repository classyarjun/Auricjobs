'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Check,
  Eye,
  EyeOff,
  IndianRupee,
  ListChecks,
  LoaderCircle,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

const formatDeadline = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? null
    : parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function JobManagementTab({
  jobs,
  jobsQuery,
  form,
  editingId,
  isModalOpen,
  notice,
  savePending,
  deletingJobId,
  togglingJobId,
  onFieldChange,
  onSubmitForm,
  onStartCreate,
  onStartEdit,
  onCloseModal,
  onDelete,
  onTogglePublish,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');

  useEffect(() => {
    if (!isModalOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !savePending) {
        onCloseModal();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, savePending, onCloseModal]);

  const filteredJobs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return jobs.filter((job) => {
      if (statusFilter === 'published' && !job.active) return false;
      if (statusFilter === 'unpublished' && job.active) return false;
      if (!query) return true;
      return (
        job.title?.toLowerCase().includes(query) ||
        job.department?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.employmentType?.toLowerCase().includes(query)
      );
    });
  }, [jobs, searchTerm, statusFilter]);

  const requirementsCount = useMemo(
    () => form.requirementsText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).length,
    [form.requirementsText],
  );

  return (
    <>
      <section className="rounded-3xl border border-[#e1e8e2] bg-white p-5 shadow-md shadow-[#18362c]/[0.04] sm:p-6">
        <div className="flex flex-col gap-4 border-b border-[#edf1ed] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16a36a] to-[#234c3b] text-white shadow-md shadow-emerald-200">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52715f]">Vacancy management</p>
              <h2 className="mt-0.5 text-lg font-semibold text-[#18362c]">Job openings</h2>
              <p className="mt-0.5 text-sm text-[#65756d]">
                {jobs.length === 0
                  ? 'Create your first opening using the button on the right.'
                  : `Showing ${filteredJobs.length} of ${jobs.length} role${jobs.length === 1 ? '' : 's'}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmDeleteId('');
              onStartCreate();
            }}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-200 transition hover:-translate-y-0.5 hover:brightness-95"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New opening
          </button>
        </div>

        {/* Search & Status Filter */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#edf1ed] bg-[#fafcfa] p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718078]" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search title, department, or location…"
              aria-label="Search job openings"
              className="w-full rounded-lg border border-[#d6dfd8] bg-[#fafcfa] py-2 pl-9 pr-3 text-sm text-[#18362c] outline-none transition placeholder:text-[#8c9a92] focus:border-[#52715f] focus:bg-white focus:ring-2 focus:ring-[#52715f]/15"
            />
          </div>

          <div className="inline-flex rounded-lg border border-[#e1e8e2] bg-[#f4f7f4] p-1" role="group" aria-label="Filter by status">
            {[
              ['all', 'All'],
              ['published', 'Published'],
              ['unpublished', 'Drafts'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === value
                    ? 'bg-white text-[#18362c] shadow-xs'
                    : 'text-[#52645a] hover:text-[#18362c]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {notice && !isModalOpen && (
          <p
            role="status"
            className="mt-4 rounded-lg border border-[#c8dfd5] bg-[#f2f9f6] px-3.5 py-2.5 text-sm font-medium text-[#066f4b]"
          >
            {notice}
          </p>
        )}

        {/* Listings Body */}
        {jobsQuery.isLoading ? (
          <div className="mt-6 space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-28 animate-pulse rounded-xl border border-[#edf1ed] bg-[#f4f7f4]" />
            ))}
          </div>
        ) : jobsQuery.isError ? (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-[#8f3d37]">
            <p className="font-medium">Could not load job listings.</p>
            <button
              type="button"
              onClick={() => jobsQuery.refetch()}
              className="mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-[#d6dfd8] bg-[#fafcfa] p-10 text-center">
            <BriefcaseBusiness className="mx-auto h-9 w-9 text-[#8c9a92]" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-[#34483c]">
              {jobs.length === 0 ? 'No job openings yet' : 'No openings match your filter'}
            </p>
            <p className="mt-1 text-xs text-[#65756d]">
              {jobs.length === 0
                ? 'Click “New opening” to create and publish your first position.'
                : 'Try clearing the search query or switching the status tab.'}
            </p>
            {jobs.length === 0 && (
              <button
                type="button"
                onClick={onStartCreate}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-4 py-2 text-xs font-semibold text-white hover:brightness-95"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Create job opening
              </button>
            )}
          </div>
        ) : (
          <ul className="mt-5 space-y-3.5">
            {filteredJobs.map((job) => {
              const isConfirmingDelete = confirmDeleteId === job.id;
              const isDeleting = deletingJobId === job.id;
              const isToggling = togglingJobId === job.id;
              const deadline = formatDeadline(job.applicationDeadline);
              const reqCount = Array.isArray(job.requirements) ? job.requirements.length : 0;

              return (
                <li
                  key={job.id}
                  className="rounded-2xl border border-[#e1e8e2] border-l-4 border-l-[#16a36a] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#c8dfd5] hover:shadow-md sm:p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            job.active
                              ? 'bg-[#ecfdf5] text-[#066f4b] ring-1 ring-[#a7f3d0]'
                              : 'bg-[#f1f5f9] text-[#475569] ring-1 ring-[#cbd5e1]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              job.active ? 'bg-[#0b9162]' : 'bg-[#64748b]'
                            }`}
                          />
                          {job.active ? 'Published' : 'Unpublished'}
                        </span>
                        <span className="rounded-full bg-[#edf4eb] px-2.5 py-0.5 text-xs font-medium text-[#315d43]">
                          {job.employmentType}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-semibold text-[#18362c]">{job.title}</h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#52645a]">
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5 text-[#718078]" aria-hidden="true" />
                          {job.department}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#718078]" aria-hidden="true" />
                          {job.location}
                        </span>
                        {job.salaryRange ? (
                          <span className="inline-flex items-center gap-1">
                            <IndianRupee className="h-3.5 w-3.5 text-[#718078]" aria-hidden="true" />
                            {job.salaryRange}
                          </span>
                        ) : null}
                        {deadline ? (
                          <span className="inline-flex items-center gap-1">
                            <CalendarClock className="h-3.5 w-3.5 text-[#718078]" aria-hidden="true" />
                            Deadline: {deadline}
                          </span>
                        ) : null}
                        {reqCount > 0 ? (
                          <span className="inline-flex items-center gap-1">
                            <ListChecks className="h-3.5 w-3.5 text-[#718078]" aria-hidden="true" />
                            {reqCount} requirement{reqCount === 1 ? '' : 's'}
                          </span>
                        ) : null}
                      </div>

                      {job.description ? (
                        <p className="mt-2.5 line-clamp-2 text-xs leading-5 text-[#65756d]">
                          {job.description}
                        </p>
                      ) : null}
                    </div>

                    {/* Actions: Publish/Unpublish, Edit, Delete */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isToggling || isDeleting}
                        onClick={() => onTogglePublish(job.id, !job.active)}
                        className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-60 ${
                          job.active
                            ? 'border-[#d6dfd8] bg-[#fafcfa] text-[#52645a] hover:bg-[#f1f5f9]'
                            : 'border-[#a7f3d0] bg-[#ecfdf5] text-[#066f4b] hover:bg-[#d1fae5]'
                        }`}
                      >
                        {isToggling ? (
                          <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : job.active ? (
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {job.active ? 'Unpublish' : 'Publish'}
                      </button>

                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => {
                          setConfirmDeleteId('');
                          onStartEdit(job);
                        }}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#d6dfd8] bg-white px-3 py-1.5 text-xs font-semibold text-[#234c3b] shadow-xs transition hover:bg-[#edf4eb] disabled:opacity-60"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit
                      </button>

                      {isConfirmingDelete ? (
                        <div className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 p-1">
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => {
                              setConfirmDeleteId('');
                              onDelete(job.id);
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-[#914d43] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#7a3c33] disabled:opacity-60"
                          >
                            {isDeleting ? (
                              <LoaderCircle className="h-3 w-3 animate-spin" aria-hidden="true" />
                            ) : (
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                            )}
                            Confirm delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId('')}
                            aria-label="Cancel delete"
                            className="rounded-md p-1 text-[#65756d] hover:bg-white"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(job.id)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#efd6d2] bg-white px-3 py-1.5 text-xs font-semibold text-[#914d43] transition hover:bg-[#fff8f6] disabled:opacity-60"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Create / Edit Job Popup Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18362c]/45 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-modal-title"
          onClick={() => {
            if (!savePending) onCloseModal();
          }}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#e1e8e2] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#e1e8e2] bg-gradient-to-r from-[#f2f9f6] via-white to-[#fff7ed] px-6 py-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                    editingId
                      ? 'bg-[#ecfdf5] text-[#066f4b]'
                      : 'bg-[#edf4eb] text-[#315d43]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {editingId ? 'Edit job' : 'New listing'}
                </span>
                <h2 id="job-modal-title" className="mt-1.5 text-lg font-semibold text-[#18362c]">
                  {editingId ? 'Update job details' : 'Create a job opening'}
                </h2>
              </div>
              <button
                type="button"
                disabled={savePending}
                onClick={onCloseModal}
                aria-label="Close job form"
                className="rounded-lg border border-[#d6dfd8] bg-white p-2 text-[#52645a] transition hover:bg-[#edf4eb] hover:text-[#18362c] disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form id="admin-job-modal-form" onSubmit={onSubmitForm} className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                  Job title *
                  <input
                    name="title"
                    value={form.title}
                    onChange={onFieldChange}
                    required
                    minLength={3}
                    maxLength={120}
                    placeholder="e.g. Data Entry Operator"
                    className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                  />
                </label>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                  Department *
                  <input
                    name="department"
                    value={form.department}
                    onChange={onFieldChange}
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="e.g. Operations"
                    className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                  />
                </label>

                <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                  Location *
                  <input
                    name="location"
                    value={form.location}
                    onChange={onFieldChange}
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder="e.g. Auric City"
                    className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                  />
                </label>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                  Employment type
                  <select
                    name="employmentType"
                    value={form.employmentType}
                    onChange={onFieldChange}
                    className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                  >
                    {['Full-time', 'Part-time', 'Contract', 'Internship'].map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                  Deadline (optional)
                  <input
                    name="applicationDeadline"
                    value={form.applicationDeadline}
                    onChange={onFieldChange}
                    type="date"
                    className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                  />
                </label>
              </div>

              <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                Salary range (optional)
                <input
                  name="salaryRange"
                  value={form.salaryRange}
                  onChange={onFieldChange}
                  maxLength={80}
                  placeholder="e.g. INR 18,000 - 25,000 / month"
                  className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                <span className="flex items-center justify-between">
                  <span>Description *</span>
                  <span className="font-normal normal-case text-[#718078]">
                    {form.description.length}/5000
                  </span>
                </span>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={onFieldChange}
                  required
                  minLength={20}
                  maxLength={5000}
                  rows={4}
                  placeholder="Describe daily responsibilities, shift expectations, and role overview (minimum 20 characters)…"
                  className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wide text-[#52645a]">
                <span className="flex items-center justify-between">
                  <span>Requirements (one per line)</span>
                  <span className="font-normal normal-case text-[#718078]">
                    {requirementsCount} / 20 items
                  </span>
                </span>
                <textarea
                  name="requirementsText"
                  value={form.requirementsText}
                  onChange={onFieldChange}
                  rows={3}
                  placeholder={'Minimum 12th pass / Graduate\nBasic computer & MS Excel skills'}
                  className="mt-1.5 w-full rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2.5 text-sm font-normal normal-case tracking-normal text-[#18362c] outline-none transition placeholder:text-[#9aa79e] focus:border-[#52715f] focus:ring-2 focus:ring-[#52715f]/15"
                />
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e1e8e2] bg-[#f7f9f7] p-3.5 transition hover:border-[#c8dfd5]">
                <input
                  name="active"
                  type="checkbox"
                  checked={form.active}
                  onChange={onFieldChange}
                  className="mt-0.5 h-4 w-4 accent-[#234c3b]"
                />
                <span className="text-xs leading-5 text-[#52645a]">
                  <span className="block font-semibold text-[#18362c]">Publish opening immediately</span>
                  When checked, candidates can see and apply to this position right away.
                </span>
              </label>

              {notice && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-[#8f3d37]"
                >
                  {notice}
                </p>
              )}
            </form>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2.5 border-t border-[#e1e8e2] bg-[#f7f9f7] px-6 py-4">
              <button
                type="button"
                disabled={savePending}
                onClick={onCloseModal}
                className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#d6dfd8] bg-white px-4 py-2 text-sm font-semibold text-[#52645a] hover:bg-[#f4f7f4] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="admin-job-modal-form"
                disabled={savePending}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-5 py-2 text-sm font-semibold text-white transition hover:brightness-95 disabled:opacity-60"
              >
                {savePending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : editingId ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
                {editingId ? 'Save changes' : 'Create opening'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
