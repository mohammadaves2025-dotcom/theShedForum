import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onOpenHelpdesk: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHelpdesk }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileUnitsOpen, setMobileUnitsOpen] = useState(false);
  const [mobileMediaOpen, setMobileMediaOpen] = useState(false);
  const [unitsDropdownOpen, setUnitsDropdownOpen] = useState(false);
  const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

  const location = useLocation();
  const unitsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mediaTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUnitsDropdownOpen(false);
    setMediaDropdownOpen(false);
    setMobileUnitsOpen(false);
    setMobileMediaOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const openUnits = () => {
    if (unitsTimerRef.current) clearTimeout(unitsTimerRef.current);
    setUnitsDropdownOpen(true);
    setMediaDropdownOpen(false);
  };
  const closeUnits = () => {
    unitsTimerRef.current = setTimeout(() => setUnitsDropdownOpen(false), 140);
  };

  const openMedia = () => {
    if (mediaTimerRef.current) clearTimeout(mediaTimerRef.current);
    setMediaDropdownOpen(true);
    setUnitsDropdownOpen(false);
  };
  const closeMedia = () => {
    mediaTimerRef.current = setTimeout(() => setMediaDropdownOpen(false), 140);
  };

  const unitsList = [
    { name: 'MANUU Unit', path: '/manuu-unit', university: 'Hyderabad', year: '2018' },
    { name: 'JMI Unit', path: '/jmi-unit', university: 'New Delhi', year: '2021' },
    { name: 'HCU Unit', path: '/hcu-unit', university: 'Hyderabad', year: '2021' },
    { name: 'AMU Unit', path: '/amu-unit', university: 'Aligarh', year: '2022' },
    { name: 'JNU Unit', path: '/jnu-unit', university: 'New Delhi', year: '2022' },
    { name: 'DU Unit', path: '/du-unit', university: 'New Delhi', year: '2023' },
    { name: 'Patna Unit', path: '/patna-unit', university: 'Patna', year: '2026' },
  ];

  const mediaList = [
    { name: 'Media Corner', path: '/media-corner', desc: 'Announcements & coverage' },
    { name: 'News & Events', path: '/news-and-events', desc: 'Drives, workshops & calendar' },
    { name: 'Press Releases', path: '/press-release', desc: 'Official statements' },
    { name: 'Publications', path: '/publications', desc: 'Booklets & PDFs' },
    { name: 'Photo Gallery', path: '/photo-gallery', desc: 'Campus & field archive' },
    { name: 'Video Gallery', path: '/video-gallery', desc: 'Recorded dialogues & sessions' },
    { name: "Patron's Message", path: '/patrons-message', desc: 'Advisory board notes' },
    { name: 'Student Stories', path: '/student-stories', desc: 'First-generation journeys' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const isUnitsActive = location.pathname.includes('unit') || location.pathname === '/units';
  const isMediaActive =
    location.pathname.includes('media') ||
    location.pathname.includes('news') ||
    location.pathname.includes('gallery') ||
    location.pathname.includes('press') ||
    location.pathname.includes('publications') ||
    location.pathname.includes('patrons');

  const navLinkClass = (active: boolean) =>
    `relative px-2.5 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
      active
        ? 'text-[#0050A0] after:absolute after:left-2.5 after:right-2.5 after:bottom-0 after:h-[2px] after:bg-[#0050A0]'
        : 'text-[#121820] hover:text-[#0050A0]'
    }`;

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-200 bg-white border-b border-[#D6DCE3] ${isScrolled ? 'shadow-[0_2px_12px_rgba(18,24,32,0.06)]' : ''}`}>
      <nav className="editorial-shell">
        <div className="flex items-center justify-between gap-4 h-[68px] sm:h-[76px]">
          {/* Masthead Wordmark & Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/logo.png"
              alt="The ShED Forum"
              className="h-12 sm:h-14 w-auto object-contain"
            />
            <div className="hidden sm:flex flex-col border-l border-[#D6DCE3] pl-3">
              <span className="font-reading font-bold text-xl lg:text-[1.45rem] leading-none tracking-tight">
                <span className="text-[#D90416]">The</span>{' '}
                <span className="text-[#0050A0]">ShED</span>{' '}
                <span className="text-[#006B26]">Forum</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4E5A68] mt-1.5">
                Igniting Minds — Inspiring Futures
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-1">
            <Link to="/about" className={navLinkClass(isActive('/about'))}>
              About
            </Link>
            <Link to="/centre" className={navLinkClass(isActive('/centre'))}>
              ShED Centre
            </Link>
            <Link to="/sgc-centre" className={navLinkClass(isActive('/sgc-centre'))}>
              SGC Coaching
            </Link>

            {/* Units Dropdown */}
            <div className="relative" onMouseEnter={openUnits} onMouseLeave={closeUnits}>
              <button
                type="button"
                onClick={() => setUnitsDropdownOpen(!unitsDropdownOpen)}
                aria-expanded={unitsDropdownOpen}
                className={`${navLinkClass(isUnitsActive)} inline-flex items-center gap-1 cursor-pointer`}
              >
                <span>Units</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${unitsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {unitsDropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-white border border-[#CFC9BE] rounded-[4px] py-2 shadow-sm">
                    <div className="px-4 py-2 border-b border-[#E4DFD6] flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#525C68]">
                        7 Campus Units
                      </span>
                      <Link
                        to="/units"
                        onClick={() => setUnitsDropdownOpen(false)}
                        className="text-[11px] font-semibold text-[#0050A0] hover:underline editorial-link inline-flex items-center gap-1"
                      >
                        View all <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="divide-y divide-[#F2EFE9]">
                      {unitsList.map((unit) => (
                        <Link
                          key={unit.path}
                          to={unit.path}
                          onClick={() => setUnitsDropdownOpen(false)}
                          className="flex items-center justify-between px-4 py-2.5 hover:bg-[#F9F8F5] transition-colors group"
                        >
                          <div>
                            <div className="text-[13px] font-semibold text-[#121820] group-hover:text-[#0050A0]">
                              {unit.name}
                            </div>
                            <div className="text-[11px] text-[#525C68]">{unit.university}</div>
                          </div>
                          <span className="text-[11px] text-[#525C68] tabular-nums">
                            Est. {unit.year}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/projects" className={navLinkClass(isActive('/projects'))}>
              Initiatives
            </Link>

            {/* Media Dropdown */}
            <div className="relative" onMouseEnter={openMedia} onMouseLeave={closeMedia}>
              <button
                type="button"
                onClick={() => setMediaDropdownOpen(!mediaDropdownOpen)}
                aria-expanded={mediaDropdownOpen}
                className={`${navLinkClass(isMediaActive)} inline-flex items-center gap-1 cursor-pointer`}
              >
                <span>Journal & Media</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${mediaDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {mediaDropdownOpen && (
                <div className="absolute right-0 top-full pt-2 w-72 z-50">
                  <div className="bg-white border border-[#CFC9BE] rounded-[4px] py-2 shadow-sm">
                    <div className="divide-y divide-[#F2EFE9]">
                      {mediaList.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setMediaDropdownOpen(false)}
                          className="block px-4 py-2.5 hover:bg-[#F9F8F5] transition-colors group"
                        >
                          <div className="text-[13px] font-semibold text-[#121820] group-hover:text-[#0050A0]">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-[#525C68]">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/contact" className={navLinkClass(isActive('/contact'))}>
              Contact
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenHelpdesk}
              className="hidden lg:inline-flex items-center px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0050A0] border border-[#0050A0] rounded-[2px] hover:bg-[#EBF2FA] transition-colors cursor-pointer"
            >
              Helpdesk
            </button>

            <Link
              to="/donate"
              className="inline-flex items-center px-3 sm:px-4 py-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.05em] sm:tracking-[0.06em] bg-[#D90416] hover:bg-[#B20312] text-white rounded-[2px] transition-colors whitespace-nowrap"
            >
              <span className="sm:hidden">Donate</span>
              <span className="hidden sm:inline">Support Us</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden p-2 text-[#121820] border border-[#CFC9BE] rounded-[2px] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] xl:hidden">
          <div
            className="fixed inset-0 bg-[#121820]/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="fixed inset-y-0 right-0 w-[86vw] max-w-[340px] h-full bg-[#F9F8F5] border-l border-[#CFC9BE] flex flex-col z-10"
            aria-label="Mobile Navigation"
          >
            <div className="px-5 py-4 border-b border-[#CFC9BE] flex items-center justify-between">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
                <img src="/logo.png" alt="The ShED Forum" className="h-10 w-auto" />
                <span className="font-reading font-bold text-base">
                  <span className="text-[#D90416]">The</span>{' '}
                  <span className="text-[#0050A0]">ShED</span>{' '}
                  <span className="text-[#006B26]">Forum</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#121820] hover:text-[#D90416] cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-[#E4DFD6]">
              {[
                { label: 'About', to: '/about' },
                { label: 'ShED Centre', to: '/centre' },
                { label: 'SGC Coaching', to: '/sgc-centre' },
                { label: 'Initiatives', to: '/projects' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-sm font-semibold ${
                    isActive(link.to) ? 'text-[#0050A0]' : 'text-[#121820]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#525C68]" />
                </Link>
              ))}

              {/* Units Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => setMobileUnitsOpen(!mobileUnitsOpen)}
                  className="w-full flex items-center justify-between py-2 text-sm font-semibold text-[#121820] cursor-pointer"
                >
                  <span>Campus Units (7)</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileUnitsOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileUnitsOpen && (
                  <div className="pl-3 pb-2 space-y-1">
                    {unitsList.map((u) => (
                      <Link
                        key={u.path}
                        to={u.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 text-xs text-[#525C68] hover:text-[#0050A0]"
                      >
                        {u.name} — {u.university}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Media Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => setMobileMediaOpen(!mobileMediaOpen)}
                  className="w-full flex items-center justify-between py-2 text-sm font-semibold text-[#121820] cursor-pointer"
                >
                  <span>Journal & Media</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileMediaOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileMediaOpen && (
                  <div className="pl-3 pb-2 space-y-1">
                    {mediaList.map((m) => (
                      <Link
                        key={m.path}
                        to={m.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 text-xs text-[#525C68] hover:text-[#0050A0]"
                      >
                        {m.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 border-t border-[#CFC9BE] space-y-2.5 bg-white">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenHelpdesk();
                }}
                className="w-full py-2.5 text-xs font-semibold uppercase tracking-[0.06em] border border-[#0050A0] text-[#0050A0] rounded-[2px] cursor-pointer"
              >
                Admission Helpdesk
              </button>
              <Link
                to="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-2.5 text-xs font-semibold uppercase tracking-[0.06em] bg-[#D90416] text-white rounded-[2px]"
              >
                Support Our Scholars
              </Link>
              <div className="flex items-center justify-between pt-1 text-[11px] text-[#525C68]">
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0050A0]">
                  Admin Portal
                </Link>
                <span>Est. 2018</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
