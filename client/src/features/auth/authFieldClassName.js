export const authFieldClassName = (hasError) =>
  `block w-full border bg-field px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 ${
    hasError ? 'border-ember focus:ring-ember/20' : 'border-line focus:border-ink focus:ring-ink/10'
  }`;
