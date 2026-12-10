import { api } from './client';

const basePath = (eventId) => `/events/${eventId}/ticket-categories`;

export const listTicketCategories = (eventId) =>
  api.get(basePath(eventId)).then(({ data }) => data.ticketCategories);

export const createTicketCategory = (eventId, ticketCategory) =>
  api.post(basePath(eventId), ticketCategory).then(({ data }) => data.ticketCategory);

export const updateTicketCategory = (eventId, ticketCategoryId, ticketCategory) =>
  api.patch(`${basePath(eventId)}/${ticketCategoryId}`, ticketCategory).then(({ data }) => data.ticketCategory);

export const deleteTicketCategory = (eventId, ticketCategoryId) =>
  api.delete(`${basePath(eventId)}/${ticketCategoryId}`);
