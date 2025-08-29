/**
 * Design Tokens - TreeQuest Design System
 * Unified design system constants for consistent UI
 */

// Breakpoints for responsive design
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280
} as const;

// Spacing system (8px base unit)
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 80,
  '5xl': 96,
  section: 120,
  component: 48,
  element: 24
} as const;

// Typography scale
export const TYPOGRAPHY = {
  fontFamily: {
    sans: 'var(--font-inter), system-ui, sans-serif',
    mono: 'var(--font-jetbrains-mono), Monaco, monospace'
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
    '6xl': '3.75rem', // 60px
    '7xl': '4.5rem',  // 72px
    '8xl': '6rem'     // 96px
  },
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2
  }
} as const;

// Color system
export const COLORS = {
  // Primary brand colors
  primary: {
    50: '#f0fdff',
    100: '#ccfbff', 
    200: '#99f6ff',
    300: '#5eebff',
    400: '#22d3ee', // Primary cyan
    500: '#06b6d4', // Secondary cyan
    600: '#0891b2',
    700: '#0e7490',
    800: '#155e75',
    900: '#164e63',
    950: '#083344'
  },
  
  // Slate scale for backgrounds and text
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617'
  },
  
  // Semantic colors
  success: {
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981'
  },
  warning: {
    300: '#fcd34d',
    400: '#fbbf24'
  },
  error: {
    500: '#f43f5e'
  },
  
  // Accent colors for features
  accent: {
    emerald: '#10b981',
    amber: '#f59e0b', 
    rose: '#f43f5e',
    indigo: '#6366f1',
    violet: '#8b5cf6'
  }
} as const;

// Gradient definitions
export const GRADIENTS = {
  primary: 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)',
  primaryReverse: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
  hero: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
  subtle: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
  dark: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
  
  // Feature gradients
  orange: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  green: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  blue: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  purple: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
} as const;

// Shadow system
export const SHADOWS = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  
  // Colored shadows
  cyan: '0 10px 15px -3px rgb(34 211 238 / 0.1), 0 4px 6px -4px rgb(34 211 238 / 0.1)',
  cyanLg: '0 20px 25px -5px rgb(34 211 238 / 0.1), 0 8px 10px -6px rgb(34 211 238 / 0.1)',
  
  // Glow effects
  glow: '0 0 20px rgba(34, 211, 238, 0.3)',
  glowStrong: '0 0 40px rgba(34, 211, 238, 0.4)'
} as const;

// Border radius system
export const RADIUS = {
  none: '0',
  sm: '0.125rem',   // 2px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px'
} as const;

// Z-index scale
export const Z_INDEX = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800
} as const;

// Component-specific tokens
export const COMPONENT_TOKENS = {
  button: {
    height: {
      sm: 32,
      md: 40,
      lg: 48
    },
    padding: {
      sm: '8px 16px',
      md: '12px 24px', 
      lg: '16px 32px'
    },
    fontSize: {
      sm: TYPOGRAPHY.fontSize.sm,
      md: TYPOGRAPHY.fontSize.base,
      lg: TYPOGRAPHY.fontSize.lg
    }
  },
  
  card: {
    padding: {
      sm: SPACING.md,
      md: SPACING.lg,
      lg: SPACING.xl
    },
    radius: RADIUS['2xl'],
    border: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropBlur: 'blur(12px)'
  },
  
  navigation: {
    height: 64,
    padding: SPACING.lg,
    backdropBlur: 'blur(8px)',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  }
} as const;

// Accessibility tokens
export const A11Y_TOKENS = {
  minTouchTarget: 44, // WCAG AAA minimum
  focusRing: {
    width: 2,
    offset: 2,
    color: COLORS.primary[400],
    style: 'solid'
  },
  contrast: {
    normal: 4.5,  // WCAG AA
    large: 3,     // WCAG AA for large text
    enhanced: 7   // WCAG AAA
  }
} as const;