/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gruv: {
          dark: "#282828",
          light: "#ebdbb2",
          yellow: "#d79921",
          green: "#98971a",
          red: "#cc241d",
          blue: "#458588",
        },
      }, 
    },
  },
  plugins: [],
}

