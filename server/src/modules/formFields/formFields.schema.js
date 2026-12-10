import { z } from 'zod';
import { FIELD_TYPES, TYPES_WITH_OPTIONS } from '../../../../shared/fieldTypes.js';

// Name, email and phone are fixed columns on every registration, so a custom question can't repeat them.
const FIXED_LABELS = ['full name', 'name', 'email', 'phone'];

const formFieldSchema = z
  .object({
    id: z.string().min(1).optional(),
    label: z.string().trim().min(1, 'Question is required').max(200),
    type: z.enum(Object.keys(FIELD_TYPES)),
    required: z.boolean(),
    options: z.array(z.string().trim().min(1, 'Options cannot be empty').max(100)).max(50),
  })
  .superRefine((formField, ctx) => {
    if (FIXED_LABELS.includes(formField.label.toLowerCase())) {
      ctx.addIssue({ code: 'custom', path: ['label'], message: 'Name, email and phone are already on every form' });
    }
    if (!TYPES_WITH_OPTIONS.includes(formField.type)) return;
    if (formField.options.length === 0) {
      ctx.addIssue({ code: 'custom', path: ['options'], message: 'Add at least one option' });
    }
    if (new Set(formField.options).size !== formField.options.length) {
      ctx.addIssue({ code: 'custom', path: ['options'], message: 'Options must be different from each other' });
    }
  })
  // Leftover options from before a type change (dropdown -> short text) would otherwise be stored.
  .transform((formField) =>
    TYPES_WITH_OPTIONS.includes(formField.type) ? formField : { ...formField, options: [] },
  );

export const saveFormFieldsSchema = z.object({
  formFields: z
    .array(formFieldSchema)
    .max(50, 'A form can have at most 50 questions')
    .superRefine((formFields, ctx) => {
      const labels = formFields.map((formField) => formField.label.toLowerCase());
      labels.forEach((label, index) => {
        if (labels.indexOf(label) !== index) {
          ctx.addIssue({ code: 'custom', path: [index, 'label'], message: 'Another question has the same text' });
        }
      });
    }),
});
