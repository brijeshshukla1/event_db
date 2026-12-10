// Decorative sample of what an organizer's event looks like; not live data.
const SAMPLE_TICKETS = [
  { name: 'General', registered: 214, quantity: 250 },
  { name: 'Student Pass', registered: 87, quantity: 120 },
  { name: 'VIP', registered: 40, quantity: 40 },
];

export function TicketPreviewCard() {
  return (
    <div aria-hidden="true" className="w-full max-w-[440px] rotate-2 bg-card px-6 pb-7 pt-5 text-ink shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="flex items-center gap-2 uppercase tracking-wider">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" />
          Registrations open
        </span>
        <span className="text-muted">/event/techfest-2027</span>
      </div>
      <p className="mt-5 font-display text-4xl">TechFest 2027</p>
      <p className="mt-1 text-sm text-muted">Sat, 13 Feb &middot; 10:00 AM &middot; Main Auditorium, Greater Noida</p>
      <div className="mt-5 space-y-3 border-t border-dashed border-line pt-4">
        {SAMPLE_TICKETS.map((ticket) => {
          const isSoldOut = ticket.registered >= ticket.quantity;
          return (
            <div key={ticket.name}>
              <div className="flex items-end justify-between text-sm">
                <span>{ticket.name}</span>
                <span className={`font-mono text-xs ${isSoldOut ? 'text-ember' : 'text-muted'}`}>
                  {isSoldOut ? 'SOLD OUT' : `${ticket.registered} / ${ticket.quantity}`}
                </span>
              </div>
              <div className="mt-1.5 h-[3px] bg-line">
                <div
                  className={`h-full ${isSoldOut ? 'bg-ember' : 'bg-ink'}`}
                  style={{ width: `${(ticket.registered / ticket.quantity) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
