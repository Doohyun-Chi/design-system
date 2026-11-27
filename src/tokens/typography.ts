export const fontFamily = {
  sans: "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

/** Font sizes in rem (base 16px). */
export const fontSize = {
  xs: '0.75rem', // 12
  sm: '0.875rem', // 14
  md: '1rem', // 16
  lg: '1.125rem', // 18
  xl: '1.25rem', // 20
  '2xl': '1.5rem', // 24
  '3xl': '1.875rem', // 30
  '4xl': '2.25rem', // 36
  '5xl': '3rem', // 48
} as const;

export const lineHeight = {
  tight: '1.2',
  snug: '1.35',
  normal: '1.5',
  relaxed: '1.7',
} as const;

export const letterSpacing = {
  tight: '-0.02em',
  normal: '0',
  wide: '0.04em',
} as const;

/** Composite text styles — the presets components should reach for. */
export const textStyles = {
  'display': { size: '5xl', weight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' },
  'heading-1': { size: '4xl', weight: 'bold', lineHeight: 'tight', letterSpacing: 'tight' },
  'heading-2': { size: '3xl', weight: 'semibold', lineHeight: 'tight', letterSpacing: 'tight' },
  'heading-3': { size: '2xl', weight: 'semibold', lineHeight: 'snug', letterSpacing: 'normal' },
  'heading-4': { size: 'xl', weight: 'semibold', lineHeight: 'snug', letterSpacing: 'normal' },
  'body-lg': { size: 'lg', weight: 'regular', lineHeight: 'relaxed', letterSpacing: 'normal' },
  'body': { size: 'md', weight: 'regular', lineHeight: 'normal', letterSpacing: 'normal' },
  'body-sm': { size: 'sm', weight: 'regular', lineHeight: 'normal', letterSpacing: 'normal' },
  'caption': { size: 'xs', weight: 'medium', lineHeight: 'normal', letterSpacing: 'wide' },
} as const satisfies Record<
  string,
  {
    size: keyof typeof fontSize;
    weight: keyof typeof fontWeight;
    lineHeight: keyof typeof lineHeight;
    letterSpacing: keyof typeof letterSpacing;
  }
>;
