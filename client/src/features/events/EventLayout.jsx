import { Link, NavLink, Outlet, useParams } from 'react-router-dom';
import { ErrorState } from '../../components/ErrorState';
import { PageSpinner } from '../../components/Spinner';
import { formatEventDates } from '../../lib/datetime';
import { EventActions } from './EventActions';
import { EventStatusBadge } from './EventStatusBadge';
import { PublicLink } from './PublicLink';
import { useEvent } from './useEvent';

const TABS = [
  { to: '', label: 'Overview' },
  { to: 'details', label: 'Details' },
  { to: 'tickets', label: 'Tickets' },
  { to: 'form', label: 'Registration form' },
  { to: 'landing', label: 'Landing page' },
];

export function EventLayout() {
  const { eventId } = useParams();
  const { data: event, isPending, error, refetch } = useEvent(eventId);

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  return (
    <div>
      <Link to="/events" className="text-sm text-slate-500 hover:text-slate-700">
        &larr; All events
      </Link>
      <div className="mt-2 mb-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900">{event.name}</h1>
            <EventStatusBadge status={event.status} />
          </div>
          <p className="text-sm text-slate-500">{formatEventDates(event.startsAt, event.endsAt)}</p>
          {event.status !== 'draft' && <PublicLink slug={event.slug} />}
        </div>
        <EventActions event={event} />
      </div>

      <nav className="-mx-4 mb-6 overflow-x-auto border-b border-slate-200 px-4 sm:mx-0 sm:px-0">
        <ul className="flex gap-1">
          {TABS.map((tab) => (
            <li key={tab.label}>
              <NavLink
                to={tab.to}
                end
                className={({ isActive }) =>
                  `block whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium ${
                    isActive ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`
                }
              >
                {tab.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <Outlet context={{ event }} />
    </div>
  );
}
