import React from 'react';
import { Download, FileText } from 'lucide-react';
import { PageHeroBanner } from './PageHeroBanner';

const PUBLICATIONS = [
  {
    title: 'The ShED Forum Official Profile Booklet',
    pages: '9 Pages',
    size: '4.1 MB',
    type: 'Profile PDF',
    desc: 'Comprehensive overview of The ShED Forum, university units, governance structure, SGC coaching, and contact directories.',
    downloadPath: '/ShEd Forum Booklet.pdf',
    fileName: 'ShEd Forum Booklet.pdf'
  },
  {
    title: 'Organisational Structure & Annual Budget Document',
    pages: '17 Pages',
    size: '2.0 MB',
    type: 'Governance PDF',
    desc: 'Detailed blueprint of the Governing Body, Executive Committee, Central Placement Cell, and annual budget breakdown.',
    downloadPath: '/The ShED Forum.pdf',
    fileName: 'The ShED Forum.pdf'
  },
  {
    title: 'CUET Entrance & Central University Guidance Booklet 2026',
    pages: '12 Pages',
    size: '1.5 MB',
    type: 'Handbook PDF',
    desc: 'Practical handbook for Class 12 graduates covering subject combinations, eligibility criteria, and application steps.',
    downloadPath: '/ShEd Forum Booklet.pdf',
    fileName: 'ShEd Forum Booklet.pdf'
  }
];

export const PublicationsPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/hero/edu-reading.jpg"
        badgeText="Publications"
        subtitle="Official booklets, governance blueprints, and student guidance handbooks."
        alt="ShED Forum Official Booklets & Publications"
      />

      <section className="py-14 sm:py-20">
        <div className="editorial-shell space-y-10">
          <div className="pb-5 border-b border-[#D6DCE3]">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              Downloads &amp; Reference Library
            </h2>
          </div>

          <div className="divide-y divide-[#D6DCE3] border-b border-[#D6DCE3]">
            {PUBLICATIONS.map((pub) => (
              <article
                key={pub.title}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-1 hidden md:flex items-center justify-center w-12 h-12 rounded-[4px] bg-[#EBF2FA] text-[#0050A0]">
                  <FileText className="w-6 h-6" />
                </div>

                <div className="md:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.08em]">
                    <span className="text-[#0050A0]">{pub.type}</span>
                    <span className="text-[#4E5A68]">{pub.pages}</span>
                    <span className="text-[#008830] tabular-nums">{pub.size}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#121820] leading-snug">
                    {pub.title}
                  </h3>
                  <p className="font-reading text-[15px] leading-relaxed text-[#4E5A68] max-w-[65ch]">
                    {pub.desc}
                  </p>
                </div>

                <div className="md:col-span-3 flex md:justify-end">
                  <a
                    href={pub.downloadPath}
                    download={pub.fileName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
