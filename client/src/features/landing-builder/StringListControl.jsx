import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import { inputClassName } from '../../components/inputClassName';

export function StringListControl({ field, value, onChange }) {
  const updateAt = (index, text) => onChange(value.map((existing, position) => (position === index ? text : existing)));

  return (
    <Field label={field.label}>
      <div className="space-y-2">
        {value.map((text, index) => (
          <div key={index} className="flex gap-2">
            <input
              aria-label={`${field.label} ${index + 1}`}
              className={inputClassName(false)}
              placeholder={field.placeholder}
              value={text}
              onChange={(changeEvent) => updateAt(index, changeEvent.target.value)}
            />
            <Button variant="ghost" size="sm" className="text-ember-deep" onClick={() => onChange(value.filter((_, position) => position !== index))}>
              Remove
            </Button>
          </div>
        ))}
        <Button variant="secondary" size="sm" onClick={() => onChange([...value, ''])}>
          Add {field.itemLabel}
        </Button>
      </div>
    </Field>
  );
}
