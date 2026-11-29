import type { CSSProperties, ElementType, HTMLAttributes } from 'react';
import { cx } from '../cx.ts';
import './CardGrid.css';

export interface CardGridProps extends HTMLAttributes<HTMLElement> {
  /** Narrowest a column may get before the grid drops a column. Defaults to `18rem`. */
  minColumnWidth?: string;
  /** Space between cards. Defaults to `2rem`. */
  gap?: string;
  /** Defaults to `div`. Use `ul` with `li` children for a list of posts. */
  as?: ElementType;
}

/**
 * Lays cards out in as many equal columns as fit, and makes the cards in a row the same height.
 */
export function CardGrid({ minColumnWidth, gap, as: Element = 'div', className, style, ...rest }: CardGridProps) {
  const vars = {
    ...(minColumnWidth && { '--ds-card-grid-min': minColumnWidth }),
    ...(gap && { '--ds-card-grid-gap': gap }),
  } as CSSProperties;
  return <Element className={cx('ds-card-grid', className)} style={{ ...vars, ...style }} {...rest} />;
}
