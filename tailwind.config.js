/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.html',
    './blog/**/*.html'
  ],
  theme: {
    extend: {
      // Light "Santorini" theme. Token names are kept from the original dark theme so page markup
      // didn't have to change: "dark" is now the page/on-accent white, "text" the dark ink.
      colors: {
        aegean: {
          dark: '#FFFFFF',
          surface: '#D5E5F0',
          cyan: '#0A6CDB',
          lagoon: '#0E9F87',
          gold: '#B7860B',
          text: '#0B1F2E',
          muted: '#6C8191'
        },
        gray: {
          300: '#3E5566',
          400: '#4F6676',
          500: '#6C8191',
          600: '#8FA2B0'
        },
        red: { 400: '#C53A4C' },
        green: { 400: '#15803D' },
        yellow: { 400: '#A16207' },
        amber: { 400: '#B45309' }
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif']
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      }
    }
  },
  plugins: []
};
