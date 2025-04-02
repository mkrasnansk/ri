/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    // prípadne ďalšie cesty...
  ],
  theme: {
    extend: {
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
