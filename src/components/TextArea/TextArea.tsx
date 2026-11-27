import type { Ref, TextareaHTMLAttributes } from 'react';
import { useFieldControl } from '../Field/Field.tsx';
import { cx } from '../cx.ts';
import '../Field/control.css';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  mono?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

/** A multi-line input. Resizes vertically. */
export function TextArea({ mono, className, ...rest }: TextAreaProps) {
  const props = useFieldControl(rest);
  return <textarea className={cx('ds-control', mono && 'ds-control--mono', className)} {...props} />;
}
