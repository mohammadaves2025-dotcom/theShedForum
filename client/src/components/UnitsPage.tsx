import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ApiService } from '../services/api';
import { PageHeroBanner } from './PageHeroBanner';

export const UnitsPage: React.FC = () => {
  const [units, setUnits] = useState<any[]>([]);

  useEffect(() => {
    ApiService.getUnits().then(setUnits);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      
      {/* --- PRATHAM-STYLE TOP HERO BANNER --- */}
      <PageHeroBanner
        image="/gallery/jmi-unit/jmi-group-centenary-gate-01.jpg"
        badgeText="UNIVERSITY UNITS"
        alt="ShED Forum Campus Units"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        
        {/* Editorial Heading */}
        <div className="space-y-3 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0050A0] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
            Pan-India Student Chapters
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-heading font-semibold text-slate-900 tracking-tight leading-tight">
            Our 7 University Campus Units
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
            Active student units across India's premier central universities ensuring every admitted first-generation scholar receives peer mentorship, verified hostel guidance, and zero imposter syndrome.
          </p>
        </div>

      {/* Grid of All Units */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {units.map((unit, idx) => {
          const badgeColors = [
            "bg-[#0050A0] text-white",
            "bg-[#008830] text-white",
            "bg-[#D90416] text-white",
            "bg-[#00B0F8] text-white",
            "bg-[#0050A0] text-white",
            "bg-[#0050A0] text-white",
            "bg-[#0050A0] text-white"
          ];
          return (
            <div 
              key={unit.id} 
              className="bg-white rounded-[6px] border border-slate-200 overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-900">
                  <img 
                    src={unit.image} 
                    alt={unit.name} 
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md text-[#DCE9F7] text-xs font-black px-3 py-1 rounded-full border border-[#BFD4EC]/30">
                    Est. {unit.established}
                  </div>
                  <div className={`absolute bottom-3 left-3 ${badgeColors[idx % badgeColors.length]} text-xs font-black px-3.5 py-1 rounded-lg shadow-md uppercase tracking-wider`}>
                    {unit.code} CAMPUS
                  </div>

                  {/* Floating Official Crest Seal */}
                  <div className="absolute -bottom-5 right-5 w-14 h-14 bg-white rounded-[4px] shadow-sm border border-slate-200/90 p-2 flex items-center justify-center z-10 group-hover:scale-110 group-hover:shadow-sm transition-all">
                    <img
                      src={unit.logo || `/logos/universities/${unit.code.toLowerCase().replace(/[^a-z]/g, '')}.png`}
                      alt={`${unit.name} Logo`}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        const t = e.target as HTMLImageElement;
                        t.src = '/logos/universities/manuu.png';
                      }}
                    />
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-[#0050A0]" />
                    <span>{unit.location}</span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 group-hover:text-[#0050A0] transition-colors">
                    {unit.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-medium">
                    {unit.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-xs font-bold text-slate-800 block mb-1">Key Highlights:</span>
                    <ul className="space-y-1 text-xs text-slate-600 font-medium">
                      {unit.highlights?.slice(0, 2).map((h: string, i: number) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#008830] shrink-0 mt-0.5" />
                          <span className="truncate">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex justify-between items-center">
                <span className="text-xs font-black text-[#0050A0] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
                  {unit.studentsCount}+ Active Students
                </span>
                <Link
                  to={`/${unit.id}`}
                  className="text-xs font-black text-slate-800 hover:text-[#0050A0] flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  <span>Full Unit Page</span>
                  <ChevronRight className="w-4 h-4 text-[#0050A0]" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      </div>
    </div>
  );
};
