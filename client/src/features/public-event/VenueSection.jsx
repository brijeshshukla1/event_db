import { SectionShell } from './SectionShell';

export function VenueSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <div className="max-w-3xl space-y-3 text-slate-700">
        {data.address && <p className="whitespace-pre-line text-lg font-medium text-slate-900">{data.address}</p>}
        {data.directions && <p className="whitespace-pre-line">{data.directions}</p>}
        {data.mapUrl && (
          <a href={data.mapUrl} target="_blank" rel="noreferrer" className="inline-block font-medium text-[var(--brand)] hover:underline">
            Open in maps
          </a>
        )}
      </div>
    </SectionShell>
  );
}
