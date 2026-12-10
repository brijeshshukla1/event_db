import { SectionShell } from './SectionShell';

export function SpeakersSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((speaker, index) => (
          <li key={index} className="rounded-lg border border-slate-200 bg-white p-5 text-center">
            {speaker.photoUrl ? (
              <img src={speaker.photoUrl} alt={speaker.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
            ) : (
              <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-2xl font-semibold text-slate-500">
                {speaker.name.charAt(0)}
              </span>
            )}
            <p className="mt-4 font-semibold text-slate-900">{speaker.name}</p>
            {speaker.role && <p className="text-sm text-[var(--brand)]">{speaker.role}</p>}
            {speaker.bio && <p className="mt-2 text-sm text-slate-600">{speaker.bio}</p>}
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
