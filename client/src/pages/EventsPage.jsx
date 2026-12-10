import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { listEvents } from '../api/events';
import { ErrorState } from '../components/ErrorState';
import { PageSpinner } from '../components/Spinner';
import { CreateEventLink } from '../features/events/CreateEventLink';
import { EventRow } from '../features/events/EventRow';
import { EventsToolbar } from '../features/events/EventsToolbar';

const EMPTY_TEXT = {
  '': ['No events yet.', 'Create your first event to get started.'],
  draft: ['No drafts.', 'Events you start but have not published wait here.'],
  published: ['Nothing is live.', 'Publish a draft to open registrations and get a public link.'],
  closed: ['No closed events yet.', 'Events land here when you close registrations.'],
  cancelled: ['Nothing cancelled.', 'Cancelled events stay here with their registrations.'],
};

function sumRegistrations(events) {
  return events.reduce((sum, event) => sum + event.registeredCount, 0).toLocaleString('en-IN');
}

function summarize(status, events) {
  const count = events.length;
  if (status === 'draft') return `${count} ${count === 1 ? 'draft' : 'drafts'} · not visible to anyone until you publish`;
  if (status === 'published') return `${count} live · ${sumRegistrations(events)} people registered so far`;
  if (status === 'closed') return `${count} closed · ${sumRegistrations(events)} registrations in total`;
  if (status === 'cancelled') return `${count} cancelled · their pages show a cancelled notice`;
  const publishedCount = events.filter((event) => event.status === 'published').length;
  return `${count} ${count === 1 ? 'event' : 'events'} · ${publishedCount} taking registrations`;
}

export function EventsPage() {
  // Status lives in the URL so the tab survives refresh and the back button.
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get('status') ?? '';
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('soonest');
  // One request for every status: the tabs need all the counts, and an org has tens of events, not thousands.
  const { data: events, isPending, error, refetch } = useQuery({ queryKey: ['events'], queryFn: () => listEvents() });

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  const statusEvents = status ? events.filter((event) => event.status === status) : events;
  const searchTerm = search.trim().toLowerCase();
  const direction = sortOrder === 'soonest' ? 1 : -1;
  const visibleEvents = statusEvents
    .filter((event) => `${event.name} ${event.venue ?? ''}`.toLowerCase().includes(searchTerm))
    .sort((first, second) => direction * (new Date(first.startsAt) - new Date(second.startsAt)));
  const [emptyTitle, emptyBody] = searchTerm
    ? [`Nothing matches "${search.trim()}".`, 'Try part of the event name or the venue.']
    : EMPTY_TEXT[status];

  return (
    <div className="mx-auto flex max-w-[1120px] flex-col gap-7">
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex flex-col gap-2.5">
          <h1 className="font-display text-5xl leading-none tracking-tight">Events</h1>
          <p className="text-[15px] text-muted">{summarize(status, statusEvents)}</p>
        </div>
        <CreateEventLink />
      </header>

      <EventsToolbar
        events={events}
        status={status}
        onStatusChange={(nextStatus) => setSearchParams(nextStatus ? { status: nextStatus } : {})}
        search={search}
        onSearchChange={setSearch}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      {visibleEvents.length > 0 ? (
        <ul className="-mt-3.5">
          {visibleEvents.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </ul>
      ) : (
        <div className="flex max-w-md flex-col items-start gap-3 py-16">
          <span className="font-display text-3xl">{emptyTitle}</span>
          <span className="text-sm leading-normal text-muted">{emptyBody}</span>
          {!status && !searchTerm && <CreateEventLink className="mt-2" />}
        </div>
      )}
    </div>
  );
}
