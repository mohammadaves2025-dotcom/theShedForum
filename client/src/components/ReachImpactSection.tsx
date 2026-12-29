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
      colorClass: 'text-[#008830]'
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

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#C9D6E6]">
          {metrics.map((metric, idx) => (
            <div
              key={metric.labelTop}
              className={`py-7 lg:py-8 flex flex-col justify-between gap-2 ${
                idx === 0 ? 'lg:pr-8' : idx === metrics.length - 1 ? 'lg:pl-8' : 'lg:px-8'
              } ${idx % 2 === 1 ? 'pl-5 sm:pl-8 lg:pl-8' : 'pr-5 sm:pr-8 lg:pr-8'}`}
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#525C68]">
                {metric.labelTop}
              </span>
              <span className={`font-display text-4xl sm:text-5xl lg:text-6xl leading-none tabular-nums ${metric.colorClass}`}>
                {metric.number}
              </span>
              <p className="text-[13px] leading-snug text-[#525C68] max-w-[26ch]">
                {metric.labelBottom}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
