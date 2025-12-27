/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'contra-blue': '#2C4C94',
        'contra-red': '#D82800',
        'contra-green': '#00A800',
        'contra-orange': '#FC9838',
        'contra-dark': '#0C0C0C',
      },
    },
  },
  plugins: [],
}
