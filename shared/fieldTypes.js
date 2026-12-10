// No imports here (like patterns.js), so the server's form-field validation can use these without zod resolving.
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
