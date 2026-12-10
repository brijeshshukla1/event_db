export function Field({ label, htmlFor, error, hint, required = false, children }) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={htmlFor} className="block text-[13px] font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-ember-deep">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-[13px] text-ember-deep">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}
