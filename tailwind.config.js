/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // === THEME CAFE: Nâu ấm, be, hiện đại ===
        primary: {
          DEFAULT: 'rgb(var(--color-primary-rgb) / <alpha-value>)',
          pressed: 'var(--color-primary-pressed)',
          foreground: 'var(--color-primary-foreground)',
        },
        coffee: {
          50:  '#fdf8f0',
          100: '#faebd7',
          200: '#f5d4a3',
          300: '#edb86a',
          400: '#e49b3a',
          500: '#c17d2a',   // Màu chính cafe
          600: '#a0621f',
          700: '#7d4c18',
          800: '#5c3811',
          900: '#3d260b',
        },
        // Giữ các màu hệ thống của zmp-ui
        ng: { 10: 'rgb(var(--color-ng-10) / <alpha-value>)' },
        background: { DEFAULT: 'var(--color-background)' },
        inactive: {
          DEFAULT: 'var(--color-inactive)',
          foreground: 'var(--color-inactive-foreground)',
        },
        text: {
          DEFAULT: 'var(--color-text)',
          secondary: 'var(--color-text-secondary)',
          subtle: 'var(--color-text-subtle)',
        },
        border: { DEFAULT: 'var(--color-border)' },
        divider: { DEFAULT: 'var(--color-divider)' },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-in-out',
        'add-to-cart': 'add-to-cart 0.5s ease-in-out',
        'steam': 'steam 2s ease-in-out infinite',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'add-to-cart': {
          '0%': { transform: 'scale(1)' },
          '20%': { transform: 'scale(0.95)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        'steam': {
          '0%, 100%': { opacity: 0.3, transform: 'translateY(0)' },
          '50%': { opacity: 1, transform: 'translateY(-4px)' },
        },
      },
    },
  },
  corePlugins: {
    preflight: false,
    aspectRatio: false,
  },
  plugins: [require('@tailwindcss/aspect-ratio')],
}