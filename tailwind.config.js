/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        myanmar: ['Pyidaungsu', 'Noto Sans Myanmar', 'sans-serif'],
      },
      animation: {
        'bounce-in': 'bounceIn 0.4s ease-out',
        wiggle: 'wiggle 0.3s ease-in-out',
        'pop': 'pop 0.2s ease-out',
        'float-up': 'floatUp 0.7s ease-out forwards',
        'burst': 'burst 0.35s ease-out forwards',
        'shake': 'shake 0.3s ease-in-out',
        'cloud-drift': 'cloudDrift 18s linear infinite',
        'monster-wobble': 'monsterWobble 0.25s ease-in-out 2',
        'ground-shake': 'groundShake 0.3s ease-in-out',
        'miss-flash': 'missFlash 0.5s ease-out forwards',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '70%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-60px)', opacity: '0' },
        },
        burst: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '60%': { transform: 'scale(2.2)', opacity: '0.8' },
          '100%': { transform: 'scale(3)', opacity: '0' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
        cloudDrift: {
          '0%': { transform: 'translateX(-120px)' },
          '100%': { transform: 'translateX(110vw)' },
        },
        monsterWobble: {
          '0%, 100%': { transform: 'rotate(-8deg) scale(1.05)' },
          '50%': { transform: 'rotate(8deg) scale(1.05)' },
        },
        groundShake: {
          '0%, 100%': { transform: 'translateY(0)' },
          '25%': { transform: 'translateY(-3px)' },
          '75%': { transform: 'translateY(3px)' },
        },
        missFlash: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '60%': { opacity: '0.9', transform: 'scale(1.1)' },
          '100%': { opacity: '0', transform: 'scale(0.8)' },
        },
      },
    },
  },
  plugins: [],
};
