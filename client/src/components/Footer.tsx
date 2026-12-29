import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121820] text-[#E6E3DC] border-t-2 border-[#0050A0]">
      <div className="editorial-shell py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Masthead / Colophon */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-[2px] shrink-0">
                <img src="/logo.png" alt="The ShED Forum" className="h-9 w-auto object-contain" />
              </div>
              <div>
                <div className="font-display text-xl leading-none text-white">
                  The ShED Forum
                </div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-[#A8B2BF] mt-1">
                  Igniting Minds — Inspiring Futures
                </div>
              </div>
            </div>

            <p className="font-reading text-[14px] leading-relaxed text-[#C7CDD6] max-w-[38ch]">
              Shershahbadi Educational Dialogue Forum — a community-led initiative established in 2018 to connect first-generation scholars from Seemanchal to India’s central universities.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/publications"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] border border-white/30 text-white hover:border-white hover:bg-white/10 rounded-[2px] transition-colors"
              >
                Download Booklet <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/donate"
                className="inline-flex items-center px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] bg-[#D90416] hover:bg-[#B20312] text-white rounded-[2px] transition-colors"
              >
                Support Us
              </Link>
            </div>
          </div>

          {/* Primary Navigation */}
          <div className="lg:col-span-2 sm:col-span-6">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#66B2FF] mb-4">
              Sections
            </h4>
            <ul className="space-y-2 text-[13px] text-[#C7CDD6]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About & Vision', to: '/about' },
                { label: 'ShED Centre', to: '/centre' },
                { label: 'SGC Coaching', to: '/sgc-centre' },
                { label: '8 Initiatives', to: '/projects' },
                { label: 'Student Stories', to: '/student-stories' },
                { label: 'News & Events', to: '/news-and-events' },
                { label: 'Photo Gallery', to: '/photo-gallery' },
                { label: 'Publications', to: '/publications' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white hover:underline editorial-link transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* University Units */}
          <div className="lg:col-span-3 sm:col-span-6">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5CD484] mb-4">
              University Units
            </h4>
            <ul className="space-y-2 text-[13px] text-[#C7CDD6]">
              {[
                { label: 'MANUU, Hyderabad (Est. 2018)', to: '/manuu-unit' },
                { label: 'Jamia Millia Islamia (Est. 2021)', to: '/jmi-unit' },
                { label: 'University of Hyderabad (Est. 2021)', to: '/hcu-unit' },
                { label: 'AMU, Aligarh (Est. 2022)', to: '/amu-unit' },
                { label: 'JNU, New Delhi (Est. 2022)', to: '/jnu-unit' },
                { label: 'University of Delhi (Est. 2023)', to: '/du-unit' },
                { label: 'Patna University (Est. 2026)', to: '/patna-unit' },
              ].map((u) => (
                <li key={u.to}>
                  <Link to={u.to} className="hover:text-white hover:underline editorial-link transition-colors">
                    {u.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#FF7B87] mb-4">
                Correspondence
              </h4>
              <p className="text-[13px] text-[#C7CDD6] leading-relaxed">
                <a href="mailto:theshedforum@gmail.com" className="text-white hover:underline editorial-link break-all">
                  theshedforum@gmail.com
                </a>
                <br />
                <span className="text-[#A8B2BF]">Seemanchal Region &amp; 7 Central Universities</span>
              </p>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#A8B2BF] mb-2.5">
                Follow
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-[#C7CDD6]">
                {[
                  { label: 'X', href: 'https://x.com/TheShEDForum' },
                  { label: 'Instagram', href: 'https://www.instagram.com/theshedforum' },
                  { label: 'YouTube', href: 'https://youtube.com/@theshedforum' },
                  { label: 'Facebook', href: 'https://www.facebook.com/share/1FJk9PVnpi' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/theshedforum' },
                  { label: 'Telegram', href: 'https://t.me/theshedforum' },
                  { label: 'WhatsApp', href: 'https://chat.whatsapp.com/TheShEDForum' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline editorial-link transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#A8B2BF]">
          <div>© {new Date().getFullYear()} The ShED Forum (Shershahbadi Educational Dialogue Forum).</div>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/patrons-message" className="hover:text-white transition-colors">Advisory Board</Link>
            <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
