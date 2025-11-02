import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        electro: {
          bg: '#0b1020',
          panel: '#12172b',
          accent: '#6ee7ff',
          accent2: '#a78bfa',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
