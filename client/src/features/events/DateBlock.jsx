import { formatDayOfMonth, formatMonth } from '../../lib/datetime';

const SOLID = { box: 'border border-ink', head: 'bg-ink text-paper', day: '' };

// Solid for live events, dashed for drafts (not real yet), faded for cancelled ones.
const STYLES_BY_STATUS = {
  draft: { box: 'border border-dashed border-muted', head: 'bg-card text-muted', day: 'text-muted' },
  cancelled: { box: 'border border-line', head: 'bg-card text-muted', day: 'text-muted' },
};

export function DateBlock({ startsAt, status }) {
  const styles = STYLES_BY_STATUS[status] ?? SOLID;
  return (
    <div className={`w-14 shrink-0 overflow-hidden rounded-[3px] text-center ${styles.box}`}>
      <div className={`py-[3px] font-mono text-[10px] uppercase tracking-wider ${styles.head}`}>{formatMonth(startsAt)}</div>
      <div className={`pb-[5px] pt-1.5 font-display text-[28px] leading-none ${styles.day}`}>{formatDayOfMonth(startsAt)}</div>
    </div>
  );
}
