/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2A4A",
          light: "#2C3E63",
          dark: "#101A30",
        },
        amber: {
          DEFAULT: "#F5A623",
          light: "#FFC15E",
          dark: "#C97F0E",
        },
        teal: {
          DEFAULT: "#2A9D8F",
        },
        coral: {
          DEFAULT: "#E76F51",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
