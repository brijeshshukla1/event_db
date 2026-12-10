import { EventDeskLogo } from './EventDeskLogo';

const STEPS = [
  { title: 'Register your organization', detail: "You're here" },
  { title: 'Create an event', detail: 'Dates, venue, ticket categories' },
  { title: 'Build the landing page', detail: 'Sections, colours, your registration form' },
  { title: 'Share one link', detail: `${window.location.host}/event/your-event`, isMono: true },
];

export function SignupAside() {
  return (
    <div className="flex w-full flex-col justify-between px-14 py-12 text-white">
      <EventDeskLogo />
      <div className="space-y-12">
        <h2 className="font-display text-[clamp(3rem,4.2vw,3.75rem)] leading-[0.95] tracking-tight">
          From sign-up
          <br />
          <em>to a live event page</em>
          <br />
          in one sitting.
        </h2>
        <ol className="max-w-[408px] border-b border-white/10">
          {STEPS.map((step, index) => {
            const isCurrent = index === 0;
            return (
              <li key={step.title} className="flex gap-5 border-t border-white/10 py-5">
                <span className={`font-mono text-xs ${isCurrent ? 'text-ember' : 'text-white/45'}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className={isCurrent ? 'text-white' : 'text-white/75'}>{step.title}</p>
                  <p className={`mt-1 ${step.isMono ? 'font-mono text-xs' : 'text-sm'} ${isCurrent ? 'text-ember' : 'text-white/45'}`}>
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div>
        <p className="font-display text-2xl italic text-white/85">Free for every organization.</p>
        <p className="mt-2 font-mono text-[11px] text-white/50">Registrations are free &middot; no payment gateway, no card needed</p>
      </div>
    </div>
  );
}
