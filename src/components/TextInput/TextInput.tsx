import type { InputHTMLAttributes, Ref } from 'react';
import { useFieldControl } from '../Field/Field.tsx';
import { cx } from '../cx.ts';
import '../Field/control.css';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md';
  /** Fixed-width font, for keys, tokens and slugs. */
  mono?: boolean;
  ref?: Ref<HTMLInputElement>;
}

/** A single-line input: text, search, url, date, email… Defaults to `type="text"`. */
export function TextInput({ size = 'md', mono, type = 'text', className, ...rest }: TextInputProps) {
  const props = useFieldControl(rest);
  return (
    <input
      type={type}
      className={cx('ds-control', size === 'sm' && 'ds-control--sm', mono && 'ds-control--mono', className)}
      {...props}
    />
  );
}
