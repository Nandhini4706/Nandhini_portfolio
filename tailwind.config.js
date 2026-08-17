/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef2f9',
          100: '#d7e0f0',
          200: '#b0c1e2',
          300: '#8aa2d3',
          400: '#5c7cc0',
          500: '#3a5aa6',
          600: '#2a4483',
          700: '#1f3466',
          800: '#152448',
          850: '#101c39',
          900: '#0b142b',
          950: '#060c1c',
        },
        accent: {
          400: '#5b8def',
          500: '#3b6fe0',
          600: '#2857c9',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(21, 36, 72, 0.18)',
        'soft-dark': '0 8px 30px -8px rgba(0, 0, 0, 0.5)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
}
