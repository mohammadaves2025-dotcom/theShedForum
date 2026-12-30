import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface JourneyMilestone {
  id: string;
  year: string;
  phaseTitle: string;
  summary: string;
  details: string[];
  accent: 'red' | 'blue' | 'green';
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'milestone-2018',
    year: '2018',
    phaseTitle: 'The Initial Spark & Founding at MANUU',
    summary:
      'Founded intentionally on March 8th (International Women’s Day) at Maulana Azad National Urdu University in Hyderabad by first-generation Shershahbadi scholars.',
    details: [
      'Placed female higher education at the center of the movement.',
      'Established the peer covenant: every admitted scholar guides the next cohort.'
    ],
    accent: 'red'
  },
  {
    id: 'milestone-2019-2020',
    year: '2019–20',
    phaseTitle: 'Grassroots Seemanchal Ground Outreach',
    summary:
      'Scholars returned to home villages during breaks to counsel families and dispel hesitation around metropolitan university education.',
    details: [
      'Village assemblies across Katihar, Purnea, Araria, Kishanganj, Malda, Murshidabad, and Sahibganj.',
      'Direct parent dialogue regarding daughters pursuing higher education.'
    ],
    accent: 'blue'
  },
  {
    id: 'milestone-2021',
    year: '2021',
    phaseTitle: 'SCG Centre & Jamia Millia Islamia Expansion',
    summary:
      'Formal launch of the JMI Unit in New Delhi and the Shershahbadi Guidance & Coaching Centre for 100% free entrance preparation.',
    details: [
      'Daily coaching, printed study modules, and NTA-pattern mock tests.',
      '450+ successful central university admissions supported.'
    ],
    accent: 'green'
  },
  {
    id: 'milestone-2022',
    year: '2022',
    phaseTitle: 'AMU Aligarh Unit & Soft Skills Revolution',
    summary:
      'Expansion to Aligarh Muslim University alongside an intensive Spoken English & Soft Skills Bootcamp for vernacular-medium students.',
    details: [
      '220+ active scholars on campus.',
      'Weekly debate circles, public speaking, and digital literacy sessions.'
    ],
    accent: 'blue'
  },
  {
    id: 'milestone-2023',
    year: '2023',
    phaseTitle: 'Nationwide Central University Footprint',
    summary:
      'Expanded to JNU, Delhi University, University of Hyderabad, and Patna University with seasonal admission desks and verified hostel aid.',
    details: [
      'On-campus helpdesks for preference filling, cut-offs, and affidavits.',
      'Peer adoption connecting newcomers with senior fellows.'
    ],
    accent: 'green'
  },
  {
    id: 'milestone-2024-2025',
    year: '2024–25',
    phaseTitle: '1,000+ Alumni Network & Placement Cell',
    summary:
      'Alumni surpassed 1,000+ professionals in civil services, academia, judiciary, banking, and industry, launching the Central Placement Cell.',
    details: [
      'Internship pipelines, UPSC/BPSC mentoring, and NET-JRF guidance.',
      'Emergency student grants preventing dropouts from financial hardship.'
    ],
    accent: 'blue'
  },
  {
    id: 'milestone-2026',
    year: '2026+',
    phaseTitle: 'Sustainable Community Transformation',
    summary:
      'Achieving 38%+ female higher education representation and building permanent learning libraries and digital coaching hubs across Seemanchal.',
    details: [
      'Community learning hubs for rural households.',
      'Intergenerational mentorship led by alumni and scholars.'
    ],
    accent: 'red'
  }
];

const accentText = {
  red: 'text-[#D90416]',
  blue: 'text-[#0050A0]',
  green: 'text-[#008830]'
};

const accentDot = {
  red: 'bg-[#D90416] border-[#FCECED]',
  blue: 'bg-[#0050A0] border-[#EBF2FA]',
  green: 'bg-[#008830] border-[#EAF5EE]'
};

interface OurJourneyTimelineProps {
  showHeaderTitle?: boolean;
}

