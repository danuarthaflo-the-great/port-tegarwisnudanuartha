/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* T-System Warm Palette */
        cream: '#FFF8F0',
        'cream-deep': '#FFF0E0',
        'cream-card': '#FFFFFF',

        ink: '#1A1A2E',
        'ink-mid': '#4A4A6A',
        'ink-light': '#9494B0',

        orange: '#FFA500',
        'orange-hover': '#E89400',
        'orange-light': '#FFF3E0',

        'red-bold': '#B80000',
        'red-light': '#FFE8E8',

        surface: '#FFF5E8',
        'border-warm': '#F0E6D8',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        xs: '0 1px 3px rgba(26, 26, 46, 0.05)',
        sm: '0 4px 16px rgba(255, 165, 0, 0.06)',
        md: '0 8px 32px rgba(255, 165, 0, 0.08)',
        warm: '0 16px 48px rgba(255, 165, 0, 0.12)',
        'warm-lg': '0 24px 64px rgba(255, 165, 0, 0.16)',
        glow: '0 0 24px rgba(255, 165, 0, 0.25)',
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        tight: '-0.02em',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
