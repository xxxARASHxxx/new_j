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
        primary: '#00D9FF',
        success: '#00FF94',
        warning: '#FFB800',
        danger: '#FF6B6B',
        purple: '#9D4EDD',
        orange: '#FF6D00',
        'neo-bg': '#FFFEF2',
        'neo-text': '#1A1A1A',
        dark: {
          bg: '#1A1A1A',
          card: '#2D2D2D',
          text: '#FFFEF2'
        }
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '6': '6px',
      },
      boxShadow: {
        'neo': '6px 6px 0px 0px #1A1A1A',
        'neo-sm': '4px 4px 0px 0px #1A1A1A',
        'neo-lg': '8px 8px 0px 0px #1A1A1A',
        'neo-primary': '6px 6px 0px 0px #00D9FF',
        'neo-success': '6px 6px 0px 0px #00FF94',
        'neo-warning': '6px 6px 0px 0px #FFB800',
        'neo-danger': '6px 6px 0px 0px #FF6B6B',
        'neo-purple': '6px 6px 0px 0px #9D4EDD',
        'neo-orange': '6px 6px 0px 0px #FF6D00',
        // Dark mode shadows (colored shadows)
        'neo-dark': '6px 6px 0px 0px #FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
