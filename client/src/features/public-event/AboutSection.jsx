import { SectionShell } from './SectionShell';

export function AboutSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <p className="max-w-3xl whitespace-pre-line text-lg leading-relaxed text-slate-700">{data.body}</p>
    </SectionShell>
  );
}
