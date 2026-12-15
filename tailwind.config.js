/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#effafc',
          100: '#d6f1f6',
          200: '#b1e3ee',
          300: '#7ccee2',
          400: '#40b0cd',
          500: '#2594b3',
          600: '#1f7794',
          700: '#1f6079',
          800: '#215065',
          900: '#1f4456',
          950: '#0d2a39',
        },
        sand: {
          50: '#fbf8f3',
          100: '#f5eee1',
          200: '#ebdcc1',
          300: '#dec29a',
          400: '#d0a672',
          500: '#c58d55',
        },
        coral: {
          400: '#ff8a6b',
          500: '#fb6a45',
          600: '#ec4d27',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}