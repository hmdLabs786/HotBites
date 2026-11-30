export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          studio: '#080808',
          dark: '#0B0B0B',
          charcoal: '#121212',
          surface: '#181818',
          surfaceHover: '#222222',
          border: '#282828',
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
        display: ['Anton', '"Archivo Black"', 'Impact', 'sans-serif'],
        heading: ['Syne', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'ember-gradient': 'linear-gradient(135deg, #FF5500 0%, #FFB800 100%)',
        'ember-gradient-hover': 'linear-gradient(135deg, #FF661A 0%, #FFC21A 100%)',
        'dark-gradient': 'linear-gradient(180deg, #121212 0%, #080808 100%)',
        'glow-radial': 'radial-gradient(circle, rgba(255,85,0,0.22) 0%, rgba(8,8,8,0) 70%)',
        'spotlight': 'radial-gradient(ellipse at center, rgba(255,85,0,0.18) 0%, rgba(255,184,0,0.08) 35%, rgba(8,8,8,0) 70%)',
        'card-gradient': 'linear-gradient(180deg, rgba(24,24,24,0.92) 0%, rgba(14,14,14,0.98) 100%)',
      },
      boxShadow: {
        'ember': '0 0 25px -3px rgba(255, 85, 0, 0.45)',
        'ember-lg': '0 0 45px -5px rgba(255, 85, 0, 0.6)',
        'yellow-glow': '0 0 25px -3px rgba(255, 184, 0, 0.4)',
        'card': '0 8px 30px rgba(0, 0, 0, 0.6)',
        'qsr-pop': '0 20px 40px -15px rgba(255, 85, 0, 0.35)',
      },
      animation: {
        'marquee': 'marquee 22s linear infinite',
        'marquee-reverse': 'marquee-reverse 22s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      }
    },
  },
  plugins: [],
}
