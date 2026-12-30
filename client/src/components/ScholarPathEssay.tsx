import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MobileSnapStrip } from './MobileSnapStrip';

interface EssayStep {
  step: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  href: string;
}

const ESSAY_STEPS: EssayStep[] = [
  {
    step: '01',
    label: 'Origin',
    title: 'Village Assembly',
    caption: 'Volunteers meet families across Seemanchal to share university pathways and ease doubts.',
    image: '/images/hero/edu-reading.jpg',
    href: '/projects'
  },
  {
    step: '02',
    label: 'Preparation',
    title: 'Free CUET Coaching',
    caption: 'Structured classes, printed modules, and mock tests at the SGC Centre — zero tuition fees.',
    image: '/images/hero/edu-workshop.jpg',
    href: '/sgc-centre'
  },
  {
    step: '03',
    label: 'Arrival',
    title: 'Campus Gate Helpdesk',
    caption: 'Senior fellows guide freshers through forms, verification, and verified hostel options.',
    image: '/images/hero/slide-3-campus.jpg',
    href: '/units'
  },
  {
    step: '04',
    label: 'Belonging',
    title: 'Peer Mentorship',
    caption: 'Weekend circles and spoken English sessions help first-generation scholars thrive.',
    image: '/gallery/manuu-unit/manuu-group-night-01.jpg',
    href: '/centre'
  },
  {
    step: '05',
    label: 'Forward',
    title: 'Alumni & Next Cohort',
    caption: 'Graduates return as mentors so every incoming student finds the door already open.',
    image: '/images/hero/slide-4-girls.jpg',
    href: '/student-stories'
  }
];

export const ScholarPathEssay: React.FC = () => {
  return (
    <section className="py-14 sm:py-22 bg-[#F4F6F9] border-t border-[#D6DCE3]">
      <div className="editorial-shell space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#008830]" aria-hidden="true" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#008830]">
                A Scholar’s Journey
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl text-[#121820] leading-[1.12]">
              From Village Classroom to University Seminar
            </h2>
          </div>
          <Link
            to="/projects"
            className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
          >
            All 8 Initiatives <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop: 5-Column Editorial Photo Essay */}
        <div className="hidden lg:grid grid-cols-5 gap-5 relative">
          {ESSAY_STEPS.map((item) => (
            <Link
              key={item.step}
              to={item.href}
              className="group flex flex-col gap-3.5"
            >
              <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.08em]">
                <span className="text-[#D90416] tabular-nums">{item.step}</span>
                <span className="flex-1 h-[1px] bg-[#C5CED8]" aria-hidden="true" />
                <span className="text-[#4E5A68]">{item.label}</span>
              </div>
              <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="font-reading text-[13px] leading-relaxed text-[#4E5A68]">
                  {item.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile & Tablet: Peeking Photo Essay Swipe Strip */}
        <div className="lg:hidden">
          <MobileSnapStrip ariaLabel="A Scholar's Journey" itemClassName="w-[78vw] max-w-[290px]">
            {ESSAY_STEPS.map((item) => (
              <Link key={item.step} to={item.href} className="block space-y-3">
                <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.08em]">
                  <span className="text-[#D90416] tabular-nums">{item.step}</span>
                  <span className="flex-1 h-[1px] bg-[#C5CED8]" aria-hidden="true" />
                  <span className="text-[#4E5A68]">{item.label}</span>
                </div>
                <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/3]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-xl text-[#121820]">{item.title}</h3>
                  <p className="font-reading text-[13.5px] leading-relaxed text-[#4E5A68]">
                    {item.caption}
                  </p>
                </div>
              </Link>
            ))}
          </MobileSnapStrip>
        </div>
      </div>
    </section>
  );
};
