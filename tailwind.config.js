/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B0B0B',
          charcoal: '#161616',
          surface: '#1F1F1F',
          surfaceHover: '#282828',
          border: '#2A2A2A',
          orange: '#FF5500',
          orangeHover: '#E04B00',
          yellow: '#FFB800',
          yellowHover: '#E5A500',
          red: '#E02424',
          gray: '#A0A0A0',
          muted: '#737373',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'ember-gradient': 'linear-gradient(135deg, #FF5500 0%, #FFB800 100%)',
        'ember-gradient-hover': 'linear-gradient(135deg, #FF661A 0%, #FFC21A 100%)',
        'dark-gradient': 'linear-gradient(180deg, #161616 0%, #0B0B0B 100%)',
        'glow-radial': 'radial-gradient(circle, rgba(255,85,0,0.18) 0%, rgba(11,11,11,0) 70%)',
        'card-gradient': 'linear-gradient(180deg, rgba(31,31,31,0.85) 0%, rgba(22,22,22,0.95) 100%)',
      },
      boxShadow: {
        'ember': '0 0 20px -3px rgba(255, 85, 0, 0.4)',
        'ember-lg': '0 0 35px -5px rgba(255, 85, 0, 0.5)',
        'yellow-glow': '0 0 20px -3px rgba(255, 184, 0, 0.35)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.45)',
      }
    },
  },
  plugins: [],
}
