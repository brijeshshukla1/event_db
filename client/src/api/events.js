import { api } from './client';

export const listEvents = (status) =>
  api.get('/events', { params: { status: status || undefined } }).then(({ data }) => data.events);

export const getEvent = (eventId) => api.get(`/events/${eventId}`).then(({ data }) => data.event);

export const createEvent = (event) => api.post('/events', event).then(({ data }) => data.event);

export const updateEvent = (eventId, event) =>
  api.patch(`/events/${eventId}`, event).then(({ data }) => data.event);

export const deleteEvent = (eventId) => api.delete(`/events/${eventId}`);

export const updateEventStatus = (eventId, status) =>
  api.patch(`/events/${eventId}/status`, { status }).then(({ data }) => data.event);

export const saveLandingPage = (eventId, landingPage) =>
  api.put(`/events/${eventId}/landing-page`, { landingPage }).then(({ data }) => data.landingPage);

export const getEventStats = (eventId) => api.get(`/events/${eventId}/stats`).then(({ data }) => data);
