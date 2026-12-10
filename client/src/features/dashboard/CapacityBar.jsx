// Turns ember at 90% so the organizer notices an event that is about to sell out.
export function CapacityBar({ registeredCount, maxRegistrations, className = 'flex-1' }) {
  const ratio = Math.min(registeredCount / maxRegistrations, 1);
  return (
    <div className={`h-[3px] bg-line ${className}`}>
      <div className={`h-[3px] ${ratio >= 0.9 && ratio < 1 ? 'bg-ember' : 'bg-ink'}`} style={{ width: `${ratio * 100}%` }} />
    </div>
  );
}
