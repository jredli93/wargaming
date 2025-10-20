/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#fecb66",
        lightGold: "#e7b95c",
        white: '#f1f1f1',
        green: '#affac5',
        gray: '#e4e5e5',
        darkGray: '#323842',
        lightGray: '#2e333e',
        textGray: '#6e727a'

      }
    },
    backgroundImage: {
        'screen': "url('/bg/bg_smoke_water.png')",
    },
    fontFamily: {
        din: ['"DIN 2014"', 'sans-serif'],
      },
  },
  plugins: [],
}

