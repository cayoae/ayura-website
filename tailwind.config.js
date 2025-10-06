/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ayura: {
          cream: '#F4D8C4',
          terracotta: '#B35D50',
          amber: '#E18F00',
          rust: '#B9462F',
          burgundy: '#872121',
          neutral: {
            light: '#FAF8F5',
            dark: '#3A2E28',
          }
        }
      },
      fontFamily: {
        serif: ['Crimson Pro', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
