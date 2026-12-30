import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { ApiService } from '../services/api';
import { impactStoriesData } from './ImpactWall';
import { ReachImpactSection } from './ReachImpactSection';
import { HeroSlider } from './HeroSlider';
import { AboutUsVideoSection } from './AboutUsVideoSection';
import { MobileSnapStrip } from './MobileSnapStrip';
import { IndiaReachMap } from './IndiaReachMap';

interface HomePageProps {
  onOpenHelpdesk: () => void;
}

const PRATHAM_PROGRAMS = [
  {
    title: 'Free CUET Coaching & Academic Prep',
    subtitle: 'SGC Centre',
    description:
      'Structured classroom and online preparation for rural Class 12 graduates aspiring to enter India’s central universities. Daily mentoring, printed study modules, and NTA-pattern mock tests — 100% free.',
    image: '/images/hero/edu-workshop.jpg',
    fallback: '/images/hero/slide-1-classroom.jpg',
    href: '/sgc-centre',
    linkLabel: 'Explore SGC Coaching',
    accent: 'text-[#0050A0]'
  },
  {
    title: 'Seven University Campus Units',
    subtitle: 'Pan-India Network',
    description:
      'Active student chapters at MANUU, JMI, AMU, JNU, DU, HCU, and Patna University run seasonal admission helpdesks, verify hostel options, and pair every fresher with a senior mentor.',
    image: '/images/hero/slide-3-campus.jpg',
    fallback: '/gallery/jmi-unit/jmi-group-centenary-gate-01.jpg',
    href: '/units',
    linkLabel: 'Visit All 7 Units',
    accent: 'text-[#008830]'
  },
  {
    title: 'Village Outreach & Women’s Leadership',
    subtitle: '12+ Districts',
    description:
      'Founded on International Women’s Day in 2018, our volunteers visit remote households across Seemanchal to counsel parents, share scholarship schedules, and champion higher education for daughters.',
    image: '/images/hero/slide-4-girls.jpg',
    fallback: '/images/hero/edu-reading.jpg',
    href: '/projects',
    linkLabel: 'See All 8 Initiatives',
    accent: 'text-[#D90416]'
  },
  {
    title: 'Mentorship, Soft Skills & Placements',
    subtitle: '1,000+ Alumni',
    description:
      'From six-month spoken English bootcamps to emergency student micro-grants and civil services / corporate career guidance, alumni stay connected to lift every incoming batch.',
    image: '/images/hero/edu-reading.jpg',
    fallback: '/gallery/jmi-unit/jmi-career-pathways-event-03.jpg',
    href: '/centre',
    linkLabel: 'Visit ShED Centre',
    accent: 'text-[#0050A0]'
  }
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenHelpdesk }) => {
  const [events, setEvents] = useState<any[]>([]);
  const [patrons, setPatrons] = useState<any[]>([]);
  const [ticker, setTicker] = useState<any>(null);

  useEffect(() => {
    ApiService.getEvents().then(setEvents);
    ApiService.getPatrons().then(setPatrons);
    ApiService.getTicker().then((t) => {
      if (t) setTicker(t);
    });
  }, []);

  const publicationPhotos = [
    '/gallery/jmi-unit/jmi-circle-meeting-lawn-01.jpg',
    '/gallery/manuu-unit/manuu-group-night-05.jpg',
    '/gallery/jmi-unit/jmi-career-pathways-event-02.jpg'
  ];

  return (
    <div className="bg-white text-[#121820]">
      {/* 1. FULL-BLEED PHOTOGRAPHIC HERO SLIDER */}
      <HeroSlider onOpenHelpdesk={onOpenHelpdesk} />

      {/* 2. SLIM ANNOUNCEMENT STRIP (Admin CMS Ticker) */}
      {(!ticker || ticker.enabled !== false) && (
        <div className="bg-[#F4F6F9] border-b border-[#D6DCE3]">
          <div className="editorial-shell py-3 flex items-center justify-between gap-4 text-[13px]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="shrink-0 px-2.5 py-0.5 bg-[#D90416] text-white text-[10px] font-bold uppercase tracking-[0.08em] rounded-[2px]">
                {ticker?.category || 'Latest'}
              </span>
              <p className="truncate font-medium text-[#121820]">
                {ticker?.text ||
                  (events[0]?.title
                    ? `${events[0].title}${events[0].summary ? ` — ${events[0].summary}` : ''}`
                    : 'Free CUET UG/PG Entrance Preparation 2026–27 registration open across all 7 University Units.')}
              </p>
            </div>
            <Link
              to={ticker?.link || '/news-and-events'}
              className="shrink-0 font-semibold text-[#0050A0] hover:underline editorial-link inline-flex items-center gap-1"
            >
              Details <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* 3. ABOUT US — Documentary Video & Founding Narrative */}
      <AboutUsVideoSection />

      {/* 4. OUR VISION — Full-Bleed Photographic Statement (Pratham Signature Band) */}
      <section className="relative w-full overflow-hidden bg-[#121820]">
        <img
          src="/gallery/manuu-unit/manuu-group-night-01.jpg"
          alt="ShED Forum scholars gathered together at MANUU campus"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/timeline-bg.jpg';
          }}
        />
        <div className="absolute inset-0 bg-[#003B78]/60 pointer-events-none" />
        <div className="relative z-10 editorial-shell py-20 sm:py-28 lg:py-32 text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl text-white leading-tight">
              Our Vision
            </h2>
            <p className="font-reading text-lg sm:text-2xl leading-[1.6] text-white/95">
              “Every household in the Shershahbadi community should have access to higher education, fearless ambition, and the opportunities it creates.”
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0050A0] hover:bg-[#F4F6F9] text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
              >
                Read Our Mission <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR PROGRAMS — Alternating 50/50 High-Impact Photographic Splits */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="editorial-shell space-y-16 sm:space-y-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl text-[#121820]">
              Our Programs
            </h2>
            <p className="font-reading text-[16px] text-[#4E5A68] leading-relaxed">
              Four interconnected pillars carrying scholars from remote villages into India’s premier central universities and careers.
            </p>
          </div>

          {/* Desktop: Alternating 50/50 Photo Splits (Unchanged) */}
          <div className="hidden md:block space-y-20 lg:space-y-24">
            {PRATHAM_PROGRAMS.map((program, idx) => {
              const imageFirst = idx % 2 === 0;
              return (
                <div
                  key={program.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/10]">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700 ease-out"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = program.fallback;
                        }}
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                    <h3 className="font-display text-2xl sm:text-4xl text-[#121820] leading-[1.15]">
                      {program.title}
                    </h3>
                    <p className={`text-[13.5px] font-semibold ${program.accent === 'text-[#008830]' ? 'text-[#006B26]' : program.accent}`}>
                      {program.subtitle}
                    </p>
                    <p className="font-reading text-[16px] leading-[1.7] text-[#4E5A68] max-w-[56ch]">
                      {program.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        to={program.href}
                        className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
                      >
                        {program.linkLabel} <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile: Pratham-Style Peeking Swipe Strip */}
          <div className="md:hidden">
            <MobileSnapStrip ariaLabel="Our Programs" itemClassName="w-[84vw] max-w-[330px]">
              {PRATHAM_PROGRAMS.map((program) => (
                <article key={program.title} className="space-y-3">
                  <Link
                    to={program.href}
                    className="block overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/10]"
                  >
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = program.fallback;
                      }}
                    />
                  </Link>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl text-[#121820] leading-snug">
                      {program.title}
                    </h3>
                    <p className={`text-[12.5px] font-semibold ${program.accent === 'text-[#008830]' ? 'text-[#006B26]' : program.accent}`}>
                      {program.subtitle}
                    </p>
                    <p className="font-reading text-[14px] leading-[1.55] text-[#4E5A68] line-clamp-3">
                      {program.description}
                    </p>
                    <Link
                      to={program.href}
                      className="inline-flex items-center gap-1.5 pt-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0]"
                    >
                      {program.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </MobileSnapStrip>
          </div>
        </div>
      </section>

      {/* 6. REACH 2025–26 — Full-Width Numeric Band */}
      <ReachImpactSection title="Reach 2025–26" />

      {/* 7. INTERACTIVE INDIA REACH MAP (Seemanchal -> 7 Campuses) */}
      <IndiaReachMap />

      {/* 8. STORIES OF CHANGE — Top 3 Scholars */}
      <section className="py-16 sm:py-22 bg-[#F4F6F9] border-t border-[#D6DCE3]">
        <div className="editorial-shell space-y-10 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl text-[#121820]">
                Stories of Change
              </h2>
              <p className="font-reading text-[16px] text-[#4E5A68]">
                First-generation scholars from Seemanchal who entered central universities and stayed to guide the next cohort.
              </p>
            </div>
            <Link
              to="/student-stories"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              View All Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Desktop: Clean 3-Column Portrait Grid */}
          <div className="hidden md:grid grid-cols-3 gap-8">
            {impactStoriesData.slice(0, 3).map((story) => (
              <Link
                key={story.id}
                to={`/student-stories/${story.id}`}
                className="group block space-y-4"
              >
                <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/3]">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/hero/slide-3-campus.jpg';
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl text-[#121820] group-hover:text-[#0050A0] transition-colors">
                    {story.name}
                  </h3>
                  <div className="text-[12.5px] font-semibold text-[#006B26]">
                    {story.nativeDistrict} • {story.university}
                  </div>
                  <p className="font-reading text-[14px] leading-relaxed text-[#4E5A68] line-clamp-2">
                    {story.quote}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile: Pratham-Style Peeking Stories Slider */}
          <div className="md:hidden">
            <MobileSnapStrip ariaLabel="Stories of Change" itemClassName="w-[80vw] max-w-[300px]">
              {impactStoriesData.slice(0, 3).map((story) => (
                <Link
                  key={story.id}
                  to={`/student-stories/${story.id}`}
                  className="block space-y-3"
                >
                  <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/3]">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/hero/slide-3-campus.jpg';
                      }}
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl text-[#121820]">{story.name}</h3>
                    <div className="text-[12px] font-semibold text-[#006B26] truncate">
                      {story.nativeDistrict} • {story.university}
                    </div>
                    <p className="font-reading text-[13.5px] leading-relaxed text-[#4E5A68] line-clamp-2">
                      {story.quote}
                    </p>
                  </div>
                </Link>
              ))}
            </MobileSnapStrip>
          </div>
        </div>
      </section>

      {/* 9. MEDIA & PUBLICATIONS — 3 Featured Dispatches */}
      <section className="py-16 sm:py-22 bg-white border-t border-[#D6DCE3]">
        <div className="editorial-shell space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl text-[#121820]">
                Media &amp; Publications
              </h2>
              <p className="font-reading text-[15px] text-[#4E5A68]">
                Announcements, campus events, press releases, and downloadable annual booklets.
              </p>
            </div>
            <Link
              to="/media-corner"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              Media Corner <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Desktop: 3-Column Media Grid (Unchanged) */}
          <div className="hidden md:grid grid-cols-3 gap-8">
            {(events.length > 0
              ? events.slice(0, 3)
              : [
                  {
                    id: 'ev-1',
                    category: 'Coaching',
                    date: '2026',
                    title: 'Free CUET UG/PG 2026 Preparation Batch Open',
                    summary: 'Registrations open across all 7 central university units with daily mentoring and mock tests.'
                  },
                  {
                    id: 'ev-2',
                    category: 'Campus Helpdesk',
                    date: '2026',
                    title: 'Reception & Admission Desks at 7 Campuses',
                    summary: 'On-ground guidance for forms, document verification, and safe hostel navigation.'
                  },
                  {
                    id: 'ev-3',
                    category: 'Publication',
                    date: '2026',
                    title: 'The ShED Forum Annual Booklet & Impact Report',
                    summary: 'Download the complete overview of units, scholar outcomes, and upcoming initiatives.'
                  }
                ]
            ).map((ev: any, idx: number) => (
              <Link
                key={ev.id || ev._id}
                to="/news-and-events"
                className="group block space-y-4"
              >
                <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/10]">
                  <img
                    src={ev.image || publicationPhotos[idx % publicationPhotos.length]}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0050A0]">
                    {ev.category || 'Update'} {ev.date ? `• ${ev.date}` : ''}
                  </div>
                  <h3 className="font-display text-xl text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                    {ev.title}
                  </h3>
                  {ev.summary && (
                    <p className="font-reading text-[14px] text-[#4E5A68] line-clamp-2">
                      {ev.summary}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile: Peeking Media & Events Slider */}
          <div className="md:hidden">
            <MobileSnapStrip ariaLabel="Media and Publications" itemClassName="w-[82vw] max-w-[310px]">
              {(events.length > 0
                ? events.slice(0, 3)
                : [
                    {
                      id: 'ev-1',
                      category: 'Coaching',
                      date: '2026',
                      title: 'Free CUET UG/PG 2026 Preparation Batch Open',
                      summary: 'Registrations open across all 7 central university units with daily mentoring and mock tests.'
                    },
                    {
                      id: 'ev-2',
                      category: 'Campus Helpdesk',
                      date: '2026',
                      title: 'Reception & Admission Desks at 7 Campuses',
                      summary: 'On-ground guidance for forms, document verification, and safe hostel navigation.'
                    },
                    {
                      id: 'ev-3',
                      category: 'Publication',
                      date: '2026',
                      title: 'The ShED Forum Annual Booklet & Impact Report',
                      summary: 'Download the complete overview of units, scholar outcomes, and upcoming initiatives.'
                    }
                  ]
              ).map((ev: any, idx: number) => (
                <Link key={ev.id || ev._id} to="/news-and-events" className="block space-y-3">
                  <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/10]">
                    <img
                      src={ev.image || publicationPhotos[idx % publicationPhotos.length]}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#0050A0]">
                      {ev.category || 'Update'} {ev.date ? `• ${ev.date}` : ''}
                    </div>
                    <h3 className="font-display text-lg text-[#121820] leading-snug">{ev.title}</h3>
                    {ev.summary && (
                      <p className="font-reading text-[13.5px] text-[#4E5A68] line-clamp-2">
                        {ev.summary}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </MobileSnapStrip>
          </div>
        </div>
      </section>

      {/* 10. PATRONS & GUIDANCE BOARD */}
      {patrons.length > 0 && (
        <section className="py-16 sm:py-22 bg-[#F4F6F9] border-t border-[#D6DCE3]">
          <div className="editorial-shell space-y-10 sm:space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-5xl text-[#121820]">
                  Patrons &amp; Guidance Board
                </h2>
                <p className="font-reading text-[15.5px] text-[#4E5A68]">
                  Academicians, judicial officers, legislators, and community leaders supporting the mission.
                </p>
              </div>
              <Link
                to="/patrons-message"
                className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
              >
                All Messages <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Desktop: 4-Column Portrait Grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {patrons.slice(0, 8).map((patron) => (
                <Link
                  key={patron.id}
                  to={`/patrons-message?id=${patron.id}`}
                  className="group block space-y-3"
                >
                  <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5]">
                    <img
                      src={patron.image}
                      alt={patron.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/hero/slide-1-classroom.jpg';
                      }}
                    />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-display text-base sm:text-lg text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                      {patron.name}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#006B26] leading-snug">
                      {patron.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Mobile: Peeking Portrait Slider */}
            <div className="md:hidden">
              <MobileSnapStrip ariaLabel="Patrons and Guidance Board" itemClassName="w-[58vw] max-w-[220px]">
                {patrons.slice(0, 8).map((patron) => (
                  <Link
                    key={patron.id}
                    to={`/patrons-message?id=${patron.id}`}
                    className="block space-y-2.5"
                  >
                    <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5]">
                      <img
                        src={patron.image}
                        alt={patron.name}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/hero/slide-1-classroom.jpg';
                        }}
                      />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="font-display text-base text-[#121820] leading-snug">
                        {patron.name}
                      </h3>
                      <p className="text-[12px] font-semibold text-[#006B26] line-clamp-2 leading-snug">
                        {patron.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </MobileSnapStrip>
            </div>
          </div>
        </section>
      )}

      {/* 11. FULL-BLEED PHOTOGRAPHIC CLOSING CTA */}
      <section className="relative w-full overflow-hidden bg-[#121820]">
        <img
          src="/images/story-header.jpg"
          alt="Students and mentors at The ShED Forum"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/hero/slide-1-classroom.jpg';
          }}
        />
        <div className="absolute inset-0 bg-[#0050A0]/70 pointer-events-none" />
        <div className="relative z-10 editorial-shell py-16 sm:py-24 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl leading-tight text-white">
              Join the Movement
            </h2>
            <p className="font-reading text-[16px] sm:text-[18px] text-white/90 leading-relaxed">
              Access 100% free CUET coaching, mentor a first-generation scholar, or support our emergency student grant pool.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenHelpdesk}
              className="px-6 py-3.5 bg-white text-[#0050A0] hover:bg-[#F4F6F9] text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors cursor-pointer"
            >
              Get Free Guidance
            </button>
            <Link
              to="/donate"
              className="px-6 py-3.5 bg-[#D90416] hover:bg-[#B20312] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
            >
              Support Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
