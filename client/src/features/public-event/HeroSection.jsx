import { formatEventDates } from '../../lib/datetime';

export function HeroSection({ data, event, template }) {
  const imageUrl = data.imageUrl || event.bannerUrl;
  const isClassic = template === 'classic';
  const location = event.mode === 'online' ? 'Online event' : event.venue;

  return (
    <header
      className={`relative overflow-hidden ${isClassic ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}
    >
      {isClassic && imageUrl && (
        <>
          <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-slate-900/65" />
        </>
      )}
      {isClassic && !imageUrl && <div className="absolute inset-0 bg-[var(--brand)]" />}

      <div className={`relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 ${isClassic ? '' : 'text-center'}`}>
        {event.logoUrl && (
          <img
            src={event.logoUrl}
            alt=""
            className={`mb-6 h-16 w-16 rounded-lg bg-white object-contain p-1 ${isClassic ? '' : 'mx-auto'}`}
          />
        )}
        <p className={`mb-2 text-sm font-semibold uppercase tracking-wide ${isClassic ? 'text-white/80' : 'text-[var(--brand)]'}`}>
          {event.category}
        </p>
        <h1 className="text-3xl font-bold sm:text-5xl">{data.heading || event.name}</h1>
        {data.subheading && (
          <p className={`mt-4 max-w-2xl text-lg ${isClassic ? 'text-white/85' : 'mx-auto text-slate-600'}`}>{data.subheading}</p>
        )}
        <div className={`mt-6 space-y-1 text-sm sm:text-base ${isClassic ? 'text-white/90' : 'text-slate-700'}`}>
          <p>{formatEventDates(event.startsAt, event.endsAt)} (IST)</p>
          <p>{location}</p>
        </div>
        {data.highlights.length > 0 && (
          <ul className={`mt-6 flex flex-wrap gap-2 ${isClassic ? '' : 'justify-center'}`}>
            {data.highlights.filter(Boolean).map((highlight) => (
              <li
                key={highlight}
                className={`rounded-full px-3 py-1 text-sm ${isClassic ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-800'}`}
              >
                {highlight}
              </li>
            ))}
          </ul>
        )}
        <a
          href="#register"
          className="mt-8 inline-block rounded-md bg-[var(--brand)] px-6 py-3 font-semibold text-white shadow hover:opacity-90"
        >
          Register now
        </a>
      </div>
    </header>
  );
}
