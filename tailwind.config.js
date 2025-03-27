/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'max-sm'  : { 'max': '575px' }, 
      'max-md'  : { 'max': '767px' }, 
      'max-lg'  : { 'max': '991px' }, 
      'max-mlg' : { 'max': '1100px' },
      'max-xl'  : { 'max': '1440px' }, 
      sm: '575px', 
      md: '767px', 
      lg: '991px', 
      xl: '1440px', 
    },
    fontFamily: {
      montserrat: ['Montserrat', 'sans-serif'],
      poppins: ['Poppins', 'sans-serif'],
    },
    extend: {},
  },
  plugins: [],
}
