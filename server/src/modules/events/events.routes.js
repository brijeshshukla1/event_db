import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import { requireOrg } from '../../middleware/requireOrg.js';
import { loadOwnedEvent } from '../../middleware/loadOwnedEvent.js';
import { validate } from '../../middleware/validate.js';
import { eventSchema, landingPageSchema, statusSchema } from './events.schema.js';
import * as eventsController from './events.controller.js';
import { ticketCategoriesRouter } from '../ticketCategories/ticketCategories.routes.js';
import { formFieldsRouter } from '../formFields/formFields.routes.js';
import { registrationsRouter } from '../registrations/registrations.routes.js';

export const eventsRouter = Router();

const ownedEvent = asyncHandler(loadOwnedEvent);

eventsRouter.use(requireOrg);

eventsRouter.get('/', asyncHandler(eventsController.listEvents));
eventsRouter.post('/', validate(eventSchema), asyncHandler(eventsController.createEvent));
eventsRouter.get('/:eventId', ownedEvent, eventsController.getEvent);
eventsRouter.patch('/:eventId', ownedEvent, validate(eventSchema), asyncHandler(eventsController.updateEvent));
eventsRouter.delete('/:eventId', ownedEvent, asyncHandler(eventsController.deleteEvent));
eventsRouter.patch('/:eventId/status', ownedEvent, validate(statusSchema), asyncHandler(eventsController.changeStatus));
eventsRouter.put(
  '/:eventId/landing-page',
  ownedEvent,
  validate(landingPageSchema),
  asyncHandler(eventsController.saveLandingPage),
);
eventsRouter.get('/:eventId/stats', ownedEvent, asyncHandler(eventsController.getEventStats));

// Ownership is checked here once, so child routers only ever see req.event.
eventsRouter.use('/:eventId/ticket-categories', ownedEvent, ticketCategoriesRouter);
eventsRouter.use('/:eventId/form-fields', ownedEvent, formFieldsRouter);
eventsRouter.use('/:eventId/registrations', ownedEvent, registrationsRouter);
