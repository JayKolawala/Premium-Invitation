import type {
  PremiumThemeId,
  PremiumThemePreset,
  PremiumThemeTokens,
} from '../types/wedding';

export const PREMIUM_THEME_PRESETS: Record<PremiumThemeId, PremiumThemePreset> = {
  'burgundy-rose': {
    id: 'burgundy-rose',
    name: 'Burgundy, Dusty Rose & Champagne',
    tagline: 'Romantic heirloom claret paired with blush rose & warm gold',
    tokens: {
      primary: '#702C3B',
      secondary: '#C98D98',
      background: '#FBF3EF',
      surface: '#FFFDFC',
      text: '#38252A',
      accent: '#C5A06A',
    },
  },
  'emerald-gold': {
    id: 'emerald-gold',
    name: 'Emerald & Antique Gold',
    tagline: 'Botanical deep emerald balanced with sunlit ivory & warm gold',
    tokens: {
      primary: '#194A3E',
      secondary: '#7CA395',
      background: '#F4F7F4',
      surface: '#FCFDFC',
      text: '#1B2B25',
      accent: '#C29B52',
    },
  },
  'lavender-silver': {
    id: 'lavender-silver',
    name: 'Lavender & Sterling Silver',
    tagline: 'Soft wisteria lavender with cool platinum & deep violet ink',
    tokens: {
      primary: '#524272',
      secondary: '#B1A2CC',
      background: '#F7F5FA',
      surface: '#FDFCFE',
      text: '#261E35',
      accent: '#8B96AB',
    },
  },
  'navy-champagne': {
    id: 'navy-champagne',
    name: 'Midnight Navy & Champagne',
    tagline: 'Coastal estate navy paired with French blue & champagne silk',
    tokens: {
      primary: '#1E3054',
      secondary: '#8699B7',
      background: '#F4F6FA',
      surface: '#FCFDFE',
      text: '#192236',
      accent: '#C8AB78',
    },
  },
  'terracotta-ivory': {
    id: 'terracotta-ivory',
    name: 'Terracotta & Warm Ivory',
    tagline: 'Sun-baked Tuscan terracotta, warm clay rose & brushed brass',
    tokens: {
      primary: '#9A4832',
      secondary: '#D2927D',
      background: '#FAF4EE',
      surface: '#FFFDF9',
      text: '#34211B',
      accent: '#B98D56',
    },
  },
};

export const PREMIUM_THEME_LIST: PremiumThemePreset[] = Object.values(PREMIUM_THEME_PRESETS);

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 3) {
    return (
      '#' +
      clean
        .split('')
        .map((c) => c + c)
        .join('')
    );
  }
  return '#' + clean.slice(0, 6);
}

export function hexToRgb(hex: string): RgbColor {
  const normalized = normalizeHex(hex).replace('#', '');
  const intVal = parseInt(normalized, 16);
  if (Number.isNaN(intVal)) {
    return { r: 112, g: 44, b: 59 };
  }
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

export function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  const r = Math.round(a.r * (1 - w) + b.r * w);
  const g = Math.round(a.g * (1 - w) + b.g * w);
  const bl = Math.round(a.b * (1 - w) + b.b * w);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channels = [r, g, b].map((c) => {
    const srgb = c / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function isLightColor(hex: string): boolean {
  return relativeLuminance(hex) > 0.42;
}

export function getReadableTextColor(
  backgroundHex: string,
  lightText = '#FFFBF8',
  darkText = '#23171A'
): string {
  return contrastRatio(backgroundHex, lightText) >= contrastRatio(backgroundHex, darkText)
    ? lightText
    : darkText;
}

/**
 * Ensures small decorative labels using accent/primary colors maintain >= 4.5:1
 * contrast against the active background/surface.
 */
function ensureAccessibleInk(candidateHex: string, backgroundHex: string, fallbackHex: string): string {
  if (contrastRatio(candidateHex, backgroundHex) >= 4.5) {
    return candidateHex;
  }
  for (let step = 0.2; step <= 0.9; step += 0.15) {
    const mixed = mixHex(candidateHex, fallbackHex, step);
    if (contrastRatio(mixed, backgroundHex) >= 4.5) {
      return mixed;
    }
  }
  return fallbackHex;
}

export function buildThemeCssVariables(tokens: PremiumThemeTokens): Record<string, string> {
  const lightBg = isLightColor(tokens.background);
  const textMuted = ensureAccessibleInk(
    mixHex(tokens.text, tokens.background, lightBg ? 0.34 : 0.3),
    tokens.background,
    tokens.text
  );
  const surfaceAlt = lightBg
    ? mixHex(tokens.background, tokens.secondary, 0.14)
    : mixHex(tokens.surface, tokens.text, 0.07);

  const onPrimary = getReadableTextColor(tokens.primary, '#FFFBF8', '#1F1417');
  const onSecondary = getReadableTextColor(tokens.secondary, '#FFFBF8', '#23171A');
  const onAccent = getReadableTextColor(tokens.accent, '#FFFBF8', '#23171A');

  const scrimBase = lightBg ? mixHex(tokens.primary, '#180E11', 0.55) : tokens.background;

  return {
    '--premium-primary': tokens.primary,
    '--premium-secondary': tokens.secondary,
    '--premium-bg': tokens.background,
    '--premium-surface': tokens.surface,
    '--premium-surface-alt': surfaceAlt,
    '--premium-text': tokens.text,
    '--premium-text-muted': textMuted,
    '--premium-accent': tokens.accent,
    '--premium-on-primary': onPrimary,
    '--premium-on-secondary': onSecondary,
    '--premium-on-accent': onAccent,
    '--premium-border': rgba(tokens.primary, lightBg ? 0.15 : 0.28),
    '--premium-border-strong': rgba(tokens.accent, lightBg ? 0.45 : 0.38),
    '--premium-tint-primary': rgba(tokens.primary, lightBg ? 0.08 : 0.18),
    '--premium-tint-secondary': rgba(tokens.secondary, lightBg ? 0.16 : 0.2),
    '--premium-tint-accent': rgba(tokens.accent, lightBg ? 0.16 : 0.2),
    '--premium-shadow': rgba(tokens.text, lightBg ? 0.12 : 0.38),
    '--premium-scrim': rgba(scrimBase, 0.58),
  };
}
