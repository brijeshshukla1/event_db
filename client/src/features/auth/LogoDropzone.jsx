import { useEffect, useRef, useState } from 'react';
import { AuthMessage } from './AuthInput';

function initials(organizationName) {
  const letters = organizationName.trim().split(/\s+/).slice(0, 2).map((word) => word.charAt(0));
  return letters.join('').toUpperCase() || 'ED';
}

// value is a FileList (from the picker or a drop), matching what signupSchema validates.
export function LogoDropzone({ value, onChange, organizationName, error }) {
  const [isDragging, setIsDragging] = useState(false);
  const previewRef = useRef(null);
  const file = value?.[0];

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    previewRef.current.src = url;
    // Object URLs hold the file in memory until revoked.
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleDrop(dropEvent) {
    dropEvent.preventDefault();
    setIsDragging(false);
    if (dropEvent.dataTransfer.files.length > 0) onChange(dropEvent.dataTransfer.files);
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-ink">
        Logo <span className="ml-1 font-normal text-muted">optional</span>
      </p>
      <label
        onDragOver={(dragEvent) => {
          dragEvent.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer items-center gap-4 border border-dashed p-4 ${
          isDragging ? 'border-ink bg-card' : error ? 'border-ember bg-card/60' : 'border-line bg-card/60'
        }`}
      >
        {file ? (
          <img ref={previewRef} alt="Logo preview" className="h-[52px] w-[52px] shrink-0 bg-white object-contain" />
        ) : (
          <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center bg-ink font-display text-2xl text-white">
            {initials(organizationName)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-[15px] text-ink">
            {file ? file.name : 'Drop your logo here, or '}
            {!file && <span className="underline">browse</span>}
          </span>
          <span className="mt-1 block text-[13px] text-muted">
            Square works best &middot; PNG, JPG or WebP, up to 2 MB. Skip it and we&apos;ll use your initials.
          </span>
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(changeEvent) => onChange(changeEvent.target.files)}
        />
      </label>
      {file && (
        <button type="button" className="mt-2 text-[13px] text-muted underline hover:text-ink" onClick={() => onChange(null)}>
          Remove logo
        </button>
      )}
      <AuthMessage error={error} />
    </div>
  );
}
