import type { Ref, SelectHTMLAttributes } from 'react';
import { useFieldControl } from '../Field/Field.tsx';
import { cx } from '../cx.ts';
import '../Field/control.css';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: 'sm' | 'md';
  ref?: Ref<HTMLSelectElement>;
}

/** A native select (combo box) in the look of the text input. Pass `<option>`s as children. */
export function Select({ size = 'md', className, ...rest }: SelectProps) {
  const props = useFieldControl(rest);
  return <select className={cx('ds-control', size === 'sm' && 'ds-control--sm', className)} {...props} />;
}
