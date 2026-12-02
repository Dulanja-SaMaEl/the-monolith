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
        // Live Switchable Theme Tokens (Default, Palette 1, Palette 2, Palette 3)
        black: 'rgb(var(--ml-ink) / <alpha-value>)',
        median: {
          taupe: 'rgb(var(--ml-muted) / <alpha-value>)',
          'taupe-light': 'rgb(var(--ml-accent) / <alpha-value>)',
          'taupe-dark': 'rgb(var(--ml-ink) / <alpha-value>)',
          accent: 'rgb(var(--ml-accent) / <alpha-value>)',
          'accent-ink': 'rgb(var(--ml-accent-ink) / <alpha-value>)',
          accent2: 'rgb(var(--ml-accent2) / <alpha-value>)',
          'accent2-ink': 'rgb(var(--ml-accent2-ink) / <alpha-value>)',
          cream: 'rgb(var(--ml-canvas) / <alpha-value>)',
          page: 'rgb(var(--ml-page-bg) / <alpha-value>)',
          'footer-bg': 'rgb(var(--ml-footer-bg) / <alpha-value>)',
          'footer-fg': 'rgb(var(--ml-footer-fg) / <alpha-value>)',
          dark: 'rgb(var(--ml-ink) / <alpha-value>)',
          black: 'rgb(var(--ml-ink) / <alpha-value>)',
          white: '#FFFFFF',
          line: 'rgb(var(--ml-ink) / 0.16)',
          'line-dark': 'rgb(var(--ml-ink) / 0.14)',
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
