import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Share2, Check, ExternalLink, Clock } from 'lucide-react';
import { impactStoriesData, type StudentStory } from './ImpactWall';

interface StoryDetailPageProps {
  onOpenHelpdesk?: () => void;
}

export const StoryDetailPage: React.FC<StoryDetailPageProps> = ({ onOpenHelpdesk }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copiedLink, setCopiedLink] = useState(false);

  const storyIndex = impactStoriesData.findIndex((s) => s.id === id);
  const story: StudentStory | undefined = storyIndex !== -1 ? impactStoriesData[storyIndex] : undefined;

  const prevStory =
    storyIndex > 0 ? impactStoriesData[storyIndex - 1] : impactStoriesData[impactStoriesData.length - 1];

  const nextStory =
    storyIndex !== -1 && storyIndex < impactStoriesData.length - 1
      ? impactStoriesData[storyIndex + 1]
      : impactStoriesData[0];

  const relatedStories = impactStoriesData.filter((s) => s.id !== id).slice(0, 3);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && nextStory) {
        navigate(`/student-stories/${nextStory.id}`);
      } else if (e.key === 'ArrowLeft' && prevStory) {
        navigate(`/student-stories/${prevStory.id}`);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextStory, prevStory, navigate]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleShareWhatsApp = () => {
    if (!story) return;
    const text = encodeURIComponent(
      `Read ${story.name}'s story on The ShED Forum:\n${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  if (!story) {
    return (
      <div className="editorial-shell py-24 text-center space-y-5">
        <h1 className="font-display text-3xl text-[#121820]">Story Not Found</h1>
        <p className="font-reading text-[16px] text-[#4E5A68]">
          The story you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/student-stories"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0050A0] hover:bg-[#003B78] text-white text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px]"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Stories of Change
        </Link>
      </div>
    );
  }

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
            <Link to="/student-stories" className="hover:text-[#0050A0] transition-colors">
              Stories of Change
            </Link>
            <span>/</span>
            <span className="text-[#121820] font-semibold truncate">{story.name}</span>
          </nav>

          <Link
            to="/student-stories"
            className="shrink-0 inline-flex items-center gap-1 font-semibold text-[#0050A0] hover:underline"
          >
            <ChevronLeft className="w-4 h-4" /> All Stories
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.08em]">
              <span className="text-[#D90416]">Stories of Change</span>
              <span className="text-[#C5CED8]">•</span>
              <span className="text-[#008830]">{story.nativeDistrict}</span>
              <span className="text-[#C5CED8]">•</span>
              <span className="text-[#4E5A68] inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {story.readTime}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl leading-[1.14] text-[#121820]">
              {story.editorialTitle}
            </h1>

            <p className="font-reading italic text-[17px] sm:text-[20px] leading-[1.6] text-[#4E5A68]">
              {story.editorialSubtitle}
            </p>

            <div className="pt-4 border-t border-[#E8ECF0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#4E5A68]">
              <div>
                <strong className="text-[#121820]">{story.name}</strong> — {story.degree},{' '}
                {story.university} ({story.batch})
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C5CED8] hover:border-[#0050A0] text-[#121820] rounded-[3px] text-[12px] font-semibold transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#008830]" /> Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" /> Copy Link
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#B7DFC5] bg-[#EAF5EE] text-[#008830] rounded-[3px] text-[12px] font-semibold hover:bg-[#DCF0E3] transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Share
                </button>
              </div>
            </div>
          </header>

          {/* Clean Full-Width Photograph (No Overlaid Text or Pills) */}
          <figure className="space-y-2.5">
            <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/9]">
              <img
                src={story.image}
                alt={story.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/hero/edu-reading.jpg';
                }}
              />
            </div>
            <figcaption className="font-reading italic text-[13px] text-[#4E5A68] text-center">
              {story.caption}
            </figcaption>
          </figure>

          {/* Open Reading Prose Column */}
          <div className="max-w-[68ch] mx-auto space-y-6 font-reading text-[17px] sm:text-[18px] leading-[1.8] text-[#2A3441]">
            {story.storyParagraphs.slice(0, 1).map((para, i) => (
              <p key={i} className="text-[18px] sm:text-[20px] text-[#121820] leading-[1.75]">
                {para}
              </p>
            ))}

            {/* Clean Hairline Pull Quote */}
            <blockquote className="my-8 py-6 border-y border-[#D6DCE3] space-y-2">
              <p className="font-reading italic text-[20px] sm:text-[24px] leading-[1.5] text-[#0050A0]">
                “{story.quote}”
              </p>
              <footer className="font-sans text-[12px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                {story.name} • {story.university.split('(')[0].trim()}
              </footer>
            </blockquote>

            {story.storyParagraphs.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Hairline Factsheet Ledger */}
          <div className="max-w-[68ch] mx-auto pt-8 border-t-2 border-[#121820]">
            <h2 className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0050A0] mb-4">
              Scholar Snapshot
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-[14px]">
              <div className="pb-4 border-b border-[#E8ECF0]">
                <dt className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                  Home District
                </dt>
                <dd className="font-semibold text-[#121820] mt-1">{story.nativeDistrict}</dd>
              </div>
              <div className="pb-4 border-b border-[#E8ECF0]">
                <dt className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                  Program &amp; University
                </dt>
                <dd className="font-semibold text-[#121820] mt-1">
                  {story.degree} • {story.university}
                </dd>
              </div>
              <div className="pb-4 border-b border-[#E8ECF0]">
                <dt className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                  Milestone
                </dt>
                <dd className="font-semibold text-[#008830] mt-1">{story.highlightMetric}</dd>
              </div>
              <div className="pb-4 border-b border-[#E8ECF0]">
                <dt className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#4E5A68]">
                  Mentorship Impact
                </dt>
                <dd className="font-semibold text-[#121820] mt-1">{story.mentorContribution}</dd>
              </div>
            </dl>
          </div>

          {/* Previous / Next Navigation */}
          <div className="max-w-[68ch] mx-auto pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={`/student-stories/${prevStory.id}`}
              className="py-4 px-5 border border-[#D6DCE3] hover:border-[#0050A0] rounded-[4px] flex items-center gap-3 group transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#4E5A68] group-hover:text-[#0050A0] shrink-0" />
              <div className="min-w-0">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4E5A68]">
                  Previous Story
                </div>
                <div className="font-display text-lg text-[#121820] group-hover:text-[#0050A0] truncate">
                  {prevStory.name}
                </div>
              </div>
            </Link>

            <Link
              to={`/student-stories/${nextStory.id}`}
              className="py-4 px-5 border border-[#D6DCE3] hover:border-[#0050A0] rounded-[4px] flex items-center justify-end gap-3 text-right group transition-colors"
            >
              <div className="min-w-0">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4E5A68]">
                  Next Story
                </div>
                <div className="font-display text-lg text-[#121820] group-hover:text-[#0050A0] truncate">
                  {nextStory.name}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#4E5A68] group-hover:text-[#0050A0] shrink-0" />
            </Link>
          </div>
        </div>
      </article>

      {/* More Stories of Change */}
      <section className="py-14 sm:py-20 bg-[#F4F6F9] border-t border-[#D6DCE3]">
        <div className="editorial-shell space-y-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              More Stories of Change
            </h2>
            <Link
              to="/student-stories"
              className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0050A0] hover:underline shrink-0"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedStories.map((rel) => (
              <Link
                key={rel.id}
                to={`/student-stories/${rel.id}`}
                className="group block space-y-3"
              >
                <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[4/3]">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/hero/slide-3-campus.jpg';
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#008830]">
                    {rel.nativeDistrict} • {rel.university.split('(')[0].trim()}
                  </div>
                  <h3 className="font-display text-xl text-[#121820] group-hover:text-[#0050A0] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="font-reading text-[14px] text-[#4E5A68] line-clamp-2">
                    “{rel.quote}”
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Guidance CTA */}
      {onOpenHelpdesk && (
        <section className="bg-[#0050A0] text-white">
          <div className="editorial-shell py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl text-white">
                Inspired by {story.name}’s journey?
              </h2>
              <p className="font-reading text-[15px] text-[#DCE9F7]">
                Connect with our mentors for free CUET coaching and campus admission guidance.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenHelpdesk}
              className="px-6 py-3 bg-white text-[#0050A0] hover:bg-[#F4F6F9] text-[12px] font-bold uppercase tracking-[0.06em] rounded-[3px] transition-colors shrink-0 cursor-pointer"
            >
              Free Helpdesk
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
