import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import type { CardImage } from '../Card/Card.tsx';
import { cx } from '../cx.ts';
import './TileCard.css';

export interface TileCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** The picture on top, the full width of the card, cropped to `ratio`. */
  image?: CardImage;
  /** Custom content for the picture area, e.g. a fallback icon. Overrides `image`. */
  media?: ReactNode;
  /** Shape of the picture area. Defaults to `1.91 / 1`, the shape of link-preview images. */
  ratio?: string;
  /** One line; longer titles end with an ellipsis. */
  title: ReactNode;
  /** Makes the whole card a link to this address. Links in `footer` stay separate. */
  href?: string;
  /** Open `href` in a new tab. */
  external?: boolean;
  /** Heading element of the title. Defaults to `h3`. */
  titleAs?: ElementType;
  /** The body text. */
  children?: ReactNode;
  /**
   * The body takes exactly this many lines: longer text ends with an ellipsis, shorter text keeps the space, so
   * cards in a row line up. Defaults to `3`.
   */
  lines?: number;
  /** A small line at the bottom of the content: date, comment count. */
  meta?: ReactNode;
  /** A bar under a divider, e.g. the author on the left and likes on the right. */
  footer?: ReactNode;
  /** The card's own element. Defaults to `article`. */
  as?: ElementType;
}

/**
 * A card for grids: the picture on top, then a one-line title, a body of a fixed number of lines, a meta line and
 * an optional footer. Put several in a `CardGrid`; cards in a row have the same height.
 */
export function TileCard({
  image,
  media,
  ratio,
  title,
  href,
  external,
  titleAs: Title = 'h3',
  children,
  lines = 3,
  meta,
  footer,
  as: Element = 'article',
  className,
  style,
  ...rest
}: TileCardProps) {
  const picture = media ?? (image && <img src={image.src} alt={image.alt} loading="lazy" />);
  const vars = {
    ...(ratio && { '--ds-tile-card-ratio': ratio }),
    '--ds-tile-card-lines': lines,
  } as CSSProperties;

  return (
    <Element className={cx('ds-tile-card', href && 'ds-tile-card--link', className)} style={{ ...vars, ...style }} {...rest}>
      {picture && (
        <div className={cx('ds-tile-card__media', media ? 'ds-tile-card__media--custom' : 'ds-tile-card__media--image')}>
          {picture}
        </div>
      )}
      <div className="ds-tile-card__content">
        <Title className="ds-tile-card__title">
          {href ? (
            // Its ::after covers the card, so the whole card is one link for mouse, keyboard and screen readers.
            <a className="ds-tile-card__link" href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
              {title}
            </a>
          ) : (
            title
          )}
        </Title>
        {lines > 0 && <div className="ds-tile-card__body">{children}</div>}
        {meta && <div className="ds-tile-card__meta">{meta}</div>}
      </div>
      {footer && <div className="ds-tile-card__footer">{footer}</div>}
    </Element>
  );
}
