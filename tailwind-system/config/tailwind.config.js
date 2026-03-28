/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./**/*.{html,js,ts,jsx,tsx,vue,svelte}'],
  theme: {
    extend: {
      // === 星群品牌色系 ===
      colors: {
        // Primary: 品牌紫
        neuro: {
          purple: '#5E5CE6',    // 主品牌色
          'purple-light': 'rgba(94,92,230,0.15)',
          'purple-dark': '#3D3C9E',
          lavender: '#BFBEFF',  // 亮色輔助
          'lavender-muted': '#9898C2',
        },
        // Accent: 漸層藍
        active: {
          blue: '#00D4FF',      // 科技藍
          'blue-dark': '#0099BB',
        },
        // Semantic
        success: '#00E676',
        warning: '#FFD740',
        error: '#FF5252',
        // Surface
        surface: {
          dark: '#0A0A0F',
          base: '#12121A',
          card: '#1A1A24',
          elevated: '#22222E',
          border: 'rgba(255,255,255,0.08)',
          'border-hover': 'rgba(94,92,230,0.5)',
        },
        // Text
        text: {
          primary: '#FFFFFF',
          secondary: '#B8B8C0',
          muted: '#6E6E7A',
        },
      },

      // === 字階系統 ===
      fontSize: {
        'display': ['clamp(3rem,8vw,6rem)', { lineHeight: '1.0', letterSpacing: '-0.04em', fontWeight: '800' }],
        'h1': ['clamp(2.5rem,6vw,4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'h2': ['clamp(1.75rem,4vw,3rem)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'h3': ['clamp(1.25rem,2.5vw,1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'small': ['0.875rem', { lineHeight: '1.6' }],
        'micro': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],
      },

      // === 間距系統 (base: 4px) ===
      spacing: {
        '0': '0',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '32': '128px',
      },

      // === 圓角系統 ===
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
        'full': '9999px',
      },

      // === 陰影系統 ===
      boxShadow: {
        'glow-sm': '0 0 12px rgba(94,92,230,0.3)',
        'glow': '0 0 24px rgba(94,92,230,0.4)',
        'glow-lg': '0 0 48px rgba(94,92,230,0.5)',
        'glow-blue': '0 0 24px rgba(0,212,255,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5)',
      },

      // === 動效系統 ===
      transitionTimingFunction: {
        'out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'DEFAULT': '200ms',
        'slow': '300ms',
        'slower': '500ms',
      },

      // === 動畫關鍵幀 ===
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in': 'slideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'marquee': 'marquee 30s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 12px rgba(94,92,230,0.3)' },
          '100%': { boxShadow: '0 0 24px rgba(94,92,230,0.6)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },

      // === 背景系統 ===
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse at 50% 0%, rgba(94,92,230,0.2) 0%, transparent 60%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
      },

      // === 特殊尺寸 ===
      width: {
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        'container': '1200px',
      },
      maxWidth: {
        'container': '1200px',
        'prose': '65ch',
      },

      // === z-index ===
      zIndex: {
        '1': '1',
        '10': '10',
        '20': '20',
        '30': '30',
        '40': '40',
        '50': '50',
        'nav': '100',
        'modal': '200',
        'toast': '300',
      },
    },
  },
  plugins: [],
}
