import { SectionShell } from './SectionShell';

export function ContactSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <div className="space-y-2 text-slate-700">
        {data.note && <p className="max-w-3xl whitespace-pre-line">{data.note}</p>}
        {data.email && (
          <p>
            Email:{' '}
            <a href={`mailto:${data.email}`} className="font-medium text-[var(--brand)] hover:underline">
              {data.email}
            </a>
          </p>
        )}
        {data.phone && (
          <p>
            Phone:{' '}
            <a href={`tel:${data.phone}`} className="font-medium text-[var(--brand)] hover:underline">
              {data.phone}
            </a>
          </p>
        )}
      </div>
    </SectionShell>
  );
}
