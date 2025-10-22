// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['ui-sans-serif','system-ui','Segoe UI','Roboto','Helvetica','Arial','Noto Sans','sans-serif'],
        body: ['ui-sans-serif','system-ui','Segoe UI','Roboto','Helvetica','Arial','Noto Sans','sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f5efe7',  // light parchment
          100: '#efe6d7',
          200: '#e3d3bb',
          300: '#d3b792',
          400: '#b8906a',
          500: '#7a5336',  // primary deep brown
          600: '#5f402a',
          700: '#443021',
          800: '#2e2218',
          900: '#1d150f',
          accent: '#a24b3b', // rust/red accent from the logo
        }
      },
      boxShadow: { soft: '0 10px 25px -10px rgba(0,0,0,0.15)' }
    },
  },
  plugins: [],
}
