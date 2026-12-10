import { Controller } from 'react-hook-form';
import { Field } from '../../components/Field';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';
import { Textarea } from '../../components/Textarea';

const INPUT_TYPES = { short_text: 'text', email: 'email', phone: 'tel', number: 'number', date: 'date' };

function ChoiceGroup({ formField, inputType, error, registration }) {
  return (
    <Field label={formField.label} required={formField.required} error={error}>
      <div className="space-y-2">
        {formField.options.map((option) => (
          <label key={option} className="flex items-center gap-2 text-sm text-slate-700">
            <input type={inputType} value={option} className="h-4 w-4 border-slate-300 accent-[var(--brand)]" {...registration} />
            {option}
          </label>
        ))}
      </div>
    </Field>
  );
}

// Renders one organizer-defined question; validation comes from buildRegistrationSchema.
export function DynamicField({ formField, register, control, error }) {
  // Dropdowns register through Controller below; registering twice would give the field two owners.
  const registration = formField.type === 'dropdown' ? null : register(`answers.${formField.id}`);
  const common = { label: formField.label, required: formField.required, error, id: `field-${formField.id}` };

  switch (formField.type) {
    case 'long_text':
      return <Textarea rows={3} {...common} {...registration} />;
    case 'dropdown':
      // The dropdown is a button and a list, not an <select>, so it is wired through Controller instead of register.
      return (
        <Controller
          name={`answers.${formField.id}`}
          control={control}
          render={({ field }) => (
            <Select
              {...common}
              placeholder="Choose one"
              options={formField.options.map((option) => ({ value: option, label: option }))}
              value={field.value ?? ''}
              onChange={(option) => {
                field.onChange(option);
                field.onBlur();
              }}
            />
          )}
        />
      );
    case 'radio':
      return <ChoiceGroup formField={formField} inputType="radio" error={error} registration={registration} />;
    case 'checkbox':
      return <ChoiceGroup formField={formField} inputType="checkbox" error={error} registration={registration} />;
    default:
      return <Input type={INPUT_TYPES[formField.type]} {...common} {...registration} />;
  }
}
