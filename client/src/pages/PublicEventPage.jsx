import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getPublicEvent } from '../api/publicEvents';
import { ErrorState } from '../components/ErrorState';
import { PageSpinner } from '../components/Spinner';
import { EventPage } from '../features/public-event/EventPage';
import { NotFoundPage } from './NotFoundPage';

export function PublicEventPage() {
  const { slug } = useParams();
  const { data: publicEvent, isPending, error, refetch } = useQuery({
    queryKey: ['publicEvent', slug],
    queryFn: () => getPublicEvent(slug),
  });

  useEffect(() => {
    if (publicEvent) document.title = publicEvent.event.name;
  }, [publicEvent]);

  if (isPending) return <PageSpinner />;
  if (error?.response?.status === 404) return <NotFoundPage message="This event does not exist or is not published yet." />;
  if (error) {
    return (
      <div className="p-6">
        <ErrorState error={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <EventPage
      event={publicEvent.event}
      landingPage={publicEvent.event.landingPage}
      ticketCategories={publicEvent.ticketCategories}
      formFields={publicEvent.formFields}
      registrationState={publicEvent.registrationState}
    />
  );
}
