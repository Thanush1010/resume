/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#0284c7', // sky-600
          primaryLight: '#e0f2fe', // sky-100
          secondary: '#059669', // emerald-600
          secondaryLight: '#d1fae5', // emerald-100
        }
      },
      boxShadow: {
        soft: '0 6px 30px rgba(2, 132, 199, 0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
      }
    },
  },
  plugins: [],
}
