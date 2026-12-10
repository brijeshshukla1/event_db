import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTicketCategory, updateTicketCategory } from '../../api/ticketCategories';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { TicketCategoryForm } from './TicketCategoryForm';

export function TicketCategoryRow({ eventId, ticketCategory }) {
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();
  const refreshTickets = () => queryClient.invalidateQueries({ queryKey: ['ticketCategories', eventId] });

  const updateMutation = useMutation({
    mutationFn: (values) => updateTicketCategory(eventId, ticketCategory.id, values),
    onSuccess: () => {
      refreshTickets();
      setIsEditing(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteTicketCategory(eventId, ticketCategory.id),
    onSuccess: refreshTickets,
  });

  function confirmDelete() {
    if (window.confirm(`Delete "${ticketCategory.name}"?`)) deleteMutation.mutate();
  }

  if (isEditing) {
    return (
      <li className="p-4">
        <TicketCategoryForm
          defaultValues={{ name: ticketCategory.name, quantity: ticketCategory.quantity }}
          submitLabel="Save"
          onSubmit={(values) => updateMutation.mutate(values)}
          onCancel={() => setIsEditing(false)}
          isSubmitting={updateMutation.isPending}
          submitError={updateMutation.error}
        />
      </li>
    );
  }

  const seatsLeft = ticketCategory.quantity - ticketCategory.registeredCount;
  const percentTaken = Math.min(100, (ticketCategory.registeredCount / ticketCategory.quantity) * 100);

  return (
    <li className="space-y-2 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-medium text-slate-900">{ticketCategory.name}</p>
          <p className="text-sm text-slate-500">
            {ticketCategory.registeredCount} registered of {ticketCategory.quantity} &middot; {seatsLeft} left
          </p>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
            Edit
          </Button>
          <Button variant="ghost" size="sm" className="text-red-600" isLoading={deleteMutation.isPending} onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full bg-indigo-500" style={{ width: `${percentTaken}%` }} />
      </div>
      <InlineError error={deleteMutation.error} />
    </li>
  );
}
