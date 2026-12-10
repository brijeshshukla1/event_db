import { Link } from 'react-router-dom';
import { formatDateTime, formatTimeAgo } from '../../lib/datetime';

const headCellClassName = 'border-b border-ink pb-2.5 pr-4 text-left font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted';

export function RecentRegistrations({ registrations }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <h2 className="font-display text-[26px]">Recent registrations</h2>

      {registrations.length === 0 ? (
        <p className="border-t border-ink py-6 text-sm text-muted">People who register for your events will show up here.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th scope="col" className={`${headCellClassName} w-[42%]`}>Participant</th>
                <th scope="col" className={`${headCellClassName} w-[28%]`}>Event</th>
                <th scope="col" className={`${headCellClassName} w-[16%]`}>Ticket</th>
                <th scope="col" className={`${headCellClassName} w-[14%] pr-0 text-right`}>When</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((registration) => (
                <tr key={registration.id} className="[&:not(:last-child)>td]:border-b [&>td]:border-line">
                  <td className="py-[13px] pr-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-medium">{registration.fullName}</span>
                      <span className="font-mono text-[11px] text-muted">{registration.email}</span>
                    </div>
                  </td>
                  <td className="py-[13px] pr-4">
                    <Link to={`/events/${registration.event.id}`} className="hover:text-ember">
                      {registration.event.name}
                    </Link>
                  </td>
                  <td className="py-[13px] pr-4">{registration.ticketCategory.name}</td>
                  <td className="py-[13px] text-right font-mono text-xs text-muted">
                    <time dateTime={registration.createdAt} title={formatDateTime(registration.createdAt)}>
                      {formatTimeAgo(registration.createdAt)}
                    </time>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
