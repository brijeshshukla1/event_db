import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { createEvent } from '../api/events';
import { useCurrentOrg } from '../features/auth/useCurrentOrg';
import { EventForm } from '../features/events/EventForm';
import { EMPTY_EVENT_FORM } from '../features/events/eventSchema';

export function EventCreatePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: organization } = useCurrentOrg();

  const createMutation = useMutation({
    mutationFn: createEvent,
    onSuccess: (event) => {
      queryClient.setQueryData(['event', event.id], event);
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      // Next step in the flow: an event can't be published without tickets.
      navigate(`/events/${event.id}/tickets`);
    },
  });

  const defaultValues = {
    ...EMPTY_EVENT_FORM,
    organizerName: organization.name,
    contactEmail: organization.email,
    contactPhone: organization.phone,
  };

  return (
    <div className="mx-auto flex max-w-[1120px] flex-col gap-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-wider text-muted">
            <Link to="/events" className="underline hover:text-ink">
              Events
            </Link>
            {' / '}New
          </nav>
          <h1 className="font-display text-[46px] leading-none tracking-tight">New event</h1>
        </div>
        <span className="flex items-center gap-2 text-[13px] text-muted">
          <span className="h-[7px] w-[7px] rounded-full bg-good" />
          Starts as a draft · only you can see it
        </span>
      </header>

      <EventForm
        defaultValues={defaultValues}
        submitLabel="Save & set up tickets →"
        onSubmit={(event) => createMutation.mutate(event)}
        isSubmitting={createMutation.isPending}
        submitError={createMutation.error}
      />
    </div>
  );
}
