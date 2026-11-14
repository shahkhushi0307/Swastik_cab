/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        swastik: {
          yellow: "#FACC15",
          amber: "#F59E0B",
          gold: "#EAB308",
          dark: "#09090B",
          carbon: "#111827",
          surface: "#F8FAFC",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        'swastik-light': {
          "primary": "#FACC15",
          "primary-content": "#09090B",
          "secondary": "#111827",
          "secondary-content": "#FFFFFF",
          "accent": "#F59E0B",
          "neutral": "#09090B",
          "base-100": "#FFFFFF",
          "base-200": "#F8FAFC",
          "base-300": "#E2E8F0",
          "info": "#0284C7",
          "success": "#16A34A",
          "warning": "#EAB308",
          "error": "#DC2626",
        },
      },
    ],
    base: true,
    styled: true,
    utils: true,
  },
}
