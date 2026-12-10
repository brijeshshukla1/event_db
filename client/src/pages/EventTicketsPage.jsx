import { useOutletContext } from 'react-router-dom';
import { TicketCategoryManager } from '../features/tickets/TicketCategoryManager';

export function EventTicketsPage() {
  const { event } = useOutletContext();
  return <TicketCategoryManager event={event} />;
}
