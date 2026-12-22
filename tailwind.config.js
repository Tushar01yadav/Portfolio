/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', '"DM Serif Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"DM Serif Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        canvas: {
          50: '#FAF9F6',
          100: '#F4F4F2',
          200: '#E9EBEB',
          300: '#DDE0E2',
        },
        ink: {
          900: '#111215',
          800: '#1E2024',
          700: '#32363D',
          500: '#646973',
          400: '#8A909A',
          200: '#D1D5DB',
        },
        background: '#FAF9F6',
        foreground: '#111215',
        muted: {
          DEFAULT: '#EAEBED',
          foreground: '#646973',
        },
        border: 'rgba(0, 0, 0, 0.08)',
      },
      keyframes: {
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 16s linear infinite',
      }
    },
  },
  plugins: [],
}
