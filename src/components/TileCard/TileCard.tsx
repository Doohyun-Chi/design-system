import type { CSSProperties, ElementType, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { IconHeart, IconHeartFilled } from '@tabler/icons-react';
import type { CardImage } from '../Card/Card.tsx';
import { cx } from '../cx.ts';
import { Icon } from '../Icon/Icon.tsx';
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
  /** The like count, shown at the right of the footer. */
  likes?: number;
  /** The viewer has liked this: a filled heart, and `aria-pressed` on the button. */
  liked?: boolean;
  /**
   * Makes the heart a button. Called on click; the click never reaches the card link. The card does not know who is
   * logged in: the app decides what happens, e.g. add the like, or go to the login page.
   */
  onLike?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Accessible name of the like button. Defaults to `좋아요`. */
  likeLabel?: string;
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
  likes,
  liked,
  onLike,
  likeLabel = '좋아요',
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
      {(footer || likes !== undefined || onLike) && (
        <div className="ds-tile-card__footer">
          {footer}
          {(likes !== undefined || onLike) && (
            <Like count={likes} liked={liked} onLike={onLike} label={likeLabel} />
          )}
        </div>
      )}
    </Element>
  );
}

interface LikeProps {
  count?: number;
  liked?: boolean;
  onLike?: (event: MouseEvent<HTMLButtonElement>) => void;
  label: string;
}

/** The heart and count at the right of the footer: a button when `onLike` is given, plain text otherwise. */
function Like({ count, liked, onLike, label }: LikeProps) {
  const heart = <Icon icon={liked ? IconHeartFilled : IconHeart} />;
  if (!onLike) {
    return (
      <span className="ds-tile-card__like ds-tile-card__like--static">
        <Icon icon={liked ? IconHeartFilled : IconHeart} label={label} /> {count}
      </span>
    );
  }
  const click = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onLike(event);
  };
  return (
    <button type="button" className="ds-tile-card__like" aria-pressed={!!liked} aria-label={label} onClick={click}>
      {heart}
      {count !== undefined && <span>{count}</span>}
    </button>
  );
}
