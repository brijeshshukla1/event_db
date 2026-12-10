import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { listRegistrations, registrationsExportUrl } from '../../api/registrations';
import { listTicketCategories } from '../../api/ticketCategories';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { ErrorState } from '../../components/ErrorState';
import { Spinner } from '../../components/Spinner';
import { ParticipantDetailModal } from './ParticipantDetailModal';
import { ParticipantFilters } from './ParticipantFilters';
import { ParticipantsTable } from './ParticipantsTable';
import { useDebouncedValue } from './useDebouncedValue';

const PAGE_SIZE = 20;
const NO_FILTERS = { search: '', ticketCategoryId: '', from: '', to: '' };

export function ParticipantManager({ eventId }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(1);
  const [selectedRegistrationId, setSelectedRegistrationId] = useState(null);
  const debouncedSearch = useDebouncedValue(filters.search);
  const activeFilters = { ...filters, search: debouncedSearch.trim() };

  const ticketCategoriesQuery = useQuery({
    queryKey: ['ticketCategories', eventId],
    queryFn: () => listTicketCategories(eventId),
  });

  const registrationsQuery = useQuery({
    queryKey: ['registrations', eventId, activeFilters, page],
    queryFn: () => listRegistrations(eventId, { ...activeFilters, page, pageSize: PAGE_SIZE }),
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Participants {data && <span className="font-normal text-slate-500">({data.total})</span>}
        </h2>
        <a
          href={registrationsExportUrl(eventId, activeFilters)}
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Export CSV
        </a>
      </div>

      <ParticipantFilters filters={filters} ticketCategories={ticketCategoriesQuery.data ?? []} onChange={changeFilters} />

      {isPending && <Spinner className="text-indigo-600" />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {data && data.registrations.length === 0 && (
        <EmptyState
          title={hasFilters ? 'No participants match these filters' : 'No registrations yet'}
          description={hasFilters ? 'Try a different search or clear the filters.' : 'Share the public link to start collecting registrations.'}
          action={hasFilters && <Button variant="secondary" onClick={() => changeFilters(NO_FILTERS)}>Clear filters</Button>}
        />
      )}
      {data && data.registrations.length > 0 && (
        <>
          <div className={isFetching ? 'opacity-60' : ''}>
            <ParticipantsTable registrations={data.registrations} onSelect={setSelectedRegistrationId} />
          </div>
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>
              Page {page} of {pageCount}
            </span>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
              </Button>
              <Button variant="secondary" size="sm" disabled={page >= pageCount} onClick={() => setPage(page + 1)}>
                Next
              </Button>
            </div>
          </div>
        </>
      )}

      {selectedRegistrationId && (
        <ParticipantDetailModal
          eventId={eventId}
          registrationId={selectedRegistrationId}
          onClose={() => setSelectedRegistrationId(null)}
        />
      )}
    </div>
  );
}
