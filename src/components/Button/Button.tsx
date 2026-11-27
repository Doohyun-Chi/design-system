import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { TablerIcon } from '@tabler/icons-react';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../cx.ts';
import './Button.css';

export type ButtonVariant = 'secondary' | 'primary' | 'danger' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md';

/**
 * The class names of a button, for an element that must look like one but is not a <button>,
 * such as an <a> that navigates: `<a className={buttonClassName({ variant: 'link' })} href="…">`.
 */
export function buttonClassName({
  variant = 'secondary',
  size = 'md',
  iconOnly = false,
}: { variant?: ButtonVariant; size?: ButtonSize; iconOnly?: boolean } = {}): string {
  return cx('ds-button', `ds-button--${variant}`, size === 'sm' && 'ds-button--sm', iconOnly && 'ds-button--icon');
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Defaults to `secondary`. Use `primary` for the one main action of a view, `danger` for deletion. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** A Tabler icon shown before the text. */
  icon?: TablerIcon;
  children: ReactNode;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  icon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cx(buttonClassName({ variant, size }), className)} {...rest}>
      {icon && <Icon icon={icon} />}
      {children}
    </button>
  );
}

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: TablerIcon;
  /** Required: becomes the tooltip (`title`) and the accessible name (`aria-label`). */
  label: string;
  variant?: Exclude<ButtonVariant, 'link'>;
  size?: ButtonSize;
}

/** A button that shows only an icon. Its label is both tooltip and accessible name. */
export function IconButton({
  icon,
  label,
  variant = 'secondary',
  size = 'md',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      title={label}
      aria-label={label}
      className={cx(buttonClassName({ variant, size, iconOnly: true }), className)}
      {...rest}
    >
      <Icon icon={icon} size="lg" />
    </button>
  );
}
