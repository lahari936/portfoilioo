/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // "Soft girlish tech" palette.
        blush: {
          light: '#FFD6E8',
          DEFAULT: '#FF9EC4',
          deep: '#FF7FB0',
        },
        lavender: '#E6D7FF',
        cream: '#FFF8F3',
        plum: '#4A1942',
        rose: '#E8B4B8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Quicksand', 'Poppins', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        soft: '16px',
        blob: '24px',
      },
      boxShadow: {
        // Tinted shadows only — never harsh black.
        petal: '0 10px 30px -10px rgba(255, 158, 196, 0.45)',
        petalLg: '0 24px 60px -18px rgba(230, 215, 255, 0.75)',
        glow: '0 0 0 1px rgba(255, 158, 196, 0.35), 0 18px 45px -18px rgba(255, 158, 196, 0.65)',
        inset: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
      },
      backgroundImage: {
        'mesh-blush':
          'radial-gradient(at 15% 20%, #FFD6E8 0px, transparent 55%), radial-gradient(at 85% 10%, #E6D7FF 0px, transparent 50%), radial-gradient(at 70% 80%, #E8B4B8 0px, transparent 45%), radial-gradient(at 25% 85%, #FFD6E8 0px, transparent 50%)',
        'gradient-petal': 'linear-gradient(120deg, #FF9EC4 0%, #E6D7FF 50%, #E8B4B8 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(24px, -18px) scale(1.06)' },
          '66%': { transform: 'translate(-18px, 14px) scale(0.96)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
        wave: 'wave 18s linear infinite',
        twinkle: 'twinkle 2.8s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
};
