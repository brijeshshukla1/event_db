import { useState } from 'react';

export function PublicLink({ slug }) {
  const [isCopied, setIsCopied] = useState(false);
  const url = `${window.location.origin}/event/${slug}`;

  async function copy() {
    await navigator.clipboard.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }

  return (
    <div className="flex min-w-0 max-w-full items-center gap-2 rounded-[3px] border border-line bg-field py-1 pl-3.5 pr-1">
      <a href={url} target="_blank" rel="noreferrer" className="truncate font-mono text-[13px] hover:text-ember">
        {`${window.location.host}/event/${slug}`}
      </a>
      <button type="button" onClick={copy} className="h-9 shrink-0 rounded-[2px] bg-ink px-3 text-[13px] font-medium text-paper hover:bg-ink/85">
        {isCopied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
