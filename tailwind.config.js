/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Custom animations for the neon effects
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      // Adding glassmorphism-specific backdrop blurs if needed
      backdropBlur: {
        xs: '2px',
      },
      // You can add custom neon colors here if you want specific hex codes
      colors: {
        neonBlue: '#00f3ff',
        neonPurple: '#bc13fe',
        neonYellow: '#fefe33',
      }
    },
  },
  plugins: [],
}