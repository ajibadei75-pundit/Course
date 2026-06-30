/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          900: '#0f2027',
          800: '#1a3a4a',
          600: '#0d5c4a',
        },
        teal: {
          400: '#5DCAA5',
          500: '#1D9E75',
          700: '#0F6E56',
        },
      },
    },
  },
  plugins: [],
};
