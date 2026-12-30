import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Play, X, FileText, ChevronRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeroBanner } from './PageHeroBanner';

const distinguishedPatrons = [
  {
    id: '1',
    name: 'Prof. Mujibur Rahman',
    role: 'Chief Academic Patron & Senior University Mentor',
    institution: 'Jamia Millia Islamia / Academician',
    designation: 'Professor & Senior University Academician',
    quote:
      'Education is not merely a means of personal advancement; it is the foundation of community empowerment and lasting social transformation.',
    fullMessage:
      'When we established ShED Forum in 2018, our goal was simple yet profound: to ensure that no talented student in Seemanchal remains deprived of higher education simply due to lack of guidance or awareness. Higher education opens doors to self-reliance, intellectual leadership, and social dignity. I invite every scholar, mentor, and family member to join hands in this educational crusade.',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    badge: 'Chief Academic Patron',
    hasVideo: true
  },
  {
    id: '2',
    name: 'Judge Sahiba',
    role: 'Legal Advisor & Patron',
    institution: 'Judicial Officer & Legal Luminary',
    designation: 'Judicial Officer & Legal Luminary',
    quote:
      'Legal literacy and higher education together equip our youth with the dignity, rights, and voice needed to shape our democracy.',
    fullMessage:
      'An educated community is a resilient community. By guiding our young men and women into top central universities, ShED Forum is preparing the next generation of lawyers, administrators, judges, and policy experts who will defend rights and serve the nation.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    badge: 'Legal Luminary',
    hasVideo: false
  },
  {
    id: '3',
    name: 'Sheikh Mutiurrahman',
    role: 'Patron & Moral Guidance Lead',
    institution: 'Imam Bukhari University',
    designation: 'Imam Bukhari University',
    quote:
      'Connecting our young scholars with national centers of excellence ensures a bright future anchored in knowledge and moral ethics.',
    fullMessage:
      'Knowledge combined with ethical character is the cornerstone of societal progress. ShED Forum nurtures both academic brilliance and community responsibility in every student.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    badge: 'Educational Patron',
    hasVideo: false
  },
  {
    id: '4',
    name: 'Tauquir Alam',
    role: 'Patron & Executive Advisor',
    institution: 'Community Leader & Educational Catalyst',
    designation: 'Community Leader & Educational Catalyst',
    quote:
      'Every student supported today becomes a mentor for ten more tomorrow. This chain reaction is the heart of ShED Forum.',
    fullMessage:
      "Our 'Pay-It-Forward' framework ensures that community progress becomes self-sustaining. When one student clears CUET and enters university, they light the lamp for their entire village.",
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    badge: 'Executive Pillar',
    hasVideo: false
  },
  {
    id: '5',
    name: 'Nisat Alam',
    role: "Patron & Women's Education Lead",
    institution: 'Social Work & Women Empowerment',
    designation: "Social Work & Women Education Lead",
    quote:
      'Empowering women through higher education elevates entire families and transforms generations.',
    fullMessage:
      "Choosing International Women's Day as ShED's Foundation Day was a conscious commitment. Today, seeing 38% female enrollment in our coaching drives fills us with immense hope for the future.",
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    badge: "Women's Empowerment Lead",
    hasVideo: false
  },
  {
    id: '6',
    name: 'Alamgir Alam',
    role: 'Patron & Legislative Leader',
    institution: 'Former State Minister & Community Figure',
    designation: 'Former State Minister & Community Figure',
    quote:
      'Policy and community action must join hands to create institutional access for deprived regions.',
    fullMessage:
      'Seemanchal has been left behind for too long when it comes to quality educational infrastructure. ShED Forum is filling that void through dedicated volunteer work, and I am proud to stand by its mission.',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
    badge: 'Legislative Patron',
    hasVideo: false
  },
  {
    id: '7',
    name: 'Mushtaque Alam',
    role: 'Patron & Community Crusader',
    institution: 'Former MLA & Senior Community Leader',
    designation: 'Former MLA & Educational Crusader',
    quote:
      'When rural talent is nurtured with guidance, extraordinary achievements follow.',
    fullMessage:
      'Seemanchal possesses boundless human potential. What our youth needed was awareness and campus helpdesks. ShED Forum has successfully bridged that distance.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    badge: 'Community Patron',
    hasVideo: false
  },
  {
    id: '8',
    name: 'Motiur Rahman',
    role: 'Patron & Legislative Representative',
    institution: 'Member of Legislative Assembly (MLA)',
    designation: 'Member of Legislative Assembly (MLA)',
    quote:
      'Dedicated to building permanent educational infrastructure and student assistance networks for Seemanchal.',
    fullMessage:
      'The state legislature must work hand in hand with civil society organisations like ShED Forum. Educational equity is not a privilege; it is a constitutional right for every child in Seemanchal.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    badge: 'MLA Patron',
    hasVideo: false
  }
];

