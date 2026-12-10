import { useQuery } from '@tanstack/react-query';
import { getEventStats } from '../../api/events';
import { ErrorState } from '../../components/ErrorState';
import { Spinner } from '../../components/Spinner';
import { StatCard } from '../dashboard/StatCard';

export function EventStats({ eventId }) {
  const { data: stats, isPending, error, refetch } = useQuery({
    queryKey: ['eventStats', eventId],
    queryFn: () => getEventStats(eventId),
  });

  if (isPending) return <Spinner className="text-indigo-600" />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total registrations" value={stats.totalRegistrations} />
        <StatCard label="Seats remaining" value={stats.seatsRemaining} />
        <StatCard label="Event capacity" value={stats.maxRegistrations} />
      </div>
      {stats.byTicketCategory.length > 0 && (
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-900">Registrations by ticket</h3>
          <ul className="space-y-3">
            {stats.byTicketCategory.map((ticketCategory) => (
              <li key={ticketCategory.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-slate-700">{ticketCategory.name}</span>
                  <span className="text-slate-500">
                    {ticketCategory.registeredCount} / {ticketCategory.quantity}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-indigo-500"
                    style={{ width: `${Math.min(100, (ticketCategory.registeredCount / ticketCategory.quantity) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
