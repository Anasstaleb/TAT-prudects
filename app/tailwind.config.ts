import { type Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'system-ui'],
        body: ['"Inter"', 'system-ui'],
      },
      colors: {
        background: '#0b0b14',
        surface: '#161624',
        primary: '#6366f1',
        accent: '#f97316',
      },
      boxShadow: {
        glow: '0 0 25px rgba(99, 102, 241, 0.35)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
} satisfies Config;
