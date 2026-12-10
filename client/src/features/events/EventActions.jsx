import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { deleteEvent, updateEventStatus } from '../../api/events';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';

// Mirrors the allowed status changes in docs/API.md; the server is the one that enforces them.
const ACTIONS_BY_STATUS = {
  draft: [{ label: 'Publish', status: 'published', variant: 'primary' }],
  published: [
    { label: 'Close registrations', status: 'closed', variant: 'secondary' },
    { label: 'Unpublish', status: 'draft', variant: 'secondary' },
    { label: 'Cancel event', status: 'cancelled', variant: 'danger', confirm: 'Cancel this event? This cannot be undone.' },
  ],
  closed: [
    { label: 'Reopen registrations', status: 'published', variant: 'primary' },
    { label: 'Unpublish', status: 'draft', variant: 'secondary' },
    { label: 'Cancel event', status: 'cancelled', variant: 'danger', confirm: 'Cancel this event? This cannot be undone.' },
  ],
  cancelled: [],
};

export function EventActions({ event }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const statusMutation = useMutation({
    mutationFn: (status) => updateEventStatus(event.id, status),
    onSuccess: (updatedEvent) => {
      queryClient.setQueryData(['event', event.id], updatedEvent);
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteEvent(event.id),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['event', event.id] });
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      navigate('/events', { replace: true });
    },
  });

  function changeStatus(action) {
    if (action.confirm && !window.confirm(action.confirm)) return;
    statusMutation.mutate(action.status);
  }

  function confirmDelete() {
    if (!window.confirm(`Delete "${event.name}"? Events with registrations cannot be deleted.`)) return;
    deleteMutation.mutate();
  }

  const isBusy = statusMutation.isPending || deleteMutation.isPending;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {ACTIONS_BY_STATUS[event.status].map((action) => (
          <Button
            key={action.label}
            variant={action.variant}
            size="sm"
            disabled={isBusy}
            isLoading={statusMutation.isPending && statusMutation.variables === action.status}
            onClick={() => changeStatus(action)}
          >
            {action.label}
          </Button>
        ))}
        {(event.status === 'draft' || event.status === 'cancelled') && (
          <Button variant="ghost" size="sm" className="text-red-600" disabled={isBusy} isLoading={deleteMutation.isPending} onClick={confirmDelete}>
            Delete
          </Button>
        )}
      </div>
      <InlineError error={statusMutation.error ?? deleteMutation.error} />
    </div>
  );
}
