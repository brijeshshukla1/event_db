import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTicketCategory } from '../../api/ticketCategories';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { inputClassName } from '../../components/inputClassName';
import { ticketCategorySchema } from './ticketCategorySchema';

// Only the name is asked for: a new category starts with the seats nobody has been given yet,
// and the organizer adjusts it with the row's -/+ afterwards.
export function AddTicketCategory({ eventId, startingQuantity }) {
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState('');
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (values) => createTicketCategory(eventId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ticketCategories', eventId] });
      queryClient.invalidateQueries({ queryKey: ['eventStats', eventId] });
      setName('');
    },
  });

  function add(submitEvent) {
    submitEvent.preventDefault();
    const parsed = ticketCategorySchema.safeParse({ name, quantity: startingQuantity });
    if (!parsed.success) {
      setValidationError(parsed.error.issues[0].message);
      return;
    }
    setValidationError('');
    createMutation.mutate(parsed.data);
  }

  return (
    <form onSubmit={add} noValidate className="flex flex-col gap-2 rounded border border-dashed border-muted/60 p-4">
      <div className="flex flex-wrap items-end gap-2.5">
        <div className="flex flex-[1_1_220px] flex-col gap-2">
          <label htmlFor="new-ticket-category" className="text-[13px] font-medium">
            New category
          </label>
          <input
            id="new-ticket-category"
            placeholder="e.g. Early bird, Alumni, Speaker"
            value={name}
            onChange={(changeEvent) => setName(changeEvent.target.value)}
            className={inputClassName(validationError)}
          />
        </div>
        <Button type="submit" isLoading={createMutation.isPending}>
          Add category
        </Button>
      </div>
      {validationError ? (
        <p className="text-[13px] text-ember-deep">{validationError}</p>
      ) : (
        <span className="text-xs text-muted">Starts with {startingQuantity} seats. Change it after adding.</span>
      )}
      <InlineError error={createMutation.error} />
    </form>
  );
}
