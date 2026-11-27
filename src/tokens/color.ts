/**
 * Primitive palette — raw color values. Components should never use these
 * directly; use the semantic tokens below so themes can swap values.
 */
export const palette = {
  neutral: {
    0: '#ffffff',
    50: '#f8f9fa',
    100: '#f1f3f5',
    200: '#e4e7eb',
    300: '#cfd4da',
    400: '#9aa1ab',
    500: '#6b7280',
    600: '#4b5260',
    700: '#363b46',
    800: '#23272f',
    900: '#16191f',
    950: '#0c0e12',
  },
  blue: {
    50: '#eef4ff',
    100: '#dbe7ff',
    200: '#b8cfff',
    300: '#8aafff',
    400: '#5b88fa',
    500: '#3766ec',
    600: '#2550d4',
    700: '#1e40ab',
    800: '#1d3786',
    900: '#1c3168',
  },
  red: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  green: {
    50: '#effcf4',
    100: '#d8f6e3',
    200: '#b3ebc9',
    300: '#7fd9a7',
    400: '#45bf7f',
    500: '#22a362',
    600: '#16844e',
    700: '#146941',
    800: '#145336',
    900: '#12452e',
  },
  amber: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
} as const;

const p = palette;

/**
 * Semantic color tokens, per theme. Every theme must define the same keys.
 * Names describe purpose (what), not appearance (how).
 */
export const semanticColors = {
  light: {
    'bg-canvas': p.neutral[50],
    'bg-surface': p.neutral[0],
    'bg-subtle': p.neutral[100],
    'bg-muted': p.neutral[200],
    'bg-inverse': p.neutral[900],

    'text-primary': p.neutral[900],
    'text-secondary': p.neutral[600],
    'text-tertiary': p.neutral[500],
    'text-disabled': p.neutral[400],
    'text-inverse': p.neutral[0],
    'text-on-accent': p.neutral[0],

    'border-default': p.neutral[200],
    'border-strong': p.neutral[300],
    'border-focus': p.blue[500],

    'accent-default': p.blue[600],
    'accent-hover': p.blue[700],
    'accent-subtle': p.blue[50],
    'accent-text': p.blue[700],

    'danger-default': p.red[600],
    'danger-subtle': p.red[50],
    'danger-text': p.red[700],

    'success-default': p.green[600],
    'success-subtle': p.green[50],
    'success-text': p.green[700],

    'warning-default': p.amber[500],
    'warning-subtle': p.amber[50],
    'warning-text': p.amber[800],
  },
  dark: {
    'bg-canvas': p.neutral[950],
    'bg-surface': p.neutral[900],
    'bg-subtle': p.neutral[800],
    'bg-muted': p.neutral[700],
    'bg-inverse': p.neutral[50],

    'text-primary': p.neutral[50],
    'text-secondary': p.neutral[300],
    'text-tertiary': p.neutral[400],
    'text-disabled': p.neutral[600],
    'text-inverse': p.neutral[900],
    'text-on-accent': p.neutral[0],

    'border-default': p.neutral[800],
    'border-strong': p.neutral[700],
    'border-focus': p.blue[400],

    'accent-default': p.blue[500],
    'accent-hover': p.blue[400],
    'accent-subtle': p.blue[900],
    'accent-text': p.blue[300],

    'danger-default': p.red[500],
    'danger-subtle': p.red[900],
    'danger-text': p.red[300],

    'success-default': p.green[500],
    'success-subtle': p.green[900],
    'success-text': p.green[300],

    'warning-default': p.amber[400],
    'warning-subtle': p.amber[900],
    'warning-text': p.amber[200],
  },
} as const satisfies Record<string, Record<string, string>>;

export type ThemeName = keyof typeof semanticColors;
export type SemanticColor = keyof (typeof semanticColors)['light'];
