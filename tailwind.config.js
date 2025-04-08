/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    // prípadne ďalšie cesty...
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "var(--color-brand)",
          100: "var(--color-brand)",
          200: "var(--color-brand)",
          300: "var(--color-brand)",
          400: "var(--color-brand)",
          500: "var(--color-brand)",
          600: "var(--color-brand)",
          700: "var(--color-brand)",
          800: "var(--color-brand)",
          900: "var(--color-brand)",
        },
      },
      lineHeight: {
        DEFAULT: "1.7", // Nastavíme predvolenú výšku riadku na 170%
      },
      fontFamily: {
        // Nastavíme "sans" = "Sora" (ako predvolený sans-serif)
        sans: ["var(--font-sora)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
