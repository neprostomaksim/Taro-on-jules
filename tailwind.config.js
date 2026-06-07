/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tarot: {
          dark: '#1a1a2e',
          gold: '#d4af37',
          purple: '#4a148c',
          card: '#2d2d44',
          text: '#e0e0e0'
        }
      }
    },
  },
  plugins: [],
}
