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
      keyframes: {
        'aura-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(-24px, 18px, 0) scale(1.06)' },
        },
      },
      animation: {
        'aura-drift': 'aura-drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
