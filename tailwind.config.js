/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F4',
        porcelain: '#FFFFFF',
        pine: '#16382C',
        crimson: '#B91C1C',
        gold: '#C89B3C',
        champagne: '#E6DEC8',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        stationery:
          '0 20px 50px -15px rgba(22, 56, 44, 0.08), 0 3px 10px -2px rgba(200, 155, 60, 0.08)',
        seal:
          '0 14px 32px -6px rgba(120, 15, 15, 0.48), 0 4px 10px rgba(0, 0, 0, 0.18), inset 0 2px 5px rgba(255, 255, 255, 0.35)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
