/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F2A", // near-black navy, primary text
        clinical: {
          50: "#F0FBF9",
          100: "#D7F5EF",
          200: "#AEE9DD",
          300: "#7BD8C7",
          400: "#3FC0AB",
          500: "#0F9D8E", // primary teal
          600: "#0C7F73",
          700: "#0A655C",
          800: "#084F49",
          900: "#063A36",
        },
        dusk: {
          50: "#F5F7FA",
          100: "#E4E9F0",
          200: "#C7D0DE",
          300: "#9FADC2",
          400: "#6E80A0",
          500: "#4C5D80",
          600: "#374865",
          700: "#283650",
          800: "#1B2740",
          900: "#111A2E",
        },
        pulse: "#F2603F", // sparing coral-red accent for urgent/CTA states
        amberglow: "#F5A524",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,31,42,0.06), 0 8px 24px -8px rgba(11,31,42,0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
