module.exports = {
  content: {
    enabled: true,
    content: ['./src/**/*.{js,jsx,ts,tsx,vue}'],
  },
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        primaryDark: '#06B6D4',
        primaryColor: '#0E7490',
      },
    },
  },
}
