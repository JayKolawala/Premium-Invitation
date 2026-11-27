import React, { useCallback, useEffect, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { Music2, Pause, Play } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { useWeddingAudio } from '../../hooks/useWeddingAudio';
import { TopNavigation } from './TopNavigation';
import { HeroSection } from './HeroSection';
import { IntroductionSection } from './IntroductionSection';
import { OurStorySection } from './OurStorySection';
import { CountdownSection } from './CountdownSection';
import { CelebrationsSection } from './CelebrationsSection';
import { VenueSection } from './VenueSection';
import { GallerySection } from './GallerySection';
import { ClosingSection } from './ClosingSection';

interface PremiumInvitationTemplateProps {
  config: WeddingConfig;
}

export const PremiumInvitationTemplate: React.FC<PremiumInvitationTemplateProps> = ({
  config,
}) => {
  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const raw = new URLSearchParams(window.location.search).get('guest');
    return raw ? raw.trim() : null;
  }, []);

  const audio = useWeddingAudio(config.media?.audio?.src);

  // Sync SEO & Social Media Open Graph / Twitter metadata dynamically
  useEffect(() => {
    document.title = config.seo.title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', config.seo.description);
    setMeta('meta[property="og:title"]', config.seo.title);
    setMeta('meta[property="og:description"]', config.seo.description);
    setMeta('meta[property="og:image"]', config.seo.ogImage);
    setMeta('meta[name="twitter:title"]', config.seo.title);
    setMeta('meta[name="twitter:description"]', config.seo.description);
    setMeta('meta[name="twitter:image"]', config.seo.ogImage);
  }, [config.seo]);

  const handleShareWhatsApp = useCallback(() => {
    const baseText =
      config.media?.whatsappShareText ??
      `You are warmly invited to celebrate the wedding of ${config.couple.partner1First} & ${config.couple.partner2First} on ${config.couple.weddingDateDisplay}.`;
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const encoded = encodeURIComponent(`${baseText} ${url}`);
    window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
  }, [
    config.couple.partner1First,
    config.couple.partner2First,
    config.couple.weddingDateDisplay,
    config.media?.whatsappShareText,
  ]);

  const showFloatingAudio =
    audio.hasAudio && audio.status !== 'unavailable' && audio.status !== 'error';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-premium-bg text-premium-text">
        <TopNavigation
          config={config}
          audioStatus={audio.status}
          onToggleAudio={audio.toggle}
          onShareWhatsApp={handleShareWhatsApp}
        />

        <main>
          <HeroSection config={config} guestName={guestName} />
          <IntroductionSection config={config} />
          <OurStorySection config={config} />
          <CountdownSection config={config} />
          <CelebrationsSection config={config} />
          <VenueSection config={config} />
          <GallerySection config={config} />
        </main>

        <ClosingSection config={config} onShareWhatsApp={handleShareWhatsApp} />

        {/* Subtle User-Controlled Floating Audio Pill (Never Autoplays) */}
        {showFloatingAudio && (
          <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
            <button
              type="button"
              onClick={audio.toggle}
              aria-label={audio.isPlaying ? 'Pause ambient wedding music' : 'Play ambient wedding music'}
              className="flex items-center gap-2.5 rounded-full border border-premium-borderStrong bg-premium-surface/94 px-4 py-2.5 text-premium-text shadow-editorial backdrop-blur-md transition-transform hover:-translate-y-0.5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-premium-primary text-premium-onPrimary">
                {audio.isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                )}
              </span>
              <span className="hidden text-left sm:block">
                <span className="flex items-center gap-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-premium-primary">
                  <Music2 className="h-3 w-3" />
                  {audio.isPlaying ? 'Now Playing' : 'Soundtrack'}
                </span>
                <span className="block max-w-[140px] truncate font-sans text-xs text-premium-muted">
                  {config.media?.audio?.title}
                </span>
              </span>
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
};
