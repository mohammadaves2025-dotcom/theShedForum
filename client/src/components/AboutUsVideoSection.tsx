import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, ArrowUpRight } from 'lucide-react';

interface AboutUsVideoSectionProps {
  youtubeUrl?: string;
  videoTitle?: string;
}

export const DEFAULT_YOUTUBE_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

export const AboutUsVideoSection: React.FC<AboutUsVideoSectionProps> = ({
  youtubeUrl = DEFAULT_YOUTUBE_URL,
  videoTitle = 'The ShED Forum — Mission, Vision & Community Movement'
}) => {
  return (
    <section className="editorial-shell py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Editorial Documentary Frame */}
        <div className="lg:col-span-7">
          <figure>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-[6px] bg-[#121820] aspect-[16/9]"
              aria-label={`Watch ${videoTitle} on YouTube`}
            >
              <img
                src="/gallery/jmi-unit/jmi-seminar-indoor-01.jpg"
                alt="ShED Forum community gathering and educational dialogue"
                className="w-full h-full object-cover object-center opacity-90 group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/gallery/manuu-unit/manuu-outdoor-audience-day-01.jpg';
                }}
              />
              <div className="absolute inset-0 bg-[#121820]/30 group-hover:bg-[#121820]/20 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-[#D90416] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </span>
              </div>
            </a>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#525C68] border-b border-[#E4DFD6] pb-3">
              <span>{videoTitle}</span>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0050A0] hover:underline editorial-link inline-flex items-center gap-1"
              >
                Watch on YouTube <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </figcaption>
          </figure>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl text-[#121820] leading-[1.15]">
            A grassroots movement built to widen the university gate
          </h2>

          <p className="font-reading text-[16px] leading-[1.7] text-[#121820] max-w-[65ch]">
            <strong className="font-bold text-[#0050A0]">The ShED Forum</strong> (Shershahbadi Educational Dialogue Forum) was founded in 2018 by first-generation scholars to connect rural Seemanchal youth to India’s premier central universities.
          </p>

          <p className="font-reading text-[15px] leading-[1.75] text-[#525C68] max-w-[65ch]">
            From villages across Katihar, Purnea, Araria, Kishanganj, Malda, Murshidabad, and Sahibganj to the campuses of MANUU, JMI, AMU, JNU, DU, HCU, and Patna University, our work replaces hesitation with preparation, mentorship, and verified campus support.
          </p>

          <blockquote className="pt-5 editorial-dotted-top space-y-1.5">
            <p className="font-reading italic text-[17px] leading-[1.55] text-[#121820]">
              “Every household in the Shershahbadi community should have access to higher education and the opportunities it creates.”
            </p>
            <footer className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#008830]">
              Founding Principle — Est. March 8, 2018
            </footer>
          </blockquote>

          <div className="pt-2">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:text-[#003B78] hover:underline editorial-link"
            >
              Read our founding story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
