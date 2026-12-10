import { Link } from 'react-router-dom';
import { formatTime } from '../../lib/datetime';
import { DateBlock } from '../events/DateBlock';
import { EventStatusChip } from '../events/EventStatusChip';
import { CapacityBar } from './CapacityBar';

export function UpcomingEvents({ events }) {
  return (
    <section className="flex min-w-0 flex-col">
      <div className="flex items-baseline justify-between border-b border-ink pb-2.5">
        <h2 className="font-display text-[26px]">Upcoming</h2>
        <Link to="/events" className="text-[13px] hover:text-ember">
          All events →
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="py-6 text-sm text-muted">Nothing scheduled. Events you create will be listed here by date.</p>
      ) : (
        <ul>
          {events.map((event) => (
            <li key={event.id} className="border-b border-line last:border-b-0">
              <Link to={`/events/${event.id}`} className="flex items-center gap-[18px] py-4 hover:bg-card/50">
                <DateBlock startsAt={event.startsAt} status={event.status} />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-[15px] font-medium">{event.name}</span>
                    <EventStatusChip event={event} showSeats />
                  </div>
                  <span className="truncate text-[13px] text-muted">
                    {formatTime(event.startsAt)} · {event.mode === 'online' ? 'Online' : event.venue}
                  </span>
                  {event.status === 'draft' ? (
                    <span className="text-[13px] text-muted">Not published yet</span>
                  ) : (
                    <div className="flex items-center gap-3">
                      <CapacityBar registeredCount={event.registeredCount} maxRegistrations={event.maxRegistrations} />
                      <span className="font-mono text-[11px] text-muted">
                        {event.registeredCount} / {event.maxRegistrations}
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
