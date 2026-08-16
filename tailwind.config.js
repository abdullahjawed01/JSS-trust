/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#142224',
          surface: '#FFFFFF',
          surfaceElevated: '#F9F8F6',
          border: 'rgba(29, 138, 153, 0.15)',
          teal: '#1D8A99',
          tealDark: '#135C66',
          tealLight: '#E8F3F5',
          green: '#24A625',
          greenDark: '#176B18',
          greenLight: '#E9F6E9',
          yellow: '#F2CD93',
          yellowDark: '#D4AA6A',
          cream: '#F7F5EE',
          textMuted: '#64748B',
          textSecondary: '#475569',
          textLight: '#F8FAFC',
          textDark: '#1E293B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Outfit', 'sans-serif']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
