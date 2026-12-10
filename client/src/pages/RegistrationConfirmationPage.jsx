import { Link, useLocation, useParams } from 'react-router-dom';
import { formatEventDates, formatRegistrationCode } from '../lib/datetime';

export function RegistrationConfirmationPage() {
  const { slug } = useParams();
  // Passed from the registration form via router state; gone after a refresh, so fall back to a short note.
  const registration = useLocation().state?.registration;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
          &#10003;
        </div>
        <h1 className="text-2xl font-semibold text-slate-900">You're registered</h1>
        {registration ? (
          <>
            <p className="mt-2 text-slate-600">
              Thanks, {registration.fullName}. A confirmation email is on its way to {registration.email}.
            </p>
            <div className="mt-6 rounded-lg bg-slate-50 p-4 text-left text-sm">
              <p className="text-slate-500">Registration ID</p>
              <p className="font-mono text-xl font-semibold tracking-wider text-slate-900">
                {formatRegistrationCode(registration.code)}
              </p>
              <dl className="mt-4 space-y-2">
                <div>
                  <dt className="text-slate-500">Event</dt>
                  <dd className="font-medium text-slate-900">{registration.event.name}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">When</dt>
                  <dd className="text-slate-900">{formatEventDates(registration.event.startsAt, registration.event.endsAt)} IST</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Where</dt>
                  <dd className="text-slate-900">
                    {registration.event.mode === 'online' ? 'Online (link in your email)' : registration.event.venue}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Ticket</dt>
                  <dd className="text-slate-900">{registration.ticketCategory.name}</dd>
                </div>
              </dl>
            </div>
            <p className="mt-4 text-sm text-slate-500">Keep your registration ID; you may be asked for it at the event.</p>
          </>
        ) : (
          <p className="mt-2 text-slate-600">Your confirmation and registration ID were sent to your email.</p>
        )}
        <Link to={`/event/${slug}`} className="mt-6 inline-block text-sm font-medium text-indigo-700 hover:underline">
          Back to event page
        </Link>
      </div>
    </div>
  );
}
