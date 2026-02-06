/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#0abfbf',
          DEFAULT: '#08aeb0', // Brand Teal
          dark: '#068d8f',
        },
        secondary: {
          light: '#3B82F6',
          DEFAULT: '#0066CC', // Medical Blue
          dark: '#1D4ED8',
        },
        accent: {
          green: '#10B981',
          gold: '#F59E0B',
        },
        medical: {
          dark: '#0F172A',
          gray: '#F8FAFC',
          light: '#F1F5F9',
          text: '#1E293B',
        }
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
