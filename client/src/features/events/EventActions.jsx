import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { deleteEvent, updateEventStatus } from '../../api/events';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';

const CANCEL_CONFIRM = 'Cancel this event? Registrations stop and this cannot be undone.';

// The one change the organizer most likely wants next; the rest sit in the "more" menu.
// Mirrors the allowed status changes in docs/API.md; the server is the one that enforces them.
const PRIMARY_BY_STATUS = {
  draft: { label: 'Publish', status: 'published' },
  published: { label: 'Close registrations', status: 'closed' },
  closed: { label: 'Reopen registrations', status: 'published' },
};

const MENU_BY_STATUS = {
  draft: [],
  published: [
    { label: 'Unpublish (back to draft)', status: 'draft' },
    { label: 'Cancel event', status: 'cancelled', confirm: CANCEL_CONFIRM, isDanger: true },
  ],
  closed: [
    { label: 'Unpublish (back to draft)', status: 'draft' },
    { label: 'Cancel event', status: 'cancelled', confirm: CANCEL_CONFIRM, isDanger: true },
  ],
  cancelled: [],
};

const outlineClassName = 'flex h-11 items-center rounded-[3px] border border-line px-4 text-sm font-medium hover:border-ink';
const menuItemClassName = 'block w-full px-3.5 py-2.5 text-left text-sm hover:bg-card disabled:opacity-50';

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

  // <details> stays open after a click inside it, so close it by hand.
  const closeMenu = (clickEvent) => clickEvent.currentTarget.closest('details').removeAttribute('open');

  function changeStatus(action, clickEvent) {
    if (clickEvent) closeMenu(clickEvent);
    if (action.confirm && !window.confirm(action.confirm)) return;
    statusMutation.mutate(action.status);
  }

  function confirmDelete(clickEvent) {
    closeMenu(clickEvent);
    if (!window.confirm(`Delete "${event.name}"? Events with registrations cannot be deleted.`)) return;
    deleteMutation.mutate();
  }

  const primary = PRIMARY_BY_STATUS[event.status];
  const menuActions = MENU_BY_STATUS[event.status];
  const canDelete = event.status === 'draft' || event.status === 'cancelled';
  const isBusy = statusMutation.isPending || deleteMutation.isPending;

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-2">
        {event.status === 'draft' ? (
          <Link to={`/events/${event.id}/landing`} className={outlineClassName}>
            Preview page
          </Link>
        ) : (
          <a href={`/event/${event.slug}`} target="_blank" rel="noreferrer" className={outlineClassName}>
            View page ↗
          </a>
        )}
        {primary && (
          <Button disabled={isBusy} isLoading={statusMutation.isPending} onClick={() => changeStatus(primary)}>
            {primary.label}
          </Button>
        )}
        {(menuActions.length > 0 || canDelete) && (
          <details className="relative">
            <summary
              aria-label="More actions"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-[3px] border border-line hover:border-ink [&::-webkit-details-marker]:hidden"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <circle cx="3.5" cy="8" r="1.3" />
                <circle cx="8" cy="8" r="1.3" />
                <circle cx="12.5" cy="8" r="1.3" />
              </svg>
            </summary>
            <div className="absolute right-0 z-20 mt-1 w-56 overflow-hidden rounded-[3px] border border-line bg-field py-1 shadow-lg">
              {menuActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  disabled={isBusy}
                  onClick={(clickEvent) => changeStatus(action, clickEvent)}
                  className={`${menuItemClassName} ${action.isDanger ? 'text-ember-deep' : ''}`}
                >
                  {action.label}
                </button>
              ))}
              {canDelete && (
                <button type="button" disabled={isBusy} onClick={confirmDelete} className={`${menuItemClassName} text-ember-deep`}>
                  Delete event
                </button>
              )}
            </div>
          </details>
        )}
      </div>
      <InlineError error={statusMutation.error ?? deleteMutation.error} />
    </div>
  );
}
