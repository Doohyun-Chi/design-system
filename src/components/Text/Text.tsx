import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import type { TextStyle } from '../../tokens/typography.ts';
import { cssVar } from '../../tokens/css.ts';
import { cx } from '../cx.ts';
import './Text.css';

export type TextTone =
  | 'inherit'
  | 'primary'
  | 'body'
  | 'secondary'
  | 'tertiary'
  | 'accent'
  | 'danger'
  | 'success';

const toneColor: Record<Exclude<TextTone, 'inherit'>, string> = {
  primary: cssVar('color', 'text-primary'),
  body: cssVar('color', 'text-body'),
  secondary: cssVar('color', 'text-secondary'),
  tertiary: cssVar('color', 'text-tertiary'),
  accent: cssVar('color', 'accent-text'),
  danger: cssVar('color', 'danger-text'),
  success: cssVar('color', 'success-text'),
};

/** The element each style renders by default. Override with `as`. */
const defaultElement: Record<TextStyle, ElementType> = {
  display: 'h1',
  title: 'h1',
  heading: 'h2',
  subtitle: 'p',
  'item-title': 'h3',
  label: 'span',
  body: 'p',
  reading: 'div',
  small: 'p',
  caption: 'span',
  code: 'code',
  'code-block': 'pre',
};

/** The tone each style uses when none is given. */
const defaultTone: Partial<Record<TextStyle, TextTone>> = {
  display: 'primary',
  title: 'primary',
  heading: 'primary',
  'item-title': 'primary',
  label: 'primary',
  reading: 'body',
  small: 'tertiary',
  code: 'primary',
  'code-block': 'primary',
};

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** The text style preset. Defaults to `body`. */
  variant?: TextStyle;
  /** The text color, by purpose. Each variant has a sensible default. */
  tone?: TextTone;
  /** The element to render. Each variant has a semantic default (e.g. `title` → `h1`). */
  as?: ElementType;
  /** Keep to one line and cut off with an ellipsis. */
  truncate?: boolean;
  italic?: boolean;
  mono?: boolean;
  children?: ReactNode;
}

export function Text({
  variant = 'body',
  tone,
  as,
  truncate,
  italic,
  mono,
  className,
  style,
  ...rest
}: TextProps) {
  const Element = as ?? defaultElement[variant];
  const resolvedTone = tone ?? defaultTone[variant] ?? 'inherit';
  const vars = {
    '--ds-text-family': cssVar('text', variant, 'family'),
    '--ds-text-size': cssVar('text', variant, 'size'),
    '--ds-text-weight': cssVar('text', variant, 'weight'),
    '--ds-text-line-height': cssVar('text', variant, 'line-height'),
    ...(resolvedTone !== 'inherit' && { '--ds-text-color': toneColor[resolvedTone] }),
  } as CSSProperties;
  return (
    <Element
      className={cx(
        'ds-text',
        truncate && 'ds-text--truncate',
        italic && 'ds-text--italic',
        mono && 'ds-text--mono',
        className,
      )}
      style={{ ...vars, ...style }}
      {...rest}
    />
  );
}
