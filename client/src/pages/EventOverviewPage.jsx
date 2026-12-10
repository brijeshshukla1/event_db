import { useOutletContext } from 'react-router-dom';
import { EventStats } from '../features/participants/EventStats';
import { ParticipantManager } from '../features/participants/ParticipantManager';

export function EventOverviewPage() {
  const { event } = useOutletContext();
  return (
    <div className="space-y-8">
      <EventStats eventId={event.id} />
      <ParticipantManager eventId={event.id} />
    </div>
  );
}
