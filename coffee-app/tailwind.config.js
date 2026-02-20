/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Primary surface — warm paperlike whites
        sand: {
          50:  "#FDFAF5",
          100: "#F7F2E8",
          200: "#EDE5D3",
          300: "#D9CCBA",
          400: "#BFB09A",
          500: "#9B8B75",
          600: "#7A6958",
          700: "#5C4A3A",
          800: "#3D2E20",
          900: "#1E1208",
        },
        // Warm amber accent
        amber: {
          DEFAULT: "#C47A2B",
          light:   "#F5A84A",
          pale:    "#FDF0DC",
          muted:   "#E8C080",
        },
        // Semantic aliases
        surface:  "#FDFAF5",
        card:     "#FFFFFF",
        border:   "#EDE5D3",
      },
      fontFamily: {
        lora:    ["Lora_400Regular", "serif"],
        "lora-bold": ["Lora_700Bold", "serif"],
        sans:    ["DMSans_400Regular", "sans-serif"],
        "sans-medium": ["DMSans_500Medium", "sans-serif"],
        "sans-bold":   ["DMSans_700Bold", "sans-serif"],
      },
    },
  },
  plugins: [],
};
