import React from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowRight, FileText, Image as ImageIcon, Mail } from 'lucide-react';
import { PageHeroBanner } from './PageHeroBanner';

const pressReleasesList = [
  {
    date: 'March 8, 2026',
    title: "ShED Forum Celebrates Annual Foundation Day on International Women's Day",
    summary:
      'Over 400 scholars and academicians gathered to celebrate female educational breakthroughs in the Shershahbadi community across premier central universities.',
    details:
      'The 8th Foundation Day convention emphasized the transformative impact of the 38% female enrollment milestone in central universities. Patrons praised grassroots volunteer cells in Katihar, Kishanganj, and Malda for active family counseling.',
    link: '/publications',
    tag: 'Foundation Day'
  },
  {
    date: 'January 15, 2026',
    title: 'ShED Forum Launches Free CUET Entrance Coaching Batch 2026–27',
    summary:
      'Registration opened for rural high school graduates targeting Jamia, AMU, MANUU, JNU, DU, HCU, and Patna University under the SCG initiative.',
    details:
      'SCG Centre announced comprehensive online live classes covering General Test (Section III), English verbal ability, and domain social sciences. Study materials and mock tests are provided at zero cost.',
    link: '/sgc-centre',
    tag: 'CUET 2026'
  },
  {
    date: 'November 28, 2025',
    title: 'ShED Forum Establishes 7th Campus Unit at Patna University',
    summary:
      "Expanding state capital representation with an on-ground helpdesk and student mentoring cell in Bihar's oldest university.",
    details:
      "The Patna Unit serves as an essential academic bridge for students from Seemanchal pursuing undergraduate and postgraduate degrees in Bihar's capital.",
    link: '/units',
    tag: 'Expansion'
  }
];

export const MediaCornerPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/timeline-bg.jpg"
        badgeText="Media Corner"
        subtitle="Official press announcements, media kits, and downloadable publications."
        alt="ShED Forum Media Hub"
      />

      {/* Brand Assets Band */}
      <section className="py-14 sm:py-20 bg-[#F4F6F9] border-b border-[#D6DCE3]">
        <div className="editorial-shell space-y-10">
          <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
            Official Media Assets
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-[6px] border border-[#D6DCE3] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <FileText className="w-7 h-7 text-[#0050A0]" />
                <h3 className="font-display text-xl text-[#121820]">Official Profile Booklet</h3>
                <p className="font-reading text-[14.5px] text-[#4E5A68]">
                  Complete 9-page organizational profile PDF for partners, educators, and journalists.
                </p>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
              >
                <Download className="w-4 h-4" /> Download PDF
              </Link>
            </div>

            <div className="bg-white p-7 rounded-[6px] border border-[#D6DCE3] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <ImageIcon className="w-7 h-7 text-[#008830]" />
                <h3 className="font-display text-xl text-[#121820]">High-Resolution Logo</h3>
                <p className="font-reading text-[14.5px] text-[#4E5A68]">
                  Official emblem and wordmark PNG suitable for print and digital coverage.
                </p>
              </div>
              <a
                href="/logo.png"
                download
                className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#008830] hover:underline editorial-link"
              >
                <Download className="w-4 h-4" /> Download Logo PNG
              </a>
            </div>

            <div className="bg-white p-7 rounded-[6px] border border-[#D6DCE3] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <Mail className="w-7 h-7 text-[#D90416]" />
                <h3 className="font-display text-xl text-[#121820]">Central Media Desk</h3>
                <p className="font-reading text-[14.5px] text-[#4E5A68]">
                  Direct interview requests, fact-checks, and publication inquiries to our desk.
                </p>
              </div>
              <a
                href="mailto:theshedforum@gmail.com"
                className="text-[13px] font-semibold text-[#D90416] hover:underline editorial-link break-all"
              >
                theshedforum@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Press Releases List */}
      <section className="py-14 sm:py-20">
        <div className="editorial-shell space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#D6DCE3]">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              Recent Press Releases
            </h2>
            <Link
              to="/press-release"
              className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#D6DCE3]">
            {pressReleasesList.map((pr) => (
              <article key={pr.title} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
                <div className="lg:col-span-3 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0050A0]">
                    {pr.tag}
                  </div>
                  <div className="text-[13px] text-[#4E5A68] tabular-nums">{pr.date}</div>
                </div>
                <div className="lg:col-span-9 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#121820] leading-snug">
                    {pr.title}
                  </h3>
                  <p className="font-reading text-[15.5px] leading-[1.7] text-[#4E5A68] max-w-[68ch]">
                    {pr.summary}
                  </p>
                  <Link
                    to={pr.link}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link pt-1"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const PressReleasePage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/story-header.jpg"
        badgeText="Press Releases"
        subtitle="Official statements and milestone announcements from the Governing Body."
        alt="ShED Forum Official Statements"
      />

      <section className="py-14 sm:py-20">
        <div className="editorial-shell space-y-10">
          <div className="divide-y divide-[#D6DCE3] border-b border-[#D6DCE3]">
            {pressReleasesList.map((pr) => (
              <article key={pr.title} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-3 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#D90416]">
                    {pr.tag}
                  </div>
                  <div className="text-[13px] font-medium text-[#4E5A68] tabular-nums">{pr.date}</div>
                </div>
                <div className="lg:col-span-9 space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl text-[#121820] leading-snug">
                    {pr.title}
                  </h2>
                  <p className="font-reading text-[16px] leading-[1.7] text-[#121820] max-w-[68ch]">
                    {pr.summary}
                  </p>
                  <p className="font-reading text-[15px] leading-[1.7] text-[#4E5A68] max-w-[68ch]">
                    {pr.details}
                  </p>
                  <Link
                    to={pr.link}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline editorial-link pt-2"
                  >
                    Related Page <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
