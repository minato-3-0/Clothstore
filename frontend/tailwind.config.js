module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#111827",
          light: "#374151"
        },
        accent: {
          DEFAULT: "#0ea5e9",
          dark: "#0284c7"
        }
      }
    }
  },
  plugins: []
}