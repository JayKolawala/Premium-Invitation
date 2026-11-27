/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        premium: {
          primary: 'var(--premium-primary)',
          secondary: 'var(--premium-secondary)',
          bg: 'var(--premium-bg)',
          surface: 'var(--premium-surface)',
          surfaceAlt: 'var(--premium-surface-alt)',
          text: 'var(--premium-text)',
          muted: 'var(--premium-text-muted)',
          accent: 'var(--premium-accent)',
          onPrimary: 'var(--premium-on-primary)',
          onSecondary: 'var(--premium-on-secondary)',
          onAccent: 'var(--premium-on-accent)',
          border: 'var(--premium-border)',
          borderStrong: 'var(--premium-border-strong)',
          tintPrimary: 'var(--premium-tint-primary)',
          tintSecondary: 'var(--premium-tint-secondary)',
          tintAccent: 'var(--premium-tint-accent)',
        },
      },
      letterSpacing: {
        editorial: '0.22em',
        wideEditorial: '0.32em',
      },
      boxShadow: {
        editorial: '0 24px 60px -18px var(--premium-shadow)',
        card: '0 14px 36px -14px var(--premium-shadow)',
      },
    },
  },
  plugins: [],
};
