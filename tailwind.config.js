/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // يدعم الوضع الليلي عبر كلاس dark
  theme: {
    extend: {
      colors: {
        // لوحة الألوان الأساسية
        ink: {
          DEFAULT: '#14213D',
          dark: '#0E1526', // خلفية الوضع الليلي
          cardDark: '#17223B', // بطاقات الوضع الليلي
        },
        paper: {
          DEFAULT: '#FAF6EC', // عاجي
          dark: '#F3EEDF',   // نص الوضع الليلي
        },
        gold: {
          DEFAULT: '#C9A24B', // ذهبي عتيق
          hover: '#b08b3a',
          light: '#f4ebd8'
        },
        emerald: {
          DEFAULT: '#1F5F5B', // أخضر زمردي
        },
        wine: {
          DEFAULT: '#6D2E46', // عنابي للتنبيه الراقي
        },
        sand: {
          DEFAULT: '#EFE6D2', // رملي فاتح لأسطح البطاقات
        },
        charcoal: {
          DEFAULT: '#1E1E24', // نص فحمي أساسي
        },
        warmGray: {
          DEFAULT: '#6B6B76', // رمادي دافئ للنص الثانوي
        },
        // ألوان ركن الصغار (تُستخدم داخل ركن الصغار فقط)
        kids: {
          coral: '#F2836B',
          sky: '#6EC1E4',
          sun: '#F6C945',
          mint: '#9BD8B5',
        },
        // ألوان الحالات والرسائل
        status: {
          success: '#2E7D5B',
          warning: '#D9902F',
          error: '#B3382C',
          info: '#2F6690',
        }
      },
      fontFamily: {
        title: ['Amiri', 'serif'],
        body: ['Cairo', 'sans-serif'],
        kids: ['Tajawal', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'wiggle': 'wiggle 0.3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}