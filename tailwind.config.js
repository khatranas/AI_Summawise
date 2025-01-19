module.exports = {
  purge: {
    enabled: true,
    content: ['./src/**/*.{js,jsx,ts,tsx,vue}']
  },
  theme: {
    extend: {
      colors: {
        primaryColor: '#F04D46',
      },
      fontFamily: {
        sans: ['Be Vietnam Pro', 'sans-serif']
      },
      boxShadow: {
        shadowColor: '5px 5px 30px -3px rgba(0,0,0,0.03), 0px 4px 6px -4px rgba(0,0,0,0.03)'
      }
    }
  }
}
