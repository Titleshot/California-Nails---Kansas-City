/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff6f8",
          100: "#fde9ee",
          200: "#f9d3dc",
          300: "#f5bcc9",
          400: "#ee91a9",
          500: "#e56b8b",
          600: "#d24f74",
          700: "#b13c5d",
          800: "#8f324d",
          900: "#732a40"
        },
        sand: {
          50: "#fbf7f2",
          100: "#f5ede2",
          200: "#ead9c6",
          300: "#dfc4aa",
          400: "#d1a882",
          500: "#c08a62",
          600: "#a96f4b",
          700: "#8a563b",
          800: "#6d4431",
          900: "#56372a"
        },
        gold: {
          100: "#fff4d1",
          200: "#ffe8a4",
          300: "#ffd774",
          400: "#f9c74f",
          500: "#eabf4f"
        },
        ink: {
          500: "#4a3f44",
          700: "#3a2f34",
          900: "#2b2327"
        }
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 40px rgba(56, 43, 50, 0.12)",
        lift: "0 12px 24px rgba(56, 43, 50, 0.14)"
      },
      borderRadius: {
        "2xl": "1.25rem"
      }
    }
  },
  plugins: []
};
