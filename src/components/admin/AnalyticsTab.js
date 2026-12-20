'use client';

import {
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  CreditCard,
  UsersRound,
} from 'lucide-react';

const IST_OFFSET_MINUTES = 330;
const DAY_MS = 24 * 60 * 60 * 1000;

const getDateKey = (date) => date.toISOString().slice(0, 10);

const getDailySeries = (dailyApplications, periodDays) => {
  const nowIst = new Date(Date.now() + IST_OFFSET_MINUTES * 60 * 1000);
  const today = new Date(Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate()));
  const totalsByDate = new Map(dailyApplications.map(({ date, total }) => [date, total]));

  return Array.from({ length: periodDays }, (_unused, index) => {
    const date = new Date(today.getTime() - (periodDays - index - 1) * DAY_MS);
    const key = getDateKey(date);
    return {
      date: key,
      label: date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' }),
      total: totalsByDate.get(key) || 0,
    };
  });
};

const MetricCard = ({ label, value, note, icon: Icon, tone }) => (
  <article className="overflow-hidden rounded-2xl border border-[#e1e8e2] bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg">
    <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
      <p className="text-sm font-medium text-[#65756d]">{label}</p>
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
    </div>
    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
      <p className="text-2xl font-semibold tracking-tight text-[#18362c]">{value}</p>
      <p className="mt-1 text-xs text-[#718078]">{note}</p>
    </div>
  </article>
);

