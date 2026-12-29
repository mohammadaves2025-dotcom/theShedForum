import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

interface AboutUsVideoSectionProps {
  youtubeUrl?: string;
  videoTitle?: string;
}

export const DEFAULT_YOUTUBE_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

export const AboutUsVideoSection: React.FC<AboutUsVideoSectionProps> = ({
  youtubeUrl = DEFAULT_YOUTUBE_URL,
  videoTitle = 'The ShED Forum — Mission & Movement'
}) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="editorial-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Balanced Documentary Video Frame */}
          <div className="lg:col-span-6">
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-[8px] bg-[#121820] aspect-[4/3] sm:aspect-[16/11] shadow-[0_14px_38px_rgba(18,24,32,0.12)]"
              aria-label={`Watch ${videoTitle} on YouTube`}
            >
              <img
                src="/images/hero/hero-2.jpg"
                alt="ShED Forum community learning and mentorship session"
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/gallery/manuu-unit/manuu-group-night-01.jpg';
                }}
              />
              <div
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background:
                    'linear-gradient(to top, rgba(12, 18, 28, 0.72) 0%, rgba(12, 18, 28, 0.18) 50%, rgba(12, 18, 28, 0.12) 100%)'
                }}
              />

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-[70px] h-[70px] rounded-full bg-white text-[#D90416] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.28)] group-hover:scale-108 group-hover:bg-[#D90416] group-hover:text-white transition-all duration-300">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </span>
              </div>

              {/* Clean Bottom Film Label */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/80">
                    Documentary Film
                  </div>
                  <div className="font-display text-lg sm:text-xl leading-snug text-white mt-0.5">
                    {videoTitle}
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] px-2.5 py-1 bg-white/15 backdrop-blur-xs rounded-[3px]">
                  Watch on YouTube
                </span>
              </div>
            </a>
          </div>

          {/* Right: Crisp, Balanced Editorial Narrative (No duplicate vision quote) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#0050A0]" aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0050A0]">
                  About Us
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] text-[#121820] leading-[1.15]">
                Opening India’s central universities to Seemanchal’s scholars
              </h2>
            </div>

            <div className="space-y-4 font-reading text-[16px] leading-[1.7] text-[#3B4654] max-w-[58ch]">
              <p>
                <strong className="font-bold text-[#121820]">The ShED Forum</strong> (Shershahbadi Educational Dialogue Forum) was founded in 2018 by first-generation scholars determined to replace hesitation with preparation, mentorship, and campus access.
              </p>
              <p>
                From remote villages across Katihar, Purnea, Araria, Kishanganj, Malda, Murshidabad, and Sahibganj to MANUU, JMI, AMU, JNU, DU, HCU, and Patna University, our volunteers support students every step of the way — completely free of cost.
              </p>
            </div>

            {/* Clean 3-Stat Key Strip (no boxes) */}
            <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#D6DCE3]">
              <div>
                <div className="font-display text-2xl sm:text-3xl text-[#0050A0] tabular-nums">2018</div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#4E5A68] mt-1">
                  Founded
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl text-[#008830] tabular-nums">7 Units</div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#4E5A68] mt-1">
                  Central Campuses
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl text-[#D90416] tabular-nums">12+</div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#4E5A68] mt-1">
                  Districts Reached
                </div>
              </div>
            </div>

            {/* Balanced Action Row */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
              >
                Read Our Story <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#121820] hover:text-[#D90416] transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Watch Film
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
