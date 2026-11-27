import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryPhoto, WeddingConfig } from '../../types/wedding';
import { BotanicalDivider } from './BotanicalOrnaments';
import { EditorialReveal } from './EditorialMotion';

interface GallerySectionProps {
  config: WeddingConfig;
}

const SPAN_CLASSES: Record<NonNullable<GalleryPhoto['layoutSpan']>, string> = {
  feature: 'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:h-full',
  portrait: 'aspect-[3/4] md:col-span-1 md:row-span-1 md:aspect-auto md:h-full',
  landscape: 'aspect-[16/10] md:col-span-2 md:row-span-1 md:aspect-auto md:h-full',
  tall: 'aspect-[3/4] md:col-span-1 md:row-span-2 md:aspect-auto md:h-full',
};

export const GallerySection: React.FC<GallerySectionProps> = ({ config }) => {
  const { gallery } = config;
  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.items.map((item) => item.category)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [gallery.items]);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All' || categories.length === 0) return gallery.items;
    return gallery.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, categories.length, gallery.items]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeLightbox, lightboxIndex, showNext, showPrev]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="paper-grain relative bg-premium-bg py-20 pb-24 sm:py-28 sm:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-premium-primary">
            {gallery.eyebrow}
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-serif text-3xl font-normal text-premium-text sm:text-5xl"
          >
            {gallery.heading}
          </h2>
          {gallery.subtitle && (
            <p className="mt-4 font-sans text-sm leading-relaxed text-premium-muted sm:text-base">
              {gallery.subtitle}
            </p>
          )}
          <BotanicalDivider className="mt-7" />
        </EditorialReveal>

        {/* Category Filter Tabs */}
        {categories.length > 0 && (
          <div className="mt-9 flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full border px-4 py-1.5 font-sans text-xs font-medium uppercase tracking-[0.18em] transition-all ${selected
                    ? 'border-premium-primary bg-premium-primary text-premium-onPrimary'
                    : 'border-premium-border bg-premium-surface text-premium-text hover:border-premium-primary/50'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Asymmetrical Editorial Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-flow-dense grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[240px] lg:auto-rows-[270px]"
        >
          {filteredItems.map((photo, index) => {
            const spanClass = SPAN_CLASSES[photo.layoutSpan || 'portrait'];
            return (
              <motion.button
                key={photo.id}
                layout
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photograph: ${photo.caption || photo.alt}`}
                className={`group relative overflow-hidden rounded-2xl border border-premium-border bg-premium-surface p-1.5 text-left shadow-card transition-all duration-500 hover:border-premium-borderStrong hover:shadow-editorial focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-primary ${spanClass}`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/70 via-black/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-white/75">
                        {photo.category}
                      </span>
                      {photo.caption && (
                        <p className="mt-0.5 font-serif text-base text-white">{photo.caption}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption || activePhoto.alt}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black/40"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-auto object-contain"
              />
              <div className="flex items-center justify-between gap-4 bg-black/65 px-5 py-3 text-white">
                <div>
                  <p className="font-serif text-base">
                    {activePhoto.caption || activePhoto.alt}
                  </p>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-white/65">
                    {activePhoto.category}
                  </p>
                </div>
                <span className="font-sans text-xs tabular-nums text-white/75">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
