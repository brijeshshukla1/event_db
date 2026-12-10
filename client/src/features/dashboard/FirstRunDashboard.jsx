import { CreateEventLink } from '../events/CreateEventLink';

const LATER_STEPS = [
  { title: 'Build the landing page and form', text: 'Pick sections, set colours, choose what to ask participants.' },
  { title: 'Publish and share the link', text: 'Registrations stop on their own when seats run out.' },
];

const stepNumberClassName = 'flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs';

// Shown instead of the stats and lists while the organization has no events: empty tables teach nothing.
export function FirstRunDashboard({ organizationName }) {
  return (
    <div className="flex flex-col gap-9">
      <header className="flex flex-col gap-2.5">
        <span className="font-mono text-[11px] uppercase tracking-widest text-ember-deep">Day one</span>
        <h1 className="font-display text-5xl leading-none tracking-tight">Welcome, {organizationName}.</h1>
        <p className="text-[15px] text-muted">Your desk is set up. Here is the shortest path to your first registration.</p>
      </header>

      <div className="flex flex-wrap items-start gap-10">
        <ol aria-label="Getting started" className="min-w-0 flex-[1.4_1_480px] border-t border-ink">
          <li className="flex items-start gap-5 border-b border-line py-5">
            <span className={`${stepNumberClassName} bg-good text-paper`} aria-label="Done">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8.2 6.5 11 12.5 5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-[15px] font-medium text-muted line-through">Register your organization</span>
              <span className="text-[13px] text-muted">Done. Your logo and details appear on every event page.</span>
            </div>
          </li>
          <li className="flex items-start gap-5 border-b border-line py-6">
            <span className={`${stepNumberClassName} bg-ink text-paper`}>2</span>
            <div className="flex min-w-0 flex-1 flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <span className="text-[17px] font-medium">Create your first event</span>
                <span className="text-sm leading-normal text-muted">
                  Name, date, venue or online link, and how many seats. About three minutes.
                </span>
              </div>
              <CreateEventLink className="self-start" />
            </div>
          </li>
          {LATER_STEPS.map((step, index) => (
            <li key={step.title} className="flex items-start gap-5 border-b border-line py-5">
              <span className={`${stepNumberClassName} border border-muted text-muted`}>{index + 3}</span>
              <div className="flex flex-col gap-1">
                <span className="text-[15px] font-medium">{step.title}</span>
                <span className="text-[13px] text-muted">{step.text}</span>
              </div>
            </li>
          ))}
        </ol>

        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
          <div className="flex flex-col gap-3.5 rounded border border-dashed border-muted/60 bg-card p-[22px]">
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">Your first public link</span>
            <span className="break-all font-mono text-sm">
              {window.location.host}/event/<span className="text-ember-deep">your-event-name</span>
            </span>
            <span className="text-[13px] leading-normal text-muted">
              Anyone can open it and register. Participants don't need an account.
            </span>
          </div>
          <p className="text-[13px] leading-normal text-muted">
            Upcoming events, recent registrations and past events show up here once your first event is live.
          </p>
        </aside>
      </div>
    </div>
  );
}
