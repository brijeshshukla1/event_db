import { useState } from 'react';
import { Field } from './Field';
import { popoverPanelClassName, triggerClassName } from './pickerClassNames';
import { usePopover } from './usePopover';

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES = Array.from({ length: 12 }, (_, index) => index * 5);
const pad = (number) => String(number).padStart(2, '0');

const chipClassName = (isOn) =>
  `h-[34px] rounded-[3px] border font-mono text-[13px] ${isOn ? 'border-ember bg-ember font-medium text-field' : 'border-line hover:border-ink'}`;
const periodClassName = (isOn) => `h-[30px] px-2.5 font-mono text-xs font-medium ${isOn ? 'bg-ink text-paper' : 'hover:bg-card'}`;

// value is "HH:mm" in 24-hour time (or ''); the picker shows it as 12-hour with AM/PM.
export function TimePicker({ label, id, value, onChange, error, isInvalid, hint, placeholder = 'Pick a time', 'aria-label': ariaLabel }) {
  const { isOpen, setIsOpen, containerRef } = usePopover();
  // Remembers AM/PM before any hour is picked; once there is a value, the value decides.
  const [isPmWhenEmpty, setIsPmWhenEmpty] = useState(false);
  const [hour24, minute] = value ? value.split(':').map(Number) : [null, 0];
  const isPm = hour24 === null ? isPmWhenEmpty : hour24 >= 12;
  const hour12 = hour24 === null ? null : hour24 % 12 || 12;
  const display = value ? `${hour12}:${pad(minute)} ${isPm ? 'PM' : 'AM'}` : placeholder;

  const emit = (nextHour24, nextMinute) => onChange(`${pad(nextHour24)}:${pad(nextMinute)}`);
  const to24 = (hour, pm) => (hour % 12) + (pm ? 12 : 0);

  function setPeriod(pm) {
    if (hour24 === null) setIsPmWhenEmpty(pm);
    else emit(to24(hour24, pm), minute);
  }

  return (
    <Field label={label} htmlFor={id} error={error} hint={hint}>
      <div ref={containerRef} className="relative">
        <button
          id={id}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={ariaLabel && `${ariaLabel}: ${value ? display : 'not set'}`}
          onClick={() => setIsOpen(!isOpen)}
          className={triggerClassName({ isOpen, hasError: Boolean(error) || isInvalid })}
        >
          <span className={`font-mono text-sm ${value ? '' : 'text-muted/70'}`}>{display}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
            <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 4.5V8l2.5 1.6" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>

        {isOpen && (
          <div role="dialog" aria-label="Choose a time" className={`${popoverPanelClassName} flex w-64 flex-col gap-3 px-3 pb-2.5 pt-3.5`}>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-[34px] leading-none">{value ? `${hour12}:${pad(minute)}` : '--:--'}</span>
              <div role="group" aria-label="AM or PM" className="flex overflow-hidden rounded-[3px] border border-ink">
                <button type="button" aria-pressed={!isPm} onClick={() => setPeriod(false)} className={periodClassName(!isPm)}>
                  AM
                </button>
                <button type="button" aria-pressed={isPm} onClick={() => setPeriod(true)} className={periodClassName(isPm)}>
                  PM
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">Hour</span>
              <div className="grid grid-cols-6 gap-1">
                {HOURS.map((hour) => (
                  <button key={hour} type="button" aria-pressed={hour === hour12} onClick={() => emit(to24(hour, isPm), minute)} className={chipClassName(hour === hour12)}>
                    {hour}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted">Minute</span>
              <div className="grid grid-cols-6 gap-1">
                {MINUTES.map((option) => {
                  const isOn = value !== '' && option === minute;
                  return (
                    // Picking minutes first starts the hour at 9 so the value is always a complete time.
                    <button key={option} type="button" aria-pressed={isOn} onClick={() => emit(hour24 ?? to24(9, isPm), option)} className={chipClassName(isOn)}>
                      :{pad(option)}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-2">
              <span className="font-mono text-[11px] text-muted">IST</span>
              <button type="button" onClick={() => setIsOpen(false)} className="h-9 rounded-[3px] bg-ink px-3.5 text-[13px] font-medium text-paper">
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </Field>
  );
}
