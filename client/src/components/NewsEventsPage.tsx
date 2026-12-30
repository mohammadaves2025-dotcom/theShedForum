import React, { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { ApiService } from '../services/api';
import { PageHeroBanner } from './PageHeroBanner';

const FALLBACK_PHOTOS = [
  '/images/hero/slide-1-classroom.jpg',
  '/images/hero/slide-2-students.jpg',
  '/images/hero/slide-3-campus.jpg',
  '/images/hero/slide-4-girls.jpg',
  '/images/hero/edu-reading.jpg',
  '/images/hero/edu-workshop.jpg'
];

export const NewsEventsPage: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    ApiService.getEvents().then(setEvents);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <PageHeroBanner
        image="/gallery/manuu-unit/manuu-group-night-01.jpg"
        badgeText="News & Events"
        subtitle="Entrance drives, workshops, campus receptions, and community dialogues across India."
        alt="ShED Forum Events and Gatherings"
      />

      <section className="py-14 sm:py-20">
        <div className="editorial-shell space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#D6DCE3]">
            <h2 className="font-display text-3xl sm:text-4xl text-[#121820]">
              Recent Announcements &amp; Gatherings
            </h2>
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4E5A68] tabular-nums">
              {events.length} {events.length === 1 ? 'Entry' : 'Entries'}
            </span>
          </div>

          {events.length === 0 ? (
            <p className="font-reading text-[16px] text-[#4E5A68] py-8">
              No announcements are published yet. Check back soon for upcoming drives and sessions.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {events.map((event, idx) => (
                <article key={event.id || event._id || idx} className="flex flex-col gap-4 group">
                  <div className="overflow-hidden rounded-[6px] bg-[#E8ECF0] aspect-[16/10]">
                    <img
                      src={event.image || FALLBACK_PHOTOS[idx % FALLBACK_PHOTOS.length]}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.08em]">
                      <span className="text-[#0050A0]">{event.category || 'Event'}</span>
                      {event.date && (
                        <span className="text-[#4E5A68] inline-flex items-center gap-1 tabular-nums">
                          <Calendar className="w-3 h-3" /> {event.date}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl text-[#121820] leading-snug">
                      {event.title}
                    </h3>
                    {event.location && (
                      <div className="text-[12.5px] font-medium text-[#008830] inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {event.location}
                      </div>
                    )}
                    <p className="font-reading text-[15px] leading-[1.65] text-[#4E5A68]">
                      {event.summary}
                    </p>
                    {event.details && (
                      <p className="font-reading italic text-[13.5px] text-[#3B4654] pt-2 border-t border-[#E8ECF0]">
                        {event.details}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
