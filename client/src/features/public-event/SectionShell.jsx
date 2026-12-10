export function SectionShell({ heading, isAlternate, children }) {
  return (
    <section className={isAlternate ? 'bg-slate-50' : 'bg-white'}>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {heading && <h2 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">{heading}</h2>}
        {children}
      </div>
    </section>
  );
}
