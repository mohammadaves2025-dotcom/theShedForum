import React from 'react';

interface PageHeroBannerProps {
  image: string;
  badgeText: string;
  alt?: string;
  subtitle?: string;
  className?: string;
}

export const PageHeroBanner: React.FC<PageHeroBannerProps> = ({
  image,
  badgeText,
  alt,
  subtitle,
  className = ''
}) => {
  return (
    <section
      className={`relative w-full h-[260px] sm:h-[340px] lg:h-[400px] overflow-hidden bg-[#121820] ${className}`}
    >
      <img
        src={image}
        alt={alt || badgeText}
        className="w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(12, 18, 28, 0.84) 0%, rgba(12, 18, 28, 0.42) 55%, rgba(12, 18, 28, 0.18) 100%)'
        }}
      />
      <div className="absolute inset-x-0 bottom-0 pb-8 sm:pb-12">
        <div className="editorial-shell space-y-2.5">
          <div className="flex items-center gap-2.5" aria-hidden="true">
            <span className="w-8 h-[3px] bg-[#D90416]" />
            <span className="w-8 h-[3px] bg-[#00B0F8]" />
            <span className="w-8 h-[3px] bg-[#008830]" />
          </div>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] text-white leading-[1.1] tracking-tight">
            {badgeText}
          </h1>
          {subtitle && (
            <p className="font-reading text-[15px] sm:text-[17px] text-[#E6EBF2] max-w-[60ch] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
