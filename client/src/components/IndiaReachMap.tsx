import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import indiaMap from '@svg-maps/india';

interface UnitNode {
  id: string;
  code: string;
  name: string;
  city: string;
  stateId: string;
  established: string;
  students: string;
  x: number;
  y: number;
  labelOffsetX: number;
  labelOffsetY: number;
  textAnchor?: 'start' | 'end' | 'middle';
  color: string;
  summary: string;
}

// Exact Seemanchal border position on @svg-maps/india (viewBox 0 0 612 696)
const ORIGIN = { x: 416, y: 266, label: 'Seemanchal' };
const ORIGIN_STATES = new Set(['br', 'wb', 'jh']);

const UNIT_NODES: UnitNode[] = [
  {
    id: 'patna-unit',
    code: 'PU',
    name: 'Patna University Unit',
    city: 'Patna, Bihar',
    stateId: 'br',
    established: '2026',
    students: '12+',
    x: 370,
    y: 274,
    labelOffsetX: -12,
    labelOffsetY: 22,
    textAnchor: 'end',
    color: '#0050A0',
    summary: 'Our newest campus chapter supporting undergraduate and postgraduate scholars in Bihar’s capital.'
  },
  {
    id: 'amu-unit',
    code: 'AMU',
    name: 'AMU Unit',
    city: 'Aligarh, UP',
    stateId: 'up',
    established: '2022',
    students: '220+',
    x: 206,
    y: 228,
    labelOffsetX: 12,
    labelOffsetY: 16,
    textAnchor: 'start',
    color: '#008830',
    summary: 'Our largest campus community with 220+ scholars, spoken English circles, and active hostel mentoring.'
  },
  {
    id: 'jmi-unit',
    code: 'JMI',
    name: 'Jamia Millia Islamia Unit',
    city: 'New Delhi',
    stateId: 'dl',
    established: '2021',
    students: '170+',
    x: 192,
    y: 213,
    labelOffsetX: 14,
    labelOffsetY: -6,
    textAnchor: 'start',
    color: '#0050A0',
    summary: 'Anchor unit in New Delhi running admission helpdesks, SGC coaching support, and peer adoption.'
  },
  {
    id: 'jnu-unit',
    code: 'JNU',
    name: 'JNU Unit',
    city: 'New Delhi',
    stateId: 'dl',
    established: '2022',
    students: '25+',
    x: 179,
    y: 216,
    labelOffsetX: -14,
    labelOffsetY: 10,
    textAnchor: 'end',
    color: '#008830',
    summary: 'Research-focused mentorship guiding postgraduate and doctoral applicants across humanities and sciences.'
  },
  {
    id: 'du-unit',
    code: 'DU',
    name: 'Delhi University Unit',
    city: 'New Delhi',
    stateId: 'dl',
    established: '2023',
    students: '15+',
    x: 186,
    y: 201,
    labelOffsetX: 0,
    labelOffsetY: -14,
    textAnchor: 'middle',
    color: '#0050A0',
    summary: 'Assists rural applicants navigating CUET preference filling, cut-offs, and Delhi college hostels.'
  },
  {
    id: 'manuu-unit',
    code: 'MANUU',
    name: 'MANUU Unit',
    city: 'Hyderabad, Telangana',
    stateId: 'tg',
    established: '2018',
    students: '200+',
    x: 226,
    y: 454,
    labelOffsetX: -14,
    labelOffsetY: 12,
    textAnchor: 'end',
    color: '#D90416',
    summary: 'Where The ShED Forum began on March 8, 2018 — our founding unit connecting scholars nationwide.'
  },
  {
    id: 'hcu-unit',
    code: 'HCU',
    name: 'University of Hyderabad Unit',
    city: 'Hyderabad, Telangana',
    stateId: 'tg',
    established: '2019',
    students: '15+',
    x: 244,
    y: 462,
    labelOffsetX: 14,
    labelOffsetY: 14,
    textAnchor: 'start',
    color: '#008830',
    summary: 'Supports students pursuing sciences, social sciences, and integrated master’s programs in Hyderabad.'
  }
];

const CAMPUS_STATES = new Set(UNIT_NODES.map((u) => u.stateId));

function makeArcPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const curve = Math.min(dist * 0.22, 65);
  const cx = mx - (dy / (dist || 1)) * curve * 0.3;
  const cy = my + (dx / (dist || 1)) * curve * 0.3 - curve * 0.4;
  return `M${x1},${y1} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2},${y2}`;
}

