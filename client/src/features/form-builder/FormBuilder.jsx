import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { saveFormFields } from '../../api/formFields';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { InlineError } from '../../components/ErrorState';
import { moveItem } from '../../lib/moveItem';
import { FormFieldEditor } from './FormFieldEditor';
import { toFormFieldsPayload, validateFormFields } from './validateFormFields';

const SUGGESTED_FIELDS = [
  { label: 'College / University', type: 'short_text' },
  { label: 'Course / Branch', type: 'short_text' },
  { label: 'Year of study', type: 'dropdown', options: ['1st year', '2nd year', '3rd year', '4th year'] },
  { label: 'Company', type: 'short_text' },
  { label: 'Designation', type: 'short_text' },
  { label: 'Age', type: 'number' },
  { label: 'Gender', type: 'radio', options: ['Female', 'Male', 'Other', 'Prefer not to say'] },
  { label: 'Address', type: 'long_text' },
];

// `key` is a stable React key for new fields, which have no server id until saved.
const toEditable = (formField) => ({ ...formField, key: formField.id ?? crypto.randomUUID() });
const newField = (template = {}) =>
  toEditable({ label: '', type: 'short_text', required: false, options: [], ...template });

export function FormBuilder({ eventId, savedFormFields }) {
  const [formFields, setFormFields] = useState(() => savedFormFields.map(toEditable));
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);
  const queryClient = useQueryClient();

  const saveMutation = useMutation({
    mutationFn: () => saveFormFields(eventId, toFormFieldsPayload(formFields)),
    onSuccess: (formFieldsFromServer) => {
      queryClient.setQueryData(['formFields', eventId], formFieldsFromServer);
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

  const usedLabels = new Set(formFields.map((formField) => formField.label.trim().toLowerCase()));
  const unusedSuggestions = SUGGESTED_FIELDS.filter((suggestion) => !usedLabels.has(suggestion.label.toLowerCase()));

  return (
    <div className="max-w-3xl space-y-4">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-900">Always included</p>
        <p className="text-sm text-slate-600">Full name, Email, Phone and Ticket category are on every registration form.</p>
      </div>

      {formFields.length === 0 ? (
        <EmptyState title="No extra questions" description="Participants will only be asked for name, email, phone and ticket." />
      ) : (
        <ol className="space-y-3">
          {formFields.map((formField, index) => (
            <FormFieldEditor
              key={formField.key}
              formField={formField}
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

      <div className="space-y-2">
        <Button variant="secondary" onClick={() => edit([...formFields, newField()])}>
          Add custom question
        </Button>
        {unusedSuggestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-500">Quick add:</span>
            {unusedSuggestions.map((suggestion) => (
              <button
                key={suggestion.label}
                type="button"
                className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-700 hover:border-indigo-400 hover:text-indigo-700"
                onClick={() => edit([...formFields, newField(suggestion)])}
              >
                + {suggestion.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-slate-200 bg-slate-50/95 px-4 py-3 sm:mx-0 sm:rounded-lg sm:border">
        <Button onClick={save} isLoading={saveMutation.isPending}>
          Save form
        </Button>
        {isSaved && <span className="text-sm text-green-700">Saved</span>}
        {Object.keys(errors).length > 0 && <span className="text-sm text-red-600">Fix the highlighted questions first</span>}
        <InlineError error={saveMutation.error} />
      </div>
      <p className="text-xs text-slate-500">
        Removing a question that already has answers hides it from the form but keeps those answers in exports.
      </p>
    </div>
  );
}
