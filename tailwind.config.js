/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px rgba(15, 23, 42, 0.07)',
        soft: '0 18px 45px rgba(37, 99, 235, 0.14)',
        glow: '0 24px 80px rgba(37, 99, 235, 0.16)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(to right, rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.12) 1px, transparent 1px)',
        'page-pattern':
          'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.12) 1px, transparent 0), linear-gradient(135deg, rgba(255,255,255,0.95), rgba(241,245,249,0.78))',
      },
    },
  },
  plugins: [],
};
