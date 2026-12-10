import { Link } from 'react-router-dom';
import { formatEventDates } from '../../lib/datetime';
import { EventStatusBadge } from './EventStatusBadge';

export function EventCard({ event }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="h-32 bg-gradient-to-br from-indigo-500 to-indigo-700">
        {event.bannerUrl && <img src={event.bannerUrl} alt="" className="h-full w-full object-cover" />}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-slate-900">{event.name}</h3>
          <EventStatusBadge status={event.status} />
        </div>
        <p className="text-sm text-slate-600">{formatEventDates(event.startsAt, event.endsAt)}</p>
        <p className="truncate text-sm text-slate-500">{event.mode === 'online' ? 'Online' : event.venue}</p>
        <p className="mt-auto pt-2 text-sm font-medium text-slate-700">
          {event.registeredCount} / {event.maxRegistrations} registered
        </p>
      </div>
    </Link>
  );
}
