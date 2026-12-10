import { authFieldClassName } from './authFieldClassName';

// Label row can carry a right-hand extra (a link or a character counter), as in the design.
export function AuthLabel({ htmlFor, children, extra }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {children}
      </label>
      {extra}
    </div>
  );
}

export function AuthMessage({ error, hint }) {
  if (error) return <p className="mt-2 text-[13px] text-ember">{error}</p>;
  if (hint) return <p className="mt-2 text-[13px] text-muted">{hint}</p>;
  return null;
}

export function AuthInput({ label, labelExtra, hint, error, id, ...inputProps }) {
  const inputId = id ?? inputProps.name;
  return (
    <div>
      <AuthLabel htmlFor={inputId} extra={labelExtra}>
        {label}
      </AuthLabel>
      <input id={inputId} aria-invalid={Boolean(error)} className={authFieldClassName(error)} {...inputProps} />
      <AuthMessage error={error} hint={hint} />
    </div>
  );
}
