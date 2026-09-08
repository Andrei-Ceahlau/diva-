/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        diva: {
          ink: '#1e3a8a',
          apple: '#dc2626',
          pencil: '#facc15',
          paper: '#fffbeb',
        },
      },
    },
  },
  plugins: [],
};
