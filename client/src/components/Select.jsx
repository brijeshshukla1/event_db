import { Field } from './Field';
import { inputClassName } from './inputClassName';

// options: { value: label } object, so the same constant maps (FIELD_TYPES, TEMPLATES) work directly.
export function Select({ label, error, hint, required, id, options, placeholder, ...props }) {
  const selectId = id ?? props.name;
  return (
    <Field label={label} htmlFor={selectId} error={error} hint={hint} required={required}>
      <select id={selectId} aria-invalid={Boolean(error)} className={inputClassName(error)} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {Object.entries(options).map(([value, optionLabel]) => (
          <option key={value} value={value}>
            {optionLabel}
          </option>
        ))}
      </select>
    </Field>
  );
}
