/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '380px',
      },
      colors: {
        // Warm Editorial Technology Brand Palette
        brand: {
          charcoal: '#171717',
          black: '#101010',
          ivory: '#F4F0E8',
          sand: '#D8CBB8',
          'sand-light': '#EFE9DF',
          'sand-muted': '#C5B7A2',
          copper: '#C47745',
          'copper-hover': '#AF6434',
          'copper-light': '#F6ECE4',
          'copper-dark': '#8A4E2A',
          stone: '#77736D',
          'stone-light': '#9A968F',
          'stone-dark': '#3D3B37',
          border: {
            dark: '#2A2A2A',
            light: '#E2DACD',
          }
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace']
      },
      boxShadow: {
        'warm-sm': '0 1px 2px 0 rgba(16, 16, 16, 0.05)',
        'warm-md': '0 4px 16px -2px rgba(16, 16, 16, 0.08), 0 2px 6px -1px rgba(16, 16, 16, 0.04)',
        'warm-lg': '0 12px 32px -4px rgba(16, 16, 16, 0.12), 0 4px 12px -2px rgba(16, 16, 16, 0.06)',
        'copper-glow': '0 0 24px -4px rgba(196, 119, 69, 0.35)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
