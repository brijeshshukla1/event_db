export function EventSectionHeading({ children, aside }) {
  return (
    <h2 className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-wider">
      {children}
      <span className="h-px flex-1 bg-line" />
      {aside && <span className="font-ui text-xs normal-case tracking-normal text-muted">{aside}</span>}
    </h2>
  );
}
