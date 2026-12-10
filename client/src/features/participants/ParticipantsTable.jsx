import { formatDateTime, formatRegistrationCode } from '../../lib/datetime';

export function ParticipantsTable({ registrations, onSelect }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Ticket</th>
            <th className="px-4 py-3">Registered</th>
            <th className="px-4 py-3">ID</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {registrations.map((registration) => (
            <tr
              key={registration.id}
              tabIndex={0}
              className="cursor-pointer hover:bg-indigo-50 focus:bg-indigo-50 focus:outline-none"
              onClick={() => onSelect(registration.id)}
              onKeyDown={(keyEvent) => keyEvent.key === 'Enter' && onSelect(registration.id)}
            >
              <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{registration.fullName}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">{registration.email}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">{registration.phone}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">{registration.ticketCategory.name}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">{formatDateTime(registration.createdAt)}</td>
              <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-500">{formatRegistrationCode(registration.code)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
