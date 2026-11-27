import type { InputHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../cx.ts';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

/** A native checkbox with its label beside it, checked in the accent color. */
export function Checkbox({ label, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx('ds-checkbox', className)}>
      <input type="checkbox" className="ds-checkbox__input" {...rest} />
      {label}
    </label>
  );
}
