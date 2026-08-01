/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: '#001845', // Rich royal navy (visible deep blue)
          900: '#002855', // Deep ocean navy
          800: '#003566', // Mid-deep sea blue
          700: '#00509d', // Mid ocean blue
          600: '#0077b6', // Vibrant ocean blue
          500: '#0096c7', // Coral reef blue
          400: '#00b4d8', // Sunlit water
          350: '#48cae4', // Clear water
          300: '#ade8f4', // Ice blue
          200: '#caf0f8', // Bioluminescent foam
        },
        biolume: {
          cyan: '#06b6d4',
          turquoise: '#0d9488',
          teal: '#14b8a6',
          blue: '#3b82f6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'wave-flow': 'wave-flow 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(6, 182, 212, 0.2), 0 0 20px rgba(6, 182, 212, 0.1)' },
          '50%': { boxShadow: '0 0 25px rgba(6, 182, 212, 0.5), 0 0 35px rgba(3, 119, 182, 0.3)' },
        },
        'wave-flow': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
