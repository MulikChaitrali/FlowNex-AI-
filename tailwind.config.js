/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4fbf0',
          100: '#e5f6d8',
          200: '#ccf0b2',
          300: '#aee684',
          400: '#c4f042', // Main chartreuse
          500: '#9acc2a',
          600: '#76a319',
          700: '#597d16',
          800: '#233010', // Dark cards
          900: '#141c0b', // Dark background
          950: '#0a0e05', // Deepest dark
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
