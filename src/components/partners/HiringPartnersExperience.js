'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  Building2,
  Factory,
  Network,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { HIRING_PARTNERS } from '../../data/hiringPartners';
import PartnerLogo from './PartnerLogo';

function LogoCard({ partner }) {
  return (
    <article className="partner-logo-card flex h-[126px] w-[218px] shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-[#e1e8e2] bg-white px-5 py-4 sm:w-[238px]">
      <PartnerLogo
        name={partner.name}
        logo={partner.logo}
        className="h-12 w-full max-w-[190px]"
      />
      <p className="line-clamp-1 text-center text-xs font-semibold tracking-wide text-[#18362c]">
        {partner.name}
      </p>
    </article>
  );
}

function LogoMarquee({ partners, reverse = false, paused }) {
  const [touching, setTouching] = useState(false);
  const trackClass = `partner-marquee-track ${reverse ? 'partner-marquee-reverse' : ''}`;

  return (
    <div
      className="partner-marquee-viewport rounded-2xl py-3"
      data-paused={paused || touching}
      aria-label={reverse ? 'Hiring partner logos moving right' : 'Hiring partner logos moving left'}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
    >
      <div className={trackClass}>
        <div className="flex shrink-0 gap-4 pr-4">
          {partners.map((partner) => (
            <LogoCard key={partner.id} partner={partner} />
          ))}
        </div>
        <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
          {partners.map((partner) => (
            <LogoCard key={`${partner.id}-duplicate`} partner={partner} />
          ))}
        </div>
      </div>
    </div>
  );
}

function HiringPartnerSlider() {
  const [paused, setPaused] = useState(false);
  const firstRow = HIRING_PARTNERS.slice(0, 11);
  const secondRow = HIRING_PARTNERS.slice(11);

  return (
    <section className="border-y border-[#e1e8e2] bg-[#f7f9f7] py-16 sm:py-20" aria-labelledby="partner-slider-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#52715f]">Built on trusted connections</p>
            <h2 id="partner-slider-heading" className="mt-3 text-2xl font-semibold tracking-tight text-[#18362c] sm:text-3xl">
              Industry leaders, opening doors
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#65756d]">
              Explore the companies in our growing hiring network.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-full border border-[#d6dfd8] bg-white px-4 text-sm font-semibold text-[#315d43] transition hover:border-[#234c3b] hover:bg-[#edf4eb] sm:self-auto"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            {paused ? 'Resume motion' : 'Pause motion'}
          </button>
        </div>

        <div className="mt-8 space-y-3">
          <LogoMarquee partners={firstRow} paused={paused} />
          <LogoMarquee partners={secondRow} reverse paused={paused} />
        </div>
        <p className="mt-3 text-xs text-[#65756d]">
          Swipe or scroll the logo rows on touch devices. Hover to pause.
        </p>
      </div>
    </section>
  );
}

function PartnerGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="partner-grid-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#52715f]">Our network</p>
        <h2 id="partner-grid-heading" className="mt-3 text-3xl font-semibold tracking-tight text-[#18362c] sm:text-4xl">
          Trusted Industry Connections
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#65756d]">
          Meet the organizations represented across our hiring partner network.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {HIRING_PARTNERS.map((partner) => (
          <article
            key={partner.id}
            className="partner-grid-card flex min-h-[178px] flex-col items-center justify-center rounded-2xl border border-[#e1e8e2] bg-white px-5 py-6 text-center shadow-sm"
          >
            <PartnerLogo
              name={partner.name}
              logo={partner.logo}
              className="h-16 w-full max-w-[205px]"
            />
            <h3 className="mt-4 max-w-[250px] text-sm font-semibold leading-5 text-[#18362c]">
              {partner.name}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function PartnerStats() {
  const sectionRef = useRef(null);
  const [companyCount, setCompanyCount] = useState(21);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return undefined;

    let frameId;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCompanyCount(21);
        return;
      }

      const start = performance.now();
      const duration = 1100;
      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        setCompanyCount(Math.floor(progress * 21));
        if (progress < 1) frameId = requestAnimationFrame(animate);
      };
      setCompanyCount(0);
      frameId = requestAnimationFrame(animate);
    }, { threshold: 0.25 });

    observer.observe(section);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  const stats = [
    { value: `${companyCount}+`, label: 'Listed Companies', icon: Building2, ariaLabel: '21 or more listed companies' },
    { value: 'Multiple', label: 'Industry Sectors', icon: Factory },
    { value: 'Career', label: 'Opportunities', icon: BriefcaseBusiness },
    { value: 'Growing', label: 'Industry Network', icon: Network },
  ];

  return (
    <section ref={sectionRef} className="bg-[#102f29] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8" aria-labelledby="partner-stats-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d5e7cc]">A network with room to grow</p>
          <h2 id="partner-stats-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Connections that create possibility
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {stats.map(({ value, label, icon: Icon, ariaLabel }, index) => (
            <article
              key={label}
              className="partner-stat-card rounded-2xl border border-white/15 bg-white/[0.06] p-5 text-center sm:p-7"
              style={{ animationDelay: `${index * 100}ms` }}
              aria-label={ariaLabel || `${value} ${label}`}
            >
              <Icon className="mx-auto h-5 w-5 text-[#c4df8c]" aria-hidden="true" />
              <p className="mt-4 text-xl font-semibold tracking-tight text-[#c4df8c] sm:text-2xl">
                {value}
              </p>
              <p className="mt-1 text-xs leading-5 text-white/75 sm:text-sm">{label}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-white/60">
          <Sparkles className="h-3.5 w-3.5 text-[#c4df8c]" aria-hidden="true" />
          Listed companies; no hiring or placement totals are implied.
        </div>
      </div>
    </section>
  );
}

export default function HiringPartnersExperience() {
  return (
    <>
      <HiringPartnerSlider />
      <PartnerGrid />
      <PartnerStats />
    </>
  );
}
