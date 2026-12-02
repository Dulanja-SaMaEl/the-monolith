/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'sans-serif'],
        inter: ['"Inter Tight"', 'sans-serif'],
        mono: ['"Inter Tight"', 'sans-serif'],
        serif: ['"Inter Tight"', 'sans-serif'],
        heading: ['Oswald', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif'],
      },
      colors: {
        // Palette 1 Trial: Deep Espresso (#382418), Warm Cream Linen (#F2E8DA), Sky Ice Blue (#8EC5FF)
        black: '#382418',
        median: {
          taupe: '#6B4F3F',
          'taupe-light': '#8EC5FF',
          'taupe-dark': '#382418',
          sky: '#8EC5FF',
          espresso: '#382418',
          cream: '#F2E8DA',
          dark: '#382418',
          black: '#382418',
          white: '#FFFDF9',
          line: 'rgba(56, 36, 24, 0.2)',
          'line-dark': 'rgba(56, 36, 24, 0.14)',
        },
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee-left': 'marqueeLeft 35s linear infinite',
        'marquee-right': 'marqueeRight 35s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marqueeLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      }
    },
  },
  plugins: [],
}
