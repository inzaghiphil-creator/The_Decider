/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#EEF2FF",
          100: "#E0E7FF",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          900: "#1E1B4B",
        },
      },
      fontFamily: {
        sans:    ["DMSans-Regular"],
        medium:  ["DMSans-Medium"],
        bold:    ["DMSans-Bold"],
        black:   ["DMSans-ExtraBold"],
      },
    },
  },
  plugins: [],
};
