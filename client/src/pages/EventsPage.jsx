import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { listEvents } from '../api/events';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { PageHeader } from '../components/PageHeader';
import { PageSpinner } from '../components/Spinner';
import { EventCard } from '../features/events/EventCard';

const STATUS_FILTERS = { '': 'All', draft: 'Drafts', published: 'Published', closed: 'Closed', cancelled: 'Cancelled' };

export function EventsPage() {
  // Status lives in the URL so the filter survives refresh and the back button.
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get('status') ?? '';
  const { data: events, isPending, error, refetch } = useQuery({
    queryKey: ['events', status],
    queryFn: () => listEvents(status),
  });

  const createLink = (
    <Link to="/events/new" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
      Create event
    </Link>
  );

  return (
    <div>
      <PageHeader title="Events" actions={createLink} />
      <div className="mb-6 flex flex-wrap gap-2">
        {Object.entries(STATUS_FILTERS).map(([value, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => setSearchParams(value ? { status: value } : {})}
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              status === value ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {isPending && <PageSpinner />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {events?.length === 0 && (
        <EmptyState
          title={status ? `No ${STATUS_FILTERS[status].toLowerCase()} events` : 'No events yet'}
          description="Create an event, build its landing page and publish it to start taking registrations."
          action={!status && createLink}
        />
      )}
      {events?.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
