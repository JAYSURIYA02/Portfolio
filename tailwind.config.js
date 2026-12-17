/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: '#FAF7F2',
        obsidian: '#121110',
        charcoal: '#1C1917',
        surface: '#26221F',
        lime: {
          DEFAULT: '#F08A4B',
          dim: '#D97336',
        },
        muted: '#A8A29E',
      },
      fontFamily: {
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
