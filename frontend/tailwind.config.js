/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': "#5f6fff",
        'secondary': '#9333EA',
        'accent': '#FBBF24',
      },
      gridTemplateColumns:{
        'auto': 'repeat(auto-fit, minmax(150px, 1fr))',
      }
    },
  },
  plugins: [],
}