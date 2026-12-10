import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useOutletContext } from 'react-router-dom';
import { updateEvent } from '../api/events';
import { EventForm } from '../features/events/EventForm';
import { toEventFormValues } from '../features/events/eventSchema';

export function EventDetailsPage() {
  const { event } = useOutletContext();
  const queryClient = useQueryClient();
  const [isSaved, setIsSaved] = useState(false);

  const updateMutation = useMutation({
    mutationFn: (changes) => updateEvent(event.id, changes),
    onSuccess: (updatedEvent) => {
      queryClient.setQueryData(['event', event.id], updatedEvent);
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      setIsSaved(true);
    },
  });

  return (
    <div className="max-w-3xl">
      {isSaved && <p className="mb-4 rounded-md bg-green-50 px-3 py-2 text-sm text-green-800">Event details saved.</p>}
      <EventForm
        defaultValues={toEventFormValues(event)}
        submitLabel="Save changes"
        onSubmit={(changes) => updateMutation.mutate(changes)}
        isSubmitting={updateMutation.isPending}
        submitError={updateMutation.error}
      />
    </div>
  );
}
