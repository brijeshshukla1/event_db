import { formatWeekday, kolkataHour } from '../../lib/datetime';
import { CreateEventLink } from '../events/CreateEventLink';

function greeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function DashboardHeader({ organizationName, stats }) {
  const now = new Date();
  const eventWord = stats.activeEvents === 1 ? 'event is' : 'events are';

  return (
    <header className="flex flex-wrap items-end justify-between gap-5">
      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-[11px] uppercase tracking-widest text-ember-deep">{formatWeekday(now)}</span>
        <h1 className="font-display text-5xl leading-none tracking-tight">
          {greeting(kolkataHour(now))}, {organizationName}.
        </h1>
        <p className="text-[15px] text-muted">
          {stats.activeEvents} {eventWord} live · {stats.totalRegistrations.toLocaleString('en-IN')} registrations so far.
        </p>
      </div>
      <CreateEventLink />
    </header>
  );
}
