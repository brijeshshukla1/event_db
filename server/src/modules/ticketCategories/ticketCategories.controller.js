import * as ticketCategoriesService from './ticketCategories.service.js';

export async function listTicketCategories(req, res) {
  const ticketCategories = await ticketCategoriesService.listTicketCategories(req.event.id);
  res.json({ ticketCategories });
}

export async function createTicketCategory(req, res) {
  const ticketCategory = await ticketCategoriesService.createTicketCategory(req.event.id, req.body);
  res.status(201).json({ ticketCategory });
}

export async function updateTicketCategory(req, res) {
  const ticketCategory = await ticketCategoriesService.updateTicketCategory(
    req.event.id,
    req.params.ticketCategoryId,
    req.body,
  );
  res.json({ ticketCategory });
}

export async function deleteTicketCategory(req, res) {
  await ticketCategoriesService.deleteTicketCategory(req.event.id, req.params.ticketCategoryId);
  res.status(204).end();
}
