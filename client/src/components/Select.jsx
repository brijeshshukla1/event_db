import { useId } from 'react';
import { Field } from './Field';
import { popoverPanelClassName, triggerClassName } from './pickerClassNames';
import { usePopover } from './usePopover';

// options: [{ value, label }]. An array, not an object, because objects reorder keys like "10" and "2".
export function Select({ label, id, options, value, onChange, placeholder = 'Choose one', error, hint, required, size = 'md', 'aria-label': ariaLabel }) {
  const { isOpen, setIsOpen, containerRef } = usePopover();
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const selected = options.find((option) => option.value === value);

  function pick(optionValue) {
    onChange(optionValue);
    setIsOpen(false);
  }

  return (
    <Field label={label} htmlFor={selectId} error={error} hint={hint} required={required}>
      <div ref={containerRef} className="relative">
        <button
          id={selectId}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={ariaLabel}
          onClick={() => setIsOpen(!isOpen)}
          className={triggerClassName({ isOpen, hasError: Boolean(error), size })}
        >
          <span className={`truncate ${selected ? '' : 'text-muted/70'}`}>{selected?.label ?? placeholder}</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
            <path d="M3.5 5.5 7 9l3.5-3.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        {isOpen && (
          <ul role="listbox" aria-label={label ?? ariaLabel} className={`${popoverPanelClassName} right-0 flex max-h-72 min-w-48 flex-col gap-0.5 overflow-y-auto p-1`}>
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <li key={option.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    // Focus lands on the current choice, so Tab and Enter work without a mouse.
                    autoFocus={isSelected}
                    onClick={() => pick(option.value)}
                    className={`flex min-h-10 w-full items-center justify-between gap-3 whitespace-nowrap rounded-[3px] px-2.5 text-left text-sm hover:bg-card focus:bg-card focus:outline-none ${
                      isSelected ? 'bg-card font-medium' : ''
                    }`}
                  >
                    {option.label}
                    {isSelected && (
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-ember">
                        <path d="M3.5 8.2 6.5 11 12.5 5" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Field>
  );
}
