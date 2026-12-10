import { useQuery } from '@tanstack/react-query';
import { getEventStats } from '../../api/events';
import { ErrorState } from '../../components/ErrorState';
import { Spinner } from '../../components/Spinner';
import { formatDateTime } from '../../lib/datetime';
import { ticketColor } from '../tickets/ticketColors';

const labelClassName = 'font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted';

function registrationWindowNote(event, now = new Date()) {
  if (now < new Date(event.registrationOpensAt)) return `Opens ${formatDateTime(event.registrationOpensAt)}`;
  if (now < new Date(event.registrationClosesAt)) return `Closes ${formatDateTime(event.registrationClosesAt)}`;
  return 'Registration window has ended';
}

export function EventStats({ event }) {
  const { data: stats, isPending, error, refetch } = useQuery({
    queryKey: ['eventStats', event.id],
    queryFn: () => getEventStats(event.id),
  });

  if (isPending) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  return (
    <section aria-label="Summary" className="grid border-y border-ink sm:grid-cols-3">
      <div className="flex flex-col gap-1.5 border-line py-5 sm:border-r sm:pr-5">
        <span className={labelClassName}>Registrations</span>
        <span className="font-display text-5xl leading-none">{stats.totalRegistrations}</span>
        <span className="text-[13px] text-muted">{registrationWindowNote(event)}</span>
      </div>
      <div className="flex flex-col gap-1.5 border-line py-5 sm:border-r sm:px-5">
        <span className={labelClassName}>Seats left</span>
        <span className="font-display text-5xl leading-none">{stats.seatsRemaining}</span>
        <span className="text-[13px] text-muted">of {stats.maxRegistrations} total</span>
      </div>
      <div className="flex flex-col justify-center gap-2.5 py-5 sm:pl-5">
        <span className={labelClassName}>By ticket</span>
        {stats.byTicketCategory.length === 0 ? (
          <span className="text-[13px] text-muted">No ticket categories yet</span>
        ) : (
          <ul className="flex flex-col gap-1.5 text-[13px]">
            {stats.byTicketCategory.map((ticketCategory, index) => (
              <li key={ticketCategory.id} className="flex justify-between gap-3">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0" style={{ backgroundColor: ticketColor(index) }} />
                  {ticketCategory.name}
                </span>
                <span className="font-mono text-xs text-muted">
                  {ticketCategory.registeredCount} / {ticketCategory.quantity}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
