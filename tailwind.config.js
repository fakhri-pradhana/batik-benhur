/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F4F7FC',
          100: '#E3EAF8',
          300: '#A4B9E3',
          500: '#4F75C4',
          700: '#2B5299',
          800: '#1E3F7A',
          900: '#13294B',
        },
        gold: {
          100: '#F6E9C9',
          300: '#E3C079',
          500: '#C8993E',
          600: '#A87A22',
        },
        cream: {
          DEFAULT: '#FDFBF5',
          50: '#FDFBF5',
          100: '#F7F1E3',
          200: '#EADFC6',
        },
        soga: {
          500: '#8A5A2B',
          700: '#6B4423',
        },
        ink: {
          muted: '#4A5878',
        },
        status: {
          success: '#2F7D5B',
          warning: '#B7791F',
          error: '#B3392F',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'bb-sm': '0 1px 2px rgba(19, 41, 75, 0.08)',
        'bb-md': '0 8px 24px rgba(19, 41, 75, 0.10)',
        'bb-lg': '0 20px 48px rgba(19, 41, 75, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
