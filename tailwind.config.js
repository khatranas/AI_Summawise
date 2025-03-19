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
        primaryDark: '#5B21B6',
        primaryColor: '#7C3AED',
      },
    },
  },
}
