import { useState } from 'react';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { EventPage } from '../public-event/EventPage';

// Seat numbers the preview shows; the same min(ticket, event) rule the server uses for the public page.
function withSeatsRemaining(ticketCategories, event) {
  const eventSeatsLeft = event.maxRegistrations - event.registeredCount;
  return ticketCategories.map((ticketCategory) => ({
    ...ticketCategory,
    seatsRemaining: Math.min(ticketCategory.quantity - ticketCategory.registeredCount, eventSeatsLeft),
  }));
}

export function LandingPreview({ event, landingPage, ticketCategories, formFields, isDirty, onSave, isSaving, saveError }) {
  const [device, setDevice] = useState('desktop');
  const savedText = event.status === 'draft' ? 'Saved · changes go live when you publish' : 'Saved · live on your public page';
  const isPhone = device === 'phone';

  return (
    <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-2.5">
      <div className="z-10 flex flex-wrap items-center justify-between gap-2.5 bg-paper py-1 lg:sticky lg:top-0">
        <div role="group" aria-label="Preview size" className="flex overflow-hidden rounded-[3px] border border-ink">
          {['desktop', 'phone'].map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={device === option}
              onClick={() => setDevice(option)}
              className={`h-[38px] px-3.5 text-[13px] font-medium capitalize ${device === option ? 'bg-ink text-paper' : 'bg-field hover:bg-card'}`}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-[13px] text-muted">
            <span className={`h-[7px] w-[7px] rounded-full ${isDirty ? 'bg-ember' : 'bg-good'}`} />
            {isDirty ? 'Unsaved changes' : savedText}
          </span>
          {isDirty && (
            <Button size="sm" onClick={onSave} isLoading={isSaving}>
              Save changes
            </Button>
          )}
        </div>
      </div>
      <InlineError error={saveError} />

      <div className="overflow-hidden rounded-md border border-ink bg-card">
        <div className="flex h-[34px] items-center gap-2.5 bg-ink px-3">
          <span className="flex gap-[5px]" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-paper/25" />
            <span className="h-2 w-2 rounded-full bg-paper/25" />
            <span className="h-2 w-2 rounded-full bg-paper/25" />
          </span>
          <span className="mx-auto flex h-[22px] min-w-0 max-w-[340px] flex-1 items-center justify-center truncate rounded-[3px] bg-paper/10 px-2 font-mono text-[11px] text-paper/70">
            {window.location.host}/event/{event.slug}
          </span>
        </div>
        {/* Phone narrows the page to 390px; it is a width preview, the browser's own breakpoints still apply. */}
        <div className={isPhone ? 'flex justify-center px-3 py-5' : ''}>
          <div className={isPhone ? 'w-[390px] max-w-full overflow-hidden rounded-md border border-line bg-white' : 'bg-white'}>
            <EventPage
              event={event}
              landingPage={landingPage}
              ticketCategories={withSeatsRemaining(ticketCategories, event)}
              formFields={formFields}
              registrationState="open"
              isPreview
            />
          </div>
        </div>
      </div>
    </div>
  );
}
