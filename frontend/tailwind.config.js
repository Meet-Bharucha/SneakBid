/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F8FAFC",        // off-white background
        card: "#FFFFFF",       // white cards
        fg: "#1F2937",         // dark gray text
        primary: "#2DD4BF",    // teal accent
        accent: "#FF6A3D",     // orange accent
      },
      borderRadius: {
        xl: "14px",
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
}
