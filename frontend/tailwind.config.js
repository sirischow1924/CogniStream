
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0B1120",
        panel: "#111C2E",
        accent: "#38BDF8",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};


