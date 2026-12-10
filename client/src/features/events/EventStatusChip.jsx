const chipClassName = 'shrink-0 rounded-[2px] px-[7px] py-[3px] font-mono text-[10.5px] font-medium uppercase tracking-wider';

const STATUS_CHIPS = {
  draft: { label: 'Draft', className: 'border border-line text-muted' },
  published: { label: 'Open', className: 'bg-good-soft text-good' },
  closed: { label: 'Closed', className: 'bg-card text-ink/75' },
  cancelled: { label: 'Cancelled', className: 'bg-ember-soft text-ember-deep' },
};

// showSeats swaps "Open" for a seat warning; the dashboard wants it, the full events list shows seats in its own column.
export function EventStatusChip({ event, showSeats = false }) {
  const seatsLeft = event.maxRegistrations - event.registeredCount;

  if (showSeats && event.status === 'published') {
    if (seatsLeft <= 0) return <span className={`${chipClassName} bg-ink text-paper`}>Full</span>;
    // "8 seats left" is worth a warning; "380 seats left" is just noise.
    if (seatsLeft <= Math.max(10, event.maxRegistrations * 0.1)) {
      return <span className={`${chipClassName} bg-ember-soft text-ember-deep`}>{seatsLeft} seats left</span>;
    }
  }

  const chip = STATUS_CHIPS[event.status];
  return <span className={`${chipClassName} ${chip.className}`}>{chip.label}</span>;
}
