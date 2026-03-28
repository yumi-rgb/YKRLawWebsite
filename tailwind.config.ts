import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F172A',
          light: '#1a2744',
          dark: '#080e1a',
        },
        charcoal: '#222222',
        cream: '#FAFAFA',
        gold: {
          DEFAULT: '#C7A84F',
          light: '#d9bf7a',
          dark: '#a8892f',
        },
        slate: '#6B7280',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', '"Playfair Display"', '"Times New Roman"', 'serif'],
        sans: ['var(--font-inter)', 'Inter', 'Arial', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#2C3242',
          },
        },
      },
    },
  },
  plugins: [],
}
export default config
