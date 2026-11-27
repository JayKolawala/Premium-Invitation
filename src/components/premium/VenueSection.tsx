import React, { useState } from 'react';
import { Check, Compass, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { WeddingConfig } from '../../types/wedding';
import { BotanicalDivider, CornerFlourish } from './BotanicalOrnaments';
import { EditorialReveal, ImageCurtainReveal } from './EditorialMotion';

interface VenueSectionProps {
  config: WeddingConfig;
}

export const VenueSection: React.FC<VenueSectionProps> = ({ config }) => {
  const { venue } = config;
  const [copied, setCopied] = useState(false);

  const fullAddress = [...venue.addressLines, venue.cityCountry].join(', ');

  const embedUrl =
    venue.mapsEmbedUrl ||
    (venue.coordinates
      ? `https://maps.google.com/maps?q=${venue.coordinates.lat},${venue.coordinates.lng}&z=15&output=embed`
      : `https://maps.google.com/maps?q=${encodeURIComponent(`${venue.name}, ${venue.cityCountry}`)}&z=15&output=embed`);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${fullAddress}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="relative bg-premium-surfaceAlt py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <EditorialReveal className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-premium-primary">
            {venue.eyebrow}
          </p>
          <h2
            id="venue-heading"
            className="mt-3 font-serif text-3xl font-normal text-premium-text sm:text-5xl"
          >
            {venue.heading}
          </h2>
          <BotanicalDivider className="mt-7" />
        </EditorialReveal>

        {/* Main Editorial Venue Spread */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Layered Venue Imagery */}
          <div className="relative lg:col-span-7">
            <ImageCurtainReveal>
              <div className="relative rounded-3xl border border-premium-border bg-premium-surface p-3 shadow-editorial">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl">
                  <img
                    src={venue.primaryImage}
                    alt={venue.primaryImageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </ImageCurtainReveal>

            {venue.secondaryImage && (
              <EditorialReveal
                delay={0.2}
                className="relative z-10 -mt-12 ml-auto mr-4 w-48 sm:-mt-16 sm:mr-8 sm:w-64"
              >
                <div className="rounded-2xl border border-premium-borderStrong bg-premium-surface p-2 shadow-editorial">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <img
                      src={venue.secondaryImage}
                      alt={venue.secondaryImageAlt || venue.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </EditorialReveal>
            )}
          </div>

          {/* Venue Details Card */}
          <div className="lg:col-span-5">
            <EditorialReveal delay={0.1}>
              <div className="relative rounded-3xl border border-premium-border bg-premium-surface p-7 shadow-card sm:p-9">
                <CornerFlourish position="tr" className="absolute right-4 top-4" />

                <h3 className="font-serif text-3xl font-normal text-premium-text">
                  {venue.name}
                </h3>

                {venue.tagline && (
                  <p className="mt-1.5 font-serif text-base italic text-premium-primary">
                    {venue.tagline}
                  </p>
                )}

                <p className="mt-4 font-sans text-sm leading-relaxed text-premium-text/85 sm:text-base">
                  {venue.description}
                </p>

                <div className="mt-6 rounded-2xl border border-premium-border bg-premium-bg/75 p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-premium-primary" />
                    <div className="font-sans text-sm text-premium-text">
                      {venue.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                      <p className="font-medium text-premium-muted">{venue.cityCountry}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-premium-primary px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-premium-onPrimary shadow-card transition-transform hover:-translate-y-0.5"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>{venue.directionsLabel || 'Get Directions'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-premium-border bg-premium-bg px-5 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-premium-text transition-colors hover:border-premium-primary"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-premium-primary" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Travel & Hospitality Notes */}
                {venue.travelNotes && venue.travelNotes.length > 0 && (
                  <div className="mt-7 space-y-3 border-t border-premium-border pt-6">
                    <div className="flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-premium-primary">
                      <Compass className="h-3.5 w-3.5" />
                      <span>Guest Hospitality &amp; Travel</span>
                    </div>
                    {venue.travelNotes.map((note) => (
                      <div key={note.label} className="text-xs sm:text-sm">
                        <span className="font-semibold text-premium-text">{note.label}: </span>
                        <span className="text-premium-muted">{note.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* Interactive Google Maps Integration */}
        <EditorialReveal delay={0.14} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-premium-border bg-premium-surface p-2.5 shadow-editorial">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-premium-bg sm:h-88">
              <iframe
                title={`Google Map for ${venue.name}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
