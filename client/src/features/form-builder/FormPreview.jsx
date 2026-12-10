import { TYPES_WITH_OPTIONS } from '@shared/buildRegistrationSchema';

const PLACEHOLDERS = { email: 'name@example.com', phone: '+91', number: '0', date: 'dd / mm / yyyy' };
const boxClassName = 'flex h-10 items-center rounded-[3px] border border-line px-3 text-[13px] text-muted';

// A drawing of the form, not the form itself: nothing here is focusable, so it can't be mistaken for real inputs.
function PreviewField({ label, type, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium">{label}</span>
      {type === 'long_text' && <span className="h-16 rounded-[3px] border border-line" />}
      {type === 'dropdown' && <span className={`${boxClassName} justify-between`}>Choose one <span aria-hidden="true">▾</span></span>}
      {(type === 'radio' || type === 'checkbox') && (
        <div className="flex flex-wrap gap-1.5">
          {options.map((option, index) => (
            <span key={index} className={`flex h-[30px] items-center border border-line px-2.5 text-[12.5px] ${type === 'radio' ? 'rounded-full' : 'rounded-[3px]'}`}>
              {option}
            </span>
          ))}
        </div>
      )}
      {!TYPES_WITH_OPTIONS.includes(type) && type !== 'long_text' && <span className={boxClassName}>{PLACEHOLDERS[type] ?? 'Short answer'}</span>}
    </div>
  );
}

export function FormPreview({ eventName, formFields }) {
  return (
    <aside aria-label="Form preview" className="flex min-w-0 flex-[1_1_340px] flex-col gap-3 lg:sticky lg:top-6">
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-muted">What participants see</span>
      <div aria-hidden="true" className="flex flex-col gap-3.5 rounded border border-line bg-field p-5">
        <span className="font-display text-2xl leading-tight">Register for {eventName}</span>
        <div className="grid grid-cols-2 gap-3">
          <PreviewField label="Full name *" type="short_text" />
          <PreviewField label="Phone *" type="phone" />
        </div>
        <PreviewField label="Email *" type="email" />
        <PreviewField label="Ticket *" type="dropdown" />
        {formFields.map((formField) => (
          <PreviewField
            key={formField.key}
            label={`${formField.label.trim() || 'Untitled question'}${formField.required ? ' *' : ''}`}
            type={formField.type}
            options={formField.options.filter((option) => option.trim())}
          />
        ))}
        <span className="mt-1 flex h-11 items-center justify-center rounded-[3px] bg-ink text-sm font-medium text-paper">Register</span>
      </div>
    </aside>
  );
}
