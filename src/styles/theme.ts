/**
 * MONK CLI Theme Configuration - Lion/Brave Theme
 * Professional developer-focused design system with orange gradient palette
 */

export const colors = {
  // Primary Orange Gradient Palette (Lion/Brave Theme)
  primary: {
    50: '#FFF4F1',
    100: '#FFE8E0',
    200: '#FFD1C7',
    300: '#FFB4A1',
    400: '#FF8A6B',
    500: '#FF6B35', // Primary brand color
    600: '#F7931E', // Secondary brand color
    700: '#E8750D',
    800: '#D15E00',
    900: '#B24900',
    950: '#8A3600'
  },
  
  // Complementary Colors
  secondary: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617'
  },
  
  // Developer-focused accent colors
  accent: {
    blue: '#3B82F6',
    green: '#10B981',
    yellow: '#F59E0B',
    red: '#EF4444',
    purple: '#8B5CF6'
  },
  
  // Code syntax highlighting
  code: {
    bg: '#1E1E1E',
    text: '#D4D4D4',
    keyword: '#569CD6',
    string: '#CE9178',
    comment: '#6A9955',
    function: '#DCDCAA'
  }
};

export const gradients = {
  primary: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
  primaryReverse: 'linear-gradient(135deg, #F7931E 0%, #FF6B35 100%)',
  hero: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #E8750D 100%)',
  subtle: 'linear-gradient(135deg, #FFF4F1 0%, #FFE8E0 100%)',
  dark: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)'
};

export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
    display: ['Inter', 'system-ui', 'sans-serif']
  },
  
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
    '5xl': ['3rem', { lineHeight: '1' }],
    '6xl': ['3.75rem', { lineHeight: '1' }],
    '7xl': ['4.5rem', { lineHeight: '1' }],
    '8xl': ['6rem', { lineHeight: '1' }],
    '9xl': ['8rem', { lineHeight: '1' }]
  }
};

export const animations = {
  'fade-in': 'fadeIn 0.5s ease-in-out',
  'slide-up': 'slideUp 0.6s ease-out',
  'slide-down': 'slideDown 0.6s ease-out',
  'scale-in': 'scaleIn 0.4s ease-out',
  'bounce-soft': 'bounceSoft 1s ease-in-out',
  'gradient-shift': 'gradientShift 3s ease-in-out infinite',
  'pulse-orange': 'pulseOrange 2s ease-in-out infinite'
};

export const spacing = {
  'xs': '0.5rem',   // 8px
  'sm': '0.75rem',  // 12px
  'md': '1rem',     // 16px
  'lg': '1.5rem',   // 24px
  'xl': '2rem',     // 32px
  '2xl': '3rem',    // 48px
  '3xl': '4rem',    // 64px
  '4xl': '6rem',    // 96px
  '5xl': '8rem'     // 128px
};

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  orange: '0 10px 15px -3px rgb(255 107 53 / 0.1), 0 4px 6px -4px rgb(255 107 53 / 0.1)',
  'orange-lg': '0 20px 25px -5px rgb(255 107 53 / 0.1), 0 8px 10px -6px rgb(255 107 53 / 0.1)'
};

// Design tokens for consistent usage across components
export const tokens = {
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    DEFAULT: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    full: '9999px'
  },
  
  transition: {
    fast: 'all 0.15s ease',
    normal: 'all 0.3s ease',
    slow: 'all 0.5s ease'
  },
  
  zIndex: {
    backdrop: 40,
    modal: 50,
    popover: 60,
    tooltip: 70,
    notification: 80,
    max: 100
  }
};

