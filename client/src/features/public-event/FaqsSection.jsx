import { SectionShell } from './SectionShell';

export function FaqsSection({ data, isAlternate }) {
  return (
    <SectionShell heading={data.heading} isAlternate={isAlternate}>
      <div className="max-w-3xl divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {data.items.map((faq, index) => (
          <details key={index} className="group p-4">
            <summary className="cursor-pointer list-none font-medium text-slate-900 marker:hidden">
              <span className="mr-2 inline-block text-[var(--brand)] transition-transform group-open:rotate-90">&rsaquo;</span>
              {faq.question}
            </summary>
            <p className="mt-2 whitespace-pre-line pl-5 text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}
