function Stat({ label, value, note }) {
  return (
    <div className="flex flex-col gap-2 border-line py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0 sm:[&:not(:last-child)]:border-r">
      <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">{label}</span>
      <span className="font-display text-[56px] leading-none">{value.toLocaleString('en-IN')}</span>
      <span className="text-[13px] text-muted">{note}</span>
    </div>
  );
}

export function StatsStrip({ stats }) {
  return (
    <section aria-label="Summary" className="grid border-y border-ink sm:grid-cols-3">
      <Stat label="Total events" value={stats.totalEvents} note="Every status, drafts included" />
      <Stat label="Active now" value={stats.activeEvents} note="Published and not yet over" />
      <Stat label="Total registrations" value={stats.totalRegistrations} note="Across all your events" />
    </section>
  );
}
