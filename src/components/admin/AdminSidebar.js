'use client';

import { useEffect } from 'react';
import {
  BriefcaseBusiness,
  BarChart3,
  CreditCard,
  ShieldCheck,
  UsersRound,
  X,
} from 'lucide-react';

export default function AdminSidebar({
  activeSection,
  onSelectSection,
  stats,
  mobileOpen,
  onCloseMobile,
}) {
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMobile();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const navItems = [
    {
      id: 'jobs',
      label: 'Jobs',
      subtitle: 'Listings & openings',
      count: stats.totalJobs,
      icon: BriefcaseBusiness,
    },
    {
      id: 'users',
      label: 'Users',
      subtitle: 'Applicants & records',
      count: stats.totalApplications,
      icon: UsersRound,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      subtitle: 'Trends & performance',
      count: stats.recentApplications,
      icon: BarChart3,
    },
    {
      id: 'payments',
      label: 'Payments',
      subtitle: 'Application fee',
      count: stats.applicationFee ? `₹${stats.applicationFee}` : '—',
      icon: CreditCard,
    },
  ];

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-white text-[#18362c]">
      <div>
        {/* Brand / Console Header */}
        <div className="flex items-center justify-between border-b border-[#edf1ed] px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#16a36a] to-[#234c3b] text-white shadow-lg shadow-emerald-200">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-[#18362c]">Admin Console</p>
              <p className="text-[11px] text-[#65756d]">Auric City Jobs</p>
            </div>
          </div>

          {isMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="rounded-lg p-1.5 text-[#65756d] hover:bg-[#f4f7f4] hover:text-[#18362c]"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Primary Navigation */}
        <div className="px-3.5 py-5">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8fa99b]">
            Management
          </p>

          <nav className="mt-2.5 space-y-1.5" aria-label="Admin sidebar navigation">
            {navItems.map(({ id, label, subtitle, count, icon: Icon }) => {
              const active = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onSelectSection(id);
                    if (isMobile) onCloseMobile();
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition ${
                    active
                      ? 'bg-gradient-to-r from-[#16a36a] to-[#234c3b] text-white shadow-md shadow-emerald-200'
                      : 'text-[#52645a] hover:bg-[#f4f7f4] hover:text-[#234c3b]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-[#edf4eb] text-[#315d43] group-hover:bg-[#e7f0e2]'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold leading-tight">{label}</p>
                      <p
                        className={`mt-0.5 truncate text-[11px] ${
                          active ? 'text-white/80' : 'text-[#8fa99b]'
                        }`}
                      >
                        {subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-[#edf4eb] text-[#234c3b]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className="hidden w-72 shrink-0 border-r border-[#e1e8e2] bg-white lg:block"
        aria-label="Sidebar"
      >
        <div className="sticky top-[77px] h-[calc(100vh-77px)] overflow-y-auto">
          {renderSidebarContent(false)}
        </div>
      </aside>

      {/* Mobile / Tablet Slide-Over Sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#18362c]/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
