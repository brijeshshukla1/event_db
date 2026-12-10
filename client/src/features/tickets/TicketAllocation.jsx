import { ticketColor } from './ticketColors';

// Ticket seats may add up to more than the event limit: registrations still stop at the event limit.
function allocationStatus(allocated, limit) {
  if (allocated > limit) return { text: `${allocated - limit} over the event limit · registrations stop at ${limit}`, className: 'text-ember-deep' };
  if (allocated === limit) return { text: 'All seats allocated', className: 'text-good' };
  return { text: `${limit - allocated} seats not in any ticket yet`, className: 'text-muted' };
}

export function TicketAllocation({ ticketCategories, limit }) {
  const allocated = ticketCategories.reduce((sum, ticketCategory) => sum + ticketCategory.quantity, 0);
  const status = allocationStatus(allocated, limit);
  const summary = `${allocated} of ${limit} seats given to tickets`;

  return (
    <section aria-label="Seat allocation" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2.5">
        <span className="font-display text-[26px]">{summary}</span>
        <span className={`font-mono text-xs uppercase ${status.className}`}>{status.text}</span>
      </div>
      <div role="img" aria-label={summary} className="flex h-2.5 overflow-hidden rounded-[2px] bg-card">
        {ticketCategories.map((ticketCategory, index) => (
          <div
            key={ticketCategory.id}
            className="border-paper first:border-l-0 [&:not(:first-child)]:border-l-2"
            style={{ width: `${(ticketCategory.quantity / Math.max(limit, allocated)) * 100}%`, backgroundColor: ticketColor(index) }}
          />
        ))}
      </div>
    </section>
  );
}
