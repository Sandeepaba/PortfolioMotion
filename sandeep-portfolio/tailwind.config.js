/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Manrope", "system-ui", "sans-serif"] },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,.05), 0 12px 32px -8px rgba(0,0,0,.12), 0 40px 80px -24px rgba(0,0,0,.2)",
        "soft-dark": "0 0 0 1px rgba(255,255,255,.06), 0 12px 32px -8px rgba(255,255,255,.05), 0 40px 90px -20px rgba(255,255,255,.16)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
      },
      animation: { marquee: "marquee 35s linear infinite", float: "float 6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
