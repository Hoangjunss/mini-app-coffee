/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Modern Coffee Theme
        primary: {
          DEFAULT: '#8B5A2B',
          pressed: '#6B4423',
          light: '#D4A574',
          50: '#FFF9F2',
          100: '#FFF0E0',
          200: '#FFE0C2',
          300: '#D4A574',
          400: '#B8865A',
          500: '#8B5A2B',
          600: '#6B4423',
          700: '#4A2F18',
          800: '#2D1D0F',
          900: '#1A1008',
        },
        secondary: {
          DEFAULT: '#D4A574',
          50: '#FFFBF7',
          100: '#FFF5EB',
          200: '#FFE8D4',
          300: '#D4A574',
          400: '#C09460',
          500: '#A67C4B',
        },
        accent: {
          DEFAULT: '#2D5016',
          light: '#4A7A2B',
        },
        background: '#FFFBF7',
        surface: {
          DEFAULT: '#FFFFFF',
          elevated: '#FFF9F2',
        },
        text: {
          DEFAULT: '#1F1F1F',
          secondary: '#6B7280',
          subtle: '#9CA3AF',
        },
        border: '#E8E0D8',
        divider: 'rgba(139, 90, 43, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '28px',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(139, 90, 43, 0.08)',
        'medium': '0 8px 32px rgba(139, 90, 43, 0.12)',
        'strong': '0 12px 48px rgba(139, 90, 43, 0.18)',
        'fab': '0 8px 32px rgba(139, 90, 43, 0.35)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #8B5A2B 0%, #D4A574 100%)',
        'gradient-header': 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 100%)',
        'gradient-card': 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 100%)',
      },
      animation: {
        'bounce-add': 'bounce-add 0.3s ease-in-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
      },
      keyframes: {
        'bounce-add': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
