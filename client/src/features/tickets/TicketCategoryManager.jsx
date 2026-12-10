import { useQuery } from '@tanstack/react-query';
import { listTicketCategories } from '../../api/ticketCategories';
import { ErrorState } from '../../components/ErrorState';
import { PageSpinner } from '../../components/Spinner';
import { AddTicketCategory } from './AddTicketCategory';
import { TicketAllocation } from './TicketAllocation';
import { TicketCategoryRow } from './TicketCategoryRow';
import { TicketFormPreview } from './TicketFormPreview';

export function TicketCategoryManager({ event }) {
  const { data: ticketCategories, isPending, error, refetch } = useQuery({
    queryKey: ['ticketCategories', event.id],
    queryFn: () => listTicketCategories(event.id),
  });

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  const allocated = ticketCategories.reduce((sum, ticketCategory) => sum + ticketCategory.quantity, 0);
  const unallocated = event.maxRegistrations - allocated;

  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="flex min-w-0 flex-[1.7_1_560px] flex-col gap-6">
        <TicketAllocation ticketCategories={ticketCategories} limit={event.maxRegistrations} />

        {ticketCategories.length === 0 ? (
          <p className="border-t border-ink py-6 text-sm leading-normal text-muted">
            No ticket categories yet. Add at least one (General, Student Pass, VIP...) before publishing.
          </p>
        ) : (
          <ul className="border-t border-ink">
            {ticketCategories.map((ticketCategory, index) => (
              <TicketCategoryRow
                // Remount when the server copy changes, so the in-place inputs start from the saved values.
                key={`${ticketCategory.id}-${ticketCategory.name}-${ticketCategory.quantity}`}
                eventId={event.id}
                ticketCategory={ticketCategory}
                index={index}
              />
            ))}
          </ul>
        )}

        <AddTicketCategory eventId={event.id} startingQuantity={unallocated > 0 ? unallocated : 10} />
      </div>

      <TicketFormPreview event={event} ticketCategories={ticketCategories} />
    </div>
  );
}
