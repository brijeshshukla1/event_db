export const inputClassName = (hasError) =>
  `block w-full rounded-[3px] border bg-field px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 disabled:bg-card ${
    hasError ? 'border-ember focus:ring-ember/20' : 'border-line focus:border-ink focus:ring-ink/10'
  }`;
