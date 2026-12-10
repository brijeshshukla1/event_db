import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { ticketCategorySchema } from './ticketCategories.schema.js';
import * as ticketCategoriesController from './ticketCategories.controller.js';

// Mounted under /events/:eventId by eventsRouter, which has already run requireOrg and loadOwnedEvent.
export const ticketCategoriesRouter = Router();

ticketCategoriesRouter.get('/', asyncHandler(ticketCategoriesController.listTicketCategories));
ticketCategoriesRouter.post(
  '/',
  validate(ticketCategorySchema),
  asyncHandler(ticketCategoriesController.createTicketCategory),
);
ticketCategoriesRouter.patch(
  '/:ticketCategoryId',
  validate(ticketCategorySchema),
  asyncHandler(ticketCategoriesController.updateTicketCategory),
);
ticketCategoriesRouter.delete('/:ticketCategoryId', asyncHandler(ticketCategoriesController.deleteTicketCategory));
