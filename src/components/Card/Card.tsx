import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';
import './Card.css';

export interface CardImage {
  src: string;
  /** Describe the picture, or pass `''` when the title already says what it shows. */
  alt: string;
}

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /**
   * The picture on the left, `mediaWidth` wide. It stays inside the card: it fills the height of the content and
   * is cropped (from the top) to fit, unless `mediaRatio` fixes its shape.
   */
  image?: CardImage;
  /**
   * Custom content for the picture box, e.g. a fallback icon when there is no picture. Overrides `image`.
   * It is centered in the same bordered box as a picture; a lone icon or image fills 80% of it.
   */
  media?: ReactNode;
  /** Which side the picture is on. Defaults to `'start'` (left); `'end'` puts it on the right. */
  mediaPosition?: 'start' | 'end';
  /**
   * A small marker before everything else, level with the title's first line: a rank, an index, a status.
   * Muted, so it never outweighs the title. Mark it `aria-hidden` when the list already conveys the order.
   */
  leading?: ReactNode;
  /** Width of the picture column. Defaults to `7em`. */
  mediaWidth?: string;
  /** Fix the picture's shape, e.g. `'2 / 3'` for book covers, so it is shown whole instead of fitted to the content. */
  mediaRatio?: string;
  title: ReactNode;
  /**
   * Cut the title off after this many lines, with an ellipsis; the full title shows on hover when it is text.
   * Defaults to `1`. Pass `0` for no limit.
   */
  titleLines?: number;
  /** Makes the title (and the picture) a link. */
  href?: string;
  /** Open `href` in a new tab (e.g. a seller's page). */
  external?: boolean;
  /** Heading element of the title. Defaults to `h3`. */
  titleAs?: ElementType;
  /** Something small after the title, e.g. an edit `IconButton`. */
  titleAddon?: ReactNode;
  /** A small line under the title: date, author. */
  meta?: ReactNode;
  /** The body text. */
  children?: ReactNode;
  /** Cut the body off after this many lines, with an ellipsis. */
  lines?: number;
  /** Links and buttons under the body. */
  actions?: ReactNode;
  /** The card's own element. Defaults to `article`. */
  as?: ElementType;
}

/**
 * Content with a picture: the picture on the left, then 1rem, then the title, a meta line, the body and
 * actions on the right. For post and book lists.
 */
export function Card({
  image,
  media,
  mediaWidth,
  mediaRatio,
  mediaPosition = 'start',
  leading,
  title,
  titleLines = 1,
  href,
  external,
  titleAs: Title = 'h3',
  titleAddon,
  meta,
  children,
  lines,
  actions,
  as: Element = 'article',
  className,
  style,
  ...rest
}: CardProps) {
  const linkProps = href ? { href, ...(external && { target: '_blank', rel: 'noopener noreferrer' }) } : null;
  const picture = media ?? (image && <img src={image.src} alt={image.alt} loading="lazy" />);
  const vars = {
    ...(mediaWidth && { '--ds-card-media-width': mediaWidth }),
    ...(mediaRatio && { '--ds-card-media-ratio': mediaRatio }),
    ...(lines !== undefined && { '--ds-card-lines': lines }),
    ...(titleLines > 0 && { '--ds-card-title-lines': titleLines }),
  } as CSSProperties;

  const mediaEl = picture && (
    <div
      className={cx(
        'ds-card__media',
        media ? 'ds-card__media--custom' : 'ds-card__media--image',
        mediaRatio && 'ds-card__media--ratio',
      )}
    >
      {/* The title carries the same link, so the picture's copy is skipped by keyboard and screen readers. */}
      {linkProps && !media ? (
        <a {...linkProps} tabIndex={-1} aria-hidden="true">
          {picture}
        </a>
      ) : (
        picture
      )}
    </div>
  );

  return (
    <Element className={cx('ds-card', className)} style={{ ...vars, ...style }} {...rest}>
      {leading && <div className="ds-card__leading">{leading}</div>}
      {mediaPosition === 'start' && mediaEl}
      <div className="ds-card__content">
        <div className="ds-card__heading">
          <Title
            className={cx('ds-card__title', titleLines > 0 && 'ds-card__title--clamp')}
            title={titleLines > 0 && typeof title === 'string' ? title : undefined}
          >
            {linkProps ? (
              <a className="ds-card__title-link" {...linkProps}>
                {title}
              </a>
            ) : (
              title
            )}
          </Title>
          {titleAddon && <span className="ds-card__title-addon">{titleAddon}</span>}
        </div>
        {meta && <div className="ds-card__meta">{meta}</div>}
        {children && <div className={cx('ds-card__body', lines !== undefined && 'ds-card__body--clamp')}>{children}</div>}
        {actions && <div className="ds-card__actions">{actions}</div>}
      </div>
      {mediaPosition === 'end' && mediaEl}
    </Element>
  );
}
