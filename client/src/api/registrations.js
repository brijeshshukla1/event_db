import { api } from './client';

function cleanFilters(filters) {
  return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== '' && value != null));
}

export const listRegistrations = (eventId, filters) =>
  api.get(`/events/${eventId}/registrations`, { params: cleanFilters(filters) }).then(({ data }) => data);

export const getRegistration = (eventId, registrationId) =>
  api.get(`/events/${eventId}/registrations/${registrationId}`).then(({ data }) => data.registration);

// A plain link (not axios) so the browser handles the file download and sends the cookie itself.
export function registrationsExportUrl(eventId, filters) {
  const query = new URLSearchParams(cleanFilters(filters)).toString();
  return `${api.defaults.baseURL}/events/${eventId}/registrations/export.csv${query ? `?${query}` : ''}`;
}
