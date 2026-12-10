export function EventDeskLogo({ tone = 'light' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-lg font-semibold ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
      <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true" className="text-ember">
        <path fill="currentColor" d="M0 0H22V5A3 3 0 0 0 22 11V16H0V11A3 3 0 0 0 0 5Z" />
        <path stroke="#1c1a17" strokeWidth="1.5" d="M8 3V13M14 3V13" />
      </svg>
      EventDesk
    </span>
  );
}
