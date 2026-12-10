import { api } from './client';

export const getPublicEvent = (slug) => api.get(`/public/events/${slug}`).then(({ data }) => data);

export const registerForEvent = (slug, registration) =>
  api.post(`/public/events/${slug}/registrations`, registration).then(({ data }) => data.registration);