// Component-specific theme configurations
export const components = {
  button: {
    variants: {
      primary: {
        background: gradients.primary,
        color: '#ffffff',
        fontWeight: '500',
        padding: '0.75rem 1.5rem',
        borderRadius: tokens.borderRadius.lg,
        boxShadow: shadows.orange,
        transition: tokens.transition.normal
      },
      secondary: {
        background: 'transparent',
        color: colors.primary[600],
        fontWeight: '500',
        padding: '0.75rem 1.5rem',
        borderRadius: tokens.borderRadius.lg,
        border: `1px solid ${colors.primary[600]}`,
        transition: tokens.transition.normal
      },
      ghost: {
        background: 'transparent',
        color: colors.primary[600],
        fontWeight: '500',
        padding: '0.75rem 1.5rem',
        borderRadius: tokens.borderRadius.lg,
        transition: tokens.transition.normal
      }
    },
    sizes: {
      sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
      md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
      lg: { padding: '1rem 2rem', fontSize: '1.125rem' }
    }
  },
  
  card: {
    base: {
      background: '#ffffff',
      borderRadius: tokens.borderRadius['2xl'],
      boxShadow: shadows.lg,
      padding: '1.5rem',
      border: `1px solid ${colors.secondary[200]}`
    },
    variants: {
      elevated: {
        boxShadow: shadows['orange-lg'],
        border: `1px solid ${colors.primary[200]}`
      },
      outlined: {
        border: `2px solid ${colors.primary[500]}`,
        boxShadow: 'none'
      }
    }
  },
  
  input: {
    base: {
      padding: '0.75rem 1rem',
      borderRadius: tokens.borderRadius.lg,
      border: `1px solid ${colors.secondary[300]}`,
      fontSize: '1rem',
      transition: tokens.transition.fast,
      fontFamily: typography.fontFamily.sans[0]
    },
    focus: {
      outline: `2px solid ${colors.primary[500]}`,
      outlineOffset: '2px',
      borderColor: colors.primary[500]
    }
  }
};

// Utility functions for theme usage
export const utils = {
  // Get color with opacity
  withOpacity: (color: string, opacity: number) => {
    return `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
  },
  
  // Generate gradient from theme colors
  generateGradient: (from: string, to: string, direction = '135deg') => {
    return `linear-gradient(${direction}, ${from} 0%, ${to} 100%)`;
  },
  
  // Get responsive font size
  responsiveFontSize: (base: string, sm?: string, md?: string, lg?: string) => {
    return {
      fontSize: base,
      '@media (min-width: 640px)': { fontSize: sm || base },
      '@media (min-width: 768px)': { fontSize: md || sm || base },
      '@media (min-width: 1024px)': { fontSize: lg || md || sm || base }
    };
  }
};

// Breakpoints for consistent responsive design
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// Animation presets for common use cases
export const animationPresets = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5, ease: 'easeInOut' }
  },
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.4, ease: 'easeOut' }
  },
  bounceIn: {
    initial: { opacity: 0, scale: 0.3 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.6, type: 'spring', bounce: 0.4 }
  }
};

const theme = {
  colors,
  gradients,
  typography,
  animations,
  spacing,
  shadows,
  tokens,
  components,
  utils,
  breakpoints,
  animationPresets
};

export default theme;

// Type definitions for TypeScript usage
export interface ThemeColors {
  primary: Record<string, string>;
  secondary: Record<string, string>;
  accent: Record<string, string>;
  code: Record<string, string>;
}

export interface ThemeGradients {
  primary: string;
  primaryReverse: string;
  hero: string;
  subtle: string;
  dark: string;
}

// Export commonly used theme values for quick access
export const lionTheme = {
  primary: colors.primary[500],
  secondary: colors.primary[600],
  gradient: gradients.primary,
  heroGradient: gradients.hero,
  shadowOrange: shadows.orange,
  fontSans: typography.fontFamily.sans[0],
  fontMono: typography.fontFamily.mono[0]
};

// CSS-in-JS ready theme object
export const cssVars = {
  '--color-primary': colors.primary[500],
  '--color-primary-600': colors.primary[600],
  '--color-secondary-500': colors.secondary[500],
  '--color-secondary-700': colors.secondary[700],
  '--gradient-primary': gradients.primary,
  '--gradient-hero': gradients.hero,
  '--font-sans': typography.fontFamily.sans.join(', '),
  '--font-mono': typography.fontFamily.mono.join(', '),
  '--shadow-orange': shadows.orange,
  '--border-radius-lg': tokens.borderRadius.lg,
  '--transition-normal': tokens.transition.normal
};