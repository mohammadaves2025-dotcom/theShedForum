import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { ApiService } from '../services/api';
import { impactStoriesData } from './ImpactWall';
import { ReachImpactSection } from './ReachImpactSection';
import { ScholarLifecycleSection } from './ScholarLifecycleSection';
import { HeroSlider } from './HeroSlider';
import { AboutUsVideoSection } from './AboutUsVideoSection';
import { OurJourneyTimeline } from './OurJourneyTimeline';

interface HomePageProps {
  onOpenHelpdesk: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenHelpdesk }) => {
  const [units, setUnits] = useState<any[]>([]);
  const [patrons, setPatrons] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [ticker, setTicker] = useState<any>(null);

  useEffect(() => {
    ApiService.getUnits().then(setUnits);
    ApiService.getPatrons().then(setPatrons);
    ApiService.getEvents().then(setEvents);
    ApiService.getTicker().then((t) => {
      if (t) setTicker(t);
    });
  }, []);

  const leadStory = impactStoriesData[0];
  const sideStories = impactStoriesData.slice(1, 5);
  const heroSideDispatches = impactStoriesData.slice(1, 3);

  return (
    <div className="bg-[#F9F8F5] text-[#121820]">
      {/* Live Dispatch Strip (controlled by Admin CMS) */}
      {(!ticker || ticker.enabled !== false) && (
        <div className="bg-white border-b border-[#CFC9BE]">
          <div className="editorial-shell py-2.5 flex items-center justify-between gap-4 text-[12px] sm:text-[13px]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="editorial-kicker editorial-kicker-red shrink-0">
                {ticker?.category || 'Notice'}
              </span>
              <p className="truncate text-[#121820] font-medium">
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

      {/* --- ASYMMETRIC 75/25 EDITORIAL HERO (thebugs.in front-page structure) --- */}
      <section className="editorial-shell pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7">
          {/* Left Rail (1/4): Secondary Dispatches */}
          <aside className="lg:col-span-3 order-2 lg:order-1 flex flex-col divide-y divide-[#CFC9BE] lg:divide-y-0">
            {heroSideDispatches.map((story, idx) => (
              <article
                key={story.id}
                className={idx > 0 ? 'pt-7 mt-7 editorial-dotted-top' : ''}
              >
                <Link to={`/student-stories/${story.id}`} className="group block space-y-3">
                  <div className="overflow-hidden rounded-[6px] bg-[#E4DFD6] aspect-[16/10]">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/hero/hero-2.jpg';
                      }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#008830]">
                      {story.nativeDistrict}
                    </div>
                    <h3 className="font-reading font-bold text-[17px] leading-[1.35] text-[#121820] group-hover:text-[#0050A0] transition-colors">
                      {story.name}: {story.degree} at {story.university}
                    </h3>
                    <p className="text-[12px] text-[#525C68] leading-relaxed line-clamp-2">
                      {story.quote}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </aside>

          {/* Center Lead Feature (2/4): Dominant Hero Frame */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <HeroSlider onOpenHelpdesk={onOpenHelpdesk} />
          </div>

          {/* Right Rail (1/4): Announcements & Free Guidance Desk */}
          <aside className="lg:col-span-3 order-3 lg:border-l lg:border-[#CFC9BE] lg:pl-7 flex flex-col gap-7">
            <div>
              <div className="pb-2.5 border-b-2 border-[#121820] flex items-baseline justify-between">
                <h2 className="font-display text-lg text-[#121820]">Latest Updates</h2>
                <Link
                  to="/news-and-events"
                  className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
                >
                  All
                </Link>
              </div>
              <ul className="divide-y divide-[#E4DFD6]">
                {(events.length > 0
                  ? events.slice(0, 4)
                  : [
                      {
                        id: 'ev-1',
                        category: 'Coaching',
                        title: 'Free CUET UG/PG 2026 preparation batch open',
                        date: '2026'
                      },
                      {
                        id: 'ev-2',
                        category: 'Admission',
                        title: 'Central university campus helpdesks across 7 units',
                        date: '2026'
                      },
                      {
                        id: 'ev-3',
                        category: 'Outreach',
                        title: 'Seemanchal village counselling & parent dialogue drives',
                        date: '2026'
                      }
                    ]
                ).map((ev: any) => (
                  <li key={ev.id || ev._id} className="py-3.5">
                    <Link to="/news-and-events" className="group block space-y-1">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.07em]">
                        <span className="font-bold text-[#0050A0]">{ev.category || 'Update'}</span>
                        {ev.date && (
                          <span className="text-[#525C68] tabular-nums">{ev.date}</span>
                        )}
                      </div>
                      <p className="font-reading text-[14px] font-bold leading-snug text-[#121820] group-hover:text-[#0050A0] transition-colors">
                        {ev.title}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admission Helpdesk Action Panel */}
            <div className="bg-[#EBF2FA] border border-[#BFD4EC] rounded-[4px] p-5 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0050A0]">
                Student Helpdesk
              </div>
              <h3 className="font-display text-xl leading-tight text-[#121820]">
                Free CUET &amp; Campus Guidance
              </h3>
              <p className="text-[13px] leading-relaxed text-[#36414F]">
                Speak with mentors from JMI, AMU, MANUU, JNU, DU, HCU, and Patna University for forms, hostels, and scholarships.
              </p>
              <button
                type="button"
                onClick={onOpenHelpdesk}
                className="w-full py-2.5 px-4 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-semibold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer"
              >
                Request Free Guidance
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* --- REACH 2025–26 LEDGER --- */}
      <ReachImpactSection title="Reach 2025–26" />

      {/* --- ABOUT US & DOCUMENTARY --- */}
      <AboutUsVideoSection />

      {/* --- VOICES OF EMPOWERMENT: MAGAZINE SPLIT (1 Lead + Ruled List) --- */}
      <section className="border-t border-[#CFC9BE]">
        <div className="editorial-shell py-14 sm:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-2 border-[#121820]">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
                Stories of Impact Across Campuses
              </h2>
              <p className="font-reading text-[15px] text-[#525C68] mt-1.5 max-w-[60ch]">
                First-generation scholars from Seemanchal who entered central universities and stayed to guide the next cohort.
              </p>
            </div>
            <Link
              to="/student-stories"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              All scholar stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Featured Story (7 cols) */}
            {leadStory && (
              <article className="lg:col-span-7">
                <Link to={`/student-stories/${leadStory.id}`} className="group block space-y-4">
                  <div className="overflow-hidden rounded-[6px] bg-[#E4DFD6] aspect-[16/10]">
                    <img
                      src={leadStory.image}
                      alt={leadStory.name}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/hero/hero-1.jpg';
                      }}
                    />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.08em]">
                      <span className="editorial-kicker editorial-kicker-blue">
                        {leadStory.tag || 'Story of Change'}
                      </span>
                      <span className="text-[#525C68] font-medium">
                        {leadStory.nativeDistrict} • {leadStory.batch}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl leading-[1.2] text-[#121820] group-hover:text-[#0050A0] transition-colors">
                      {leadStory.name} — {leadStory.degree}, {leadStory.university}
                    </h3>
                    <p className="font-reading italic text-[16px] leading-relaxed text-[#525C68] max-w-[65ch]">
                      “{leadStory.quote}”
                    </p>
                  </div>
                </Link>
              </article>
            )}

            {/* Ruled Story List (5 cols) */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#CFC9BE] lg:pl-8 divide-y divide-[#CFC9BE]">
              {sideStories.map((story) => (
                <article key={story.id} className="py-5 first:pt-0 last:pb-0">
                  <Link
                    to={`/student-stories/${story.id}`}
                    className="group grid grid-cols-12 gap-4 items-start"
                  >
                    <div className="col-span-8 space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#008830]">
                        {story.nativeDistrict}
                      </div>
                      <h3 className="font-reading font-bold text-[16px] leading-snug text-[#121820] group-hover:text-[#0050A0] transition-colors">
                        {story.name}
                      </h3>
                      <p className="text-[12px] text-[#525C68]">
                        {story.degree} • {story.university}
                      </p>
                    </div>
                    <div className="col-span-4 overflow-hidden rounded-[4px] bg-[#E4DFD6] aspect-[4/3]">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/hero/hero-3.jpg';
                        }}
                      />
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- OUR 7 UNIVERSITY CAMPUS UNITS: STRUCTURED DIRECTORY --- */}
      <section className="bg-white border-y border-[#CFC9BE]">
        <div className="editorial-shell py-14 sm:py-20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-2 border-[#121820]">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
                Our 7 University Campus Units
              </h2>
              <p className="font-reading text-[15px] text-[#525C68] mt-1.5 max-w-[60ch]">
                Active student chapters across Delhi, Aligarh, Hyderabad, and Patna providing reception, mentorship, and verified hostel guidance.
              </p>
            </div>
            <Link
              to="/units"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              Explore all units <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#CFC9BE]">
            {units.map((unit) => (
              <Link
                key={unit.id}
                to={`/${unit.id}`}
                className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-[#F9F8F5] transition-colors px-2 -mx-2"
              >
                <div className="md:col-span-5 flex items-center gap-4 min-w-0">
                  <div className="w-20 h-14 overflow-hidden rounded-[4px] bg-[#E4DFD6] shrink-0">
                    <img
                      src={unit.image}
                      alt={unit.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl text-[#121820] group-hover:text-[#0050A0] transition-colors truncate">
                      {unit.name}
                    </h3>
                    <div className="text-[12px] text-[#525C68]">{unit.location}</div>
                  </div>
                </div>

                <p className="md:col-span-4 text-[13px] leading-relaxed text-[#525C68] line-clamp-2">
                  {unit.description}
                </p>

                <div className="md:col-span-3 flex items-center md:justify-end gap-5 text-[12px] tabular-nums">
                  <span className="text-[#525C68]">Est. {unit.established}</span>
                  <span className="font-bold text-[#008830]">{unit.studentsCount}+ scholars</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0050A0] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- OUR JOURNEY TIMELINE --- */}
      <OurJourneyTimeline />

      {/* --- 8 INITIATIVES LIFECYCLE --- */}
      <ScholarLifecycleSection onOpenHelpdesk={onOpenHelpdesk} />

      {/* --- PATRONS & ADVISORY BOARD (Clean Portraits, No Overlaid Text) --- */}
      <section className="border-t border-[#CFC9BE]">
        <div className="editorial-shell py-14 sm:py-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-2 border-[#121820]">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
                Patrons &amp; Advisory Board
              </h2>
              <p className="font-reading text-[15px] text-[#525C68] mt-1.5">
                Academicians, judicial officers, legislators, and community leaders guiding the forum.
              </p>
            </div>
            <Link
              to="/patrons-message"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              Read all messages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {patrons.slice(0, 8).map((patron) => (
              <Link
                key={patron.id}
                to={`/patrons-message?id=${patron.id}`}
                className="group flex flex-col gap-3"
              >
                <div className="overflow-hidden rounded-[4px] bg-[#E4DFD6] aspect-[4/5]">
                  <img
                    src={patron.image}
                    alt={patron.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                    {patron.name}
                  </h3>
                  <p className="text-[12px] font-semibold text-[#008830] leading-snug">
                    {patron.title}
                  </p>
                  <p className="font-reading italic text-[13px] text-[#525C68] line-clamp-2 pt-1">
                    “{patron.quote}”
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- CLOSING CALLOUT --- */}
      <section className="bg-[#0050A0] text-white">
        <div className="editorial-shell py-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[60ch]">
            <h2 className="font-display text-3xl sm:text-4xl leading-tight text-white">
              Preparing for CUET or ready to mentor a scholar?
            </h2>
            <p className="font-reading text-[16px] text-[#DCE9F7] leading-relaxed">
              Connect with The ShED Forum for free entrance preparation, campus admission guidance, or to join our alumni mentorship circle.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenHelpdesk}
              className="px-6 py-3 bg-white text-[#0050A0] hover:bg-[#F2EFE9] text-[12px] font-bold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer"
            >
              Get Free Guidance
            </button>
            <Link
              to="/contact"
              className="px-6 py-3 border border-white/60 text-white hover:bg-white/10 text-[12px] font-bold uppercase tracking-[0.06em] rounded-[2px] transition-colors"
            >
              Contact the Forum
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
