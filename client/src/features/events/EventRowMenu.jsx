import { Link } from 'react-router-dom';

const MENU_LINKS = [
  { to: 'details', label: 'Edit details' },
  { to: 'tickets', label: 'Tickets' },
  { to: 'form', label: 'Registration form' },
  { to: 'landing', label: 'Landing page' },
];

const itemClassName = 'block px-3.5 py-2.5 text-sm hover:bg-card';

// <details> gives open/close, keyboard support and aria-expanded for free, so no menu state to manage.
export function EventRowMenu({ event }) {
  return (
    <details className="relative">
      <summary
        aria-label={`More actions for ${event.name}`}
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-[3px] border border-line hover:border-ink [&::-webkit-details-marker]:hidden"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <circle cx="3.5" cy="8" r="1.3" />
          <circle cx="8" cy="8" r="1.3" />
          <circle cx="12.5" cy="8" r="1.3" />
        </svg>
      </summary>
      <ul className="absolute right-0 z-20 mt-1 w-52 overflow-hidden rounded-[3px] border border-line bg-field py-1 shadow-lg">
        {MENU_LINKS.map((menuLink) => (
          <li key={menuLink.to}>
            <Link to={`/events/${event.id}/${menuLink.to}`} className={itemClassName}>
              {menuLink.label}
            </Link>
          </li>
        ))}
        {event.status !== 'draft' && (
          <li className="border-t border-line">
            <a href={`/event/${event.slug}`} target="_blank" rel="noreferrer" className={itemClassName}>
              Open public page ↗
            </a>
          </li>
        )}
      </ul>
    </details>
  );
}
