import { api } from './client';

export const listFormFields = (eventId) =>
  api.get(`/events/${eventId}/form-fields`).then(({ data }) => data.formFields);

export const saveFormFields = (eventId, formFields) =>
  api.put(`/events/${eventId}/form-fields`, { formFields }).then(({ data }) => data.formFields);
