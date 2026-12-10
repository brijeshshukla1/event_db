import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTicketCategory, listTicketCategories } from '../../api/ticketCategories';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { ErrorState } from '../../components/ErrorState';
import { PageSpinner } from '../../components/Spinner';
import { TicketCategoryForm } from './TicketCategoryForm';
import { TicketCategoryRow } from './TicketCategoryRow';

export function TicketCategoryManager({ event }) {
  const [isAdding, setIsAdding] = useState(false);
  const queryClient = useQueryClient();
  const { data: ticketCategories, isPending, error, refetch } = useQuery({
    queryKey: ['ticketCategories', event.id],
    queryFn: () => listTicketCategories(event.id),
  });

  const createMutation = useMutation({
    mutationFn: (values) => createTicketCategory(event.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ticketCategories', event.id] });
      setIsAdding(false);
    },
  });

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  const totalSeats = ticketCategories.reduce((sum, ticketCategory) => sum + ticketCategory.quantity, 0);

  return (
    <div className="max-w-3xl space-y-4">
      <div className="rounded-lg bg-indigo-50 p-4 text-sm text-indigo-900">
        Event limit: <strong>{event.maxRegistrations}</strong> registrations. Ticket seats add up to{' '}
        <strong>{totalSeats}</strong>.{' '}
        {totalSeats > event.maxRegistrations
          ? 'Registrations stop at the event limit even if some tickets still have seats.'
          : 'Registrations stop when a ticket runs out or the event limit is reached.'}
      </div>

      {ticketCategories.length === 0 && !isAdding ? (
        <EmptyState
          title="No ticket categories yet"
          description="Add at least one (for example General, Student Pass or VIP) before publishing the event."
          action={<Button onClick={() => setIsAdding(true)}>Add ticket category</Button>}
        />
      ) : (
        <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {ticketCategories.map((ticketCategory) => (
            <TicketCategoryRow key={ticketCategory.id} eventId={event.id} ticketCategory={ticketCategory} />
          ))}
        </ul>
      )}

      {isAdding ? (
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <TicketCategoryForm
            defaultValues={{ name: '', quantity: 50 }}
            submitLabel="Add"
            onSubmit={(values) => createMutation.mutate(values)}
            onCancel={() => setIsAdding(false)}
            isSubmitting={createMutation.isPending}
            submitError={createMutation.error}
          />
        </div>
      ) : (
        ticketCategories.length > 0 && (
          <Button variant="secondary" onClick={() => setIsAdding(true)}>
            Add ticket category
          </Button>
        )
      )}
    </div>
  );
}
