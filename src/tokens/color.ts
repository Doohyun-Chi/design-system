/**
 * Primitive palette — raw color values. Components should never use these
 * directly; use the semantic tokens below so themes can swap values.
 *
 * Anchored on simple-blog's colors: the warm "paper" neutrals, the brown
 * accent (#8a4b1f), the error red (#b3261e) and the hash-tag green (#0a7a2f).
 */
export const palette = {
  neutral: {
    0: '#ffffff',
    50: '#fbf8f1', // paper
    100: '#f4efe5',
    200: '#e3ded4', // border
    300: '#cfc8bc',
    400: '#a39c92', // simple-blog's original muted text (too light for text on paper)
    500: '#736d76', // muted text — 4.7:1 on paper, 5:1 on white
    600: '#5b5560', // default text
    700: '#34303a', // body text
    800: '#26222a',
    900: '#1d1a20', // strong text
    950: '#121014',
  },
  brown: {
    50: '#fbf3ec',
    100: '#f5e2d1',
    200: '#ebc4a3',
    300: '#dca072',
    400: '#c87d47',
    500: '#a9612d',
    600: '#8a4b1f', // accent
    700: '#713d19',
    800: '#5a3115',
    900: '#432510',
  },
  red: {
    50: '#fdf0ef',
    100: '#fbdcd9',
    200: '#f5b4ae',
    300: '#ec8379',
    400: '#df5449',
    500: '#c8352b',
    600: '#b3261e', // error
    700: '#93201a',
    800: '#731a15',
    900: '#561410',
  },
  green: {
    50: '#ecf9f0',
    100: '#d0f0da',
    200: '#a2e0b5',
    300: '#69c98a',
    400: '#33ad5f',
    500: '#159343',
    600: '#0a7a2f', // hash tag
    700: '#0a6227',
    800: '#0b4d20',
    900: '#0a3b1a',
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
    'text-body': p.neutral[700],
    'text-secondary': p.neutral[600],
    'text-tertiary': p.neutral[500],
    'text-disabled': p.neutral[300],
    'text-inverse': p.neutral[0],
    'text-on-accent': p.neutral[0],

    'border-default': p.neutral[200],
    'border-strong': p.neutral[300],
    'border-focus': p.brown[600],

    'accent-default': p.brown[600],
    'accent-hover': p.brown[700],
    'accent-subtle': p.brown[50],
    'accent-text': p.brown[600],

    'danger-default': p.red[600],
    'danger-hover': p.red[700],
    'danger-subtle': p.red[50],
    'danger-text': p.red[600],

    'success-default': p.green[600],
    'success-subtle': p.green[50],
    'success-text': p.green[600],

    'warning-default': p.amber[500],
    'warning-subtle': p.amber[50],
    'warning-text': p.amber[800],

    // Syntax highlighting, after GitHub's light theme (what simple-blog's highlight.js uses).
    'syntax-comment': '#6a737d',
    'syntax-keyword': '#d73a49',
    'syntax-function': '#6f42c1',
    'syntax-constant': '#005cc5',
    'syntax-string': '#032f62',
    'syntax-builtin': '#e36209',
    'syntax-tag': '#22863a',
    'syntax-addition': '#22863a',
    'syntax-addition-bg': '#f0fff4',
    'syntax-deletion': '#b31d28',
    'syntax-deletion-bg': '#ffeef0',
  },
  dark: {
    'bg-canvas': p.neutral[950],
    'bg-surface': p.neutral[900],
    'bg-subtle': p.neutral[800],
    'bg-muted': p.neutral[700],
    'bg-inverse': p.neutral[50],

    'text-primary': p.neutral[50],
    'text-body': p.neutral[200],
    'text-secondary': p.neutral[300],
    'text-tertiary': p.neutral[400],
    'text-disabled': p.neutral[600],
    'text-inverse': p.neutral[900],
    'text-on-accent': p.neutral[950],

    'border-default': p.neutral[700],
    'border-strong': p.neutral[600],
    'border-focus': p.brown[300],

    'accent-default': p.brown[400],
    'accent-hover': p.brown[300],
    'accent-subtle': p.brown[900],
    'accent-text': p.brown[300],

    'danger-default': p.red[400],
    'danger-hover': p.red[300],
    'danger-subtle': p.red[900],
    'danger-text': p.red[300],

    'success-default': p.green[400],
    'success-subtle': p.green[900],
    'success-text': p.green[300],

    'warning-default': p.amber[400],
    'warning-subtle': p.amber[900],
    'warning-text': p.amber[200],

    // Syntax highlighting, after GitHub's dark theme.
    'syntax-comment': '#8b949e',
    'syntax-keyword': '#ff7b72',
    'syntax-function': '#d2a8ff',
    'syntax-constant': '#79c0ff',
    'syntax-string': '#a5d6ff',
    'syntax-builtin': '#ffa657',
    'syntax-tag': '#7ee787',
    'syntax-addition': '#aff5b4',
    'syntax-addition-bg': '#033a16',
    'syntax-deletion': '#ffdcd7',
    'syntax-deletion-bg': '#67060c',
  },
} as const satisfies Record<string, Record<string, string>>;

export type ThemeName = keyof typeof semanticColors;
export type SemanticColor = keyof (typeof semanticColors)['light'];
