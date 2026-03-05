/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',      // Indigo
        'primary-dark': '#4f46e5',
        'primary-light': '#818cf8',
        accent: '#8b5cf6',       // Violet accent
      }
    },
  },
  plugins: [],
}
