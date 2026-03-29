/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fff9f1",
        ink: "#201611",
        saffron: {
          50: "#fff6e7",
          100: "#ffebc4",
          200: "#ffd894",
          300: "#ffc05c",
          400: "#ffa32b",
          500: "#f28312",
          600: "#d8660a",
          700: "#b44c0b",
          800: "#933d10",
          900: "#783511",
        },
        terracotta: {
          50: "#fff1eb",
          100: "#ffd9ca",
          200: "#ffb394",
          300: "#ff8760",
          400: "#fc5a30",
          500: "#ee3b14",
          600: "#d02a0d",
          700: "#ac210f",
          800: "#8a1f14",
          900: "#711d15",
        },
        basil: {
          50: "#f1fbf4",
          100: "#dcefe1",
          200: "#bcdcc6",
          300: "#91c2a0",
          400: "#5fa172",
          500: "#3e8654",
          600: "#2f6b42",
          700: "#275537",
          800: "#21442d",
          900: "#1b3826",
        },
      },
      fontFamily: {
        sans: ['"Manrope"', "sans-serif"],
        display: ['"Sora"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 60px -28px rgba(42, 20, 12, 0.35)",
        panel: "0 20px 45px -24px rgba(24, 24, 27, 0.22)",
        glow: "0 28px 70px -30px rgba(255, 140, 66, 0.45)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top, rgba(255, 180, 98, 0.22), transparent 35%), radial-gradient(circle at bottom right, rgba(62, 134, 84, 0.18), transparent 28%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.8s ease forwards",
      },
    },
  },
  plugins: [],
};
