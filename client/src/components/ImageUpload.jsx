import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { uploadImage } from '../api/uploads';
import { InlineError } from './ErrorState';
import { Field } from './Field';
import { Spinner } from './Spinner';

const MAX_BYTES = 2 * 1024 * 1024;

// Uploads immediately and hands back the URL, so forms only ever store strings.
export function ImageUpload({ label, value, onChange, hint, error }) {
  const [sizeError, setSizeError] = useState('');
  const upload = useMutation({ mutationFn: uploadImage, onSuccess: onChange });

  function handleFile(changeEvent) {
    const file = changeEvent.target.files[0];
    changeEvent.target.value = '';
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setSizeError(`${file.name} is larger than 2 MB`);
      return;
    }
    setSizeError('');
    upload.mutate(file);
  }

  return (
    <Field label={label} hint={hint ?? 'JPG, PNG or WebP, up to 2 MB'} error={sizeError || error}>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50">
          {upload.isPending ? (
            <Spinner className="text-indigo-600" />
          ) : value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-xs text-slate-400">No image</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
            {value ? 'Replace' : 'Upload'}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleFile} />
          </label>
          {value && (
            <button type="button" className="px-2 text-sm text-red-600 hover:underline" onClick={() => onChange('')}>
              Remove
            </button>
          )}
        </div>
      </div>
      <InlineError error={upload.error} />
    </Field>
  );
}
