import { useQuery } from '@tanstack/react-query';
import { getRegistration } from '../../api/registrations';
import { ErrorState } from '../../components/ErrorState';
import { Modal } from '../../components/Modal';
import { PageSpinner } from '../../components/Spinner';
import { formatDateTime, formatRegistrationCode } from '../../lib/datetime';

function formatAnswer(value) {
  if (value === undefined || value === null || value === '') return 'Not answered';
  return Array.isArray(value) ? value.join(', ') : String(value);
}

export function ParticipantDetailModal({ eventId, registrationId, onClose }) {
  const { data: registration, isPending, error, refetch } = useQuery({
    queryKey: ['registration', eventId, registrationId],
    queryFn: () => getRegistration(eventId, registrationId),
  });

  return (
    <Modal title="Participant details" onClose={onClose}>
      {isPending && <PageSpinner />}
      {error && <ErrorState error={error} onRetry={refetch} />}
      {registration && (
        <dl className="divide-y divide-slate-100 text-sm">
          {[
            ['Registration ID', formatRegistrationCode(registration.code)],
            ['Full name', registration.fullName],
            ['Email', registration.email],
            ['Phone', registration.phone],
            ['Ticket', registration.ticketCategory.name],
            ['Registered at', `${formatDateTime(registration.createdAt)} IST`],
            ...registration.answers.map((answer) => [answer.label, formatAnswer(answer.value)]),
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-3 gap-3 py-2">
              <dt className="text-slate-500">{label}</dt>
              <dd className="col-span-2 break-words text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Modal>
  );
}
