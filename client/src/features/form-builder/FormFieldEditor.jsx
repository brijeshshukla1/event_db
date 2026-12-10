import { FIELD_TYPES, TYPES_WITH_OPTIONS } from '@shared/buildRegistrationSchema';
import { OptionsEditor } from './OptionsEditor';

const iconButtonClassName = 'flex h-9 w-9 items-center justify-center rounded-[3px] hover:bg-card disabled:text-line disabled:hover:bg-transparent';

function Icon({ path }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={path} stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function FormFieldEditor({ formField, number, error, isFirst, isLast, onChange, onMove, onRemove }) {
  const update = (changes) => onChange({ ...formField, ...changes });
  const hasOptions = TYPES_WITH_OPTIONS.includes(formField.type);
  const questionNumber = String(number).padStart(2, '0');

  return (
    <li className="flex flex-col gap-2 rounded border border-line bg-field px-3 py-2.5">
      <div className="flex items-center gap-3">
        <span className="w-5 shrink-0 font-mono text-xs text-muted">{questionNumber}</span>
        <input
          aria-label={`Question ${questionNumber}`}
          aria-invalid={Boolean(error?.label)}
          placeholder="Type the question"
          value={formField.label}
          onChange={(changeEvent) => update({ label: changeEvent.target.value })}
          className={`h-10 min-w-0 flex-1 rounded-[3px] border bg-transparent px-2.5 text-[15px] font-medium placeholder:font-normal placeholder:text-muted/70 focus:border-ink focus:outline-none ${
            error?.label ? 'border-ember' : 'border-transparent hover:border-line'
          }`}
        />
        <select
          aria-label={`Answer type for question ${questionNumber}`}
          value={formField.type}
          onChange={(changeEvent) => update({ type: changeEvent.target.value })}
          className="h-7 cursor-pointer rounded-[2px] bg-card px-2 font-mono text-[10.5px] font-medium uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-ink/20"
        >
          {Object.entries(FIELD_TYPES).map(([type, label]) => (
            <option key={type} value={type}>
              {label}
            </option>
          ))}
        </select>
      </div>
      {error?.label && <p className="pl-8 text-[13px] text-ember-deep">{error.label}</p>}

      {hasOptions && <OptionsEditor options={formField.options} onChange={(options) => update({ options })} error={error?.options} />}

      <div className="flex items-center justify-between gap-2 pl-8">
        <button
          type="button"
          role="switch"
          aria-checked={formField.required}
          onClick={() => update({ required: !formField.required })}
          className="flex h-9 items-center gap-2 text-[13px]"
        >
          <span className={`relative h-[18px] w-[30px] rounded-full ${formField.required ? 'bg-ink' : 'bg-line'}`}>
            <span className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-field transition-all ${formField.required ? 'left-3.5' : 'left-0.5'}`} />
          </span>
          {formField.required ? 'Required' : 'Optional'}
        </button>
        <div className="flex">
          <button type="button" aria-label="Move up" disabled={isFirst} onClick={() => onMove(-1)} className={iconButtonClassName}>
            <Icon path="M4 10l4-4 4 4" />
          </button>
          <button type="button" aria-label="Move down" disabled={isLast} onClick={() => onMove(1)} className={iconButtonClassName}>
            <Icon path="M4 6l4 4 4-4" />
          </button>
          <button type="button" aria-label="Remove question" onClick={onRemove} className={`${iconButtonClassName} text-muted hover:text-ember-deep`}>
            <Icon path="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5" />
          </button>
        </div>
      </div>
    </li>
  );
}
