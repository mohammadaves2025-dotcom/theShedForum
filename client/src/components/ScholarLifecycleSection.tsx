import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface ScholarLifecycleSectionProps {
  onOpenHelpdesk: () => void;
  showFullDetailsLink?: boolean;
}

export interface LifecycleStage {
  id: string;
  stepNum: string;
  title: string;
  shortTitle: string;
  category: string;
  phaseLabel: string;
  targetAudience: string;
  timeline: string;
  budget: string;
  image: string;
  tagline: string;
  summary: string;
  narrative: string;
  deliverables: string[];
  metrics: string;
  iconPath: string;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'grassroots-campaigns',
    stepNum: '01',
    shortTitle: 'Village Outreach',
    title: 'Grassroots Village Outreach',
    category: 'Awareness & Outreach',
    phaseLabel: 'Phase 01 • High School & Village Community',
    targetAudience: 'Rural Students, Parents & High School Leavers',
    timeline: 'Vacation Periods (Summer & Winter)',
    budget: '₹2,50,000 – ₹3,00,000 / drive',
    image: '/gallery/manuu-unit/manuu-outdoor-audience-day-01.jpg',
    tagline: 'Overcoming educational hesitation at the doorstep of remote villages.',
    summary: 'Outreach volunteers travel across Seemanchal villages counseling parents and identifying first-generation matriculate scholars.',
    narrative:
      "Direct village-level and rural high school outreach across 12+ districts (Katihar, Purnea, Araria, Kishanganj, Malda, Murshidabad, Sahibganj) to eliminate hesitation about central universities, break stereotypes around girls' education, and guide families toward premier education.",
    deliverables: [
      'Direct outreach across 12+ districts in Bihar, Bengal & Jharkhand',
      'Parental counseling sessions addressing financial and hostel safety doubts',
      'Distribution of central university prospectuses and scholarship schedules',
      'Early identification of talented students before board exam results'
    ],
    metrics: '12+ Districts • 50+ Village Assemblies',
    iconPath: 'M11 5L6 9H2v6h4l5 4V5zm4.5 3.5a5 5 0 0 1 0 7m2.5-9.5a8.5 8.5 0 0 1 0 12'
  },
  {
    id: 'scg-centre',
    stepNum: '02',
    shortTitle: 'Free SCG Coaching',
    title: 'SCG Centre Entrance Prep',
    category: 'Academic Coaching',
    phaseLabel: 'Phase 02 • Entrance Examination Preparation',
    targetAudience: 'Class 12th Graduates & Undergraduate Aspirants',
    timeline: 'November to June (Annual Drive)',
    budget: '₹3,00,000 – ₹3,50,000 / year • 100% Free',
    image: '/gallery/jmi-unit/jmi-scg-session-indoor-01.jpg',
    tagline: 'Rigorous 100% free CUET coaching with zero compromise on quality.',
    summary: '100% free academic coaching, structured mock tests, and daily mentoring for Class 12 graduates aspiring for central universities.',
    narrative:
      'Provides 100% free comprehensive coaching, printed study modules, daily practice papers, and expert guest lectures for rural youth aspiring to enter premier central universities including Jamia Millia Islamia, AMU, MANUU, DU, JNU, HCU, and Patna University.',
    deliverables: [
      'Daily structured classes covering General Test, Domain Subjects & Languages',
      'NTA pattern computer-based mock tests with detailed performance analysis',
      'Free distribution of standard reference books and curated notes',
      'Special weekend masterclasses by research scholars and university professors'
    ],
    metrics: '450+ Admissions Secured • 100% Free Tuition',
    iconPath: 'M12 2L1 7l11 5 9-4.09V17h2V7L12 2zm-7 9.18V17c0 3 3.13 5 7 5s7-2 7-5v-5.82l-7 3.18-7-3.18z'
  },
  {
    id: 'career-helpdesk',
    stepNum: '03',
    shortTitle: 'Admission Helpdesk',
    title: 'University Admission Helpdesk',
    category: 'Student Support',
    phaseLabel: 'Phase 03 • University Admissions & Campus Reception',
    targetAudience: 'CUET Qualified Applicants & First-Time Freshers',
    timeline: 'January to June (Peak Admissions)',
    budget: '₹25,000 – ₹30,000 / season',
    image: '/gallery/jmi-unit/jmi-group-centenary-gate-01.jpg',
    tagline: 'Physical booths at university gates and 24/7 online application helplines.',
    summary: 'Campus units set up seasonal helpdesks assisting rural applicants with subject choices, form filling, and hostel applications.',
    narrative:
      'Navigating central university entrance portals, preference filling, document affidavits, and university cut-offs can be overwhelming for first-generation learners. ShED Forum volunteers run active helpdesks right at university gates and coordinate digital helplines across India.',
    deliverables: [
      'Physical reception desks at Jamia, AMU, MANUU, DU, and JNU campuses',
      'Live support for online preference filling, CUET counseling, and seat acceptance',
      'Affidavit and category reservation certificate verification assistance',
      'Emergency accommodation and verified hostel navigation for newcomers'
    ],
    metrics: '7 Central Campuses • 24/7 Digital Helpline',
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zm-1-11a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0v-4zm1-4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z'
  },
  {
    id: 'mentorship-program',
    stepNum: '04',
    shortTitle: '1-on-1 Mentorship',
    title: 'Unit-Wise 1-to-1 Mentorship',
    category: 'Mentorship',
    phaseLabel: 'Phase 04 • Campus Acculturation & Peer Adoption',
    targetAudience: '1st & 2nd Year Enrolled University Scholars',
    timeline: 'Year-Round (Active Every Semester)',
    budget: 'Self-Sustaining Community Effort',
    image: '/gallery/amu-unit/amu-circle-meeting-mosque-night-01.jpg',
    tagline: 'Every enrolled fresher is adopted by a senior research scholar.',
    summary: 'Pairs newly enrolled students with senior scholars and doctoral fellows for academic navigation and mental well-being.',
    narrative:
      'Moving from a remote village to a metropolitan university campus can cause acute alienation and imposter syndrome. Our peer adoption system ensures every newcomer has an assigned senior mentor for library orientation, syllabus guidance, hostel life, and emotional support.',
    deliverables: [
      'Personalized 1-on-1 matching between fresher and senior department scholar',
      'Regular weekend study circles in campus lawns and central libraries',
      'Guidance on semester exam preparation, term papers, and reference reading',
      'Mental health check-ins and peer support'
    ],
    metrics: '600+ Active Pairs • 0% Campus Dropout Target',
    iconPath: 'M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm11 10v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75'
  },
  {
    id: 'spoken-english',
    stepNum: '05',
    shortTitle: 'English & Soft Skills',
    title: 'English Spoken & Soft Skills',
    category: 'Skill Development',
    phaseLabel: 'Phase 05 • Vernacular-to-English Fluency',
    targetAudience: 'Vernacular-Medium Students & Rural Freshers',
    timeline: 'July to December (6 Months)',
    budget: '₹1,50,000 – ₹2,00,000 / batch',
    image: '/gallery/jmi-unit/jmi-seminar-indoor-01.jpg',
    tagline: 'Bridging the language barrier so rural talent shines in lecture halls.',
    summary: '6-month communication, personality development, and English language training to overcome hesitation in urban universities.',
    narrative:
      'Rural students often possess brilliant analytical minds but hesitate to participate in English-dominated seminar rooms. This intensive 6-month bootcamp builds conversational fluency, presentation skills, digital literacy, and professional writing to unlock their full academic potential.',
    deliverables: [
      'Daily conversational mock drills, vocabulary circles, and pronunciation workshops',
      'Weekly public speaking, extempore debates, and stage confidence training',
      'Professional email drafting, CV formulation, and presentation design',
      'Classes taught by bilingual alumni and English literature scholars'
    ],
    metrics: '6-Month Cohort • 100% Interactive Drills',
    iconPath: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8m-8 4h5'
  },
  {
    id: 'financial-aid',
    stepNum: '06',
    shortTitle: 'Emergency Grants',
    title: 'Student Financial Aid & Grants',
    category: 'Financial Support',
    phaseLabel: 'Phase 06 • Student Retention & Zero-Dropout Support',
    targetAudience: 'Economically Marginalized Enrolled Students',
    timeline: 'Continuous / Need-Based',
    budget: 'Self-Sustaining Community Pool (100% Direct Delivery)',
    image: '/gallery/online-events/online-scg-google-meet-01.jpg',
    tagline: 'Ensuring no capable scholar ever drops out due to lack of money.',
    summary: 'Facilitates micro-grants for tuition fees, entrance forms, emergency hostel needs, and government scholarship applications.',
    narrative:
      "When sudden family distress, medical crises, or delayed government stipends threaten a student's degree, the ShED Emergency Student Fund steps in immediately with zero administrative delays to cover semester fees, books, or hostel deposits.",
    deliverables: [
      '100% community and alumni-backed transparent emergency micro-grants',
      'Zero administrative deduction — 100% of assistance reaches the student',
      'Hands-on assistance applying for National Scholarship Portal (NSP) & state schemes',
      'Emergency travel and medical distress grants for enrolled scholars'
    ],
    metrics: 'Zero Dropouts Policy • 100% Direct Delivery',
    iconPath: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
  },
  {
    id: 'womens-day',
    stepNum: '07',
    shortTitle: "Women's Leadership",
    title: "Women's Empowerment Assembly",
    category: 'Empowerment',
    phaseLabel: 'Phase 07 • Gender Parity & Female Leadership',
    targetAudience: 'Female Scholars, Parents & Community Leaders',
    timeline: 'March 8th (Foundation Day Annually)',
    budget: '₹25,000 – ₹50,000 / event',
    image: '/gallery/jmi-unit/jmi-book-launch-indoor-01.jpg',
    tagline: 'Normalizing higher education and leadership for rural female scholars.',
    summary: "Observed on International Women's Day, honoring female academic achievers and awarding micro-scholarships to inspire young girls.",
    narrative:
      "The ShED Forum was purposefully founded on March 8, 2018 (International Women's Day) to anchor women's education at the heart of community upliftment. Each year, prominent judicial officers, doctors, and women professors felicitate young female achievers.",
    deliverables: [
      "Annual Women's Higher Education Conclave and academic awards",
      'Special counseling for conservative parents to send daughters to universities',
      'Dedicated women-only mentorship circles across Delhi, Hyderabad & Aligarh',
      'Achieved over 38% female student representation across all 7 units'
    ],
    metrics: '38%+ Female Representation • Annual Awards',
    iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
  },
  {
    id: 'alumni-placement',
    stepNum: '08',
    shortTitle: 'Alumni & Placement',
    title: 'ShED Alumni Connect & Placements',
    category: 'Career & Placement',
    phaseLabel: 'Phase 08 • Corporate, Civil Services & Research Pathways',
    targetAudience: 'Final Year Degree Candidates, Postgraduates & Alumni',
    timeline: 'Continuous • Annual Feb–Apr Placement Drives',
    budget: 'Self-Sustaining Professional Network',
    image: '/gallery/jmi-unit/jmi-career-pathways-event-01.jpg',
    tagline: 'Guiding graduates into prestigious careers and creating lifelong mentors.',
    summary: 'Over 1,000+ alumni across India assist final-year scholars with job placements, competitive exams, and higher research.',
    narrative:
      'The journey culminates when graduates step into corporate careers, crack civil services, or clear NET-JRF for doctoral research. These alumni actively mentor the next generation, completing the virtuous cycle of community upliftment.',
    deliverables: [
      "Annual 'Career Pathways for Graduates' workshops with industry leaders",
      'Specialized study groups for UPSC, BPSC, UGC NET-JRF, and judicial services',
      'Direct referral pipelines for corporate jobs, IT roles, law chambers, and NGOs',
      'Lifelong commitment where every placed alumnus mentors new freshers'
    ],
    metrics: '1,000+ Working Alumni • Civil Services & Corporate',
    iconPath: 'M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM10 5h4v2h-4V5zm10 15H4V9h16v11z'
  }
];

