/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Inter Variable"', 'Roboto', 'system-ui', 'sans-serif'] },
      colors: {
        // Sampled from real One UI 8 (SESL8) dark-mode screens
        oui: {
          bg: '#010102',
          card: '#17171a',
          pop: '#252528',
          line: 'rgba(255,255,255,0.085)',
          text: '#fafaff',
          sub: '#a2a2a3',
          dim: '#6e6e72',
          blue: '#3e91ff',
          red: '#f2414b',
          orange: '#ff7a33',
        },
      },
    },
  },
  plugins: [],
};
