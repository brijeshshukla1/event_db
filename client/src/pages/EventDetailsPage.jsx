import { useOutletContext } from 'react-router-dom';
import { EventDetailsForm } from '../features/events/EventDetailsForm';

export function EventDetailsPage() {
  const { event } = useOutletContext();
  return <EventDetailsForm event={event} />;
}
