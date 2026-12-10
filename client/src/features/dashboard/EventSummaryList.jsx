import { Link } from 'react-router-dom';
import { formatEventDates } from '../../lib/datetime';
import { EventStatusBadge } from '../events/EventStatusBadge';

export function EventSummaryList({ title, events, emptyText }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <h2 className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">{title}</h2>
      {events.length === 0 ? (
        <p className="px-4 py-6 text-sm text-slate-500">{emptyText}</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {events.map((event) => (
            <li key={event.id}>
              <Link to={`/events/${event.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50">
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900">{event.name}</p>
                  <p className="text-sm text-slate-500">{formatEventDates(event.startsAt, event.endsAt)}</p>
                </div>
                <div className="shrink-0 text-right">
                  <EventStatusBadge status={event.status} />
                  <p className="mt-1 text-xs text-slate-500">{event.registeredCount} registered</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