export default function AnalyticsTab({ analyticsQuery }) {
  const analytics = analyticsQuery.data;
  const summary = analytics?.summary || {};
  const dailySeries = getDailySeries(analytics?.dailyApplications || [], analytics?.periodDays || 30);
  const maxDailyCount = Math.max(1, ...dailySeries.map(({ total }) => total));
  const maxJobApplications = Math.max(
    1,
    ...(analytics?.applicationsByJob || []).map(({ applications }) => applications),
  );
  const paidShare = summary.totalApplications
    ? Math.round((summary.paidApplications / summary.totalApplications) * 100)
    : 0;
  const chartWidth = 720;
  const plotHeight = 150;
  const chartPoints = dailySeries.map(({ total }, index) => ({
    x: (index / Math.max(1, dailySeries.length - 1)) * chartWidth,
    y: 8 + plotHeight - (total / maxDailyCount) * plotHeight,
  }));
  const linePath = chartPoints.map(({ x, y }, index) => `${index ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const areaPath = `${linePath} L ${chartWidth} ${plotHeight + 8} L 0 ${plotHeight + 8} Z`;
  const dateTicks = [0, 7, 14, 21, dailySeries.length - 1]
    .filter((index, position, indexes) => index >= 0 && indexes.indexOf(index) === position);
  const metricCards = [
    {
      label: 'Total applications',
      value: summary.totalApplications ?? 0,
      note: 'All-time applications',
      icon: UsersRound,
      tone: 'bg-[#fff0e1] text-[#f97316]',
    },
    {
      label: 'Paid applications',
      value: summary.paidApplications ?? 0,
      note: 'Payment verified',
      icon: CheckCircle2,
      tone: 'bg-[#e7f8ec] text-[#22a447]',
    },
    {
      label: 'Pending payments',
      value: summary.pendingApplications ?? 0,
      note: 'Awaiting verification',
      icon: CreditCard,
      tone: 'bg-[#ffe9e8] text-[#ef4444]',
    },
    {
      label: 'Verified fees',
      value: `₹${Number(summary.verifiedAmount || 0).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      note: 'From paid applications',
      icon: CreditCard,
      tone: 'bg-[#e6f8fb] text-[#06a6c2]',
    },
  ];

  if (analyticsQuery.isLoading) {
    return (
      <div className="rounded-2xl border border-[#e1e8e2] bg-white p-10 text-center text-sm text-[#65756d]">
        Loading analytics…
      </div>
    );
  }

  if (analyticsQuery.isError) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center">
        <p className="text-sm text-[#8f3d37]">Analytics could not be loaded.</p>
        <button
          type="button"
          onClick={() => analyticsQuery.refetch()}
          className="mt-3 text-sm font-semibold text-[#234c3b] underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => <MetricCard key={card.label} {...card} />)}
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <article className="rounded-2xl border border-[#e1e8e2] bg-white p-5 shadow-sm xl:col-span-6 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#52715f]">Last 30 days</p>
              <h2 className="mt-1 text-base font-semibold text-[#18362c]">Application activity</h2>
            </div>
            <span className="rounded-full bg-[#edf4eb] px-3 py-1 text-xs font-semibold text-[#234c3b]">
              Daily total
            </span>
          </div>

          <div className="mt-5">
            <svg
              viewBox="-36 0 764 210"
              className="h-56 w-full overflow-visible"
              role="img"
              aria-label="Daily application counts over the last 30 days"
            >
              <defs>
                <linearGradient id="analytics-area-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#16a36a" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#16a36a" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 0.5, 1].map((fraction) => {
                const y = 8 + plotHeight * fraction;
                const value = Math.round(maxDailyCount * (1 - fraction));
                return (
                  <g key={fraction}>
                    <line x1="0" x2={chartWidth} y1={y} y2={y} stroke="#edf1ed" strokeDasharray="3 5" />
                    <text x="-10" y={y + 4} textAnchor="end" fill="#718078" fontSize="10">
                      {value}
                    </text>
                  </g>
                );
              })}
              <path d={areaPath} fill="url(#analytics-area-fill)" />
              <path
                d={linePath}
                fill="none"
                stroke="#0b9162"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {chartPoints
                .filter((_point, index) => index % 5 === 0 || index === chartPoints.length - 1)
                .map(({ x, y }, index) => (
                  <circle key={`${x}-${index}`} cx={x} cy={y} r="3.5" fill="#0b9162" stroke="white" strokeWidth="2" />
                ))}
              {dateTicks.map((index) => (
                <text
                  key={dailySeries[index].date}
                  x={chartPoints[index].x}
                  y="202"
                  textAnchor={index === 0 ? 'start' : index === dailySeries.length - 1 ? 'end' : 'middle'}
                  fill="#718078"
                  fontSize="10"
                >
                  {dailySeries[index].label}
                </text>
              ))}
            </svg>
          </div>
        </article>

        <article className="rounded-2xl border border-[#e1e8e2] bg-white p-5 shadow-sm xl:col-span-3 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#f59e0b]">Top roles</p>
          <h2 className="mt-1 text-base font-semibold text-[#18362c]">Applications by vacancy</h2>
          {analytics?.applicationsByJob?.length ? (
            <div className="mt-5 space-y-4">
              {analytics.applicationsByJob.slice(0, 6).map(({ title, applications }, index) => {
                const barColors = ['#16a36a', '#f97316', '#22c55e', '#06b6d4', '#84cc16', '#ef4444'];
                return (
                  <div key={title}>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-[#34483c]">{title}</span>
                      <span className="shrink-0 font-semibold text-[#18362c]">{applications}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#edf1ed]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(applications / maxJobApplications) * 100}%`,
                          backgroundColor: barColors[index % barColors.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-5 rounded-xl bg-[#f4f7f4] p-5 text-center text-sm text-[#65756d]">
              Vacancy performance will appear when candidates apply.
            </p>
          )}
        </article>

        <article className="rounded-2xl border border-[#e1e8e2] bg-white p-5 shadow-sm xl:col-span-3 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#ef4444]">Payment overview</p>
          <h2 className="mt-1 text-base font-semibold text-[#18362c]">Verification status</h2>

          <div className="mt-5 flex justify-center">
            <div
              className="relative flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#22c55e 0% ${paidShare}%, #f97316 ${paidShare}% 100%)`,
              }}
              role="img"
              aria-label={`${paidShare}% of applications are paid`}
            >
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-semibold text-[#18362c]">{paidShare}%</span>
                <span className="text-[10px] text-[#718078]">paid</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 text-[#65756d]">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#22c55e]" /> Paid
              </span>
              <span className="font-semibold text-[#18362c]">{summary.paidApplications ?? 0}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 text-[#65756d]">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#f97316]" /> Pending
              </span>
              <span className="font-semibold text-[#18362c]">{summary.pendingApplications ?? 0}</span>
            </div>
          </div>
        </article>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#315d43] to-[#16a36a] p-5 text-white shadow-md sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-white/75">Vacancy snapshot</p>
              <p className="mt-2 text-2xl font-semibold">
                {summary.publishedJobs ?? 0} <span className="text-base font-medium text-white/75">live openings</span>
              </p>
              <p className="mt-1 text-xs text-white/75">{summary.totalJobs ?? 0} total vacancies managed</p>
            </div>
            <BriefcaseBusiness className="h-6 w-6 text-white/80" aria-hidden="true" />
          </div>
        </article>

        <article className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#f97316] to-[#f59e0b] p-5 text-white shadow-md sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-white/75">Verified fee total</p>
              <p className="mt-2 text-2xl font-semibold">
                ₹{Number(summary.verifiedAmount || 0).toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p className="mt-1 text-xs text-white/75">
                From {summary.paidApplications ?? 0} payment-verified applications
              </p>
            </div>
            <BarChart3 className="h-6 w-6 text-white/80" aria-hidden="true" />
          </div>
        </article>
      </div>
    </section>
  );
}
