import { useQuery } from '@tanstack/react-query';
import { Link, NavLink, Outlet, useParams } from 'react-router-dom';
import { listFormFields } from '../../api/formFields';
import { listTicketCategories } from '../../api/ticketCategories';
import { ErrorState } from '../../components/ErrorState';
import { PageSpinner } from '../../components/Spinner';
import { formatEventDates } from '../../lib/datetime';
import { EventActions } from './EventActions';
import { EventStatusChip } from './EventStatusChip';
import { useEvent } from './useEvent';

// Name, email, phone and ticket are on every form on top of the custom questions.
const FIXED_QUESTION_COUNT = 4;

export function EventLayout() {
  const { eventId } = useParams();
  const { data: event, isPending, error, refetch } = useEvent(eventId);
  // Same query keys as the Tickets and Form tabs, so these counts and those tabs share one cache entry.
  const { data: ticketCategories } = useQuery({
    queryKey: ['ticketCategories', eventId],
    queryFn: () => listTicketCategories(eventId),
  });
  const { data: formFields } = useQuery({ queryKey: ['formFields', eventId], queryFn: () => listFormFields(eventId) });

  if (isPending) return <PageSpinner />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;

  const tabs = [
    { to: '', label: 'Overview' },
    { to: 'details', label: 'Details' },
    { to: 'tickets', label: 'Tickets', count: ticketCategories?.length },
    { to: 'form', label: 'Registration form', count: formFields && formFields.length + FIXED_QUESTION_COUNT },
    { to: 'landing', label: 'Landing page' },
  ];

  return (
    <div className="mx-auto flex max-w-[1160px] flex-col gap-7">
      <header className="flex flex-col gap-[18px]">
        <Link to="/events" className="self-start text-[13px] text-muted hover:text-ink">
          ← All events
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-[46px] leading-none tracking-tight">{event.name}</h1>
              <EventStatusChip event={event} />
            </div>
            <span className="text-sm text-muted">
              {formatEventDates(event.startsAt, event.endsAt)} · {event.mode === 'online' ? 'Online' : event.venue} ·{' '}
              <span className="font-mono text-[12.5px]">/event/{event.slug}</span>
            </span>
          </div>
          <EventActions event={event} />
        </div>

        <nav aria-label="Event sections" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <ul className="flex gap-1 border-b border-ink">
            {tabs.map((tab) => (
              <li key={tab.label}>
                <NavLink
                  to={tab.to}
                  end
                  className={({ isActive }) =>
                    `-mb-px flex h-[46px] items-center gap-2 whitespace-nowrap border-b-2 px-3.5 text-sm ${
                      isActive ? 'border-ember font-medium text-ink' : 'border-transparent text-muted hover:text-ink'
                    }`
                  }
                >
                  {tab.label}
                  {tab.count !== undefined && <span className="font-mono text-[11px] text-muted">{tab.count}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <Outlet context={{ event }} />
    </div>
  );
}