export const IndiaReachMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('manuu-unit');
  const active = UNIT_NODES.find((u) => u.id === selectedId) || UNIT_NODES[0];

  const getStateFill = (stateId: string) => {
    if (stateId === active.stateId) return '#CFE0F5';
    if (CAMPUS_STATES.has(stateId)) return '#EBF2FA';
    if (ORIGIN_STATES.has(stateId)) return '#FCECED';
    return '#FFFFFF';
  };

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-[#D6DCE3]">
      <div className="editorial-shell space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="font-display text-3xl sm:text-5xl text-[#121820] leading-[1.12]">
            From Seemanchal to 7 Central Universities
          </h2>
          <p className="font-reading text-[15.5px] text-[#4E5A68] leading-relaxed">
            Select any campus unit on the map or list below to see how students from 12+ home districts stay connected across India.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Authentic SVG Map of India (@svg-maps/india) */}
          <div className="lg:col-span-6 bg-[#F4F6F9] border border-[#D6DCE3] rounded-[6px] p-4 sm:p-6">
            <svg
              viewBox={indiaMap.viewBox}
              className="w-full max-w-[440px] mx-auto h-auto select-none"
              role="img"
              aria-label="Official map of India showing Seemanchal connected to 7 university campus units"
            >
              {/* All 36 Accurate Indian States & UTs */}
              <g>
                {indiaMap.locations.map((loc) => (
                  <path
                    key={loc.id}
                    d={loc.path}
                    fill={getStateFill(loc.id)}
                    stroke="#B6C2CF"
                    strokeWidth={loc.id === active.stateId ? '1.3' : '0.8'}
                    strokeLinejoin="round"
                    className="transition-colors duration-300"
                  >
                    <title>{loc.name}</title>
                  </path>
                ))}
              </g>

              {/* Curved Connecting Arcs from Seemanchal to each unit */}
              {UNIT_NODES.map((node) => {
                const isSelected = node.id === active.id;
                return (
                  <path
                    key={`arc-${node.id}`}
                    d={makeArcPath(ORIGIN.x, ORIGIN.y, node.x, node.y)}
                    fill="none"
                    stroke={isSelected ? node.color : '#8AA0B8'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    strokeDasharray={isSelected ? 'none' : '5 5'}
                    opacity={isSelected ? 1 : 0.65}
                    className="transition-all duration-300 pointer-events-none"
                  />
                );
              })}

              {/* Origin Region Marker: Seemanchal */}
              <g className="pointer-events-none">
                <circle cx={ORIGIN.x} cy={ORIGIN.y} r="16" fill="#D90416" opacity="0.16" />
                <circle cx={ORIGIN.x} cy={ORIGIN.y} r="7.5" fill="#D90416" stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  x={ORIGIN.x + 12}
                  y={ORIGIN.y + 4}
                  fontSize="14"
                  fontWeight="700"
                  fill="#B20312"
                  fontFamily="Archivo, Arial, sans-serif"
                  paintOrder="stroke"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                >
                  {ORIGIN.label}
                </text>
              </g>

              {/* 7 Campus Unit Markers */}
              {UNIT_NODES.map((node) => {
                const isSelected = node.id === active.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.name} in ${node.city}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle cx={node.x} cy={node.y} r="16" fill={node.color} opacity="0.2" />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 8.5 : 5.5}
                      fill={isSelected ? node.color : '#FFFFFF'}
                      stroke={node.color}
                      strokeWidth="2.5"
                      className="transition-all duration-200"
                    />
                    <text
                      x={node.x + node.labelOffsetX}
                      y={node.y + node.labelOffsetY}
                      textAnchor={node.textAnchor || 'start'}
                      fontSize={isSelected ? '15' : '12.5'}
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#121820' : '#3B4654'}
                      fontFamily="Archivo, Arial, sans-serif"
                      paintOrder="stroke"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                    >
                      {node.code}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 pt-3 border-t border-[#D6DCE3] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] text-[#4E5A68]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D90416]" /> Origin: Seemanchal (12+ Districts)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-[#0050A0] bg-white" /> 7 Campus Units
              </span>
            </div>
          </div>

          {/* Interactive Unit Selector & Detail Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              {UNIT_NODES.map((node) => {
                const isSelected = node.id === active.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`px-3.5 py-2 text-[12px] font-bold uppercase tracking-[0.05em] rounded-[3px] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0050A0] text-white border-[#0050A0]'
                        : 'bg-white text-[#3B4654] border-[#C5CED8] hover:border-[#0050A0] hover:text-[#0050A0]'
                    }`}
                  >
                    {node.code}
                  </button>
                );
              })}
            </div>

            <div className="border-t-2 border-[#121820] pt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#4E5A68]">
                  <MapPin className="w-4 h-4 text-[#0050A0]" />
                  {active.city}
                </span>
                <span className="font-bold text-[#006B26] uppercase tracking-[0.06em] tabular-nums">
                  Est. {active.established} • {active.students} Scholars
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#121820] leading-tight">
                {active.name}
              </h3>

              <p className="font-reading text-[15.5px] leading-[1.7] text-[#4E5A68] max-w-[56ch]">
                {active.summary}
              </p>

              <div className="pt-2">
                <Link
                  to={`/${active.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
                >
                  Explore {active.code} Unit <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
