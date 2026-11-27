# Premium Wedding Invitation Template

A bespoke, romantic, editorial-style digital wedding invitation built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Design & Architecture

- **Editorial Identity**: Warm fine-art stationery paper aesthetic paired with **Playfair Display** (headings), **Alex Brush** (calligraphic flourishes), and **DM Sans** (body & forms).
- **Centralized Theme Engine**: [src/themes/premiumThemes.ts](src/themes/premiumThemes.ts) and [src/themes/ThemeProvider.tsx](src/themes/ThemeProvider.tsx) expose CSS custom properties (`--premium-*`) computed from `{ primary, secondary, background, surface, text, accent }` with automatic contrast validation.
- **Built-In Curated Palettes**:
  1. `burgundy-rose` — Burgundy, Dusty Rose & Champagne Gold *(Default)*
  2. `emerald-gold` — Emerald & Antique Gold
  3. `lavender-silver` — Lavender & Sterling Silver
  4. `navy-champagne` — Midnight Navy & Champagne
  5. `terracotta-ivory` — Terracotta & Warm Ivory
- **Dynamic Wedding Data**: All couple details, family introductions, stories, events, venue maps, gallery items, RSVP configuration, audio, and SEO metadata live in [src/types/wedding.ts](src/types/wedding.ts) and [src/config/sampleWeddings.ts](src/config/sampleWeddings.ts).
- **Sections (`src/components/premium/`)**:
  - `HeroSection` — Layered parallax editorial cover with arched couple portrait, wax-seal monogram, and `?guest=` personalization.
  - `IntroductionSection` — Fine-art stationery family invitation card with botanical ornaments.
  - `OurStorySection` — Bride & Groom portrait introductions + staggered relationship chronicle chapters.
  - `CountdownSection` — Animated tabular countdown timer with completed celebration state.
  - `CelebrationsSection` — Adaptive event layouts (1, 2, 3, or 4+ events), unique SVG emblems, dress-code swatches, and multi-day filters.
  - `VenueSection` — Layered estate showcase, hospitality notes, copy-address, embedded Google Map, and Get Directions CTA.
  - `GallerySection` — Asymmetrical editorial grid with category filters, lazy loading, and keyboard-accessible lightbox.
  - `RsvpSection` — Full RSVP form (attendance, guest count, event selection, message) persisted via `rsvpService` (`localStorage` + optional backend endpoint).
  - `ClosingSection` — Personalized thank-you spread, WhatsApp sharing, and decorative botanical footer.

## Personalization Query Parameter

- `?guest=Priya+Sharma` — Personalizes the hero welcome badge and pre-fills the RSVP name field.

## Scripts

```bash
npm install
npm run lint
npm run build
npm run dev
```
