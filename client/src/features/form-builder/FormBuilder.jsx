import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FIELD_TYPES, TYPES_WITH_OPTIONS } from '@shared/buildRegistrationSchema';
import { saveFormFields } from '../../api/formFields';
import { Button } from '../../components/Button';
import { InlineError } from '../../components/ErrorState';
import { moveItem } from '../../lib/moveItem';
import { EventSectionHeading } from '../events/EventSectionHeading';
import { FormFieldEditor } from './FormFieldEditor';
import { FormPreview } from './FormPreview';
import { toFormFieldsPayload, validateFormFields } from './validateFormFields';

const ALWAYS_ASKED = ['Full name', 'Email', 'Phone', 'Ticket category'];

// `key` is a stable React key for new fields, which have no server id until saved.
const toEditable = (formField) => ({ ...formField, key: formField.id ?? crypto.randomUUID() });
// Choice questions start with two options so they are valid straight away.
const newField = (type) =>
  toEditable({ label: '', type, required: false, options: TYPES_WITH_OPTIONS.includes(type) ? ['Option 1', 'Option 2'] : [] });

export function FormBuilder({ event, savedFormFields }) {
  const [formFields, setFormFields] = useState(() => savedFormFields.map(toEditable));
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);
  const queryClient = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: () => saveFormFields(event.id, toFormFieldsPayload(formFields)),
    onSuccess: (formFieldsFromServer) => {
      queryClient.setQueryData(['formFields', event.id], formFieldsFromServer);
      setFormFields(formFieldsFromServer.map(toEditable));
      setIsSaved(true);
    },
  });

  function edit(nextFormFields) {
    setFormFields(nextFormFields);
    setIsSaved(false);
  }

  function save() {
    const validationErrors = validateFormFields(formFields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) saveMutation.mutate();
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="flex min-w-0 flex-[1.5_1_520px] flex-col gap-7">
        <section className="flex flex-col gap-3">
          <EventSectionHeading>Always asked</EventSectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {ALWAYS_ASKED.map((label) => (
              <span key={label} className="flex h-[34px] items-center gap-1.5 rounded-[3px] bg-card px-3 text-[13px]">
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-muted">
                  <rect x="2" y="5" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <EventSectionHeading aside={`${formFields.length} ${formFields.length === 1 ? 'question' : 'questions'}`}>
            Your questions
          </EventSectionHeading>
          {formFields.length === 0 ? (
            <p className="text-sm text-muted">No extra questions. Participants are only asked for name, email, phone and ticket.</p>
          ) : (
            <ol className="flex flex-col gap-2">
              {formFields.map((formField, index) => (
                <FormFieldEditor
                  key={formField.key}
                  formField={formField}
                  number={index + 1}
                  error={errors[formField.key]}
                  isFirst={index === 0}
                  isLast={index === formFields.length - 1}
                  onChange={(updatedField) => edit(formFields.map((existing) => (existing.key === formField.key ? updatedField : existing)))}
                  onMove={(direction) => edit(moveItem(formFields, index, direction))}
                  onRemove={() => edit(formFields.filter((existing) => existing.key !== formField.key))}
                />
              ))}
            </ol>
          )}
        </section>

        <section className="flex flex-col gap-2.5">
          <span className="text-[13px] font-medium">Add a question</span>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(FIELD_TYPES).map(([type, label]) => (
              <button
                key={type}
                type="button"
                onClick={() => edit([...formFields, newField(type)])}
                className="h-9 rounded-[3px] border border-line bg-field px-3 text-[13px] hover:border-ink"
              >
                + {label}
              </button>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-2 border-t border-ink pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={`text-[13px] ${hasErrors ? 'text-ember-deep' : isSaved ? 'text-good' : 'text-muted'}`}>
              {hasErrors ? 'Fix the highlighted questions first.' : isSaved ? 'Saved.' : 'Changes apply to new registrations only.'}
            </span>
            <Button onClick={save} isLoading={saveMutation.isPending}>
              Save form
            </Button>
          </div>
          <InlineError error={saveMutation.error} />
          <p className="text-xs text-muted">Removing a question that already has answers hides it from the form but keeps those answers in exports.</p>
        </div>
      </div>

      <FormPreview eventName={event.name} formFields={formFields} />
    </div>
  );
}
