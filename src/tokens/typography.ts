/**
 * Pretendard (Korean + Latin, variable 45–920) for everything, D2Coding for code.
 * The @font-face rules live in src/styles/fonts.css.
 */
export const fontFamily = {
  sans: "'Pretendard Variable', system-ui, 'Segoe UI', Roboto, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif",
  mono: "'D2Coding', ui-monospace, Menlo, Consolas, monospace",
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

/** Font sizes in rem (base 16px), taken from the sizes simple-blog uses. */
export const fontSize = {
  xs: '0.75rem', // 12 — navigation items, captions
  sm: '0.85rem', // 13.6 — hints, notes, meta
  md: '1rem', // 16 — body
  lg: '1.1rem', // 17.6 — item titles
  xl: '1.2rem', // 19.2 — subtitle
  '2xl': '1.3rem', // 20.8 — section headings
  '3xl': '1.8rem', // 28.8 — page titles
  '4xl': '2.5rem', // 40 — site title
} as const;

export const lineHeight = {
  none: '1',
  tight: '1.3',
  normal: '1.5',
  relaxed: '1.8', // long-form reading
} as const;

/** Composite text styles — the presets components should reach for. */
export const textStyles = {
  'display': { size: '4xl', weight: 'semibold', lineHeight: 'none' },
  'title': { size: '3xl', weight: 'bold', lineHeight: 'tight' },
  'heading': { size: '2xl', weight: 'semibold', lineHeight: 'tight' },
  'subtitle': { size: 'xl', weight: 'regular', lineHeight: 'tight' },
  'item-title': { size: 'lg', weight: 'bold', lineHeight: 'tight' },
  'label': { size: 'md', weight: 'semibold', lineHeight: 'normal' },
  'body': { size: 'md', weight: 'regular', lineHeight: 'normal' },
  'reading': { size: 'md', weight: 'regular', lineHeight: 'relaxed' },
  'small': { size: 'sm', weight: 'regular', lineHeight: 'normal' },
  'caption': { size: 'xs', weight: 'regular', lineHeight: 'normal' },
} as const satisfies Record<
  string,
  { size: keyof typeof fontSize; weight: keyof typeof fontWeight; lineHeight: keyof typeof lineHeight }
>;

export type TextStyle = keyof typeof textStyles;
