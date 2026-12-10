import { formatDateTime, formatRegistrationCode } from '../../lib/datetime';

const headCellClassName = 'whitespace-nowrap border-b border-ink pb-2.5 pr-4 text-left font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted';
const cellClassName = 'whitespace-nowrap py-[13px] pr-4';

export function ParticipantsTable({ registrations, onSelect }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th scope="col" className={headCellClassName}>Participant</th>
            <th scope="col" className={headCellClassName}>Phone</th>
            <th scope="col" className={headCellClassName}>Ticket</th>
            <th scope="col" className={headCellClassName}>Registered</th>
            <th scope="col" className={`${headCellClassName} pr-0 text-right`}>ID</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((registration) => (
            <tr
              key={registration.id}
              tabIndex={0}
              className="cursor-pointer hover:bg-card/60 focus:bg-card/60 focus:outline-none [&:not(:last-child)>td]:border-b [&>td]:border-line"
              onClick={() => onSelect(registration.id)}
              onKeyDown={(keyEvent) => keyEvent.key === 'Enter' && onSelect(registration.id)}
            >
              <td className={cellClassName}>
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium">{registration.fullName}</span>
                  <span className="font-mono text-[11px] text-muted">{registration.email}</span>
                </div>
              </td>
              <td className={`${cellClassName} font-mono text-xs`}>{registration.phone}</td>
              <td className={cellClassName}>{registration.ticketCategory.name}</td>
              <td className={`${cellClassName} font-mono text-xs text-muted`}>{formatDateTime(registration.createdAt)}</td>
              <td className={`${cellClassName} pr-0 text-right font-mono text-xs text-muted`}>
                {formatRegistrationCode(registration.code)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
