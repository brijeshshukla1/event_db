import { useWatch } from 'react-hook-form';
import { formatEventDates, istInputToIso } from '../../lib/datetime';

function PreviewLine({ label, children }) {
  return (
    <div className="flex justify-between gap-2.5">
      <span className="text-muted">{label}</span>
      <span className="text-right">{children}</span>
    </div>
  );
}

// A rough sketch of the public page header, so the organizer sees the event take shape while typing.
export function EventPreviewCard() {
  const [name, category, mode, venue, startsAt, endsAt, organizerName, maxRegistrations] = useWatch({
    name: ['name', 'category', 'mode', 'venue', 'startsAt', 'endsAt', 'organizerName', 'maxRegistrations'],
  });
  const when = startsAt && endsAt ? formatEventDates(istInputToIso(startsAt), istInputToIso(endsAt)) : 'Date not set';
  const where = mode === 'online' ? 'Online' : venue || 'Venue not set';

  return (
    <aside aria-label="Public page preview" className="flex min-w-0 flex-[1_1_300px] flex-col gap-3">
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">How it looks on your page</span>
      <div className="overflow-hidden rounded border border-line bg-field">
        <div className="flex min-h-[150px] flex-col justify-end gap-3 bg-ink px-5 pb-5 pt-[22px] text-paper">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-ember">{category || 'Category'}</span>
          <span className="break-words font-display text-[32px] leading-none tracking-tight">{name || 'Your event name'}</span>
        </div>
        <div className="flex flex-col gap-2.5 px-5 py-4 text-[13px]">
          <PreviewLine label="When">{when}</PreviewLine>
          <PreviewLine label="Where">{where}</PreviewLine>
          <PreviewLine label="By">{organizerName}</PreviewLine>
          <div className="mt-1.5 flex h-10 items-center justify-center rounded-[3px] bg-ink font-medium text-paper">
            Register · {maxRegistrations || 0} seats
          </div>
        </div>
      </div>
      <span className="text-xs leading-normal text-muted">
        You design the full landing page (sections, colours, speakers, FAQs) after tickets and the form.
      </span>
    </aside>
  );
}