/* ── Individual Patron Detail View (Pratham Editorial Spread) ─────── */
const PatronDetail: React.FC<{ patron: (typeof distinguishedPatrons)[0] }> = ({ patron }) => {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [videoOpen]);

  return (
    <div className="bg-white min-h-screen">
      {/* Quiet Breadcrumb Bar */}
      <div className="bg-[#F4F6F9] border-b border-[#D6DCE3]">
        <div className="editorial-shell py-3 flex items-center justify-between gap-4 text-[12.5px]">
          <nav className="flex items-center gap-2 text-[#4E5A68] truncate" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#0050A0] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/patrons-message" className="hover:text-[#0050A0] transition-colors">
              Patrons
            </Link>
            <span>/</span>
            <span className="text-[#121820] font-semibold truncate">{patron.name}</span>
          </nav>

          <Link
            to="/patrons-message"
            className="shrink-0 inline-flex items-center gap-1.5 font-semibold text-[#0050A0] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> All Patrons
          </Link>
        </div>
      </div>

      {/* Main Spread */}
      <article className="editorial-shell py-12 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Clean Uncluttered Portrait */}
          <div className="lg:col-span-4 space-y-4">
            <div className="relative overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5]">
              <img
                src={patron.image}
                alt={patron.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/hero/slide-1-classroom.jpg';
                }}
              />
              {patron.hasVideo && (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label={`Play keynote message by ${patron.name}`}
                  className="absolute inset-0 bg-[#121820]/25 hover:bg-[#121820]/15 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="w-16 h-16 rounded-full bg-white text-[#D90416] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </button>
              )}
            </div>

            <div className="pt-1 space-y-1 border-t border-[#E8ECF0]">
              <div className="text-[13px] font-semibold text-[#006B26] pt-2">{patron.role}</div>
              <div className="text-[13px] text-[#4E5A68]">{patron.institution}</div>
            </div>
          </div>

          {/* Right: Editorial Message */}
          <div className="lg:col-span-8 space-y-7 max-w-[68ch]">
            <header className="space-y-2">
              <h1 className="font-display text-3xl sm:text-5xl text-[#121820] leading-[1.15]">
                Message from {patron.name}
              </h1>
              <p className="text-[14px] font-medium text-[#4E5A68]">{patron.badge}</p>
            </header>

            <blockquote className="py-6 border-y border-[#D6DCE3]">
              <p className="font-reading italic text-[20px] sm:text-[23px] leading-[1.55] text-[#0050A0]">
                “{patron.quote}”
              </p>
            </blockquote>

            <div className="space-y-5 font-reading text-[17px] leading-[1.8] text-[#2A3441]">
              <p>{patron.fullMessage}</p>
              <p>
                As a patron of <strong className="text-[#121820]">The ShED Forum</strong>, I remain
                committed to ensuring that every student from Seemanchal’s Shershahbadi community has
                access to the same opportunities as students from privileged backgrounds. The work of
                our volunteers, mentors, and scholars is a testament to what collective determination
                can achieve.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D6DCE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-reading italic text-xl font-bold text-[#121820]">
                  {patron.name}
                </div>
                <div className="text-[13px] text-[#4E5A68]">{patron.role}, The ShED Forum</div>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors shrink-0"
              >
                <FileText className="w-4 h-4" /> Official Booklet PDF
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Other Patrons Strip */}
      <section className="py-14 bg-[#F4F6F9] border-t border-[#D6DCE3]">
        <div className="editorial-shell space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl text-[#121820]">
            Other Members of Our Advisory Council
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {distinguishedPatrons
              .filter((p) => p.id !== patron.id)
              .map((p) => (
                <Link
                  key={p.id}
                  to={`/patrons-message?id=${p.id}`}
                  className="group block space-y-2.5"
                >
                  <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5]">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                      {p.name}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#006B26] leading-snug">
                      {p.badge}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Keynote Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#121820]/80"
          onClick={() => setVideoOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-[#121820] rounded-[6px] max-w-3xl w-full border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 flex justify-between items-center border-b border-white/10 text-white">
              <span className="text-[13px] font-semibold">{patron.name} — Keynote Address</span>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="p-1 text-white/80 hover:text-white cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full border-0"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="ShED Forum Keynote Address"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Main Patrons Listing Page (Pratham Leadership Layout) ────────── */
export const PatronsMessagePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const patronId = searchParams.get('id');
  const selectedPatron = patronId ? distinguishedPatrons.find((p) => p.id === patronId) : null;

  if (selectedPatron) {
    return <PatronDetail patron={selectedPatron} />;
  }

  const [featured, ...others] = distinguishedPatrons;

  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/story-header.jpg"
        badgeText="Patrons & Advisory Council"
        subtitle="Academicians, judicial officers, legislators, and community leaders guiding The ShED Forum."
        alt="The ShED Forum Patrons & Advisory Council"
      />

      {/* Chief Patron 50/50 Spotlight (Pratham Leadership Style) */}
      <section className="py-14 sm:py-20 bg-[#F4F6F9] border-b border-[#D6DCE3]">
        <div className="editorial-shell grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <Link
            to={`/patrons-message?id=${featured.id}`}
            className="lg:col-span-5 block overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5] max-w-[420px] w-full mx-auto lg:mx-0 group"
          >
            <img
              src={featured.image}
              alt={featured.name}
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
          </Link>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl text-[#121820] leading-[1.12]">
              {featured.name}
            </h2>
            <p className="text-[14px] font-semibold text-[#006B26]">{featured.role}</p>
            <blockquote className="font-reading italic text-[18px] sm:text-[21px] leading-[1.6] text-[#121820] max-w-[54ch] text-pretty">
              “{featured.quote}”
            </blockquote>
            <p className="font-reading text-[15.5px] leading-[1.7] text-[#4E5A68] max-w-[60ch]">
              {featured.fullMessage}
            </p>
            <div className="pt-2">
              <Link
                to={`/patrons-message?id=${featured.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
              >
                Read Full Message <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Remaining Advisory Council Grid (Clean Portraits, Zero Overlays) */}
      <section className="py-14 sm:py-22">
        <div className="editorial-shell space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              Our Guidance Board
            </h2>
            <p className="font-reading text-[15.5px] text-[#4E5A68]">
              Select any patron below to read their full address to scholars and families.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-12">
            {others.map((patron) => (
              <Link
                key={patron.id}
                to={`/patrons-message?id=${patron.id}`}
                className="group flex flex-col gap-3.5"
              >
                <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/5]">
                  <img
                    src={patron.image}
                    alt={patron.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/hero/slide-1-classroom.jpg';
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                    {patron.name}
                  </h3>
                  <p className="text-[12.5px] font-semibold text-[#006B26] leading-snug">
                    {patron.badge}
                  </p>
                  <p className="font-reading italic text-[13.5px] leading-relaxed text-[#4E5A68] line-clamp-2 pt-1">
                    “{patron.quote}”
                  </p>
                  <div className="pt-1 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.05em] text-[#0050A0] group-hover:underline">
                    Read Message <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
