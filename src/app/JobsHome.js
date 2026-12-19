'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, BriefcaseBusiness, Clock3, MapPin, Search } from 'lucide-react';
import apiClient from '../lib/api';
import Navbar from '../components/Navbar';
import HiringPartnersSection from '../components/partners/HiringPartnersSection';

const formatDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function JobsHome() {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['jobs', query],
    queryFn: async () => {
      const response = await apiClient.get('/jobs', { params: query ? { search: query } : {} });
      return response.data.jobs;
    },
  });

  const jobs = data || [];

  return (
    <div className="min-h-screen bg-[#f7f9f7]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#102f29] px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#b7d77a]/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-[#d5e7cc]">
              <BriefcaseBusiness className="h-4 w-4" />
              Local opportunities. Real careers.
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Find your next opportunity in Auric City.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Explore current openings, learn about each role, and apply securely in a few simple steps.
            </p>
            <a
              href="#jobs"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#c4df8c] px-5 py-3 font-semibold text-[#173629] transition hover:bg-[#d2e9a6]"
            >
              Explore open jobs <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section id="jobs" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#52715f]">Opportunities</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#18362c]">Current openings</h2>
              <p className="mt-2 text-[#65756d]">Find a role that fits your skills and ambitions.</p>
            </div>
            <form
              className="flex w-full max-w-md gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                setQuery(search.trim());
              }}
            >
              <label className="sr-only" htmlFor="job-search">Search jobs</label>
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-[#d6dfd8] bg-white px-3">
                <Search className="h-4 w-4 shrink-0 text-[#73847a]" />
                <input
                  id="job-search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Role, department, or location"
                  className="min-w-0 flex-1 py-3 text-sm text-[#18362c] outline-none"
                />
              </div>
              <button className="rounded-lg bg-[#234c3b] px-4 py-3 text-sm font-semibold text-white hover:bg-[#183d2e]">
                Search
              </button>
            </form>
          </div>

          {isLoading ? (
            <p className="mt-10 rounded-xl border border-[#e1e8e2] bg-white p-8 text-center text-[#65756d]">
              Loading openings…
            </p>
          ) : isError ? (
            <div className="mt-10 rounded-xl border border-rose-200 bg-white p-8 text-center">
              <p className="text-[#8f3d37]">We couldn’t load job listings right now.</p>
              <button onClick={() => refetch()} className="mt-3 font-semibold text-[#234c3b] underline">
                Try again
              </button>
            </div>
          ) : jobs.length === 0 ? (
            <div className="mt-10 rounded-xl border border-dashed border-[#cbd8cd] bg-white px-6 py-14 text-center">
              <BriefcaseBusiness className="mx-auto h-9 w-9 text-[#77917e]" />
              <h3 className="mt-4 text-lg font-semibold text-[#18362c]">
                {query ? 'No matching openings' : 'New opportunities are on the way'}
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#65756d]">
                {query
                  ? 'Try another role, department, or location.'
                  : 'There are no published jobs yet. Please check back soon.'}
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {jobs.map((job) => (
                <article key={job.id} className="rounded-xl border border-[#e1e8e2] bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[#718078]">{job.department}</p>
                      <h3 className="mt-1 text-xl font-semibold text-[#18362c]">{job.title}</h3>
                    </div>
                    <span className="rounded-full bg-[#edf4eb] px-3 py-1 text-xs font-semibold text-[#315d43]">
                      {job.employmentType}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#65756d]">
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
                    {job.applicationDeadline && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-4 w-4" />Apply by {formatDate(job.applicationDeadline)}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#58675f]">{job.description}</p>
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#edf1ed] pt-5">
                    <span className="text-sm font-medium text-[#315d43]">{job.salaryRange || 'Compensation discussed'}</span>
                    <Link
                      href={`/apply/${job.id}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#234c3b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#183d2e]"
                    >
                      Apply now <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="how-it-works" className="border-y border-[#e3e9e3] bg-white px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
            {[
              ['01', 'Choose a role', 'Review the responsibilities, requirements, and location.'],
              ['02', 'Submit your application', 'Provide your contact, identity, qualification, and bank details securely.'],
              ['03', 'Complete the application', 'Pay the application fee shown before checkout and download your receipt.'],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf4eb] text-sm font-bold text-[#315d43]">
                  {number}
                </span>
                <div>
                  <h3 className="font-semibold text-[#18362c]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#65756d]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <HiringPartnersSection />
      </main>
    </div>
  );
}
