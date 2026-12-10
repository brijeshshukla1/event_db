export function EmptyState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-2.5 rounded border border-dashed border-muted/60 px-6 py-12 text-center">
      <p className="font-display text-[26px] leading-tight">{title}</p>
      {description && <p className="max-w-md text-sm leading-normal text-muted">{description}</p>}
      {action && <div className="mt-1.5">{action}</div>}
    </div>
  );
}
