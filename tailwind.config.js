/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        hk: {
          blue: '#0b2740',
          gray: '#6b7280',
        },
      },
      boxShadow: {
        'hk-soft': '0 8px 30px rgba(11, 39, 64, 0.08)',
      },
    },
  },
  plugins: [],
};
