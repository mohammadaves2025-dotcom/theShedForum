import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { ApiService } from '../services/api';
import { PageHeroBanner } from './PageHeroBanner';

export const UnitsPage: React.FC = () => {
  const [units, setUnits] = useState<any[]>([]);

  useEffect(() => {
    ApiService.getUnits().then(setUnits);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/hero/slide-3-campus.jpg"
        badgeText="University Units"
        subtitle="Seven active campus chapters guiding first-generation scholars from gate to graduation."
        alt="ShED Forum Campus Units"
      />

      {/* Intro */}
      <section className="py-14 sm:py-16 border-b border-[#D6DCE3]">
        <div className="editorial-shell max-w-3xl mx-auto text-center space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
            A pan-India peer network across central universities
          </h2>
          <p className="font-reading text-[16px] leading-[1.7] text-[#4E5A68]">
            From Delhi to Hyderabad and Patna, every unit hosts seasonal admission helpdesks, verifies safe hostel accommodation, and pairs incoming freshers with senior scholars.
          </p>
        </div>
      </section>

      {/* Alternating Photo-Forward Directory / Pratham Rhythm */}
      <section className="py-14 sm:py-20">
        <div className="editorial-shell space-y-16 sm:space-y-20">
          {units.map((unit, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <article
                key={unit.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-14 sm:pb-16 border-b border-[#E8ECF0] last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Link
                    to={`/${unit.id}`}
                    className="block overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/10] group"
                  >
                    <img
                      src={unit.image}
                      alt={unit.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </Link>
                </div>

                <div className={`lg:col-span-6 space-y-4 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3">
                    <img
                      src={unit.logo || `/logos/universities/${unit.code.toLowerCase().replace(/[^a-z]/g, '')}.png`}
                      alt={`${unit.name} crest`}
                      className="w-11 h-11 object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/logos/universities/manuu.png';
                      }}
                    />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#008830]">
                        {unit.code} • Est. {unit.established}
                      </div>
                      <div className="text-[13px] text-[#4E5A68] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#0050A0]" />
                        {unit.location}
                      </div>
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-[#121820] leading-tight">
                    {unit.name}
                  </h3>

                  <p className="font-reading text-[15.5px] leading-[1.7] text-[#4E5A68] max-w-[56ch]">
                    {unit.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <span className="text-[13px] font-bold text-[#008830] tabular-nums">
                      {unit.studentsCount}+ Active Scholars
                    </span>
                    <Link
                      to={`/${unit.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
                    >
                      Explore Unit <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
