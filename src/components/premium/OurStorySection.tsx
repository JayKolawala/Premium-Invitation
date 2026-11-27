import React from 'react';
import { MapPin, Quote } from 'lucide-react';
import type { PartnerProfile, WeddingConfig } from '../../types/wedding';
import { BotanicalDivider } from './BotanicalOrnaments';
import { EditorialReveal, ImageCurtainReveal, ParallaxFrame } from './EditorialMotion';

interface OurStorySectionProps {
  config: WeddingConfig;
}

const PartnerCard: React.FC<{ partner: PartnerProfile; delay?: number }> = ({
  partner,
  delay = 0,
}) => (
  <EditorialReveal delay={delay}>
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-premium-border bg-premium-surface p-5 shadow-card transition-all duration-500 hover:border-premium-borderStrong sm:p-7">
      <div className="relative mb-6 overflow-hidden rounded-2xl bg-premium-surfaceAlt">
        <ImageCurtainReveal>
          <div className="aspect-[4/4.6] overflow-hidden rounded-2xl">
            <img
              src={partner.portrait}
              alt={partner.portraitAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </ImageCurtainReveal>
        <span className="absolute bottom-3 left-3 rounded-full border border-premium-border bg-premium-surface/92 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-premium-primary backdrop-blur-sm">
          {partner.roleLabel}
        </span>
      </div>

      <h3 className="font-serif text-2xl font-medium text-premium-text sm:text-3xl">
        {partner.name}
      </h3>

      {partner.parentsNote && (
        <p className="mt-1 font-sans text-xs tracking-wide text-premium-muted">
          {partner.parentsNote}
        </p>
      )}

      <p className="mt-4 font-sans text-sm leading-relaxed text-premium-text/85 sm:text-base">
        {partner.bio}
      </p>

      {partner.signatureQuote && (
        <p className="mt-5 border-l-2 border-premium-accent pl-3.5 font-serif text-sm italic text-premium-primary sm:text-base">
          “{partner.signatureQuote}”
        </p>
      )}
    </article>
  </EditorialReveal>
);

export const OurStorySection: React.FC<OurStorySectionProps> = ({ config }) => {
  const { story } = config;

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative bg-premium-surfaceAlt py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-premium-primary">
            {story.eyebrow}
          </p>
          <h2
            id="story-heading"
            className="mt-3 font-serif text-3xl font-normal text-premium-text sm:text-5xl"
          >
            {story.heading}
          </h2>
          {story.subtitle && (
            <p className="mt-4 font-sans text-sm leading-relaxed text-premium-muted sm:text-base">
              {story.subtitle}
            </p>
          )}
          <BotanicalDivider className="mt-7" />
        </EditorialReveal>

        {/* Part 1: Bride & Groom Editorial Introductions */}
        <div className="mt-12">
          {story.coupleIntroHeading && (
            <EditorialReveal>
              <p className="mb-8 text-center font-serif text-xl italic text-premium-primary sm:text-2xl">
                {story.coupleIntroHeading}
              </p>
            </EditorialReveal>
          )}
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 lg:gap-12">
            <PartnerCard partner={story.bride} delay={0.05} />
            <PartnerCard partner={story.groom} delay={0.15} />
          </div>
        </div>

        {/* Part 2: Relationship Chronicle */}
        {story.chapters.length > 0 && (
          <div className="mt-20 space-y-16 sm:mt-24 sm:space-y-24">
            {story.chapters.map((chapter, index) => {
              const reversed = index % 2 === 1;
              const hasImage = Boolean(chapter.image);

              return (
                <article
                  key={chapter.id}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {hasImage && (
                    <div
                      className={`lg:col-span-6 ${
                        reversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ImageCurtainReveal>
                        <ParallaxFrame
                          offset={22}
                          className="rounded-3xl border border-premium-border bg-premium-surface p-2.5 shadow-editorial"
                        >
                          <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                            <img
                              src={chapter.image}
                              alt={chapter.imageAlt || chapter.title}
                              loading="lazy"
                              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                            />
                          </div>
                        </ParallaxFrame>
                      </ImageCurtainReveal>
                    </div>
                  )}

                  <div
                    className={`${
                      hasImage
                        ? `lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`
                        : 'mx-auto max-w-3xl text-center lg:col-span-12'
                    }`}
                  >
                    <EditorialReveal delay={0.1}>
                      <div
                        className={`flex flex-wrap items-center gap-3 ${
                          !hasImage ? 'justify-center' : ''
                        }`}
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-premium-accent bg-premium-surface font-serif text-xs font-semibold text-premium-primary">
                          {chapter.chapterNumber}
                        </span>
                        <span className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-premium-primary">
                          {chapter.dateLabel}
                        </span>
                        {chapter.location && (
                          <span className="inline-flex items-center gap-1 font-sans text-xs text-premium-muted">
                            <MapPin className="h-3.5 w-3.5 text-premium-accent" />
                            {chapter.location}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-serif text-2xl font-normal text-premium-text sm:text-4xl">
                        {chapter.title}
                      </h3>

                      <p className="mt-4 font-sans text-sm leading-relaxed text-premium-text/85 sm:text-base">
                        {chapter.narrative}
                      </p>

                      {chapter.pullQuote && (
                        <div className="mt-6 rounded-2xl border border-premium-border bg-premium-surface p-5 shadow-card">
                          <Quote className="mb-2 h-4 w-4 text-premium-accent" />
                          <p className="font-serif text-base italic text-premium-primary sm:text-lg">
                            {chapter.pullQuote}
                          </p>
                        </div>
                      )}
                    </EditorialReveal>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
