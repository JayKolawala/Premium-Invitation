import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  PremiumThemeId,
  PremiumThemePreset,
  PremiumThemeTokens,
} from '../types/wedding';
import {
  buildThemeCssVariables,
  isLightColor,
  PREMIUM_THEME_LIST,
  PREMIUM_THEME_PRESETS,
} from './premiumThemes';

interface ThemeContextValue {
  activePreset: PremiumThemePreset;
  tokens: PremiumThemeTokens;
  isLightBase: boolean;
  presets: PremiumThemePreset[];
  setPresetId: (id: PremiumThemeId) => void;
  setCustomTokens: (overrides?: Partial<PremiumThemeTokens>) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface PremiumThemeProviderProps {
  initialPresetId?: PremiumThemeId;
  initialCustomTokens?: Partial<PremiumThemeTokens>;
  children: React.ReactNode;
}

export const PremiumThemeProvider: React.FC<PremiumThemeProviderProps> = ({
  initialPresetId = 'burgundy-rose',
  initialCustomTokens,
  children,
}) => {
  const [presetId, setPresetIdState] = useState<PremiumThemeId>(() =>
    initialPresetId in PREMIUM_THEME_PRESETS ? initialPresetId : 'burgundy-rose'
  );
  const [customTokens, setCustomTokens] = useState<Partial<PremiumThemeTokens> | undefined>(
    initialCustomTokens
  );

  useEffect(() => {
    setPresetIdState(
      initialPresetId in PREMIUM_THEME_PRESETS ? initialPresetId : 'burgundy-rose'
    );
    setCustomTokens(initialCustomTokens);
  }, [initialPresetId, initialCustomTokens]);

  const activePreset = PREMIUM_THEME_PRESETS[presetId] ?? PREMIUM_THEME_PRESETS['burgundy-rose'];

  const resolvedTokens = useMemo<PremiumThemeTokens>(
    () => ({
      ...activePreset.tokens,
      ...customTokens,
    }),
    [activePreset, customTokens]
  );

  const cssVariables = useMemo(
    () => buildThemeCssVariables(resolvedTokens),
    [resolvedTokens]
  );

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(cssVariables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTokens.background);
    }
  }, [cssVariables, resolvedTokens.background]);

  const handleSetPresetId = (id: PremiumThemeId) => {
    setPresetIdState(id);
    setCustomTokens(undefined);
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      activePreset,
      tokens: resolvedTokens,
      isLightBase: isLightColor(resolvedTokens.background),
      presets: PREMIUM_THEME_LIST,
      setPresetId: handleSetPresetId,
      setCustomTokens,
    }),
    [activePreset, resolvedTokens]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        className="min-h-screen bg-premium-bg text-premium-text transition-colors duration-500"
        style={cssVariables as React.CSSProperties}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export function usePremiumTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('usePremiumTheme must be used within a PremiumThemeProvider');
  }
  return ctx;
}
