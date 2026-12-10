import { useState } from 'react';
import { AuthLabel, AuthMessage } from './AuthInput';
import { authFieldClassName } from './authFieldClassName';

export function PasswordInput({ label, labelExtra, hint, error, id, ...inputProps }) {
  const [isVisible, setIsVisible] = useState(false);
  const inputId = id ?? inputProps.name;

  return (
    <div>
      <AuthLabel htmlFor={inputId} extra={labelExtra}>
        {label}
      </AuthLabel>
      <div className="relative">
        <input
          id={inputId}
          type={isVisible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          className={`${authFieldClassName(error)} pr-16`}
          {...inputProps}
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 px-4 font-mono text-xs text-muted hover:text-ink"
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? 'Hide' : 'Show'}
        </button>
      </div>
      <AuthMessage error={error} hint={hint} />
    </div>
  );
}
