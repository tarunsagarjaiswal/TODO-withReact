/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'large': '800px',
        'med': '500px',
        'small': '300px', 
        'xs': '100px',
      },
    },
  },
  plugins: [],
}