export const ScholarLifecycleSection: React.FC<ScholarLifecycleSectionProps> = ({
  onOpenHelpdesk,
  showFullDetailsLink = true
}) => {
  const [activeStageId, setActiveStageId] = useState<string>('scg-centre');
  const [viewMode, setViewMode] = useState<'dossier' | 'index'>('dossier');

  const activeStage = LIFECYCLE_STAGES.find((s) => s.id === activeStageId) || LIFECYCLE_STAGES[0];
  const activeIndex = LIFECYCLE_STAGES.findIndex((s) => s.id === activeStageId);

  const handleNext = () => {
    setActiveStageId(LIFECYCLE_STAGES[(activeIndex + 1) % LIFECYCLE_STAGES.length].id);
  };

  const handlePrev = () => {
    setActiveStageId(
      LIFECYCLE_STAGES[(activeIndex - 1 + LIFECYCLE_STAGES.length) % LIFECYCLE_STAGES.length].id
    );
  };

  return (
    <section className="bg-[#F2EFE9] border-t border-[#CFC9BE]">
      <div className="editorial-shell py-14 sm:py-20 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b-2 border-[#121820]">
          <div className="space-y-2 max-w-[62ch]">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              Our 8 Educational Initiatives
            </h2>
            <p className="font-reading text-[15px] text-[#525C68] leading-relaxed">
              An unbroken pathway from village outreach in Seemanchal to free entrance coaching, campus mentorship, and alumni placements.
            </p>
          </div>

          <div className="inline-flex border border-[#CFC9BE] rounded-[2px] bg-white shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('dossier')}
              className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                viewMode === 'dossier'
                  ? 'bg-[#0050A0] text-white'
                  : 'text-[#525C68] hover:text-[#121820]'
              }`}
            >
              Stage Dossier
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                viewMode === 'index'
                  ? 'bg-[#0050A0] text-white'
                  : 'text-[#525C68] hover:text-[#121820]'
              }`}
            >
              Full Index (8)
            </button>
          </div>
        </div>

        {/* View 1: Ruled Stage Selector + Editorial Dossier */}
        {viewMode === 'dossier' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Index Rail (4 cols) */}
            <nav
              className="lg:col-span-4 divide-y divide-[#CFC9BE] border-b lg:border-b-0 border-[#CFC9BE]"
              aria-label="Initiative stages"
            >
              {LIFECYCLE_STAGES.map((stage) => {
                const isSelected = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`w-full text-left py-3.5 px-3 flex items-baseline gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#0050A0]'
                        : 'text-[#121820] hover:bg-white/60'
                    }`}
                  >
                    <span className={`text-[12px] font-bold tabular-nums shrink-0 ${isSelected ? 'text-[#D90416]' : 'text-[#525C68]'}`}>
                      {stage.stepNum}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[17px] leading-snug truncate">
                        {stage.shortTitle}
                      </div>
                      <div className="text-[11px] text-[#525C68] uppercase tracking-[0.06em] truncate">
                        {stage.category}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>

            {/* Right Editorial Dossier (8 cols) */}
            <article className="lg:col-span-8 bg-white border border-[#CFC9BE] rounded-[4px] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 bg-[#E4DFD6] overflow-hidden min-h-[220px]">
                  <img
                    src={activeStage.image}
                    alt={activeStage.title}
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/gallery/jmi-unit/jmi-scg-session-indoor-01.jpg';
                    }}
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E4DFD6]">
                      <span className="editorial-kicker editorial-kicker-blue">
                        Stage {activeStage.stepNum} of 08
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous stage"
                          className="p-1.5 border border-[#CFC9BE] rounded-[2px] hover:border-[#0050A0] hover:text-[#0050A0] cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next stage"
                          className="p-1.5 border border-[#CFC9BE] rounded-[2px] hover:border-[#0050A0] hover:text-[#0050A0] cursor-pointer"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl text-[#121820] leading-tight">
                      {activeStage.title}
                    </h3>

                    <p className="font-reading text-[15px] leading-[1.65] text-[#525C68]">
                      {activeStage.narrative}
                    </p>

                    <ul className="space-y-2 pt-1 text-[13px] text-[#121820]">
                      {activeStage.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#008830] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 editorial-dotted-top text-[12px]">
                      <div>
                        <dt className="uppercase tracking-[0.07em] text-[#525C68] font-semibold">Window</dt>
                        <dd className="text-[#121820] font-semibold mt-0.5">{activeStage.timeline}</dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-[0.07em] text-[#525C68] font-semibold">Budget</dt>
                        <dd className="text-[#121820] font-semibold mt-0.5">{activeStage.budget}</dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-[0.07em] text-[#525C68] font-semibold">Impact</dt>
                        <dd className="text-[#008830] font-semibold mt-0.5">{activeStage.metrics}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-4 border-t border-[#E4DFD6] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={onOpenHelpdesk}
                      className="px-5 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-semibold uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer"
                    >
                      Inquire for Guidance
                    </button>
                    {showFullDetailsLink && (
                      <Link
                        to="/projects"
                        className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
                      >
                        Full catalog <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* View 2: Clean Editorial Index Table */}
        {viewMode === 'index' && (
          <div className="bg-white border border-[#CFC9BE] rounded-[4px] divide-y divide-[#E4DFD6]">
            {LIFECYCLE_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-1 font-display text-xl text-[#D90416] tabular-nums">
                  {stage.stepNum}
                </div>
                <div className="md:col-span-4">
                  <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#0050A0]">
                    {stage.category}
                  </div>
                  <h3 className="font-display text-xl text-[#121820]">{stage.title}</h3>
                </div>
                <p className="md:col-span-4 text-[13px] leading-relaxed text-[#525C68]">
                  {stage.summary}
                </p>
                <div className="md:col-span-3 flex items-center md:justify-end gap-4">
                  <span className="text-[12px] font-semibold text-[#008830]">{stage.timeline}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStageId(stage.id);
                      setViewMode('dossier');
                    }}
                    className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link shrink-0 cursor-pointer"
                  >
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
