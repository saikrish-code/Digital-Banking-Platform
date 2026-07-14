/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#090A0F',
        darkSurface: '#141622',
        darkCard: '#1D2032',
        accentGold: '#D4AF37',
        accentTeal: '#00F5D4',
        accentIndigo: '#6366F1',
      },
    },
  },
  plugins: [],
}
