import { useState } from 'react';

export function OptionsEditor({ options, onChange, error }) {
  const [newOption, setNewOption] = useState('');

  function addOption() {
    const option = newOption.trim();
    if (option) onChange([...options, option]);
    setNewOption('');
  }

  return (
    <div className="flex flex-col gap-1.5 pl-8">
      <div className="flex flex-wrap gap-1.5">
        {options.map((option, index) => (
          <span key={index} className="flex h-7 items-center gap-1.5 rounded-[2px] border border-line bg-field pl-2.5 pr-1 text-[12.5px]">
            {option}
            <button
              type="button"
              aria-label={`Remove option ${option}`}
              onClick={() => onChange(options.filter((_, position) => position !== index))}
              className="flex h-5 w-5 items-center justify-center text-muted hover:text-ember-deep"
            >
              ×
            </button>
          </span>
        ))}
        <input
          aria-label="New option"
          placeholder="+ option"
          value={newOption}
          onChange={(changeEvent) => setNewOption(changeEvent.target.value)}
          onBlur={addOption}
          onKeyDown={(keyEvent) => {
            // Enter would otherwise do nothing useful here; it adds the option and keeps focus for the next one.
            if (keyEvent.key !== 'Enter') return;
            keyEvent.preventDefault();
            addOption();
          }}
          className="h-7 w-28 rounded-[2px] border border-dashed border-muted/60 bg-transparent px-2.5 text-[12.5px] placeholder:text-muted focus:border-ink focus:outline-none"
        />
      </div>
      {error && <p className="text-[13px] text-ember-deep">{error}</p>}
    </div>
  );
}
