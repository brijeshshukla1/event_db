import { SectionShell } from './SectionShell';

function youTubeEmbedUrl(url) {
  try {
    const parsed = new URL(url);
    const videoId = parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v');
    if (!parsed.hostname.endsWith('youtube.com') && parsed.hostname !== 'youtu.be') return null;
    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}

export function MediaGallery({ galleryUrls, promoVideoUrl }) {
  const embedUrl = promoVideoUrl && youTubeEmbedUrl(promoVideoUrl);

  return (
    <SectionShell heading="Gallery">
      {embedUrl && (
        <div className="mb-6 aspect-video overflow-hidden rounded-lg bg-slate-900">
          <iframe
            src={embedUrl}
            title="Promotional video"
            className="h-full w-full"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      {promoVideoUrl && !embedUrl && (
        <a href={promoVideoUrl} target="_blank" rel="noreferrer" className="mb-6 inline-block font-medium text-[var(--brand)] hover:underline">
          Watch the promotional video
        </a>
      )}
      {galleryUrls.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {galleryUrls.map((url) => (
            <li key={url}>
              <img src={url} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
            </li>
          ))}
        </ul>
      )}
    </SectionShell>
  );
}
