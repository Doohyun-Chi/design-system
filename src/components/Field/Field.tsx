import { createContext, useContext, useId, type ReactNode } from 'react';
import { cx } from '../cx.ts';
import './Field.css';
import './control.css';

interface FieldContextValue {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

export interface FieldProps {
  label: ReactNode;
  /** A line of help under the control. */
  hint?: ReactNode;
  /** An error message. Marks the control invalid. */
  error?: ReactNode;
  className?: string;
  /** One control, or a `FieldRow` of several. */
  children: ReactNode;
}

/**
 * A label, its control(s), and an optional hint and error, wired together for accessibility:
 * a single control inside is labelled by `label` and described by the hint and error.
 */
export function Field({ label, hint, error, className, children }: FieldProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  return (
    <FieldContext.Provider value={{ id, describedBy, invalid: Boolean(error) }}>
      <div className={cx('ds-field', className)} role="group" aria-labelledby={labelId}>
        <label id={labelId} htmlFor={id} className="ds-field__label">
          {label}
        </label>
        {children}
        {hint && (
          <p id={hintId} className="ds-field__hint">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className="ds-field__error" role="alert">
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}

/** Lays several controls out on one line inside a `Field`. Give each control its own `aria-label`. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="ds-field__row">{children}</div>;
}

interface ControlA11yProps {
  id?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
}

/**
 * Merges a control's own props with those from the surrounding `Field`, if any.
 * A control with its own `id` or `aria-label` keeps it and is not tied to the field's label.
 */
export function useFieldControl<P extends ControlA11yProps>(props: P): P {
  const field = useContext(FieldContext);
  if (!field) return props;
  const ownName = props.id !== undefined || props['aria-label'] !== undefined;
  return {
    ...props,
    id: ownName ? props.id : field.id,
    'aria-describedby': [props['aria-describedby'], field.describedBy].filter(Boolean).join(' ') || undefined,
    'aria-invalid': props['aria-invalid'] ?? (field.invalid || undefined),
  };
}
