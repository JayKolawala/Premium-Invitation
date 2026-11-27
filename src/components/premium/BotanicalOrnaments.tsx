import React from 'react';
import type { CelebrationIconType } from '../../types/wedding';

interface OrnamentProps {
  className?: string;
}

/**
 * Fine-art botanical rose & olive sprig divider using currentColor / theme variables.
 */
export const BotanicalDivider: React.FC<OrnamentProps> = ({ className = '' }) => (
  <div
    className={`flex items-center justify-center gap-4 text-premium-accent ${className}`}
    aria-hidden="true"
  >
    <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-current opacity-60 sm:w-24" />
    <svg
      width="44"
      height="24"
      viewBox="0 0 44 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M22 4C20.2 7.5 19.6 10.6 22 14.5C24.4 10.6 23.8 7.5 22 4Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M22 14.5C17.5 14 13.5 12.2 10 9.5C11.8 13.4 15.2 15.8 20.5 16.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M22 14.5C26.5 14 30.5 12.2 34 9.5C32.2 13.4 28.8 15.8 23.5 16.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="22" cy="18.5" r="1.4" fill="currentColor" />
      <circle cx="6.5" cy="12" r="1" fill="currentColor" opacity="0.65" />
      <circle cx="37.5" cy="12" r="1" fill="currentColor" opacity="0.65" />
    </svg>
    <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-current opacity-60 sm:w-24" />
  </div>
);

/**
 * Circular heirloom wax-seal / monogram crest frame.
 */
export const MonogramSeal: React.FC<{ monogram: string; size?: 'sm' | 'md' | 'lg' }> = ({
  monogram,
  size = 'md',
}) => {
  const dimension =
    size === 'sm' ? 'h-12 w-12 text-xs' : size === 'lg' ? 'h-24 w-24 text-xl' : 'h-16 w-16 text-sm';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full border border-premium-accent/60 bg-premium-surface text-premium-primary shadow-card ${dimension}`}
    >
      <span
        className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-premium-accent/45"
        aria-hidden="true"
      />
      <span className="font-serif font-medium tracking-[0.14em]">{monogram}</span>
    </div>
  );
};

/**
 * Corner botanical filigree used to frame stationery cards and editorial portraits.
 */
export const CornerFlourish: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = '' }) => {
  const rotationMap = {
    tl: '',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  };

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none text-premium-accent/65 ${rotationMap[position]} ${className}`}
    >
      <path
        d="M2 28V10C2 5.58172 5.58172 2 10 2H28"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M7 22C7 13.7157 13.7157 7 22 7"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      <circle cx="9.5" cy="9.5" r="1.5" fill="currentColor" />
    </svg>
  );
};

/**
 * Maps each event iconType to a custom fine-line wedding illustration.
 */
export const CelebrationEventEmblem: React.FC<{
  type: CelebrationIconType;
  className?: string;
}> = ({ type, className = 'h-7 w-7' }) => {
  switch (type) {
    case 'floral':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 27V15M16 15C16 10.5 19.5 7 24 7C24 11.5 20.5 15 16 15ZM16 15C16 10.5 12.5 7 8 7C8 11.5 11.5 15 16 15Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 11C14.2 8.5 14.5 5.5 16 4C17.5 5.5 17.8 8.5 16 11Z"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path d="M11 27H21" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case 'music':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 22V8.5L24 6V19.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 12.5L24 10" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="9.5" cy="22.5" r="3" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="21.5" cy="20" r="3" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case 'rings':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="12.5" cy="18" r="6.5" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="19.5" cy="18" r="6.5" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M16 6.5L18.2 9.2L16 11.5L13.8 9.2L16 6.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'toast':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 7H14.5L13.5 14.5C13.2 16.5 11.8 17.8 10.5 17.8C9.2 17.8 7.8 16.5 7.5 14.5L8.5 7Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 7H23.5L24.5 14.5C24.2 16.5 22.8 17.8 21.5 17.8C20.2 17.8 18.8 16.5 18.5 14.5L17.5 7Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M10.5 18V25M8 25H13M21.5 18V25M19 25H24" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 4V7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <path
            d="M11 10.5C11 8.5 13 7 16 7C19 7 21 8.5 21 10.5L22.5 21.5H9.5L11 10.5Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M13 21.5L16 26.5L19 21.5" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
          <circle cx="16" cy="15" r="2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'sparkles':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5L18.2 13.8L27 16L18.2 18.2L16 27L13.8 18.2L5 16L13.8 13.8L16 5Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
