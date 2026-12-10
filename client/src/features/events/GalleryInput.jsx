import { useState } from 'react';
import { moveItem } from '../../lib/moveItem';
import { MediaDropzone } from './MediaDropzone';

const MAX_IMAGES = 10;

const tileButtonClassName = 'flex h-7 w-7 items-center justify-center rounded-[3px] bg-ink/80 text-sm text-paper hover:bg-ink disabled:opacity-30';

export function GalleryInput({ value, onChange, error }) {
  // Remount the add tile after each upload so it is empty and ready for the next image.
  const [uploaderKey, setUploaderKey] = useState(0);

  function addImage(url) {
    if (!url) return;
    onChange([...value, url]);
    setUploaderKey(uploaderKey + 1);
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium">
        Gallery images <span className="font-normal text-muted">optional · shown on the event page in this order</span>
      </span>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {value.map((url, index) => (
          <li key={url} className="relative aspect-[4/3] overflow-hidden rounded border border-line">
            <img src={url} alt="" className="h-full w-full object-cover" />
            <span className="absolute left-1.5 top-1.5 rounded-[2px] bg-ink/80 px-1.5 font-mono text-[10.5px] text-paper">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between">
              <div className="flex gap-1">
                <button type="button" aria-label="Move earlier" disabled={index === 0} onClick={() => onChange(moveItem(value, index, -1))} className={tileButtonClassName}>
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Move later"
                  disabled={index === value.length - 1}
                  onClick={() => onChange(moveItem(value, index, 1))}
                  className={tileButtonClassName}
                >
                  →
                </button>
              </div>
              <button type="button" aria-label="Remove image" onClick={() => onChange(value.filter((galleryUrl) => galleryUrl !== url))} className={tileButtonClassName}>
                ×
              </button>
            </div>
          </li>
        ))}
        {value.length < MAX_IMAGES && (
          <li>
            <MediaDropzone
              key={uploaderKey}
              value=""
              onChange={addImage}
              aspectClassName="aspect-[4/3]"
              emptyContent={
                <>
                  <span className="font-mono text-lg leading-none">+</span>
                  <span className="text-[13px]">Add image</span>
                </>
              }
            />
          </li>
        )}
      </ul>
      {error ? (
        <p className="text-[13px] text-ember-deep">{error}</p>
      ) : (
        <span className="text-xs text-muted">Up to {MAX_IMAGES} images. Use the arrows to change the order.</span>
      )}
    </div>
  );
}
