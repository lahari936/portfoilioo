/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Elevated pastel palette. The pinks stay, but the ink darkened and
        // the neutrals gained a warm grey so the whole thing reads editorial
        // rather than candy.
        blush: {
          light: '#FFD6E8',
          DEFAULT: '#FF9EC4',
          deep: '#C4306E', // AA-legible (5.0:1) for small text on cream
        },
        lavender: {
          light: '#F0E9FF',
          DEFAULT: '#E6D7FF',
          deep: '#8F72C9',
        },
        cream: {
          DEFAULT: '#FFF8F3',
          deep: '#FBEFE9', // alternating section wash
        },
        plum: {
          // Primary ink. Deeper than the old #4A1942 for real contrast.
          DEFAULT: '#2A1024',
          soft: '#4A1942',
          muted: '#6E5266',
        },
        rose: {
          DEFAULT: '#E8B4B8',
          deep: '#C08A8F',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.02em', // tightened display tracking
        label: '0.28em',
      },
      borderRadius: {
        soft: '16px',
        blob: '24px',
      },
      boxShadow: {
        // Tinted shadows only. Tighter and lower-opacity than before, which is
        // most of what separates "premium" from "sticker".
        petal: '0 1px 2px rgba(42,16,36,0.04), 0 8px 24px -12px rgba(224,87,143,0.28)',
        petalLg: '0 2px 4px rgba(42,16,36,0.04), 0 28px 60px -24px rgba(143,114,201,0.35)',
        glow: '0 0 0 1px rgba(255,158,196,0.45), 0 24px 60px -22px rgba(224,87,143,0.4)',
        inset: 'inset 0 1px 0 0 rgba(255,255,255,0.7)',
        hairline: '0 0 0 1px rgba(42,16,36,0.06)',
      },
      backgroundImage: {
        'mesh-blush':
          'radial-gradient(at 12% 18%, #FFD6E8 0px, transparent 50%), radial-gradient(at 88% 8%, #EDE4FF 0px, transparent 45%), radial-gradient(at 72% 78%, #F6DCDD 0px, transparent 42%), radial-gradient(at 22% 88%, #FFE6F0 0px, transparent 45%)',
        'gradient-petal': 'linear-gradient(120deg, #FF9EC4 0%, #E6D7FF 50%, #E8B4B8 100%)',
        'gradient-ink': 'linear-gradient(120deg, #2A1024 0%, #6E3159 55%, #B0537F 100%)',
        hairline:
          'linear-gradient(90deg, transparent, rgba(42,16,36,0.10) 20%, rgba(42,16,36,0.10) 80%, transparent)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -16px) scale(1.05)' },
          '66%': { transform: 'translate(-16px, 12px) scale(0.97)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '0.85', transform: 'scale(1.1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        drift: 'drift 22s ease-in-out infinite',
        wave: 'wave 22s linear infinite',
        twinkle: 'twinkle 3.4s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
};
