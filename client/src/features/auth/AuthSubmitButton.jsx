import { Spinner } from '../../components/Spinner';

export function AuthSubmitButton({ isLoading, children }) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="flex h-12 w-full items-center justify-between bg-ink px-5 text-[15px] font-medium text-white hover:bg-black disabled:cursor-wait disabled:opacity-80"
    >
      {children}
      {isLoading ? (
        <Spinner size="sm" />
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )}
    </button>
  );
}
