import React from 'react';
import type { WeddingConfig } from '../../types/wedding';
import { BotanicalDivider, CornerFlourish, MonogramSeal } from './BotanicalOrnaments';
import { EditorialReveal } from './EditorialMotion';

interface IntroductionSectionProps {
  config: WeddingConfig;
}

export const IntroductionSection: React.FC<IntroductionSectionProps> = ({ config }) => {
  const { introduction, couple } = config;

  return (
    <section
      id="introduction"
      aria-labelledby="introduction-heading"
      className="paper-grain relative bg-premium-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <EditorialReveal>
          <div className="relative rounded-3xl border border-premium-border bg-premium-surface px-6 py-12 shadow-editorial sm:px-14 sm:py-16">
            {/* Inner Double Frame */}
            <div
              className="pointer-events-none absolute inset-3 rounded-2xl border border-premium-border-strong/50 sm:inset-5"
              aria-hidden="true"
            />
            <CornerFlourish position="tl" className="absolute left-5 top-5 hidden sm:block" />
            <CornerFlourish position="tr" className="absolute right-5 top-5 hidden sm:block" />
            <CornerFlourish position="bl" className="absolute bottom-5 left-5 hidden sm:block" />
            <CornerFlourish position="br" className="absolute bottom-5 right-5 hidden sm:block" />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <div className="mb-6 flex justify-center">
                <MonogramSeal monogram={couple.monogram} size="sm" />
              </div>

              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-premium-primary">
                {introduction.eyebrow}
              </p>

              <h2
                id="introduction-heading"
                className="mt-3 font-serif text-3xl font-normal leading-tight text-premium-text sm:text-4xl md:text-5xl"
              >
                {introduction.heading}
              </h2>

              <BotanicalDivider className="my-7" />

              {/* Two Family Houses */}
              <div className="grid gap-8 rounded-2xl border border-premium-border bg-premium-bg/65 px-6 py-8 sm:grid-cols-2 sm:gap-10">
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-premium-muted">
                    {introduction.brideFamily.relationLabel}
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium text-premium-text sm:text-2xl">
                    {introduction.brideFamily.names}
                  </p>
                  {introduction.brideFamily.city && (
                    <p className="mt-1 font-sans text-xs tracking-wide text-premium-muted">
                      {introduction.brideFamily.city}
                    </p>
                  )}
                </div>

                <div className="border-t border-premium-border pt-6 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-premium-muted">
                    {introduction.groomFamily.relationLabel}
                  </p>
                  <p className="mt-2 font-serif text-xl font-medium text-premium-text sm:text-2xl">
                    {introduction.groomFamily.names}
                  </p>
                  {introduction.groomFamily.city && (
                    <p className="mt-1 font-sans text-xs tracking-wide text-premium-muted">
                      {introduction.groomFamily.city}
                    </p>
                  )}
                </div>
              </div>

              {/* Composed Invitation Copy */}
              <p className="mt-9 font-sans text-base leading-relaxed text-premium-text/90 sm:text-lg">
                {introduction.message}
              </p>

              {introduction.blessingQuote && (
                <blockquote className="mt-7 border-t border-premium-border pt-6 font-serif text-lg italic text-premium-primary sm:text-xl">
                  {introduction.blessingQuote}
                </blockquote>
              )}

              <p className="mt-6 font-script text-3xl text-premium-primary sm:text-4xl">
                {couple.partner1First} &amp; {couple.partner2First}
              </p>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
