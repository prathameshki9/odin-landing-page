/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{html,js,ts,jsx,tsx}', 
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors from the style guide
        dark: '#1F2937',
        light: '#F9FAF8',
        lightGray: '#E5E7EB',
        accent: '#3882F6',
      },
      fontSize: {
        heroMain: '3rem',        // 48px
        heroLogo: '1.5rem',      // 24px
        heroSecondary: '1.125rem', // 18px
        infoHeader: '2.25rem',   // 36px
        quote: '2.25rem',        // 36px (same as infoHeader)
      },
      fontWeight: {
        light: '300',
        bold: '900',
      },
      fontFamily: {
        roboto: ['Roboto', 'serif'],
      },
    }
  },
  plugins:[],
}