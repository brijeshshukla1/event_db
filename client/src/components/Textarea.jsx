import { Field } from './Field';
import { inputClassName } from './inputClassName';

export function Textarea({ label, error, hint, required, id, rows = 4, ...props }) {
  const textareaId = id ?? props.name;
  return (
    <Field label={label} htmlFor={textareaId} error={error} hint={hint} required={required}>
      <textarea id={textareaId} rows={rows} aria-invalid={Boolean(error)} className={inputClassName(error)} {...props} />
    </Field>
  );
}
