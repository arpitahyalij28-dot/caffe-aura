/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: '#2B1E1A',
        'warm-cream': '#F5EFE6',
        caramel: '#B47A45',
        beige: '#D8C3A5',
        'soft-white': '#FFFDF9',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.18em',
        editorial: '0.28em',
      },
    },
  },
  plugins: [],
};
