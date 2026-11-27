import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Pause, Play, Share2, X } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import type { AudioStatus } from '../../hooks/useWeddingAudio';

interface TopNavigationProps {
  config: WeddingConfig;
  audioStatus: AudioStatus;
  onToggleAudio: () => void;
  onShareWhatsApp: () => void;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({
  config,
  audioStatus,
  onToggleAudio,
  onShareWhatsApp,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#introduction', label: 'Invitation' },
    { href: '#story', label: 'Our Story' },
    { href: '#countdown', label: 'Countdown' },
    { href: '#celebrations', label: 'Celebrations' },
    { href: '#venue', label: 'Venue' },
    { href: '#gallery', label: 'Gallery' },
  ];

  const showAudioButton = audioStatus !== 'unavailable' && audioStatus !== 'error';
  const initial1 = config.couple.partner1First.charAt(0).toUpperCase();
  const initial2 = config.couple.partner2First.charAt(0).toUpperCase();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-premium-border bg-premium-surface/94 py-2.5 text-premium-text shadow-card backdrop-blur-md'
            : 'bg-gradient-to-b from-black/50 via-black/22 to-transparent py-3.5 text-[#FFFBF8]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          {/* Bespoke Editorial Crest & Wordmark Logo */}
          <a
            href="#hero"
            aria-label={`${config.couple.partner1First} & ${config.couple.partner2First} — Return to top`}
            className="group flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-accent"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
              {/* Ornamental Fine-Line Crest Ring */}
              <svg
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:rotate-45 ${
                  scrolled ? 'text-premium-accent' : 'text-premium-accent'
                }`}
              >
                <circle
                  cx="24"
                  cy="24"
                  r="21.5"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.8"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="17.5"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="2 2.5"
                  strokeOpacity="0.65"
                />
                <circle cx="24" cy="2.5" r="1.4" fill="currentColor" />
                <circle cx="24" cy="45.5" r="1.4" fill="currentColor" />
                <circle cx="2.5" cy="24" r="1.4" fill="currentColor" />
                <circle cx="45.5" cy="24" r="1.4" fill="currentColor" />
              </svg>

              {/* Balanced Initials Seal */}
              <div
                className={`relative flex h-8 w-8 items-center justify-center rounded-full font-serif text-[13px] font-medium tracking-tight transition-colors ${
                  scrolled
                    ? 'bg-premium-primary text-premium-onPrimary shadow-sm'
                    : 'bg-black/30 text-white backdrop-blur-sm'
                }`}
              >
                <span className="-translate-y-[1px]">{initial1}</span>
                <span className="mx-[1.5px] font-script text-sm leading-none text-premium-accent">
                  &amp;
                </span>
                <span className="translate-y-[1px]">{initial2}</span>
              </div>
            </div>

            {/* Refined Two-Tier Wordmark */}
            <div className="flex flex-col">
              <span className="flex items-baseline gap-1.5 font-serif text-lg font-medium leading-none tracking-[0.03em] sm:text-xl">
                <span>{config.couple.partner1First}</span>
                <span className="font-script text-2xl font-normal leading-none text-premium-accent">
                  &amp;
                </span>
                <span>{config.couple.partner2First}</span>
              </span>
              <span
                className={`mt-1 hidden font-sans text-[9px] font-medium uppercase tracking-[0.26em] sm:block ${
                  scrolled ? 'text-premium-muted' : 'text-white/75'
                }`}
              >
                {config.couple.weddingDateDisplay}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] opacity-85 transition-opacity hover:opacity-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Interactive Controls */}
          <div className="flex items-center gap-2">
            {showAudioButton && (
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={audioStatus === 'playing' ? 'Pause background music' : 'Play background music'}
                title={config.media?.audio?.title ?? 'Wedding Music'}
                className={`flex h-9 items-center gap-1.5 rounded-full border px-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                  scrolled
                    ? 'border-premium-border bg-premium-bg/70 text-premium-text hover:border-premium-primary'
                    : 'border-white/40 bg-black/25 text-white backdrop-blur-sm hover:bg-black/40'
                }`}
              >
                {audioStatus === 'playing' ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Music</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onShareWhatsApp}
              aria-label="Share invitation via WhatsApp"
              title="Share via WhatsApp"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                scrolled
                  ? 'border-premium-border bg-premium-bg/70 text-premium-text hover:border-premium-primary'
                  : 'border-white/40 bg-black/25 text-white backdrop-blur-sm hover:bg-black/40'
              }`}
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${
                scrolled
                  ? 'border-premium-border bg-premium-bg/70 text-premium-text'
                  : 'border-white/40 bg-black/25 text-white backdrop-blur-sm'
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Accent Hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-premium-accent"
        />
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[63px] z-30 border-b border-premium-border bg-premium-surface/96 px-6 py-6 shadow-editorial backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-premium-border pb-2.5 font-serif text-xl text-premium-text transition-colors hover:text-premium-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
