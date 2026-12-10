import { Link } from 'react-router-dom';

export function CreateEventLink({ className = '' }) {
  return (
    <Link
      to="/events/new"
      className={`inline-flex h-11 items-center gap-3.5 rounded-[3px] bg-ink px-[18px] text-sm font-medium text-paper hover:bg-ink/85 ${className}`}
    >
      Create event
      <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M3 9h12M10.5 4.5 15 9l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </Link>
  );
}
