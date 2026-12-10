import { Select } from '../../components/Select';

const SORT_OPTIONS = [
  { value: 'soonest', label: 'Soonest first' },
  { value: 'latest', label: 'Latest first' },
];

const STATUS_TABS = [
  { status: '', label: 'All' },
  { status: 'draft', label: 'Drafts' },
  { status: 'published', label: 'Published' },
  { status: 'closed', label: 'Closed' },
  { status: 'cancelled', label: 'Cancelled' },
];

const controlClassName = 'h-10 rounded-[3px] border border-line bg-field text-sm text-ink focus-within:border-ink';

const countFor = (events, status) => (status ? events.filter((event) => event.status === status).length : events.length);

// events is the full, unfiltered list: each tab shows how many events it holds.
export function EventsToolbar({ events, status, onStatusChange, search, onSearchChange, sortOrder, onSortOrderChange }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink">
      <div role="tablist" aria-label="Filter events by status" className="-mb-px flex flex-wrap gap-1">
        {STATUS_TABS.map((tab) => {
          const isSelected = tab.status === status;
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onStatusChange(tab.status)}
              className={`flex h-11 items-center gap-2 border-b-2 px-3.5 text-sm ${
                isSelected ? 'border-ember font-medium text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {tab.label}
              <span className="font-mono text-[11px] text-muted">{countFor(events, tab.status)}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2.5 pb-2.5">
        <label className={`flex w-60 items-center gap-2 px-3 ${controlClassName}`}>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-muted">
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <input
            type="search"
            aria-label="Search events"
            placeholder="Search by name or venue"
            value={search}
            onChange={(changeEvent) => onSearchChange(changeEvent.target.value)}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted/70"
          />
        </label>
        <div className="w-44">
          <Select aria-label="Sort events" size="sm" options={SORT_OPTIONS} value={sortOrder} onChange={onSortOrderChange} />
        </div>
      </div>
    </div>
  );
}
