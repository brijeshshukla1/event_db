import { z } from 'zod';
import { PHONE_PATTERN } from './patterns.js';

export { PHONE_PATTERN };

export const FIELD_TYPES = {
  short_text: 'Short text',
  long_text: 'Long text',
  email: 'Email',
  phone: 'Phone',
  number: 'Number',
  dropdown: 'Dropdown',
  radio: 'Radio buttons',
  checkbox: 'Checkboxes',
  date: 'Date',
};

export const TYPES_WITH_OPTIONS = ['dropdown', 'radio', 'checkbox'];

// HTML inputs send '' (text), false (unchecked single checkbox) or [] for "no answer".
function toUndefinedIfEmpty(value) {
  if (value === '' || value === null || value === false) return undefined;
  if (Array.isArray(value) && value.length === 0) return undefined;
  return value;
}

function answerSchema(formField) {
  switch (formField.type) {
    case 'email':
      return z.email('Enter a valid email');
    case 'phone':
      return z.string().regex(PHONE_PATTERN, 'Enter a valid phone number');
    case 'number':
      return z.coerce.number({ error: 'Enter a number' });
    case 'date':
      return z.iso.date('Enter a valid date');
    case 'dropdown':
    case 'radio':
      return z.enum(formField.options, 'Choose one of the options');
    case 'checkbox':
      // A single checkbox comes through as a string, several as an array.
      return z.preprocess(
        (value) => (typeof value === 'string' ? [value] : value),
        z.array(z.enum(formField.options, 'Choose from the options')),
      );
    case 'long_text':
      return z.string().trim().max(2000, 'Keep it under 2000 characters');
    default:
      return z.string().trim().max(200, 'Keep it under 200 characters');
  }
}

function fieldSchema(formField) {
  const answer = answerSchema(formField);
  const schema = formField.required
    ? z.any().refine((value) => value !== undefined, `${formField.label} is required`).pipe(answer)
    : answer.optional();
  return z.preprocess(toUndefinedIfEmpty, schema);
}

export function buildRegistrationSchema(formFields) {
  const answers = Object.fromEntries(formFields.map((formField) => [formField.id, fieldSchema(formField)]));

  return z.object({
    ticketCategoryId: z.string().min(1, 'Choose a ticket'),
    fullName: z.string().trim().min(1, 'Full name is required').max(100),
    email: z.email('Enter a valid email'),
    phone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
    answers: z.object(answers),
  });
}
