import { useQuery } from '@tanstack/react-query';
import { useOutletContext } from 'react-router-dom';
import { listFormFields } from '../api/formFields';
import { listTicketCategories } from '../api/ticketCategories';
import { PublishChecklist } from '../features/events/PublishChecklist';
import { EventStats } from '../features/participants/EventStats';
import { ParticipantManager } from '../features/participants/ParticipantManager';

export function EventOverviewPage() {
  const { event } = useOutletContext();
  // Already fetched by EventLayout for the tab counts, so these come straight from the cache.
  const { data: ticketCategories } = useQuery({
    queryKey: ['ticketCategories', event.id],
    queryFn: () => listTicketCategories(event.id),
  });
  const { data: formFields } = useQuery({ queryKey: ['formFields', event.id], queryFn: () => listFormFields(event.id) });

  return (
    <div className="flex flex-col gap-7">
      {event.status === 'draft' && ticketCategories && formFields && (
        <PublishChecklist event={event} ticketCategories={ticketCategories} formFields={formFields} />
      )}
      <EventStats event={event} />
      <ParticipantManager event={event} />
    </div>
  );
}
