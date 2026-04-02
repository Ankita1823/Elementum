/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#FFFFFF",
        accent: "#B4FF4E", // Light green highlight
        muted: "#F5F5F5",
        "soft-pink": "#FFD1DC",
        "soft-purple": "#E0BBE4",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'], // Assuming Space Grotesk based on design
      }
    },
  },
  plugins: [],
}
