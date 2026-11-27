import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, CalendarHeart, MapPin, Sparkles } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { EDITORIAL_EASE } from './EditorialMotion';
import { BotanicalDivider, CornerFlourish, MonogramSeal } from './BotanicalOrnaments';

interface HeroSectionProps {
  config: WeddingConfig;
  guestName?: string | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config, guestName }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const portraitSrc = config.hero.featuredPortrait || config.hero.backgroundImage;
  const portraitAlt = config.hero.featuredPortraitAlt || config.hero.backgroundImageAlt;

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Wedding Invitation Hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-premium-primary pt-24 pb-16 text-[#FFFBF8] sm:pt-28 sm:pb-20"
    >
      {/* Parallax Atmospheric Backdrop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0 scale-105"
      >
        <img
          src={config.hero.backgroundImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, var(--premium-scrim) 0%, rgba(16, 8, 12, 0.58) 55%, var(--premium-scrim) 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Ambient Glow Orbs using Theme Accent & Secondary */}
      <div
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: 'var(--premium-secondary)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--premium-accent)' }}
        aria-hidden="true"
      />

      {/* Editorial Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Masthead Column */}
        <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
          {guestName && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 font-sans text-xs tracking-wide text-white backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-premium-accent" />
              <span>
                Warmly welcoming <strong className="font-semibold">{guestName}</strong>
              </span>
            </motion.div>
          )}

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-white/85"
          >
            {config.hero.eyebrow}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
            className="mt-5"
          >
            <h1 className="font-serif text-5xl font-normal leading-[1.03] tracking-tight text-white sm:text-6xl md:text-7xl xl:text-[5.25rem]">
              <span className="block">{config.couple.partner1First}</span>
              <span className="my-1 flex items-center justify-center gap-4 lg:justify-start">
                <span className="font-script text-4xl text-premium-accent sm:text-5xl md:text-6xl">
                  &amp;
                </span>
                <span>{config.couple.partner2First}</span>
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
            className="mx-auto mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-white/90 sm:text-xl lg:mx-0"
          >
            {config.hero.announcement}
          </motion.p>

          {config.hero.subtitle && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mx-auto mt-3 max-w-lg font-sans text-sm leading-relaxed text-white/75 lg:mx-0"
            >
              {config.hero.subtitle}
            </motion.p>
          )}

          {/* Date & Location Badges */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/25 px-4 py-2 font-sans text-xs uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              <CalendarHeart className="h-4 w-4 text-premium-accent" />
              <span>{config.couple.weddingDateDisplay}</span>
            </div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/25 px-4 py-2 font-sans text-xs uppercase tracking-[0.16em] text-white backdrop-blur-sm">
              <MapPin className="h-4 w-4 text-premium-accent" />
              <span>{config.couple.locationDisplay}</span>
            </div>
          </motion.div>

          {/* Editorial CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#celebrations"
              className="inline-flex items-center justify-center rounded-full bg-premium-accent px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-premium-onAccent shadow-editorial transition-transform duration-300 hover:-translate-y-0.5"
            >
              View Celebrations
            </a>
            <a
              href="#introduction"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <span>{config.hero.scrollLabel || 'Begin the Story'}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Arched Editorial Portrait */}
        <motion.div
          style={prefersReduced ? undefined : { y: portraitY }}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: EDITORIAL_EASE }}
          className="order-1 mx-auto w-full max-w-xs sm:max-w-sm lg:order-2 lg:col-span-5 lg:max-w-md"
        >
          <div className="relative p-3 sm:p-4">
            {/* Decorative Stationery Corner Flourishes */}
            <CornerFlourish position="tl" className="absolute left-0 top-0" />
            <CornerFlourish position="tr" className="absolute right-0 top-0" />
            <CornerFlourish position="bl" className="absolute bottom-0 left-0" />
            <CornerFlourish position="br" className="absolute bottom-0 right-0" />

            {/* Double Arch Frame */}
            <div className="arch-mask relative overflow-hidden border border-white/40 bg-black/20 p-2 shadow-editorial backdrop-blur-sm">
              <div className="arch-mask aspect-[4/5] overflow-hidden">
                <img
                  src={portraitSrc}
                  alt={portraitAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Monogram Wax Seal Medallion */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
              <MonogramSeal monogram={config.couple.monogram} size="md" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Hairline & Botanical Divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 hidden sm:block">
        <BotanicalDivider className="opacity-70" />
      </div>
    </section>
  );
};
