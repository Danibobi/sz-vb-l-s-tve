/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./app/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./preview/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FAF7F2",
        rose: "#E8A598",
        charcoal: "#1C1C1A",
        sage: "#7A9E7E",
        rosewash: "#FAF0ED",
        line: "#D8D0C7",
        paper: "#FEFCF8",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "Arial", "sans-serif"],
      },
      boxShadow: {
        lift: "0 18px 55px rgba(28, 28, 26, 0.09)",
      },
    },
  },
  plugins: [],
};
