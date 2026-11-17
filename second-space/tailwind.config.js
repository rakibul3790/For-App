/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"SamsungOne"', 'Roboto', 'system-ui', 'sans-serif'] },
      colors: {
        oneui: {
          bg: '#000000',
          card: '#171717',
          card2: '#252525',
          line: '#2e2e2e',
          text: '#fafafa',
          sub: '#9a9a9a',
          blue: '#3e91ff',
          red: '#ff5b5b',
        },
      },
      borderRadius: { oneui: '26px' },
    },
  },
  plugins: [],
};
