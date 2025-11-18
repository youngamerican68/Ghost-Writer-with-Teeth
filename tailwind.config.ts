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
        severity: {
          green: '#16a34a',
          yellow: '#facc15',
          red: '#ef4444',
        },
      },
    },
  },
  plugins: [],
}

export default config
