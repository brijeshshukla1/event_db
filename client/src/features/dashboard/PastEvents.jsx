import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/datetime';
import { CapacityBar } from './CapacityBar';

const headCellClassName = 'border-b border-ink pb-2.5 pr-4 text-left font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted';

export function PastEvents({ events }) {
  if (events.length === 0) return null;

  const registrationTotal = events.reduce((sum, event) => sum + event.registeredCount, 0);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[26px]">Past events</h2>
        <span className="font-mono text-[11px] uppercase text-muted">
          {events.length} {events.length === 1 ? 'event' : 'events'} · {registrationTotal.toLocaleString('en-IN')} registrations
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              <th scope="col" className={`${headCellClassName} w-[44%]`}>Event</th>
              <th scope="col" className={`${headCellClassName} w-[22%]`}>Date</th>
              <th scope="col" className={`${headCellClassName} w-[34%]`}>Registrations</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id} className="[&:not(:last-child)>*]:border-b [&>*]:border-line">
                <th scope="row" className="py-[13px] pr-4 text-left font-medium">
                  <Link to={`/events/${event.id}`} className="hover:text-ember">
                    {event.name}
                  </Link>
                </th>
                <td className="py-[13px] pr-4 font-mono text-xs text-muted">{formatDate(event.endsAt)}</td>
                <td className="py-[13px]">
                  <div className="flex items-center gap-2.5">
                    <CapacityBar
                      registeredCount={event.registeredCount}
                      maxRegistrations={event.maxRegistrations}
                      className="w-24"
                    />
                    <span className="font-mono text-[11px]">
                      {event.registeredCount} / {event.maxRegistrations}
                      {event.registeredCount >= event.maxRegistrations && ' · full'}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
