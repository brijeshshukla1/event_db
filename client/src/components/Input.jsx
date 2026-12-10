import { Field } from './Field';
import { inputClassName } from './inputClassName';

export function Input({ label, error, hint, required, id, className = '', ...props }) {
  const inputId = id ?? props.name;
  return (
    <Field label={label} htmlFor={inputId} error={error} hint={hint} required={required}>
      <input id={inputId} aria-invalid={Boolean(error)} className={`${inputClassName(error)} ${className}`} {...props} />
    </Field>
  );
}
