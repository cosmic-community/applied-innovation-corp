/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd2ff',
          300: '#8eb4ff',
          400: '#588bff',
          500: '#3160ff',
          600: '#1a3df5',
          700: '#142ee1',
          800: '#1727b6',
          900: '#19288f',
          950: '#141a57',
        },
        accent: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        ink: {
          900: '#0a0e1a',
          800: '#11172a',
          700: '#1c2438',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}