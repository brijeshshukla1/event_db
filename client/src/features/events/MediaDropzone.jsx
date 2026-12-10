import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { uploadImage } from '../../api/uploads';
import { InlineError } from '../../components/ErrorState';
import { Spinner } from '../../components/Spinner';

const MAX_BYTES = 2 * 1024 * 1024;

// Uploads as soon as a file is picked or dropped, so the form only ever holds URL strings.
export function MediaDropzone({ label, hint, value, onChange, aspectClassName, emptyContent }) {
  const [isDragging, setIsDragging] = useState(false);
  const [sizeError, setSizeError] = useState('');
  const upload = useMutation({ mutationFn: uploadImage, onSuccess: onChange });

  function uploadFile(file) {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setSizeError(`${file.name} is larger than 2 MB`);
      return;
    }
    setSizeError('');
    upload.mutate(file);
  }

  function handleDrop(dropEvent) {
    dropEvent.preventDefault();
    setIsDragging(false);
    uploadFile(dropEvent.dataTransfer.files[0]);
  }

  return (
    <div className="flex flex-col gap-2">
      {label && <span className="text-[13px] font-medium">{label}</span>}
      <label
        onDragOver={(dragEvent) => {
          dragEvent.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative flex cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded border border-dashed bg-card p-3 text-center ${aspectClassName} ${
          isDragging ? 'border-ink' : 'border-muted/60 hover:border-ink'
        }`}
      >
        {upload.isPending ? (
          <Spinner />
        ) : value ? (
          <img src={value} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          emptyContent
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(changeEvent) => {
            uploadFile(changeEvent.target.files[0]);
            changeEvent.target.value = '';
          }}
        />
      </label>
      {value && (
        <button type="button" onClick={() => onChange('')} className="self-start text-xs text-muted underline hover:text-ink">
          Remove
        </button>
      )}
      {sizeError ? <p className="text-xs text-ember-deep">{sizeError}</p> : hint && <span className="text-xs text-muted">{hint}</span>}
      <InlineError error={upload.error} />
    </div>
  );
}
