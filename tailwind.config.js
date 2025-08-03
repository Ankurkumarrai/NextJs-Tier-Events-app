/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",       // ✅ this line is required
    "./components/**/*.{js,ts,jsx,tsx}" // ✅ optional, if you use components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
