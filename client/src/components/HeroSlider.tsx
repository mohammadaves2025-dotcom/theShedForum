import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export interface HeroSlideItem {
  id: string;
  image: string;
  alt: string;
  category: string;
  headline: string;
  deck: string;
  href: string;
  linkLabel: string;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'hero-slide-1',
    image: '/images/hero/hero-1.jpg',
    alt: 'The ShED Forum - Grassroots Community Education and Learning',
    category: 'Higher Education Access',
    headline: 'Opening India’s Central Universities to Seemanchal’s First-Generation Scholars',
    deck: 'Since 2018, The ShED Forum has paired free CUET coaching with village outreach and peer mentorship across seven university campus units.',
    href: '/about',
    linkLabel: 'Read our story'
  },
  {
    id: 'hero-slide-2',
    image: '/images/hero/hero-2.jpg',
    alt: 'The ShED Forum - Rural Youth Coaching and Classroom Empowerment',
    category: 'Free CUET Preparation',
    headline: 'Structured Entrance Coaching Without Tuition Barriers',
    deck: 'At the Shershahbadi Guidance & Coaching Centre (SGC), mentors teach daily sessions, distribute printed modules, and run NTA-pattern mock tests.',
    href: '/sgc-centre',
    linkLabel: 'Explore SGC Coaching'
  },
  {
    id: 'hero-slide-3',
    image: '/images/hero/hero-3.jpg',
    alt: 'The ShED Forum - Higher Education Access and Academic Mentorship',
    category: 'Campus Mentorship',
    headline: 'From Railway Station Reception to Verified Hostel Support',
    deck: 'Active student chapters at MANUU, JMI, AMU, JNU, DU, HCU, and Patna University walk newcomers through forms, affidavits, and campus life.',
    href: '/units',
    linkLabel: 'View all 7 units'
  },
  {
    id: 'hero-slide-4',
    image: '/images/hero/hero-4.jpg',
    alt: 'The ShED Forum - First-Generation Scholars University Community',
    category: 'Women in Education',
    headline: 'Building a Community Where 38% of Enrolled Scholars Are Women',
    deck: 'Founded on International Women’s Day, our dialogue circles work directly with families across 12+ districts to widen access for daughters.',
    href: '/student-stories',
    linkLabel: 'Read scholar stories'
  }
];

interface HeroSliderProps {
  onOpenHelpdesk?: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenHelpdesk }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  const active = HERO_SLIDES[currentSlide];

  return (
    <article
      className="space-y-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Featured Story"
    >
      {/* Editorial Photograph Frame */}
      <div className="relative overflow-hidden rounded-[6px] bg-[#E4DFD6] aspect-[16/10]">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          />
        ))}
      </div>

      {/* Caption & Slide Switcher Bar */}
      <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.08em] text-[#525C68] border-b border-[#E4DFD6] pb-3">
        <span className="font-bold text-[#0050A0]">{active.category}</span>
        <div className="flex items-center gap-2">
          <span className="tabular-nums font-semibold">
            {currentSlide + 1} / {HERO_SLIDES.length}
          </span>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous featured story"
            className="p-1 border border-[#CFC9BE] rounded-[2px] hover:border-[#0050A0] hover:text-[#0050A0] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next featured story"
            className="p-1 border border-[#CFC9BE] rounded-[2px] hover:border-[#0050A0] hover:text-[#0050A0] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Lead Headline & Deck (Under the Photo — Zero Overlaid Clutter) */}
      <div className="space-y-3">
        <h1 className="font-display text-3xl sm:text-[2.25rem] lg:text-[2.5rem] leading-[1.15] text-[#121820]">
          {active.headline}
        </h1>
        <p className="font-reading text-[16px] leading-[1.65] text-[#525C68] max-w-[62ch]">
          {active.deck}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Link
            to={active.href}
            className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
          >
            {active.linkLabel} <ArrowRight className="w-4 h-4" />
          </Link>
          {onOpenHelpdesk && (
            <button
              type="button"
              onClick={onOpenHelpdesk}
              className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#008830] hover:underline editorial-link cursor-pointer"
            >
              Talk to Admission Helpdesk
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
