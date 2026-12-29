import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface JourneyMilestone {
  id: string;
  year: string;
  phaseTitle: string;
  summary: string;
  details: string[];
  accent: 'red' | 'blue' | 'green';
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'milestone-2018',
    year: '2018',
    phaseTitle: 'The Initial Spark & Founding at MANUU',
    summary:
      'Founded intentionally on March 8th (International Women’s Day) at Maulana Azad National Urdu University in Hyderabad by first-generation Shershahbadi scholars.',
    details: [
      'Placed female higher education at the center of the movement.',
      'Established the peer covenant: every admitted scholar guides the next cohort.'
    ],
    accent: 'red'
  },
  {
    id: 'milestone-2019-2020',
    year: '2019–20',
    phaseTitle: 'Grassroots Seemanchal Ground Outreach',
    summary:
      'Scholars returned to home villages during breaks to counsel families and dispel hesitation around metropolitan university education.',
    details: [
      'Village assemblies across Katihar, Purnea, Araria, Kishanganj, Malda, Murshidabad, and Sahibganj.',
      'Direct parent dialogue regarding daughters pursuing higher education.'
    ],
    accent: 'blue'
  },
  {
    id: 'milestone-2021',
    year: '2021',
    phaseTitle: 'SCG Centre & Jamia Millia Islamia Expansion',
    summary:
      'Formal launch of the JMI Unit in New Delhi and the Shershahbadi Guidance & Coaching Centre for 100% free entrance preparation.',
    details: [
      'Daily coaching, printed study modules, and NTA-pattern mock tests.',
      '450+ successful central university admissions supported.'
    ],
    accent: 'green'
  },
  {
    id: 'milestone-2022',
    year: '2022',
    phaseTitle: 'AMU Aligarh Unit & Soft Skills Revolution',
    summary:
      'Expansion to Aligarh Muslim University alongside an intensive Spoken English & Soft Skills Bootcamp for vernacular-medium students.',
    details: [
      '220+ active scholars on campus.',
      'Weekly debate circles, public speaking, and digital literacy sessions.'
    ],
    accent: 'blue'
  },
  {
    id: 'milestone-2023',
    year: '2023',
    phaseTitle: 'Nationwide Central University Footprint',
    summary:
      'Expanded to JNU, Delhi University, University of Hyderabad, and Patna University with seasonal admission desks and verified hostel aid.',
    details: [
      'On-campus helpdesks for preference filling, cut-offs, and affidavits.',
      'Peer adoption connecting newcomers with senior fellows.'
    ],
    accent: 'green'
  },
  {
    id: 'milestone-2024-2025',
    year: '2024–25',
    phaseTitle: '1,000+ Alumni Network & Placement Cell',
    summary:
      'Alumni surpassed 1,000+ professionals in civil services, academia, judiciary, banking, and industry, launching the Central Placement Cell.',
    details: [
      'Internship pipelines, UPSC/BPSC mentoring, and NET-JRF guidance.',
      'Emergency student grants preventing dropouts from financial hardship.'
    ],
    accent: 'blue'
  },
  {
    id: 'milestone-2026',
    year: '2026+',
    phaseTitle: 'Sustainable Community Transformation',
    summary:
      'Achieving 38%+ female higher education representation and building permanent learning libraries and digital coaching hubs across Seemanchal.',
    details: [
      'Community learning hubs for rural households.',
      'Intergenerational mentorship led by alumni and scholars.'
    ],
    accent: 'red'
  }
];

const accentColor = {
  red: 'text-[#D90416]',
  blue: 'text-[#0050A0]',
  green: 'text-[#008830]'
};

interface OurJourneyTimelineProps {
  showHeaderTitle?: boolean;
}

export const OurJourneyTimeline: React.FC<OurJourneyTimelineProps> = ({ showHeaderTitle = true }) => {
  return (
    <section className="bg-[#F9F8F5] border-t border-[#CFC9BE]">
      <div className="editorial-shell py-14 sm:py-20 space-y-10">
        {showHeaderTitle && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b-2 border-[#121820]">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
                Our Journey
              </h2>
              <p className="font-reading text-[15px] text-[#525C68] mt-1.5 max-w-[60ch]">
                How a circle of scholars at MANUU grew into a seven-university network across India.
              </p>
            </div>
            <Link
              to="/about"
              className="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              Full founding story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <ol className="divide-y divide-[#CFC9BE]">
          {JOURNEY_MILESTONES.map((m) => (
            <li
              key={m.id}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className={`md:col-span-2 font-display text-3xl sm:text-4xl leading-none tabular-nums ${accentColor[m.accent]}`}>
                {m.year}
              </div>
              <div className="md:col-span-5 space-y-2">
                <h3 className="font-display text-xl sm:text-2xl text-[#121820] leading-snug">
                  {m.phaseTitle}
                </h3>
                <p className="font-reading text-[15px] leading-relaxed text-[#525C68] max-w-[58ch]">
                  {m.summary}
                </p>
              </div>
              <ul className="md:col-span-5 space-y-2 text-[13px] leading-relaxed text-[#121820] md:pt-1">
                {m.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0050A0] shrink-0" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
