/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        champagne: "var(--color-champagne)",
        bronze: "var(--color-bronze)",
        gold: "var(--color-gold)",
        mist: "var(--color-mist)",
        cream: "var(--color-cream)",
        graphite: "var(--color-graphite)",
        line: "var(--color-line)",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(15, 23, 42, 0.08)",
        luxe: "0 35px 100px rgba(26, 22, 18, 0.18)",
      },
      backgroundImage: {
        hero:
          "radial-gradient(circle at top left, rgba(201, 169, 97, 0.28), transparent 35%), linear-gradient(135deg, rgba(14, 18, 23, 0.98), rgba(28, 31, 36, 0.92))",
        glow:
          "radial-gradient(circle at center, rgba(201, 169, 97, 0.28), transparent 55%)",
      },
    },
  },
  plugins: [],
};
