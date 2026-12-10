import { Spinner } from './Spinner';

const VARIANTS = {
  primary: 'bg-ink text-paper hover:bg-ink/85 disabled:bg-ink/40',
  secondary: 'border border-line text-ink hover:border-ink disabled:text-muted disabled:hover:border-line',
  danger: 'bg-ember-deep text-paper hover:bg-ember-deep/90 disabled:opacity-50',
  ghost: 'text-muted hover:bg-card hover:text-ink disabled:opacity-50',
};

const SIZES = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  isLoading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-[3px] font-medium transition-colors disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
