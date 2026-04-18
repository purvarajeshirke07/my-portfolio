/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
        colors: {
          primary: "#2FA4D7",
          accent: "#E76F2E",
          background: "#F5E9D8",
          surface: "#FFFFFF",
          text: "#3E2C23",
        }
    },
  },
  plugins: [],
}
