import { useQuery } from '@tanstack/react-query';
import { useOutletContext } from 'react-router-dom';
import { listFormFields } from '../api/formFields';
import { ErrorState } from '../components/ErrorState';
import { PageSpinner } from '../components/Spinner';
import { FormBuilder } from '../features/form-builder/FormBuilder';

export function EventFormPage() {
  const { event } = useOutletContext();
  const { data: formFields, isPending, error, refetch } = useQuery({
    queryKey: ['formFields', event.id],
    queryFn: () => listFormFields(event.id),
  });

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  return <FormBuilder eventId={event.id} savedFormFields={formFields} />;
}
