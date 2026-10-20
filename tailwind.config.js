/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: '#722F37',
          deep: '#4A1F27',
          light: '#8E3E47',
          50: '#FBF2F3',
          100: '#F6E4E6',
          200: '#ECC8CB',
          300: '#DFA3A8',
          400: '#C86E78',
          500: '#722F37',
          600: '#61262D',
          700: '#4A1F27',
          800: '#38161D',
          900: '#260D12',
        },
        sand: {
          DEFAULT: '#F3E8D2',
          cream: '#FBF7F0',
          dark: '#E2D2B5',
          50: '#FDFBF7',
          100: '#FBF7F0',
          200: '#F7EEDF',
          300: '#F3E8D2',
          400: '#E7D5B3',
          500: '#D5BE92',
          600: '#BA9F6F',
        },
        charcoal: '#292524',
        'muted-text': '#766C66',
        'campus-success': '#2F7D5B',
        'campus-warning': '#C18A32',
        'campus-danger': '#B83232',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
