/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette Abou Maliki - Vert profond, blanc, or
        brand: {
          50:  '#f0f9f4',
          100: '#dcf0e4',
          200: '#b9d8b2',
          300: '#7ec48f',
          400: '#4f8a5a',
          500: '#2e6b43',
          600: '#1e5a35',
          700: '#103e2a',
          800: '#0a2e1e',
          900: '#051a11',
        },
        gold: {
          300: '#f0d98a',
          400: '#d8c989',
          500: '#c8a84b',
          600: '#a8882e',
        },
        dark: {
          900: '#090909',
          800: '#111111',
          700: '#1a1a1a',
          600: '#222222',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-up': 'fadeUp 0.6s ease-out',
        'slide-left': 'slideLeft 0.6s ease-out',
        'slide-right': 'slideRight 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #051a11 0%, #103e2a 50%, #1e5a35 100%)',
        'gradient-gold': 'linear-gradient(135deg, #c8a84b 0%, #f0d98a 50%, #c8a84b 100%)',
        'gradient-hero': 'linear-gradient(135deg, #090909 0%, #103e2a 60%, #1e5a35 100%)',
        'shimmer-gradient': 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
      },
      boxShadow: {
        'brand': '0 4px 20px rgba(30, 90, 53, 0.4)',
        'brand-lg': '0 10px 40px rgba(30, 90, 53, 0.5)',
        'gold': '0 4px 20px rgba(200, 168, 75, 0.3)',
        'dark': '0 10px 40px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}