import { FIELD_TYPES, TYPES_WITH_OPTIONS } from '@shared/buildRegistrationSchema';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Textarea } from '../../components/Textarea';

export function FormFieldEditor({ formField, error, isFirst, isLast, onChange, onMove, onRemove }) {
  const update = (changes) => onChange({ ...formField, ...changes });
  const hasOptions = TYPES_WITH_OPTIONS.includes(formField.type);

  return (
    <li className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">
        <Input
          label="Question"
          id={`label-${formField.key}`}
          placeholder="College / University"
          value={formField.label}
          error={error?.label}
          onChange={(changeEvent) => update({ label: changeEvent.target.value })}
        />
        <Select
          label="Type"
          id={`type-${formField.key}`}
          options={FIELD_TYPES}
          value={formField.type}
          onChange={(changeEvent) => update({ type: changeEvent.target.value })}
        />
      </div>

      {hasOptions && (
        <Textarea
          label="Options"
          id={`options-${formField.key}`}
          rows={3}
          hint="One option per line"
          error={error?.options}
          value={formField.options.join('\n')}
          onChange={(changeEvent) => update({ options: changeEvent.target.value.split('\n') })}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-indigo-600"
            checked={formField.required}
            onChange={(changeEvent) => update({ required: changeEvent.target.checked })}
          />
          Required
        </label>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" disabled={isFirst} onClick={() => onMove(-1)} aria-label="Move up">
            Up
          </Button>
          <Button variant="ghost" size="sm" disabled={isLast} onClick={() => onMove(1)} aria-label="Move down">
            Down
          </Button>
          <Button variant="ghost" size="sm" className="text-red-600" onClick={onRemove}>
            Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
