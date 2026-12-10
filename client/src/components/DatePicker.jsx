import { useState } from 'react';
import { formatPlainDate, kolkataToday } from '../lib/datetime';
import { Field } from './Field';
import { popoverPanelClassName, triggerClassName } from './pickerClassNames';
import { usePopover } from './usePopover';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const pad = (number) => String(number).padStart(2, '0');

function monthOf(day) {
  const [year, month] = day.split('-').map(Number);
  return { year, month: month - 1 };
}

function dayClassName({ isSelected, isToday, isDisabled }) {
  if (isSelected) return 'border-ember bg-ember font-medium text-field';
  if (isDisabled) return 'border-transparent text-muted/50';
  if (isToday) return 'border-ink hover:bg-card';
  return 'border-transparent hover:bg-card';
}

// value is a zone-less "YYYY-MM-DD" (or ''); all calendar maths uses UTC dates so the browser's zone never shifts a day.
export function DatePicker({ label, id, value, onChange, error, isInvalid, hint, placeholder = 'Pick a date', disablePast = false, isClearable = false, 'aria-label': ariaLabel }) {
  const { isOpen, setIsOpen, containerRef } = usePopover();
  const today = kolkataToday();
  const [view, setView] = useState(() => monthOf(value || today));

  function toggle() {
    if (!isOpen) setView(monthOf(value || today));
    setIsOpen(!isOpen);
  }

  function shiftMonth(step) {
    const shifted = new Date(Date.UTC(view.year, view.month + step, 1));
    setView({ year: shifted.getUTCFullYear(), month: shifted.getUTCMonth() });
  }

  function pick(day) {
    onChange(day);
    setIsOpen(false);
  }

  // Monday-first grid: getUTCDay() is 0 for Sunday, so shift by 6.
  const leadingBlanks = (new Date(Date.UTC(view.year, view.month, 1)).getUTCDay() + 6) % 7;
  const dayCount = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const days = Array.from({ length: dayCount }, (_, index) => `${view.year}-${pad(view.month + 1)}-${pad(index + 1)}`);
  const navButtonClassName = 'flex h-10 w-10 items-center justify-center rounded-[3px] hover:bg-card';

  return (
    <Field label={label} htmlFor={id} error={error} hint={hint}>
      <div ref={containerRef} className="relative">
        <button
          id={id}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={ariaLabel && `${ariaLabel}: ${value ? formatPlainDate(value) : 'not set'}`}
          onClick={toggle}
          className={triggerClassName({ isOpen, hasError: Boolean(error) || isInvalid })}
        >
          <span className={`truncate ${value ? '' : 'text-muted/70'}`}>{value ? formatPlainDate(value) : placeholder}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
            <rect x="2" y="3" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1.3" />
            <path d="M2 6.5h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>

        {isOpen && (
          <div role="dialog" aria-label="Choose a date" className={`${popoverPanelClassName} flex w-72 flex-col gap-2.5 px-3 pb-2.5 pt-3`}>
            <div className="flex items-center justify-between">
              <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)} className={navButtonClassName}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M8.5 3 4.5 7l4 4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <span className="font-display text-xl">
                {MONTHS[view.month]} {view.year}
              </span>
              <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)} className={navButtonClassName}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="m5.5 3 4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-7 border-b border-line pb-1 text-center font-mono text-[10px] font-medium uppercase tracking-wider text-muted">
              {WEEKDAYS.map((weekday) => (
                <span key={weekday}>{weekday}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-0.5">
              {Array.from({ length: leadingBlanks }, (_, index) => (
                <span key={`blank-${index}`} />
              ))}
              {days.map((day) => {
                const isSelected = day === value;
                // "YYYY-MM-DD" strings compare in date order.
                const isDisabled = disablePast && day < today;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={isDisabled}
                    aria-pressed={isSelected}
                    aria-label={formatPlainDate(day)}
                    onClick={() => pick(day)}
                    className={`h-9 rounded-[3px] border text-[13px] ${dayClassName({ isSelected, isToday: day === today, isDisabled })}`}
                  >
                    {Number(day.slice(8))}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between border-t border-line pt-2">
              <button type="button" onClick={() => setView(monthOf(today))} className="h-9 px-2 text-[13px] font-medium underline">
                Today
              </button>
              <span className="font-mono text-[11px] text-muted">IST · UTC+5:30</span>
              {isClearable && value ? (
                <button type="button" onClick={() => pick('')} className="h-9 rounded-[3px] border border-line px-3.5 text-[13px] font-medium hover:border-ink">
                  Clear
                </button>
              ) : (
                <button type="button" onClick={() => setIsOpen(false)} className="h-9 rounded-[3px] bg-ink px-3.5 text-[13px] font-medium text-paper">
                  Done
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </Field>
  );
}
