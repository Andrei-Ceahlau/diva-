/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        diva: {
          teal: '#0d9488',
          sky: '#38bdf8',
          sun: '#f59e0b',
          sand: '#fef3c7',
        },
      },
    },
  },
  plugins: [],
};
