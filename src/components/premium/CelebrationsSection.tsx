import React, { useMemo, useState } from 'react';
import { Calendar, Clock, ExternalLink, MapPin, Shirt } from 'lucide-react';
import type { CelebrationEvent, WeddingConfig } from '../../types/wedding';
import { BotanicalDivider, CelebrationEventEmblem } from './BotanicalOrnaments';
import { EditorialReveal } from './EditorialMotion';

interface CelebrationsSectionProps {
  config: WeddingConfig;
}

const EventCard: React.FC<{
  event: CelebrationEvent;
  index: number;
  featuredSplit?: boolean;
}> = ({ event, index, featuredSplit = false }) => {
  return (
    <EditorialReveal delay={Math.min(index * 0.08, 0.28)}>
      <article
        className={`group overflow-hidden rounded-3xl border border-premium-border bg-premium-surface shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-premium-borderStrong hover:shadow-editorial ${
          featuredSplit ? 'grid items-stretch lg:grid-cols-12' : 'flex h-full flex-col'
        }`}
      >
        {event.image && (
          <div
            className={`relative overflow-hidden bg-premium-surfaceAlt ${
              featuredSplit ? 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]' : 'aspect-[16/10]'
            }`}
          >
            <img
              src={event.image}
              alt={event.imageAlt || event.title}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-premium-borderStrong bg-premium-surface/92 text-premium-primary shadow-sm backdrop-blur-sm">
              <CelebrationEventEmblem type={event.iconType} className="h-5 w-5" />
            </div>
          </div>
        )}

        <div
          className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
            featuredSplit ? 'lg:col-span-6 lg:p-10' : ''
          }`}
        >
          <div>
            {!event.image && (
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-premium-borderStrong bg-premium-tintPrimary text-premium-primary">
                <CelebrationEventEmblem type={event.iconType} className="h-5 w-5" />
              </div>
            )}

            {event.subtitle && (
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-premium-primary">
                {event.subtitle}
              </p>
            )}

            <h3 className="mt-2 font-serif text-2xl font-normal text-premium-text sm:text-3xl">
              {event.title}
            </h3>

            {/* Metadata Pills */}
            <div className="mt-4 space-y-2 border-y border-premium-border py-4 font-sans text-xs text-premium-text/90 sm:text-sm">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-premium-accent" />
                <span className="font-medium">{event.date}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-premium-accent" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-premium-accent" />
                <div>
                  <span className="font-medium">{event.venue}</span>
                  {event.venueAddress && (
                    <span className="block text-xs text-premium-muted">{event.venueAddress}</span>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 font-sans text-sm leading-relaxed text-premium-text/85">
              {event.description}
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {event.dressCode && (
              <div className="rounded-2xl border border-premium-border bg-premium-bg/70 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Shirt className="h-4 w-4 shrink-0 text-premium-primary" />
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-premium-muted">
                      Dress Code
                    </span>
                  </div>
                  {event.dressCodeSwatches && event.dressCodeSwatches.length > 0 && (
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {event.dressCodeSwatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3.5 w-3.5 rounded-full border border-white/80 shadow-sm"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <p className="mt-1 font-serif text-base font-medium text-premium-text">
                  {event.dressCode}
                </p>
                {event.dressCodeDetail && (
                  <p className="mt-0.5 font-sans text-xs text-premium-muted">
                    {event.dressCodeDetail}
                  </p>
                )}
              </div>
            )}

            {event.mapsUrl && (
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-premium-primary transition-colors hover:text-premium-accent"
              >
                <span>Open Venue Location</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </EditorialReveal>
  );
};

export const CelebrationsSection: React.FC<CelebrationsSectionProps> = ({ config }) => {
  const { events } = config;
  const items = events.items;

  const dayGroups = useMemo(() => {
    const groups = Array.from(
      new Set(items.map((e) => e.dayGroup).filter((d): d is string => Boolean(d)))
    );
    return groups.length > 1 ? ['All', ...groups] : [];
  }, [items]);

  const [activeDay, setActiveDay] = useState<string>('All');

  const visibleItems = useMemo(() => {
    if (activeDay === 'All' || dayGroups.length === 0) return items;
    return items.filter((item) => item.dayGroup === activeDay);
  }, [activeDay, dayGroups.length, items]);

  const count = visibleItems.length;

  return (
    <section
      id="celebrations"
      aria-labelledby="celebrations-heading"
      className="paper-grain relative bg-premium-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-premium-primary">
            {events.eyebrow}
          </p>
          <h2
            id="celebrations-heading"
            className="mt-3 font-serif text-3xl font-normal text-premium-text sm:text-5xl"
          >
            {events.heading}
          </h2>
          {events.subtitle && (
            <p className="mt-4 font-sans text-sm leading-relaxed text-premium-muted sm:text-base">
              {events.subtitle}
            </p>
          )}
          <BotanicalDivider className="mt-7" />
        </EditorialReveal>

        {/* Optional Multi-Day Filter for 4+ event weekends */}
        {dayGroups.length > 0 && items.length >= 4 && (
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {dayGroups.map((day) => {
              const selected = activeDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setActiveDay(day)}
                  className={`rounded-full border px-5 py-2 font-sans text-xs font-medium uppercase tracking-[0.18em] transition-all ${
                    selected
                      ? 'border-premium-primary bg-premium-primary text-premium-onPrimary shadow-sm'
                      : 'border-premium-border bg-premium-surface text-premium-text hover:border-premium-primary/50'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        )}

        {/* Adaptive Layout Based on Event Count */}
        <div className="mt-12">
          {count === 1 && (
            <div className="mx-auto max-w-5xl">
              <EventCard event={visibleItems[0]} index={0} featuredSplit />
            </div>
          )}

          {count === 2 && (
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
              {visibleItems.map((event, idx) => (
                <EventCard key={event.id} event={event} index={idx} />
              ))}
            </div>
          )}

          {count === 3 && (
            <div className="space-y-8">
              <EventCard event={visibleItems[0]} index={0} featuredSplit />
              <div className="grid gap-8 md:grid-cols-2">
                {visibleItems.slice(1).map((event, idx) => (
                  <EventCard key={event.id} event={event} index={idx + 1} />
                ))}
              </div>
            </div>
          )}

          {count >= 4 && (
            <div className="grid gap-8 md:grid-cols-2">
              {visibleItems.map((event, idx) => (
                <div key={event.id} className={idx % 2 === 1 ? 'md:mt-10' : ''}>
                  <EventCard event={event} index={idx} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
