import { useState } from 'react';
import { Button } from '../../components/Button';

export function PublicLink({ slug }) {
  const [isCopied, setIsCopied] = useState(false);
  const url = `${window.location.origin}/event/${slug}`;

  async function copy() {
    await navigator.clipboard.writeText(url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }

  return (
    <div className="flex min-w-0 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 py-1 pl-3 pr-1">
      <a href={url} target="_blank" rel="noreferrer" className="truncate text-sm text-indigo-700 hover:underline">
        {url}
      </a>
      <Button variant="secondary" size="sm" onClick={copy}>
        {isCopied ? 'Copied' : 'Copy'}
      </Button>
    </div>
  );
}
