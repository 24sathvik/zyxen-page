
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0c0c10',
        panel: '#16141a',
        accent: '#9b6bff',
        muted: '#AFA8B7'
      },
      borderRadius: {
        'xl2': '18px'
      }
    }
  },
  plugins: []
}
