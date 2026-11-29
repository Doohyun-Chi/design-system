import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../cx.ts';
import './Avatar.css';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** The picture. Without it, the first letter of `name` is shown. */
  src?: string;
  /** Whose picture it is. Used as the fallback letter, and as alt text when `label` is set. */
  name: string;
  /** Any CSS length. Defaults to `1.5rem` (24px). */
  size?: string;
  /**
   * Announce the avatar to screen readers. Leave it off (the default) when the name is written next to it.
   */
  label?: boolean;
}

/** A round picture of a person, or the first letter of their name. */
export function Avatar({ src, name, size, label = false, className, style, ...rest }: AvatarProps) {
  const vars = (size ? { '--ds-avatar-size': size } : {}) as CSSProperties;
  const a11y = label ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true };
  return (
    <span className={cx('ds-avatar', className)} style={{ ...vars, ...style }} {...a11y} {...rest}>
      {src ? <img src={src} alt="" loading="lazy" /> : Array.from(name.trim())[0]?.toUpperCase()}
    </span>
  );
}
