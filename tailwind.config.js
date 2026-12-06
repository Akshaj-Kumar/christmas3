/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Caveat"', '"Dancing Script"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#F6F1EA',
        espresso: '#2C2220',
        taupe: '#7D6E68',
        crimson: '#A81D3A',
        roseScript: '#C86D7C',
        blush: '#F2C6CF',
      },
    },
  },
  plugins: [],
}
