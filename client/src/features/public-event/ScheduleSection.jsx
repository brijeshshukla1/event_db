import { SectionShell } from './SectionShell';

export function ScheduleSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <ol className="space-y-4 border-l-2 border-[var(--brand)] pl-6">
        {data.items.map((item, index) => (
          <li key={index} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-[var(--brand)]" />
            <p className="text-sm font-semibold text-[var(--brand)]">{item.time}</p>
            <p className="font-semibold text-slate-900">{item.title}</p>
            {item.description && <p className="mt-1 whitespace-pre-line text-slate-600">{item.description}</p>}
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
