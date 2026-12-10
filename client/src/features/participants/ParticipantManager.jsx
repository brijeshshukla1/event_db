import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { listRegistrations, registrationsExportUrl } from '../../api/registrations';
import { listTicketCategories } from '../../api/ticketCategories';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { ErrorState } from '../../components/ErrorState';
import { Spinner } from '../../components/Spinner';
import { PublicLink } from '../events/PublicLink';
import { ParticipantDetailModal } from './ParticipantDetailModal';
import { ParticipantFilters } from './ParticipantFilters';
import { ParticipantsTable } from './ParticipantsTable';
import { useDebouncedValue } from './useDebouncedValue';

const PAGE_SIZE = 20;
const NO_FILTERS = { search: '', ticketCategoryId: '', from: '', to: '' };
const exportClassName = 'flex h-10 items-center rounded-[3px] border border-line px-3.5 text-[13px] font-medium';

export function ParticipantManager({ event }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(1);
  const [selectedRegistrationId, setSelectedRegistrationId] = useState(null);
  const debouncedSearch = useDebouncedValue(filters.search);
  const activeFilters = { ...filters, search: debouncedSearch.trim() };

  const ticketCategoriesQuery = useQuery({
    queryKey: ['ticketCategories', event.id],
    queryFn: () => listTicketCategories(event.id),
  });

  const registrationsQuery = useQuery({
    queryKey: ['registrations', event.id, activeFilters, page],
    queryFn: () => listRegistrations(event.id, { ...activeFilters, page, pageSize: PAGE_SIZE }),
    // Keep showing the current page while the next one loads, instead of flashing a spinner.
    placeholderData: keepPreviousData,
  });

  function changeFilters(nextFilters) {
    setFilters(nextFilters);
    setPage(1);
  }

  const hasFilters = Object.values(filters).some(Boolean);
  const { data, isPending, error, refetch, isFetching } = registrationsQuery;
  const pageCount = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-[28px]">
          Participants {data && <span className="font-mono text-[13px] text-muted">{data.total}</span>}
        </h2>
        {data?.total > 0 ? (
          <a href={registrationsExportUrl(event.id, activeFilters)} className={`${exportClassName} hover:border-ink`}>
            Export CSV
          </a>
        ) : (
          <span aria-disabled="true" className={`${exportClassName} cursor-not-allowed text-muted`}>
            Export CSV
          </span>
        )}
      </div>

      <ParticipantFilters filters={filters} ticketCategories={ticketCategoriesQuery.data ?? []} onChange={changeFilters} />

      {isPending && <Spinner />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data?.registrations.length === 0 &&
        (hasFilters ? (
          <EmptyState
            title="No participants match these filters."
            description="Try a different search or clear the filters."
            action={<Button variant="secondary" onClick={() => changeFilters(NO_FILTERS)}>Clear filters</Button>}
          />
        ) : (
          <EmptyState
            title="No one has registered yet."
            description={
              event.status === 'draft'
                ? 'Publish the event, then share its link. Registrations show up here the moment they come in.'
                : 'Share the link below. Registrations show up here the moment they come in.'
            }
            action={event.status !== 'draft' && <PublicLink slug={event.slug} />}
          />
        ))}
      {data?.registrations.length > 0 && (
        <>
          <div className={isFetching ? 'opacity-60' : ''}>
            <ParticipantsTable registrations={data.registrations} onSelect={setSelectedRegistrationId} />
          </div>
          <div className="flex items-center justify-between text-sm text-muted">
            <span className="font-mono text-xs">
              Page {page} of {pageCount}
            </span>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                ← Previous
              </Button>
              <Button variant="secondary" size="sm" disabled={page >= pageCount} onClick={() => setPage(page + 1)}>
                Next →
              </Button>
            </div>
          </div>
        </>
      )}

      {selectedRegistrationId && (
        <ParticipantDetailModal
          eventId={event.id}
          registrationId={selectedRegistrationId}
          onClose={() => setSelectedRegistrationId(null)}
        />
      )}
    </section>
  );
}