export const OurJourneyTimeline: React.FC<OurJourneyTimelineProps> = ({ showHeaderTitle = true }) => {
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const [activeId, setActiveId] = useState<string>(JOURNEY_MILESTONES[0].id);

  // Smooth scroll-linked progress line on mobile timeline
  useEffect(() => {
    const updateProgress = () => {
      const el = mobileTrackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const raw = (viewportMid - rect.top) / Math.max(rect.height, 1);
      setScrollProgress(Math.min(Math.max(raw, 0), 1));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  // Reveal milestones sequentially as they enter the viewport on mobile
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    JOURNEY_MILESTONES.forEach((m) => {
      const el = document.getElementById(`mobile-${m.id}`);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleIds((prev) => ({ ...prev, [m.id]: true }));
            setActiveId(m.id);
          }
        },
        { threshold: 0.25, rootMargin: '0px 0px -15% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const jumpTo = (id: string) => {
    const target = document.getElementById(`mobile-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActiveId(id);
    }
  };

  return (
    <section className="bg-white border-t border-[#D6DCE3]">
      <div className="editorial-shell py-14 sm:py-20 space-y-10">
        {showHeaderTitle && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-2 border-[#121820]">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
                Our Journey
              </h2>
              <p className="font-reading text-[15px] text-[#525C68] mt-1.5 max-w-[60ch]">
                How a circle of scholars at MANUU grew into a seven-university network across India.
              </p>
            </div>
            <Link
              to="/about"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              Full founding story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* DESKTOP: Clean Hairline Ledger (Unchanged) */}
        <ol className="hidden md:block divide-y divide-[#CFC9BE]">
          {JOURNEY_MILESTONES.map((m) => (
            <li
              key={m.id}
              className="py-7 grid grid-cols-12 gap-8 items-start"
            >
              <div className={`col-span-2 font-display text-4xl leading-none tabular-nums ${accentText[m.accent]}`}>
                {m.year}
              </div>
              <div className="col-span-5 space-y-2">
                <h3 className="font-display text-2xl text-[#121820] leading-snug">
                  {m.phaseTitle}
                </h3>
                <p className="font-reading text-[15px] leading-relaxed text-[#525C68] max-w-[58ch]">
                  {m.summary}
                </p>
              </div>
              <ul className="col-span-5 space-y-2 text-[13px] leading-relaxed text-[#121820] pt-1">
                {m.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0050A0] shrink-0" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* MOBILE: Scroll-Driven Animated Timeline */}
        <div className="md:hidden space-y-6">
          {/* Sticky Year Jump Strip */}
          <div className="sticky top-[69px] z-20 -mx-6 px-6 py-2.5 bg-white/95 backdrop-blur-xs border-b border-[#E8ECF0]">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {JOURNEY_MILESTONES.map((m) => {
                const isActive = activeId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => jumpTo(m.id)}
                    className={`shrink-0 px-3 py-1.5 text-[11.5px] font-bold rounded-full border transition-all duration-200 tabular-nums cursor-pointer ${
                      isActive
                        ? 'bg-[#0050A0] text-white border-[#0050A0]'
                        : 'bg-[#F4F6F9] text-[#4E5A68] border-[#D6DCE3]'
                    }`}
                  >
                    {m.year}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Vertical Progress Track + Milestones */}
          <div ref={mobileTrackRef} className="relative pl-10 space-y-10 pb-2">
            {/* Static Background Track */}
            <div
              className="absolute left-[13px] top-2 bottom-2 w-[2px] bg-[#E2E8F0] rounded-full"
              aria-hidden="true"
            />

            {/* Scroll-Driven Animated Progress Fill */}
            <div
              className="absolute left-[13px] top-2 w-[2px] rounded-full transition-[height] duration-150 ease-out"
              style={{
                height: `calc(${(scrollProgress * 100).toFixed(1)}% - 8px)`,
                maxHeight: 'calc(100% - 16px)',
                background: 'linear-gradient(to bottom, #D90416 0%, #0050A0 50%, #008830 100%)'
              }}
              aria-hidden="true"
            />

            {JOURNEY_MILESTONES.map((m, idx) => {
              const isVisible = visibleIds[m.id] || idx === 0;
              const isActive = activeId === m.id;

              return (
                <article
                  key={m.id}
                  id={`mobile-${m.id}`}
                  className={`relative transition-all duration-500 ease-out ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-25 translate-y-4'
                  }`}
                >
                  {/* Milestone Node Dot */}
                  <span
                    className={`absolute -left-10 top-1.5 w-[28px] h-[28px] rounded-full flex items-center justify-center transition-transform duration-300 ${
                      isActive ? 'scale-110' : 'scale-95'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-4 transition-all duration-300 ${
                        isVisible ? accentDot[m.accent] : 'bg-white border-[#C5CED8]'
                      }`}
                    />
                  </span>

                  {/* Milestone Content */}
                  <div className="space-y-2 pb-6 border-b border-[#E8ECF0]">
                    <div className={`font-display text-3xl leading-none tabular-nums ${accentText[m.accent]}`}>
                      {m.year}
                    </div>
                    <h3 className="font-display text-xl text-[#121820] leading-snug">
                      {m.phaseTitle}
                    </h3>
                    <p className="font-reading text-[14.5px] leading-[1.65] text-[#4E5A68]">
                      {m.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1 text-[13px] leading-relaxed text-[#2A3441]">
                      {m.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0050A0] shrink-0" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
