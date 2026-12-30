import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export interface HeroSlideItem {
  id: string;
  image: string;
  fallback: string;
  objectPosition: string;
  alt: string;
  headline: string;
  deck: string;
  ctaLabel: string;
  ctaHref: string;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'hero-slide-1',
    image: '/images/hero/slide-1-classroom.jpg',
    fallback: '/images/hero/edu-reading.jpg',
    objectPosition: '50% 35%',
    alt: 'Teacher guiding rural Indian students raising their hands during a classroom lesson',
    headline: 'Every student from Seemanchal deserves a seat at India’s finest universities.',
    deck: 'Since 2018, The ShED Forum has bridged rural classrooms and central universities through free CUET coaching, outreach, and mentorship.',
    ctaLabel: 'Explore Our Work',
    ctaHref: '/about'
  },
  {
    id: 'hero-slide-2',
    image: '/images/hero/slide-2-students.jpg',
    fallback: '/images/hero/edu-workshop.jpg',
    objectPosition: '50% 22%',
    alt: 'Smiling Indian school students in uniform during a learning programme',
    headline: '100% free CUET preparation, mock tests, and printed study modules.',
    deck: 'At the Shershahbadi Guidance & Coaching Centre (SGC), mentors prepare first-generation scholars with zero tuition barriers.',
    ctaLabel: 'About SGC Coaching',
    ctaHref: '/sgc-centre'
  },
  {
    id: 'hero-slide-3',
    image: '/images/hero/slide-3-campus.jpg',
    fallback: '/images/hero/edu-veranda.jpg',
    objectPosition: '50% 40%',
    alt: 'Jamia Millia Islamia university campus building and lawns in New Delhi',
    headline: 'Seven university campus units guiding newcomers from gate to graduation.',
    deck: 'Active student chapters at MANUU, JMI, AMU, JNU, DU, HCU, and Patna University provide reception, forms, and hostel guidance.',
    ctaLabel: 'View 7 Campus Units',
    ctaHref: '/units'
  },
  {
    id: 'hero-slide-4',
    image: '/images/hero/slide-4-girls.jpg',
    fallback: '/images/hero/slide-1-classroom.jpg',
    objectPosition: '50% 28%',
    alt: 'Three smiling Indian schoolgirls walking together to school with a bicycle and schoolbags',
    headline: 'Widening higher education access with 38% women enrolled.',
    deck: 'Founded on International Women’s Day, our family dialogue drives encourage daughters across 12+ districts to pursue higher education.',
    ctaLabel: 'Read Scholar Stories',
    ctaHref: '/student-stories'
  }
];

interface HeroSliderProps {
  onOpenHelpdesk?: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenHelpdesk }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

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

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (delta > 50) nextSlide();
    if (delta < -50) prevSlide();
    touchStartX.current = null;
  };

  const active = HERO_SLIDES[currentSlide];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#121820] group select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Featured photographs and mission highlights"
    >
      <div className="relative w-full min-h-[460px] h-[72svh] sm:h-[540px] lg:h-[620px] xl:h-[660px] max-h-[700px]">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            onError={(e) => {
              (e.target as HTMLImageElement).src = slide.fallback;
            }}
            style={{ objectPosition: slide.objectPosition }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-out ${
              idx === currentSlide ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
            }`}
          />
        ))}

        {/* Clean dark gradient scrim for crisp readable typography */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(12, 18, 28, 0.88) 0%, rgba(12, 18, 28, 0.42) 48%, rgba(12, 18, 28, 0.14) 100%)'
          }}
        />

        {/* Foreground Mission Copy aligned to 1280px grid */}
        <div className="absolute inset-x-0 bottom-0 z-20 pb-10 sm:pb-16 lg:pb-20">
          <div className="editorial-shell">
            <div className="max-w-2xl space-y-3 sm:space-y-5">
              <h1 className="font-display text-[1.85rem] sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-white">
                {active.headline}
              </h1>
              <p className="font-reading text-[14px] sm:text-[18px] leading-[1.55] sm:leading-[1.6] text-[#E6EBF2] max-w-[58ch] line-clamp-3 sm:line-clamp-none">
                {active.deck}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <Link
                  to={active.ctaHref}
                  className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
                >
                  {active.ctaLabel} <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </Link>
                {onOpenHelpdesk && (
                  <button
                    type="button"
                    onClick={onOpenHelpdesk}
                    className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 border border-white/75 text-white hover:bg-white hover:text-[#121820] text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors cursor-pointer"
                  >
                    Free Helpdesk
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Arrow Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#121820]/45 hover:bg-[#121820]/80 text-white items-center justify-center transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#121820]/45 hover:bg-[#121820]/80 text-white items-center justify-center transition-opacity opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom-Right Pagination Controls */}
        <div className="absolute bottom-5 sm:bottom-8 right-6 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === currentSlide
                  ? 'w-7 bg-white'
                  : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
