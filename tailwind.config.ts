import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './pages/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0E0E10',
        text: '#FFFFFF',
        accent: '#FF7A00',
        money: '#00D97E',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Text', 'ui-sans-serif', 'system-ui']
      }
    },
  },
  plugins: [],
}

export default config

