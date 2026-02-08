/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],

  // ✅ darkMode goes here (outside theme)
  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        primary: "rgb(85, 81, 227)", 
        secondary: "#2b2d77"
      }
    }
  },
  plugins: [],
}
