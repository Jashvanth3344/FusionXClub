/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#121212',
        surface: '#181818',
        flame: '#F56B19',
        amber: '#FFB347',
        ivory: '#F5F5F5',
        muted: '#AAAAAA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'flame-gradient': 'linear-gradient(135deg, #F56B19 0%, #FFB347 100%)',
        'obsidian-radial': 'radial-gradient(circle at 50% 0%, rgba(245, 107, 25, 0.14) 0%, rgba(8, 8, 8, 0) 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(245, 107, 25, 0.35)',
        'glow-sm': '0 0 20px -5px rgba(245, 107, 25, 0.25)',
      },
    },
  },
  plugins: [],
}
