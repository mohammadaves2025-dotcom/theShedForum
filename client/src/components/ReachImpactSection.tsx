import React from 'react';

interface ReachMetric {
  labelTop: string;
  number: string;
  labelBottom: string;
  colorClass: string;
}

export const ReachImpactSection: React.FC<{ title?: string; subtitle?: string }> = ({
  title = 'Reach 2025–26',
  subtitle = 'Measured grassroots presence across Seemanchal and India’s central universities.'
}) => {
  const metrics: ReachMetric[] = [
    {
      labelTop: 'Districts Reached',
      number: '12+',
      labelBottom: 'across Bihar, West Bengal & Jharkhand',
      colorClass: 'text-[#D90416]'
    },
    {
      labelTop: 'Students Empowered',
      number: '1,000+',
      labelBottom: 'through free CUET coaching & admission guidance',
      colorClass: 'text-[#0050A0]'
    },
    {
      labelTop: 'Women Enrolled',
      number: '38%',
      labelBottom: 'through outreach drives & peer mentorship circles',
      colorClass: 'text-[#006B26]'
    },
    {
      labelTop: 'Campus Units',
      number: '7',
      labelBottom: 'active hubs at MANUU, JMI, AMU, JNU, DU, HCU & Patna',
      colorClass: 'text-[#121820]'
    }
  ];

  return (
    <section className="bg-[#EBF2FA] border-y border-[#D6DCE3]">
      <div className="editorial-shell py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto space-y-2 pb-10">
          <h2 className="font-display text-3xl sm:text-5xl text-[#121820] tracking-tight">
            {title}
          </h2>
          <p className="font-reading text-[15px] sm:text-[16px] text-[#4E5A68]">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#C9D6E6] lg:border-t-0">
          {metrics.map((metric, idx) => (
            <div
              key={metric.labelTop}
              className={`py-6 sm:py-7 lg:py-8 flex flex-col justify-between gap-1.5 sm:gap-2 ${
                idx < 2 ? 'border-b border-[#C9D6E6] lg:border-b-0' : ''
              } ${
                idx % 2 === 0 ? 'pr-4 sm:pr-6 border-r border-[#C9D6E6] lg:border-r-0' : 'pl-4 sm:pl-6'
              } ${
                idx === 0
                  ? 'lg:pl-0 lg:pr-8 lg:border-r lg:border-[#C9D6E6]'
                  : idx === metrics.length - 1
                  ? 'lg:pl-8 lg:pr-0'
                  : 'lg:px-8 lg:border-r lg:border-[#C9D6E6]'
              }`}
            >
              <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#525C68]">
                {metric.labelTop}
              </span>
              <span className={`font-display text-4xl sm:text-5xl lg:text-6xl leading-none tabular-nums ${metric.colorClass}`}>
                {metric.number}
              </span>
              <p className="text-[12px] sm:text-[13px] leading-snug text-[#525C68] max-w-[26ch]">
                {metric.labelBottom}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
