/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1F2A',
          light: '#12303F'
        },
        teal: {
          DEFAULT: '#0E7C86',
          light: '#3FA7AE',
          dark: '#0A5A62'
        },
        mint: '#CFE8E4',
        amber: '#E8A33D',
        alert: {
          DEFAULT: '#D64545',
          light: '#F7DADA'
        },
        clinical: '#F7FAFA'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,31,42,0.06), 0 8px 24px -12px rgba(11,31,42,0.15)'
      }
    }
  },
  plugins: []
}
