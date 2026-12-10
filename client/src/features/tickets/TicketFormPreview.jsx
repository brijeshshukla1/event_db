// How the ticket choice looks to a participant. Seats left use the same min(ticket, event) rule as the server.
export function TicketFormPreview({ event, ticketCategories }) {
  const eventSeatsLeft = event.maxRegistrations - event.registeredCount;

  return (
    <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-3">
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">On the registration form</span>
      <div className="flex flex-col gap-2 rounded border border-line bg-field p-4">
        <span className="text-[13px] font-medium">Choose a ticket</span>
        {ticketCategories.length === 0 && <span className="text-[13px] text-muted">No tickets yet.</span>}
        {ticketCategories.map((ticketCategory, index) => {
          const seatsLeft = Math.max(0, Math.min(ticketCategory.quantity - ticketCategory.registeredCount, eventSeatsLeft));
          const isFirst = index === 0;
          return (
            <div
              key={ticketCategory.id}
              className={`flex items-center gap-2.5 rounded-[3px] px-3 py-2.5 ${isFirst ? 'border-[1.5px] border-ink' : 'border border-line'}`}
            >
              <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${isFirst ? 'border-4 border-ink' : 'border-[1.5px] border-muted'}`} />
              <span className="flex-1 text-sm font-medium">{ticketCategory.name}</span>
              <span className="font-mono text-xs text-muted">{seatsLeft > 0 ? `${seatsLeft} left` : 'Sold out'}</span>
            </div>
          );
        })}
      </div>
      <p className="text-[12.5px] leading-normal text-muted">
        All tickets are free. A category stops accepting people when its seats run out, even if the event still has room.
      </p>
    </aside>
  );
}
