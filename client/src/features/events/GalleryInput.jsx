import { useState } from 'react';
import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import { ImageUpload } from '../../components/ImageUpload';
import { moveItem } from '../../lib/moveItem';

const MAX_IMAGES = 10;

export function GalleryInput({ value, onChange, error }) {
  // Remount the uploader after each upload so it is empty and ready for the next image.
  const [uploaderKey, setUploaderKey] = useState(0);

  function addImage(url) {
    onChange([...value, url]);
    setUploaderKey(uploaderKey + 1);
  }

  return (
    <Field label="Gallery images" error={error} hint="Optional. Shown in a gallery on the event page, in this order.">
      {value.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {value.map((url, index) => (
            <li key={url} className="overflow-hidden rounded-md border border-slate-200 bg-white">
              <img src={url} alt="" className="h-24 w-full object-cover" />
              <div className="flex justify-between p-1">
                <div className="flex">
                  <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => onChange(moveItem(value, index, -1))} aria-label="Move left">
                    &larr;
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={index === value.length - 1}
                    onClick={() => onChange(moveItem(value, index, 1))}
                    aria-label="Move right"
                  >
                    &rarr;
                  </Button>
                </div>
                <Button variant="ghost" size="sm" className="text-red-600" onClick={() => onChange(value.filter((galleryUrl) => galleryUrl !== url))}>
                  Remove
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {value.length < MAX_IMAGES && <ImageUpload key={uploaderKey} value="" onChange={(url) => url && addImage(url)} hint="Add an image" />}
    </Field>
  );
}
