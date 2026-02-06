export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F7C3E',
          dark: '#0B5E2F',
          light: '#2FBF71',
        },
        eco: {
          lime: '#A3E635',
          leaf: '#65A30D',
          soft: '#D9F99D',
        },
        surface: '#F8FAFC',
        border: '#E5E7EB',
        text: {
          primary: '#0F172A',
          secondary: '#475569',
        },
        state: {
          info: '#0284C7',
          warning: '#F59E0B',
          error: '#DC2626',
          success: '#16A34A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
