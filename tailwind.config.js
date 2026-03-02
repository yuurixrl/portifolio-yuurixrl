/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        canvas: "#050505",
        "canvas-soft": "#0b0b0b",
        panel: "#0d0d0d",
        line: "#252525",
        copy: "#e5e5e5",
        "copy-soft": "#a3a3a3",
        accent: "#34d399",
      },
      boxShadow: {
        soft: "0 24px 55px rgba(0, 0, 0, 0.25)",
      },
      animation: {
        "float-slow": "floatSlow 8s ease-in-out infinite",
        grain: "grain 7s steps(10) infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-3%, -4%)" },
          "20%": { transform: "translate(2%, 3%)" },
          "30%": { transform: "translate(-2%, 2%)" },
          "40%": { transform: "translate(3%, -3%)" },
          "50%": { transform: "translate(-3%, 1%)" },
          "60%": { transform: "translate(3%, 3%)" },
          "70%": { transform: "translate(-1%, -2%)" },
          "80%": { transform: "translate(2%, -1%)" },
          "90%": { transform: "translate(-2%, 2%)" },
        },
      },
    },
  },
  plugins: [],
};
