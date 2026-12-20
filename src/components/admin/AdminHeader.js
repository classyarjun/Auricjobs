'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  CreditCard,
  FileText,
  Layers3,
  Menu,
  RefreshCw,
  UsersRound,
} from 'lucide-react';

export default function AdminHeader({
  activeTab,
  stats,
  isRefreshing,
  onRefresh,
  onOpenSidebar,
  hasDateRange,
}) {
  const isJobs = activeTab === 'jobs';
  const isPayments = activeTab === 'payments';
  const isUsers = activeTab === 'users';
  const isAnalytics = activeTab === 'analytics';

  const kpiCards = [
    {
      label: 'Total openings',
      value: stats.totalJobs,
      hint: 'All created roles',
      icon: Layers3,
      tone: 'bg-[#edf4eb] text-[#234c3b]',
    },
    {
      label: 'Published live',
      value: stats.publishedJobs,
      hint: 'Visible to applicants',
      icon: CheckCircle2,
      tone: 'bg-[#ecfdf5] text-[#0b9162]',
    },
    {
      label: 'Draft / Unpublished',
      value: stats.draftJobs,
      hint: 'Hidden from homepage',
      icon: FileText,
      tone: 'bg-[#f1f5f9] text-[#475569]',
    },
    {
      label: hasDateRange ? 'Filtered users' : 'Total users',
      value: stats.totalApplications,
      hint: hasDateRange ? 'Matching IST date filter' : 'Submitted applications',
      icon: UsersRound,
      tone: 'bg-[#e7f0e2] text-[#315d43]',
    },
  ];

  return (
    <header className="space-y-5">
      <div className="flex items-center gap-2 text-xs font-medium text-[#718078]">
        <span>Pages</span>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#234c3b]">
          {isJobs ? 'Jobs' : isPayments ? 'Payments' : isAnalytics ? 'Analytics' : 'Users'}
        </span>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open admin sidebar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d6dfd8] bg-white text-[#18362c] shadow-xs transition hover:bg-[#edf4eb] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e7f0e2] text-[#234c3b] sm:flex">
              {isJobs ? (
                <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
              ) : isPayments ? (
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              ) : isAnalytics ? (
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              ) : isUsers ? (
                <UsersRound className="h-5 w-5" aria-hidden="true" />
              ) : (
                <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#52715f]">
                Admin workspace
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-[#18362c]">
                {isJobs ? 'Jobs' : isPayments ? 'Payments' : isAnalytics ? 'Analytics' : 'Users'}
              </h1>
              <p className="text-sm text-[#65756d]">
                {isJobs
                  ? 'Create, edit, publish, and manage open job listings.'
                  : isPayments
                    ? 'Set the application fee charged for new applications.'
                    : isAnalytics
                      ? 'Track application activity, payment verification, and vacancy performance.'
                      : 'Review applicant submissions, masked identity records, and IST CSV exports.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#d6dfd8] bg-white px-3.5 py-2 text-xs font-semibold text-[#234c3b] transition hover:bg-[#edf4eb] disabled:opacity-60 sm:text-sm"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
            Refresh
          </button>
          <Link
            href="/#jobs"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#16a36a] to-[#234c3b] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-95 sm:text-sm"
          >
            View live site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {!isAnalytics && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {kpiCards.map(({ label, value, hint, icon: Icon, tone }) => (
            <div
              key={label}
              className="rounded-2xl border border-[#e1e8e2] bg-white p-4 shadow-md shadow-[#18362c]/[0.04] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#65756d]">{label}</p>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2.5 text-2xl font-semibold tracking-tight text-[#18362c] sm:text-3xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-[#718078]">{hint}</p>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
