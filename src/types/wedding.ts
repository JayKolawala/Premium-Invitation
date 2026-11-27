export type PremiumThemeId =
  | 'burgundy-rose'
  | 'emerald-gold'
  | 'lavender-silver'
  | 'navy-champagne'
  | 'terracotta-ivory';

export interface PremiumThemeTokens {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  accent: string;
}

export interface PremiumThemePreset {
  id: PremiumThemeId;
  name: string;
  tagline: string;
  tokens: PremiumThemeTokens;
}

export type CelebrationIconType =
  | 'floral'
  | 'music'
  | 'rings'
  | 'toast'
  | 'sparkles'
  | 'lantern';

export interface PartnerProfile {
  name: string;
  roleLabel: string;
  parentsNote?: string;
  bio: string;
  portrait: string;
  portraitAlt: string;
  signatureQuote?: string;
}

export interface StoryChapter {
  id: string;
  chapterNumber: string;
  dateLabel: string;
  title: string;
  location?: string;
  narrative: string;
  image?: string;
  imageAlt?: string;
  pullQuote?: string;
}

export interface CelebrationEvent {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  dayGroup?: string;
  time: string;
  venue: string;
  venueAddress?: string;
  dressCode?: string;
  dressCodeSwatches?: string[];
  dressCodeDetail?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  iconType: CelebrationIconType;
  mapsUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category: string;
  layoutSpan?: 'feature' | 'portrait' | 'landscape' | 'tall';
}

export interface TravelNote {
  label: string;
  detail: string;
}

export interface WeddingConfig {
  id: string;
  couple: {
    partner1First: string;
    partner1Last?: string;
    partner2First: string;
    partner2Last?: string;
    monogram: string;
    hashtag?: string;
    weddingDateISO: string;
    weddingDateDisplay: string;
    locationDisplay: string;
  };
  hero: {
    eyebrow: string;
    announcement: string;
    subtitle?: string;
    backgroundImage: string;
    backgroundImageAlt: string;
    featuredPortrait?: string;
    featuredPortraitAlt?: string;
    scrollLabel?: string;
  };
  introduction: {
    eyebrow: string;
    heading: string;
    brideFamily: {
      relationLabel: string;
      names: string;
      city?: string;
    };
    groomFamily: {
      relationLabel: string;
      names: string;
      city?: string;
    };
    message: string;
    blessingQuote?: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    subtitle?: string;
    coupleIntroHeading?: string;
    bride: PartnerProfile;
    groom: PartnerProfile;
    chapters: StoryChapter[];
  };
  countdown: {
    eyebrow: string;
    heading: string;
    subtitle?: string;
    completedHeading: string;
    completedMessage: string;
  };
  events: {
    eyebrow: string;
    heading: string;
    subtitle?: string;
    items: CelebrationEvent[];
  };
  venue: {
    eyebrow: string;
    heading: string;
    name: string;
    tagline?: string;
    addressLines: string[];
    cityCountry: string;
    description: string;
    primaryImage: string;
    primaryImageAlt: string;
    secondaryImage?: string;
    secondaryImageAlt?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
    mapsEmbedUrl?: string;
    mapsUrl: string;
    directionsLabel?: string;
    travelNotes?: TravelNote[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle?: string;
    items: GalleryPhoto[];
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    subtitle?: string;
    deadlineDisplay: string;
    maxGuests: number;
    allowEventSelection?: boolean;
    endpointUrl?: string;
    messagePlaceholder?: string;
    successTitle: string;
    successMessage: string;
  };
  closing: {
    eyebrow: string;
    heading: string;
    thankYouMessage: string;
    familyNames: string;
    coupleSignOff: string;
    dateDisplay: string;
    footerNote?: string;
  };
  media?: {
    audio?: {
      title: string;
      composer?: string;
      src: string;
    };
    whatsappShareText?: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  theme: {
    presetId: PremiumThemeId;
    customTokens?: Partial<PremiumThemeTokens>;
  };
}

export interface RsvpSubmission {
  id: string;
  weddingId: string;
  guestName: string;
  email?: string;
  attending: 'yes' | 'no';
  guestCount: number;
  selectedEvents: string[];
  message?: string;
  submittedAt: string;
  syncedToBackend: boolean;
}
