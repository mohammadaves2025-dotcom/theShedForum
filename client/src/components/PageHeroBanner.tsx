import React from 'react';

interface PageHeroBannerProps {
  image: string;
  badgeText: string;
  alt?: string;
  className?: string;
}

export const PageHeroBanner: React.FC<PageHeroBannerProps> = ({
  image,
  badgeText,
  alt,
  className = ''
}) => {
  return (
    <div className={`relative w-full h-[240px] sm:h-[340px] lg:h-[400px] overflow-hidden bg-[#121820] border-b border-[#CFC9BE] ${className}`}>
      <img
        src={image}
        alt={alt || badgeText}
        className="w-full h-full object-cover object-center opacity-85"
      />
      <div className="absolute inset-0 bg-[#121820]/45 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 pb-6 sm:pb-10">
        <div className="editorial-shell">
          <div className="inline-block bg-white px-5 sm:px-7 py-2.5 sm:py-3.5 border-t-[3px] border-[#0050A0]">
            <h1 className="font-display text-xl sm:text-3xl lg:text-4xl text-[#121820] leading-tight">
              {badgeText}
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};
