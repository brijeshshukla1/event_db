import { Link } from 'react-router-dom';
import { formatLongDate, formatTime } from '../../lib/datetime';
import { CapacityBar } from '../dashboard/CapacityBar';
import { DateBlock } from './DateBlock';
import { EventRowMenu } from './EventRowMenu';
import { EventStatusChip } from './EventStatusChip';

const primaryClassName = 'flex h-11 items-center whitespace-nowrap rounded-[3px] px-4 text-sm font-medium';

// The main button goes where the organizer most likely needs to be next for that status.
const PRIMARY_ACTIONS = {
  draft: { label: 'Continue setup', path: 'tickets', className: 'bg-ink text-paper hover:bg-ink/85' },
  published: { label: 'Manage', path: '', className: 'border border-line hover:border-ink' },
  closed: { label: 'Participants', path: '', className: 'border border-line hover:border-ink' },
  cancelled: { label: 'View', path: '', className: 'border border-line hover:border-ink' },
};

function registrationNote(event) {
  const seatsLeft = event.maxRegistrations - event.registeredCount;
  if (event.status === 'draft') return { text: 'Only you can see it. Add tickets, then publish.' };
  if (event.status === 'cancelled') {
    return {
      text: event.registeredCount > 0 ? `${event.registeredCount} people had registered` : 'Cancelled before anyone registered',
      isWarning: true,
    };
  }
  if (event.status === 'closed') return { text: seatsLeft <= 0 ? 'Sold out' : 'Registrations are closed' };
  if (seatsLeft <= 0) return { text: 'Full. New registrations are refused.' };
  if (seatsLeft <= Math.max(10, event.maxRegistrations * 0.1)) {
    return { text: `Only ${seatsLeft} seats left. Closes on its own when full.`, isWarning: true };
  }
  return { text: `${seatsLeft} seats left` };
}

export function EventRow({ event }) {
  const primary = PRIMARY_ACTIONS[event.status];
  const note = registrationNote(event);
  const showsCount = event.status === 'published' || event.status === 'closed';

  return (
    <li className="flex flex-wrap items-center gap-6 border-b border-line py-5">
      <DateBlock startsAt={event.startsAt} status={event.status} />

      <div className="flex min-w-0 flex-[3_1_300px] flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to={`/events/${event.id}`}
            className={`text-base font-medium hover:text-ember ${event.status === 'cancelled' ? 'text-muted line-through' : ''}`}
          >
            {event.name}
          </Link>
          <EventStatusChip event={event} />
        </div>
        <span className="text-[13px] text-muted">
          {formatLongDate(event.startsAt)} · {formatTime(event.startsAt)} · {event.mode === 'online' ? 'Online' : event.venue}
        </span>
        <span className="font-mono text-[11.5px] text-muted">
          {event.status === 'draft' ? 'Not published yet' : `/event/${event.slug}`}
        </span>
      </div>

      <div className="flex min-w-0 flex-[2_1_200px] flex-col gap-2">
        {showsCount && (
          <>
            <div className="flex justify-between text-xs">
              <span className="text-muted">{event.status === 'closed' ? 'Final count' : 'Registered'}</span>
              <span className="font-mono">
                {event.registeredCount} / {event.maxRegistrations}
              </span>
            </div>
            <CapacityBar registeredCount={event.registeredCount} maxRegistrations={event.maxRegistrations} className="w-full" />
          </>
        )}
        <span className={`text-[12.5px] leading-snug ${note.isWarning ? 'text-ember-deep' : 'text-muted'}`}>{note.text}</span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link to={`/events/${event.id}/${primary.path}`} className={`${primaryClassName} ${primary.className}`}>
          {primary.label}
        </Link>
        <EventRowMenu event={event} />
      </div>
    </li>
  );
}
