import { useQuery } from '@tanstack/react-query';
import { useOutletContext } from 'react-router-dom';
import { listFormFields } from '../api/formFields';
import { listTicketCategories } from '../api/ticketCategories';
import { ErrorState } from '../components/ErrorState';
import { PageSpinner } from '../components/Spinner';
import { LandingBuilder } from '../features/landing-builder/LandingBuilder';

export function EventLandingPage() {
  const { event } = useOutletContext();
  const ticketCategoriesQuery = useQuery({
    queryKey: ['ticketCategories', event.id],
    queryFn: () => listTicketCategories(event.id),
  });
  const formFieldsQuery = useQuery({
    queryKey: ['formFields', event.id],
    queryFn: () => listFormFields(event.id),
  });

  if (ticketCategoriesQuery.isPending || formFieldsQuery.isPending) return <PageSpinner />;
  const failedQuery = [ticketCategoriesQuery, formFieldsQuery].find((query) => query.error);
  if (failedQuery) return <ErrorState error={failedQuery.error} onRetry={failedQuery.refetch} />;

  return <LandingBuilder event={event} ticketCategories={ticketCategoriesQuery.data} formFields={formFieldsQuery.data} />;
}
