import React from 'react';
import { ArrowLeft, ArrowRight, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeroBanner } from './PageHeroBanner';

export interface PatronItem {
  id: string;
  name: string;
  role: string;
  institution: string;
  designation: string;
  messageTitle?: string;
  quote: string;
  fullMessage: string;
  image: string;
  featured?: boolean;
  isVerbatimMessage?: boolean;
}

export const distinguishedPatrons: PatronItem[] = [
  {
    id: '1',
    name: 'Prof. Mujeebur Rahman',
    role: 'Patron, ShED Forum',
    institution: 'Professor, Jawaharlal Nehru University',
    designation: 'Professor at Jawaharlal Nehru University (JNU)',
    quote: 'Education is the surest path to empowerment and lasting social progress.',
    fullMessage:
      'It gives me immense pleasure to be associated with the ShED Forum as its Patron. What began as a modest student initiative has grown into a meaningful educational movement, creating pathways to higher education for young people of the Shershabadi community. Its emphasis on guidance, mentorship, academic support and collective responsibility reflects a simple but powerful conviction: education is the surest path to empowerment and lasting social progress. I particularly appreciate the Forum’s efforts to reach students at the grassroots and connect them with universities and wider opportunities. I congratulate the founders, mentors, alumni and volunteers for their dedicated service and hope that ShED Forum will continue to educate, empower and inspire generations to excel.',
    image: '/images/patrons/prof-mujeebur-rahman.jpg',
    featured: true,
    isVerbatimMessage: true
  },
  {
    id: '9',
    name: 'Md Shahnawaz Haidar',
    role: 'Patron, ShED Forum',
    institution: 'Section Officer, MANUU',
    designation: 'Section Officer, Maulana Azad National Urdu University (MANUU)',
    messageTitle: 'Education is the Foundation of Empowerment and Social Transformation',
    quote:
      'Education is not merely a means of acquiring knowledge or securing employment; it is the most powerful instrument for individual empowerment, social transformation and collective progress.',
    fullMessage:
      "It is a matter of great pleasure and honour for me to be associated with the Shershahbadi Educational Dialogue Forum (ShED Forum). I sincerely appreciate the initiative taken by the Forum to promote education, intellectual awareness, social responsibility and community development.\n\nEducation is not merely a means of acquiring knowledge or securing employment; it is the most powerful instrument for individual empowerment, social transformation and collective progress. A community's true strength lies in its commitment to education, particularly in ensuring equal opportunities for children, girls, women and socio-economically disadvantaged sections of society.\n\nThe Shershahbadi community possesses immense potential, talent and determination. However, unlocking this potential requires sustained efforts towards educational awareness, academic excellence, career guidance, skill development and greater participation in higher and professional education. I believe that ShED Forum can play a meaningful role in bringing together academicians, professionals, intellectuals and socially committed individuals to create opportunities for the younger generation.\n\nI particularly encourage the Forum to focus on girls' education, mentorship, scholarships, competitive examination guidance, digital literacy and leadership development. Special attention should be given to first-generation learners and students from economically weaker backgrounds so that financial or social circumstances do not prevent them from realising their aspirations.\n\nI firmly believe that the progress of any community must be rooted in the values of inclusiveness, mutual respect, integrity and service to humanity. Our collective endeavour should not only be to achieve educational advancement within the community but also to contribute positively to the development of society and the nation.\n\nI extend my wholehearted support, encouragement and best wishes to ShED Forum. I hope the Forum emerges as a credible, inclusive and forward-looking platform that inspires young minds, nurtures talent and transforms educational aspirations into meaningful achievements.\n\nWith warm wishes for the continued success of ShED Forum.",
    image: '/images/patrons/md-shahnawaz-haidar.jpg',
    featured: true,
    isVerbatimMessage: true
  },
  {
    id: '4',
    name: 'Tauquir Alam',
    role: 'Patron, The ShED Forum',
    institution: 'Community Leader & Educational Catalyst',
    designation: 'Community Leader & Educational Catalyst',
    quote:
      'Education is not merely a means of acquiring a degree; it is a powerful instrument of empowerment, dignity, equality and social transformation.',
    fullMessage:
      'Education is not merely a means of acquiring a degree; it is a powerful instrument of empowerment, dignity, equality and social transformation. For any community seeking meaningful progress, investing in the education of its young generation must remain the highest priority.\n\nThe ShED Forum is playing an important role in creating awareness about higher education and encouraging Shershahbadi students to dream beyond limitations. By connecting students with educational opportunities, guidance, mentorship and a supportive network, the Forum is helping build a culture where education is seen not only as a personal achievement but also as a responsibility towards society.\n\nI firmly believe that every talented and hardworking student deserves the opportunity to pursue higher education, irrespective of social or economic circumstances. Our collective responsibility is to identify talent, remove barriers and provide young people with the confidence and resources they need to move forward.\n\nI congratulate all the students, alumni, mentors, patrons, well-wishers and members of The ShED Forum whose collective efforts are contributing to this important mission.',
    image: '/images/patrons/tauquir-alam.jpg',
    featured: true,
    isVerbatimMessage: true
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
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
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
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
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
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80'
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
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80'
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
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80'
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
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80'
  }
];

