/** @type {import('tailwindcss').Config} */

module.exports = {
  corePlugins: {
    preflight: true
  },
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    borderColor: (theme) => ({
      ...theme('colors'),
      DEFAULT: theme('colors.border', 'currentColor'),
    }),
    extend: {
      colors: {
        gray: {
          '50': '#f9fafb'
        },
        blue: {
          '500': '#3b82f6'
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
