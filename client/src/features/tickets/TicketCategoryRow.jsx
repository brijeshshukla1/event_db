import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTicketCategory, updateTicketCategory } from '../../api/ticketCategories';
import { InlineError } from '../../components/ErrorState';
import { ticketColor } from './ticketColors';
import { ticketCategorySchema } from './ticketCategorySchema';

const stepButtonClassName = 'h-[42px] w-10 font-mono text-base hover:bg-card disabled:opacity-30';

// Name and seats are edited in place and saved when the field is left (or on -/+), so there is no separate edit mode.
export function TicketCategoryRow({ eventId, ticketCategory, index }) {
  const [name, setName] = useState(ticketCategory.name);
  const [quantity, setQuantity] = useState(String(ticketCategory.quantity));
  const [validationError, setValidationError] = useState('');
  const queryClient = useQueryClient();
  const refreshTickets = () => {
    queryClient.invalidateQueries({ queryKey: ['ticketCategories', eventId] });
    queryClient.invalidateQueries({ queryKey: ['eventStats', eventId] });
  };

  const updateMutation = useMutation({
    mutationFn: (values) => updateTicketCategory(eventId, ticketCategory.id, values),
    onSuccess: refreshTickets,
    // Put back what the server has, e.g. after "quantity cannot be lower than registrations".
    onError: () => {
      setName(ticketCategory.name);
      setQuantity(String(ticketCategory.quantity));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteTicketCategory(eventId, ticketCategory.id),
    onSuccess: refreshTickets,
  });

  function save(changes) {
    const parsed = ticketCategorySchema.safeParse({ name, quantity, ...changes });
    if (!parsed.success) {
      setValidationError(parsed.error.issues[0].message);
      return;
    }
    setValidationError('');
    const isUnchanged = parsed.data.name === ticketCategory.name && parsed.data.quantity === ticketCategory.quantity;
    if (!isUnchanged) updateMutation.mutate(parsed.data);
  }

  function step(direction) {
    const nextQuantity = Math.max(1, Number(quantity) + direction);
    setQuantity(String(nextQuantity));
    save({ quantity: nextQuantity });
  }

  function confirmDelete() {
    if (window.confirm(`Delete "${ticketCategory.name}"?`)) deleteMutation.mutate();
  }

  const seatsLeft = ticketCategory.quantity - ticketCategory.registeredCount;

  return (
    <li className="flex flex-col gap-2 border-b border-line py-4">
      <div className="flex flex-wrap items-center gap-4">
        <span className="h-3 w-3 shrink-0" style={{ backgroundColor: ticketColor(index) }} />
        <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-0.5">
          <input
            aria-label="Ticket name"
            value={name}
            onChange={(changeEvent) => setName(changeEvent.target.value)}
            onBlur={() => save()}
            className="-ml-2 h-9 rounded-[3px] border border-transparent bg-transparent px-2 text-base font-medium hover:border-line focus:border-ink focus:outline-none"
          />
          <span className="text-[12.5px] text-muted">{seatsLeft} of {ticketCategory.quantity} seats left</span>
        </div>
        <div role="group" aria-label={`Seats for ${ticketCategory.name}`} className="flex h-11 items-center rounded-[3px] border border-line bg-field">
          <button type="button" aria-label="Fewer seats" disabled={Number(quantity) <= 1} onClick={() => step(-1)} className={stepButtonClassName}>
            −
          </button>
          <input
            aria-label="Seats"
            type="number"
            min={1}
            value={quantity}
            onChange={(changeEvent) => setQuantity(changeEvent.target.value)}
            onBlur={() => save()}
            className="w-14 bg-transparent text-center font-mono text-[15px] font-medium [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button" aria-label="More seats" onClick={() => step(1)} className={stepButtonClassName}>
            +
          </button>
        </div>
        <span className="w-24 text-right font-mono text-xs text-muted">{ticketCategory.registeredCount} registered</span>
        <button
          type="button"
          aria-label={`Delete ${ticketCategory.name}`}
          disabled={deleteMutation.isPending}
          onClick={confirmDelete}
          className="flex h-11 w-11 items-center justify-center rounded-[3px] text-muted hover:bg-card hover:text-ember-deep"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>
      </div>
      {validationError && <p className="pl-7 text-[13px] text-ember-deep">{validationError}</p>}
      <InlineError error={updateMutation.error ?? deleteMutation.error} />
    </li>
  );
}
