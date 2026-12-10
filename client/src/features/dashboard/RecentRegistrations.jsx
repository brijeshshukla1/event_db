import { Link } from 'react-router-dom';
import { formatDateTime } from '../../lib/datetime';

export function RecentRegistrations({ registrations }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <h2 className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">Recent registrations</h2>
      {registrations.length === 0 ? (
        <p className="px-4 py-6 text-sm text-slate-500">Registrations will show up here as people sign up.</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {registrations.map((registration) => (
            <li key={registration.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-medium text-slate-900">{registration.fullName}</p>
                <p className="truncate text-sm text-slate-500">{registration.email}</p>
              </div>
              <div className="shrink-0 text-right text-sm">
                <Link to={`/events/${registration.event.id}`} className="text-indigo-700 hover:underline">
                  {registration.event.name}
                </Link>
                <p className="text-xs text-slate-500">{formatDateTime(registration.createdAt)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
