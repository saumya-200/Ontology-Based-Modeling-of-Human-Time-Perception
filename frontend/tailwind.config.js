/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        chrono: {
          deep: "#0f172a",
          violet: "#7c3aed",
          blue: "#3b82f6",
          glass: "rgba(255, 255, 255, 0.05)",
        }
      },
      backdropBlur: {
        xs: "2px",
      }
    },
  },
  plugins: [],
}
