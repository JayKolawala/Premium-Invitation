import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { WeddingConfig } from '../../types/wedding';
import { BotanicalDivider } from './BotanicalOrnaments';
import { EditorialReveal } from './EditorialMotion';

interface CountdownSectionProps {
  config: WeddingConfig;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calculateRemaining(isoDate: string): TimeRemaining {
  const targetMs = new Date(isoDate).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

const AnimatedDigitTile: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const prefersReduced = useReducedMotion();
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-premium-onPrimary/25 bg-premium-onPrimary/10 px-4 py-6 backdrop-blur-sm sm:px-6 sm:py-8">
      <div className="relative h-12 overflow-hidden sm:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={prefersReduced ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? undefined : { y: -20, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="block font-serif text-4xl font-normal tabular-nums text-premium-onPrimary sm:text-5xl md:text-6xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-premium-accent sm:text-xs">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC<CountdownSectionProps> = ({ config }) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(config.couple.weddingDateISO)
  );

  useEffect(() => {
    setRemaining(calculateRemaining(config.couple.weddingDateISO));
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(config.couple.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.couple.weddingDateISO]);

  const { countdown } = config;

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="relative overflow-hidden bg-premium-primary py-20 text-premium-onPrimary sm:py-24"
    >
      {/* Subtle Radial Highlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, var(--premium-secondary) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <EditorialReveal>
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-premium-accent">
            {countdown.eyebrow}
          </p>
          <h2
            id="countdown-heading"
            className="mt-3 font-serif text-3xl font-normal sm:text-5xl"
          >
            {remaining.completed ? countdown.completedHeading : countdown.heading}
          </h2>
          {countdown.subtitle && !remaining.completed && (
            <p className="mx-auto mt-3 max-w-xl font-sans text-sm opacity-85 sm:text-base">
              {countdown.subtitle}
            </p>
          )}
          <BotanicalDivider className="my-8" />
        </EditorialReveal>

        {remaining.completed ? (
          <EditorialReveal delay={0.1}>
            <div className="mx-auto max-w-xl rounded-3xl border border-white/25 bg-white/10 p-8 backdrop-blur-sm">
              <p className="font-serif text-xl italic sm:text-2xl">
                {countdown.completedMessage}
              </p>
            </div>
          </EditorialReveal>
        ) : (
          <EditorialReveal delay={0.1}>
            <div
              className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
              role="timer"
              aria-live="off"
            >
              <AnimatedDigitTile value={remaining.days} label="Days" />
              <AnimatedDigitTile value={remaining.hours} label="Hours" />
              <AnimatedDigitTile value={remaining.minutes} label="Minutes" />
              <AnimatedDigitTile value={remaining.seconds} label="Seconds" />
            </div>
            <p className="mt-8 font-serif text-base italic opacity-85 sm:text-lg">
              {config.couple.weddingDateDisplay} · {config.couple.locationDisplay}
            </p>
          </EditorialReveal>
        )}
      </div>
    </section>
  );
};
