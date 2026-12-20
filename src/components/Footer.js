import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const LINK_GROUPS = [
  {
    title: 'Explore',
    links: [
      { href: '/#jobs', label: 'Browse jobs' },
      { href: '/#how-it-works', label: 'How it works' },
      { href: '/#hiring-partners', label: 'Hiring partners' },
    ],
  },
  {
    title: 'Candidate & admin',
    links: [
      { href: '/#jobs', label: 'Apply now' },
      { href: '/login', label: 'Candidate login' },
      { href: '/profile', label: 'My profile' },
      { href: '/admin/login', label: 'Admin sign in' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { href: '/terms', label: 'Terms & conditions' },
      { href: '/privacy-policy', label: 'Privacy policy' },
      { href: '/refund-policy', label: 'Refund policy' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#033f2d] bg-[#064e3b] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-80 w-80 rounded-full bg-[#b7d77a]/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))] lg:gap-12">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Auric City Jobs home"
              className="inline-flex rounded-lg bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8f0df]"
            >
              <span className="relative block h-14 w-[220px] overflow-hidden rounded-lg">
                <Image
                  src="/Auriclogo.png"
                  alt=""
                  fill
                  sizes="220px"
                  className="scale-[1.35] object-cover"
                />
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#c1d8ce]">
              Find local opportunities, explore trusted hiring partners, and take your next career step.
            </p>
            <Link
              href="/#jobs"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#d8f0df] px-4 py-2.5 text-sm font-semibold text-[#064e3b] transition hover:bg-[#c1e9d1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore jobs <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {LINK_GROUPS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-sm font-semibold tracking-wide text-white">{title}</h2>
              <ul className="mt-4 space-y-3">
                {links.map(({ href, label }) => (
                  <li key={href + label}>
                    <Link
                      href={href}
                      className="text-sm text-[#c1d8ce] transition hover:text-[#c1e9d1] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8f0df]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-[#b3c5bb] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Auric City Jobs. All rights reserved.</p>
          <p>Connecting talent with opportunity.</p>
        </div>
      </div>
    </footer>
  );
}
