import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../api/events';
import { PageHeader } from '../components/PageHeader';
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
    <div className="max-w-3xl">
      <PageHeader title="Create event" description="Saved as a draft. You can add tickets, a form and a landing page next." />
      <EventForm
        defaultValues={defaultValues}
        submitLabel="Create event"
        onSubmit={(event) => createMutation.mutate(event)}
        isSubmitting={createMutation.isPending}
        submitError={createMutation.error}
      />
    </div>
  );
}
