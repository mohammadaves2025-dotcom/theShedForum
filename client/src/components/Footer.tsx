import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Download, Heart } from 'lucide-react';

const SOCIAL_LINKS = [
  {
    name: 'X (Twitter)',
    href: 'https://x.com/TheShEDForum',
    hoverClass: 'hover:bg-[#121820] hover:border-[#121820] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.91-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/theshedforum',
    hoverClass: 'hover:bg-[#E1306C] hover:border-[#E1306C] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.067 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@theshedforum',
    hoverClass: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    )
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/1FJk9PVnpi',
    hoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/theshedforum',
    hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    )
  },
  {
    name: 'Telegram',
    href: 'https://t.me/theshedforum',
    hoverClass: 'hover:bg-[#26A5E4] hover:border-[#26A5E4] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    )
  },
  {
    name: 'WhatsApp',
    href: 'https://chat.whatsapp.com/TheShEDForum',
    hoverClass: 'hover:bg-[#25D366] hover:border-[#25D366] hover:text-white',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.461c-1.84 0-3.645-.496-5.228-1.437l-.375-.223-3.882 1.018 1.035-3.785-.245-.39A9.873 9.873 0 0 1 2.25 11.97C2.25 6.46 6.71 2 12.22 2s9.97 4.46 9.97 9.97c0 5.51-4.46 9.873-10.139 9.873m0-21.833C5.592 0 .21 5.382.21 12.01c0 2.119.553 4.185 1.606 6.004L0 24l6.169-1.619a11.968 11.968 0 0 0 5.881 1.536h.005c6.626 0 12.008-5.382 12.008-12.01 0-3.207-1.249-6.22-3.52-8.49A11.916 11.916 0 0 0 12.05 0z" />
      </svg>
    )
  }
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F4F6F9] text-[#121820]">
      {/* Thin Logo-Color Identity Stripe */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="w-1/4 bg-[#D90416]" />
        <div className="w-2/4 bg-[#0050A0]" />
        <div className="w-1/4 bg-[#008830]" />
      </div>

      <div className="editorial-shell pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#D6DCE3]">
          {/* Column 1: Logo & Overview */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src="/logo.png"
                alt="The ShED Forum"
                className="h-14 sm:h-16 w-auto object-contain"
              />
              <div className="border-l border-[#D6DCE3] pl-3.5">
                <div className="font-reading font-bold text-2xl leading-none tracking-tight">
                  <span className="text-[#D90416]">The</span>{' '}
                  <span className="text-[#0050A0]">ShED</span>{' '}
                  <span className="text-[#008830]">Forum</span>
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4E5A68] mt-1.5">
                  Igniting Minds — Inspiring Futures
                </div>
              </div>
            </Link>

            <p className="font-reading text-[14.5px] leading-[1.7] text-[#3B4654] max-w-[38ch]">
              Shershahbadi Educational Dialogue Forum — a community-led initiative established in 2018 to connect first-generation scholars from Seemanchal to India’s central universities.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                to="/publications"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] bg-white border border-[#C5CED8] text-[#0050A0] hover:border-[#0050A0] hover:bg-[#EBF2FA] rounded-[3px] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download Booklet
              </Link>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] bg-[#D90416] hover:bg-[#B20312] text-white rounded-[3px] transition-colors"
              >
                <Heart className="w-3.5 h-3.5" />
                Support Us
              </Link>
            </div>
          </div>

          {/* Columns 2 & 3: Navigation & Campus Units */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0050A0] mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-[#3B4654]">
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
                    <Link
                      to={item.to}
                      className="hover:text-[#0050A0] hover:underline editorial-link transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#006B26] mb-4">
                Campus Units
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-[#3B4654]">
                {[
                  { label: 'MANUU, Hyderabad', to: '/manuu-unit' },
                  { label: 'Jamia Millia Islamia', to: '/jmi-unit' },
                  { label: 'Univ. of Hyderabad', to: '/hcu-unit' },
                  { label: 'AMU, Aligarh', to: '/amu-unit' },
                  { label: 'JNU, New Delhi', to: '/jnu-unit' },
                  { label: 'University of Delhi', to: '/du-unit' },
                  { label: 'Patna University', to: '/patna-unit' },
                  { label: 'View All 7 Units →', to: '/units', strong: true },
                ].map((u) => (
                  <li key={u.to}>
                    <Link
                      to={u.to}
                      className={`hover:text-[#008830] hover:underline editorial-link transition-colors ${
                        u.strong ? 'font-semibold text-[#006B26]' : ''
                      }`}
                    >
                      {u.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact & Social Logo Icons */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#D90416]">
                Connect With Us
              </h4>

              <a
                href="mailto:theshedforum@gmail.com"
                className="flex items-start gap-3 text-[13.5px] text-[#3B4654] hover:text-[#0050A0] transition-colors group"
              >
                <span className="w-8 h-8 rounded-[4px] bg-white border border-[#D6DCE3] text-[#0050A0] flex items-center justify-center shrink-0 group-hover:border-[#0050A0] transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                    Email
                  </div>
                  <div className="font-semibold text-[#121820] group-hover:text-[#0050A0] break-all">
                    theshedforum@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3 text-[13.5px] text-[#3B4654]">
                <span className="w-8 h-8 rounded-[4px] bg-white border border-[#D6DCE3] text-[#008830] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                    Presence
                  </div>
                  <div className="font-medium text-[#121820]">
                    Seemanchal Region &amp; 7 Central Universities
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#4E5A68]">
                Follow Us
              </div>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    aria-label={s.name}
                    className={`w-9 h-9 rounded-full bg-white border border-[#C5CED8] text-[#3B4654] flex items-center justify-center transition-all duration-200 ${s.hoverClass}`}
                  >
                    {s.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#4E5A68]">
          <div>
            © {new Date().getFullYear()} The ShED Forum (Shershahbadi Educational Dialogue Forum).
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link to="/contact" className="hover:text-[#0050A0] transition-colors">
              Contact
            </Link>
            <Link to="/patrons-message" className="hover:text-[#0050A0] transition-colors">
              Advisory Board
            </Link>
            <Link to="/admin" className="hover:text-[#0050A0] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