/* ── Individual Patron Letter Reader (Clean Editorial Spread) ─────── */
const PatronDetail: React.FC<{ patron: PatronItem }> = ({ patron }) => {
  const currentIndex = distinguishedPatrons.findIndex((p) => p.id === patron.id);
  const prevPatron =
    distinguishedPatrons[(currentIndex - 1 + distinguishedPatrons.length) % distinguishedPatrons.length];
  const nextPatron = distinguishedPatrons[(currentIndex + 1) % distinguishedPatrons.length];

  return (
    <div className="bg-white min-h-screen">
      {/* Quiet Breadcrumb Bar */}
      <div className="bg-[#F4F6F9] border-b border-[#D6DCE3]">
        <div className="editorial-shell py-3.5 flex items-center justify-between gap-4 text-[12.5px]">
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
            className="inline-flex items-center gap-1.5 font-semibold text-[#0050A0] hover:underline shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Patrons
          </Link>
        </div>
      </div>

      {/* Main Letter Spread */}
      <article className="editorial-shell py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Plain Framed Portrait & Credentials */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-5">
            <div className="overflow-hidden rounded-[6px] bg-[#F4F6F9] border border-[#D6DCE3] aspect-[4/5]">
              <img
                src={patron.image}
                alt={patron.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/hero/slide-3-campus.jpg';
                }}
              />
            </div>

            <div className="space-y-1 pt-1">
              <div className="font-display text-2xl text-[#121820] leading-snug">
                {patron.name}
              </div>
              <div className="text-[13px] font-semibold text-[#006B26]">{patron.role}</div>
              <div className="text-[13.5px] text-[#4E5A68] leading-snug">{patron.institution}</div>
            </div>

            <div className="h-[2px] w-full flex overflow-hidden rounded-full" aria-hidden="true">
              <span className="flex-1 bg-[#D90416]" />
              <span className="flex-1 bg-[#0050A0]" />
              <span className="flex-1 bg-[#008830]" />
            </div>
          </aside>

          {/* Right: Editorial Message Column */}
          <div className="lg:col-span-8 space-y-7 max-w-[64ch]">
            <header className="space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl text-[#121820] leading-[1.12] text-pretty">
                {patron.messageTitle ? patron.messageTitle : `Message from ${patron.name}`}
              </h1>
              <p className="text-[14px] font-medium text-[#4E5A68]">
                {patron.name} · {patron.institution}
              </p>
            </header>

            <blockquote className="pl-5 sm:pl-6 border-l-[3px] border-[#0050A0] py-1">
              <p className="font-reading italic text-[20px] sm:text-[23px] leading-[1.55] text-[#121820] text-pretty">
                “{patron.quote}”
              </p>
            </blockquote>

            <div className="space-y-5 font-reading text-[17px] leading-[1.82] text-[#2A3441] text-pretty">
              {patron.fullMessage.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              {!patron.isVerbatimMessage && (
                <p>
                  As a patron of <strong className="text-[#121820]">The ShED Forum</strong>, I remain
                  committed to ensuring that every student from Seemanchal’s Shershahbadi community has
                  access to the same opportunities as students from privileged backgrounds. The work of
                  our volunteers, mentors, and scholars is a testament to what collective determination
                  can achieve.
                </p>
              )}
            </div>

            {/* Signature & Booklet Action */}
            <div className="pt-8 border-t border-[#D6DCE3] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <div className="font-reading italic text-xl font-bold text-[#121820]">
                  {patron.name}
                </div>
                <div className="text-[13px] text-[#4E5A68]">
                  {patron.role} · {patron.institution}
                </div>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors shrink-0"
              >
                <FileText className="w-4 h-4" /> Official Booklet PDF
              </Link>
            </div>

            {/* Previous / Next Patron Navigation */}
            <nav
              aria-label="Navigate patron messages"
              className="pt-6 border-t border-[#E8ECF0] grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <Link
                to={`/patrons-message?id=${prevPatron.id}`}
                className="group flex items-center gap-3 p-4 rounded-[6px] bg-[#F4F6F9] hover:bg-[#EBF2FA] border border-[#D6DCE3] transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-[#0050A0] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                    Previous
                  </div>
                  <div className="font-display text-[15.5px] text-[#121820] group-hover:text-[#0050A0] truncate transition-colors">
                    {prevPatron.name}
                  </div>
                </div>
              </Link>

              <Link
                to={`/patrons-message?id=${nextPatron.id}`}
                className="group flex items-center justify-end gap-3 p-4 rounded-[6px] bg-[#F4F6F9] hover:bg-[#EBF2FA] border border-[#D6DCE3] transition-colors text-right"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                    Next
                  </div>
                  <div className="font-display text-[15.5px] text-[#121820] group-hover:text-[#0050A0] truncate transition-colors">
                    {nextPatron.name}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#0050A0] shrink-0" />
              </Link>
            </nav>
          </div>
        </div>
      </article>

      {/* Other Advisory Council Members */}
      <section className="py-14 bg-[#F4F6F9] border-t border-[#D6DCE3]">
        <div className="editorial-shell space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl text-[#121820]">
            More from Our Patrons &amp; Guidance Board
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
                  <div className="overflow-hidden rounded-[6px] bg-white border border-[#D6DCE3] aspect-[4/5]">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-display text-base text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                      {p.name}
                    </div>
                    <div className="text-[12px] text-[#4E5A68] line-clamp-1">{p.institution}</div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Main Patrons & Leadership Listing Page ───────────────────────── */
export const PatronsMessagePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const patronId = searchParams.get('id');

  if (patronId) {
    const selectedPatron = distinguishedPatrons.find((p) => p.id === patronId);
    if (selectedPatron) {
      return <PatronDetail patron={selectedPatron} />;
    }
  }

  const featuredPatrons = distinguishedPatrons.filter((p) => p.featured);
  const councilPatrons = distinguishedPatrons.filter((p) => !p.featured);

  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/images/hero/slide-3-campus.jpg"
        badgeText="Patrons & Messages"
        subtitle="Guidance, vision, and reflections from the academicians, administrators, and community leaders supporting The ShED Forum."
        alt="ShED Forum Patrons and Guidance Board"
      />

      {/* Editorial Opening Intro */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#E8ECF0]">
        <div className="editorial-shell">
          <div className="max-w-3xl space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-[#121820] leading-[1.15]">
              Voices guiding a grassroots educational movement
            </h2>
            <p className="font-reading text-[16.5px] sm:text-[17.5px] leading-[1.7] text-[#3B4654] text-pretty">
              Our Patrons and Advisory Council bring together university faculty, administrators,
              judicial officers, and community advocates committed to widening higher education
              access for first-generation scholars from Seemanchal.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Patron Letters (Alternating 50/50 Editorial Spreads) */}
      <section className="divide-y divide-[#D6DCE3]">
        {featuredPatrons.map((patron, idx) => {
          const reverse = idx % 2 === 1;
          const openingParagraph = patron.fullMessage.split('\n\n')[0];
          return (
            <div
              key={patron.id}
              className={idx % 2 === 0 ? 'bg-[#F4F6F9] py-14 sm:py-20' : 'bg-white py-14 sm:py-20'}
            >
              <div className="editorial-shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Portrait Column */}
                <Link
                  to={`/patrons-message?id=${patron.id}`}
                  className={`lg:col-span-5 block group ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="overflow-hidden rounded-[6px] bg-white border border-[#D6DCE3] aspect-[4/5] max-w-[420px] mx-auto lg:mx-0 lg:ml-auto">
                    <img
                      src={patron.image}
                      alt={patron.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/hero/slide-3-campus.jpg';
                      }}
                    />
                  </div>
                </Link>

                {/* Message Column */}
                <div
                  className={`lg:col-span-7 space-y-5 max-w-[60ch] ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-1.5">
                    <h3 className="font-display text-3xl sm:text-4xl text-[#121820] leading-[1.15]">
                      {patron.name}
                    </h3>
                    <p className="text-[13.5px] font-semibold text-[#006B26]">
                      {patron.role} · {patron.institution}
                    </p>
                  </div>

                  <blockquote className="pl-5 border-l-[3px] border-[#0050A0]">
                    <p className="font-reading italic text-[19px] sm:text-[21px] leading-[1.55] text-[#121820] text-pretty">
                      “{patron.quote}”
                    </p>
                  </blockquote>

                  <p className="font-reading text-[16px] leading-[1.72] text-[#3B4654] text-pretty line-clamp-4">
                    {openingParagraph}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={`/patrons-message?id=${patron.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors"
                    >
                      Read Full Message <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Advisory Council Directory Grid */}
      <section className="py-16 sm:py-22 bg-[#F4F6F9] border-t border-[#D6DCE3]">
        <div className="editorial-shell space-y-10 sm:space-y-12">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              Advisory Council &amp; Patrons
            </h2>
            <p className="font-reading text-[16px] text-[#4E5A68]">
              Select any patron below to read their full message and vision for ShED Forum.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7 gap-y-10">
            {councilPatrons.map((patron) => (
              <Link
                key={patron.id}
                to={`/patrons-message?id=${patron.id}`}
                className="group flex flex-col bg-white rounded-[6px] border border-[#D6DCE3] overflow-hidden hover:border-[#0050A0]/40 transition-colors"
              >
                <div className="overflow-hidden bg-[#E8ECF0] aspect-[4/5]">
                  <img
                    src={patron.image}
                    alt={patron.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/hero/slide-3-campus.jpg';
                    }}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl text-[#121820] group-hover:text-[#0050A0] transition-colors leading-snug">
                      {patron.name}
                    </h3>
                    <p className="text-[12.5px] font-semibold text-[#006B26] leading-snug">
                      {patron.role}
                    </p>
                    <p className="text-[12.5px] text-[#4E5A68] leading-snug">
                      {patron.institution}
                    </p>
                    <p className="pt-2 font-reading italic text-[14px] leading-[1.55] text-[#3B4654] line-clamp-3">
                      “{patron.quote}”
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#E8ECF0] inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0]">
                    Read Message <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#0050A0] text-white">
        <div className="editorial-shell py-14 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl text-white">
              Read the official 2026 ShED Forum booklet
            </h2>
            <p className="font-reading text-[16px] text-[#DCE9F7] leading-relaxed">
              Download our complete annual publication covering university chapters, coaching
              results, and patron reflections.
            </p>
          </div>
          <Link
            to="/publications"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0050A0] hover:bg-[#F4F6F9] text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors shrink-0"
          >
            <FileText className="w-4 h-4" /> Browse Publications
          </Link>
        </div>
      </section>
    </div>
  );
};
