import { formatDateTime } from '../../lib/datetime';
import { RegistrationForm } from './RegistrationForm';
import { SectionShell } from './SectionShell';

function closedMessage(registrationState, event) {
  switch (registrationState) {
    case 'cancelled':
      return 'This event has been cancelled.';
    case 'closed':
      return 'Registrations for this event are closed.';
    case 'not_started':
      return `Registration opens on ${formatDateTime(event.registrationOpensAt)} (IST).`;
    case 'ended':
      return 'Registration for this event has ended.';
    case 'sold_out':
      return 'All seats are taken. Registration is full.';
    default:
      return null;
  }
}

export function RegistrationPanel({ event, ticketCategories, formFields, registrationState, isPreview }) {
  const message = closedMessage(registrationState, event);

  return (
    <div id="register" className="scroll-mt-4">
      <SectionShell heading="Register" isAlternate>
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {message ? (
            <p className="text-center text-lg font-medium text-slate-700">{message}</p>
          ) : ticketCategories.length === 0 ? (
            <p className="text-center text-slate-500">Add a ticket category to show the registration form.</p>
          ) : (
            <>
              <p className="mb-6 text-sm text-slate-500">
                Registration closes on {formatDateTime(event.registrationClosesAt)} (IST). Free to attend.
              </p>
              <RegistrationForm
                slug={event.slug}
                ticketCategories={ticketCategories}
                formFields={formFields}
                isPreview={isPreview}
              />
            </>
          )}
        </div>
      </SectionShell>
    </div>
  );
}
