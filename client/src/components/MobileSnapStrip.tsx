import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MobileSnapStripProps {
  children: React.ReactNode[];
  itemClassName?: string;
  ariaLabel: string;
}

export const MobileSnapStrip: React.FC<MobileSnapStripProps> = ({
  children,
  itemClassName = 'w-[82vw] max-w-[320px]',
  ariaLabel
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = children.length;

  const updateActive = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const card = el.firstElementChild as HTMLElement;
    const step = card.offsetWidth + 16; // gap-4 = 16px
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(idx, count - 1)));
  }, [count]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateActive, { passive: true });
    return () => el.removeEventListener('scroll', updateActive);
  }, [updateActive]);

  const scrollTo = (idx: number) => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const card = el.firstElementChild as HTMLElement;
    const clamped = Math.max(0, Math.min(idx, count - 1));
    el.scrollTo({ left: clamped * (card.offsetWidth + 16), behavior: 'smooth' });
  };

  return (
    <div className="space-y-4" aria-label={ariaLabel}>
      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-6 px-6 pb-1"
      >
        {children.map((child, idx) => (
          <div key={idx} className={`shrink-0 snap-start ${itemClassName}`}>
            {child}
          </div>
        ))}
      </div>

      {/* Subtle Controls & Progress Dots */}
      {count > 1 && (
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            {children.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollTo(idx)}
                aria-label={`Go to item ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-6 bg-[#0050A0]' : 'w-1.5 bg-[#C5CED8]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous"
              className="w-8 h-8 rounded-full border border-[#C5CED8] bg-white text-[#121820] flex items-center justify-center disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo(activeIndex + 1)}
              disabled={activeIndex === count - 1}
              aria-label="Next"
              className="w-8 h-8 rounded-full border border-[#C5CED8] bg-white text-[#121820] flex items-center justify-center disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
