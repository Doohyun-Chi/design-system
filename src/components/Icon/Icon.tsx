import type { IconProps as TablerIconProps, TablerIcon } from '@tabler/icons-react';
import { iconSize } from '../../tokens/layout.ts';
import { cx } from '../cx.ts';
import './Icon.css';

export type IconSize = keyof typeof iconSize;

export interface IconProps extends Omit<TablerIconProps, 'size' | 'ref'> {
  /** A Tabler icon component, e.g. `IconTrash` from `@tabler/icons-react`. */
  icon: TablerIcon;
  /** A token size (relative to the surrounding text), or any CSS length. Defaults to `md` (1.1em). */
  size?: IconSize | (string & {});
  /**
   * Accessible name. Leave it out when the icon sits next to text or inside a labelled button:
   * it is then hidden from assistive technology.
   */
  label?: string;
}

/**
 * A Tabler icon sized to the surrounding text and drawn in its color (`currentColor`).
 */
export function Icon({ icon: Glyph, size = 'md', label, className, ...rest }: IconProps) {
  const resolved = size in iconSize ? iconSize[size as IconSize] : size;
  return (
    <Glyph
      size={resolved}
      className={cx('ds-icon', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    />
  );
}
