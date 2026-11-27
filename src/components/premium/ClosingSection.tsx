import React from 'react';
import { ArrowUp, Share2 } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { BotanicalDivider, MonogramSeal } from './BotanicalOrnaments';
import { EditorialReveal } from './EditorialMotion';

interface ClosingSectionProps {
  config: WeddingConfig;
  onShareWhatsApp: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({ config, onShareWhatsApp }) => {
  const { closing } = config;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Wedding Invitation Closing"
      className="relative overflow-hidden bg-premium-primary py-20 text-premium-onPrimary sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(circle at 50% 100%, var(--premium-secondary) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <EditorialReveal>
          <div className="mb-7 flex justify-center">
            <MonogramSeal monogram={config.couple.monogram} size="lg" />
          </div>

          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-premium-accent">
            {closing.eyebrow}
          </p>

          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-5xl">
            {closing.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-sans text-sm leading-relaxed opacity-90 sm:text-base">
            {closing.thankYouMessage}
          </p>

          <BotanicalDivider className="my-8" />

          <p className="font-script text-4xl text-premium-accent sm:text-5xl">
            {closing.coupleSignOff}
          </p>

          <p className="mt-3 font-serif text-lg opacity-90">{closing.familyNames}</p>

          <p className="mt-2 font-sans text-xs uppercase tracking-[0.24em] opacity-75">
            {closing.dateDisplay}
            {config.couple.hashtag ? ` · ${config.couple.hashtag}` : ''}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onShareWhatsApp}
              className="inline-flex items-center gap-2 rounded-full bg-premium-accent px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-premium-onAccent shadow-card transition-transform hover:-translate-y-0.5"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share on WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-premium-onPrimary/35 bg-premium-onPrimary/10 px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-premium-onPrimary backdrop-blur-sm transition-colors hover:bg-premium-onPrimary/20"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>

          <div className="mt-12 border-t border-premium-onPrimary/20 pt-6">
            <p className="font-sans text-[11px] tracking-wider opacity-70">
              {closing.footerNote || 'Crafted with love · Premium Wedding Invitation Edition'}
            </p>
          </div>
        </EditorialReveal>
      </div>
    </footer>
  );
};
