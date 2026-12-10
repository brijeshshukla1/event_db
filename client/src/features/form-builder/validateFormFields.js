import { TYPES_WITH_OPTIONS } from '@shared/buildRegistrationSchema';

const FIXED_LABELS = ['full name', 'name', 'email', 'phone'];

// Returns { [formField.key]: { label?, options? } } for every field with a problem.
export function validateFormFields(formFields) {
  const errors = {};
  const seenLabels = new Set();

  for (const formField of formFields) {
    const fieldErrors = {};
    const label = formField.label.trim().toLowerCase();
    const options = formField.options.map((option) => option.trim()).filter(Boolean);

    if (!label) fieldErrors.label = 'Question is required';
    else if (FIXED_LABELS.includes(label)) fieldErrors.label = 'Name, email and phone are already on every form';
    else if (seenLabels.has(label)) fieldErrors.label = 'Another question has the same text';
    seenLabels.add(label);

    if (TYPES_WITH_OPTIONS.includes(formField.type)) {
      if (options.length === 0) fieldErrors.options = 'Add at least one option';
      else if (new Set(options).size !== options.length) fieldErrors.options = 'Options must be different from each other';
    }

    if (Object.keys(fieldErrors).length > 0) errors[formField.key] = fieldErrors;
  }

  return errors;
}

export function toFormFieldsPayload(formFields) {
  return formFields.map((formField) => ({
    id: formField.id,
    label: formField.label.trim(),
    type: formField.type,
    required: formField.required,
    options: TYPES_WITH_OPTIONS.includes(formField.type)
      ? formField.options.map((option) => option.trim()).filter(Boolean)
      : [],
  }));
}
