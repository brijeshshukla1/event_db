import { SectionShell } from './SectionShell';

function SponsorTile({ sponsor }) {
  return sponsor.logoUrl ? (
    <img src={sponsor.logoUrl} alt={sponsor.name} className="h-16 w-full object-contain" />
  ) : (
    <span className="font-semibold text-slate-700">{sponsor.name}</span>
  );
}

export function SponsorsSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {data.items.map((sponsor, index) => (
          <li key={index} className="flex h-28 items-center justify-center rounded-lg border border-slate-200 bg-white p-4 text-center">
            {sponsor.website ? (
              <a href={sponsor.website} target="_blank" rel="noreferrer nofollow" className="w-full">
                <SponsorTile sponsor={sponsor} />
              </a>
            ) : (
              <SponsorTile sponsor={sponsor} />
            )}
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
