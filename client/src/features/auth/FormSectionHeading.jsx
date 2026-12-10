export function FormSectionHeading({ number, children }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">
      <span>{String(number).padStart(2, '0')}</span>
      <span>{children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
