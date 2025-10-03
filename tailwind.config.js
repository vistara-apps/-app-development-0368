/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 26%, 14%)',
        text: 'hsl(210, 40%, 98%)',
        'text-muted': 'hsl(217, 20%, 70%)',
        accent: 'hsl(142, 76%, 36%)',
        'accent-light': 'hsl(142, 76%, 46%)',
        border: 'hsl(220, 13%, 28%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(221, 83%, 53%)',
        'primary-dark': 'hsl(221, 83%, 43%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(220, 20%, 18%)',
        'surface-elevated': 'hsl(220, 18%, 22%)',
        warning: 'hsl(38, 92%, 50%)',
        transit: {
          bus: 'hsl(291, 64%, 42%)',
          bike: 'hsl(142, 76%, 36%)',
          metro: 'hsl(25, 95%, 53%)',
          train: 'hsl(199, 89%, 48%)',
          rideshare: 'hsl(340, 82%, 52%)',
          walk: 'hsl(217, 20%, 70%)'
        }
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
        'xl': '20px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px'
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 26%, 8%, 0.3)',
        'elevated': '0 12px 48px hsla(220, 26%, 8%, 0.5)',
        'card-hover': '0 8px 32px hsla(220, 26%, 8%, 0.4)'
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}