import { EventDeskLogo } from './EventDeskLogo';
import { TicketPreviewCard } from './TicketPreviewCard';

export function LoginAside() {
  return (
    <div className="flex w-full flex-col justify-between px-14 py-12 text-white">
      <EventDeskLogo />
      <div className="space-y-16">
        <h2 className="font-display text-[clamp(3.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
          Every seat,
          <br />
          <em>accounted for.</em>
        </h2>
        <TicketPreviewCard />
      </div>
      <div className="flex justify-between font-mono text-[11px] text-white/55">
        <span>Free registrations &middot; no payment gateway</span>
        <span>&copy; {new Date().getFullYear()}</span>
      </div>
    </div>
  );
}
