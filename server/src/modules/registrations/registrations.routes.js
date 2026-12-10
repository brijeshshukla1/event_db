import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import * as registrationsController from './registrations.controller.js';

// Mounted under /events/:eventId by eventsRouter, which has already run requireOrg and loadOwnedEvent.
export const registrationsRouter = Router();

registrationsRouter.get('/', asyncHandler(registrationsController.listRegistrations));
// Before /:registrationId, which would otherwise match "export.csv" as an id.
registrationsRouter.get('/export.csv', asyncHandler(registrationsController.exportRegistrationsCsv));
registrationsRouter.get('/:registrationId', asyncHandler(registrationsController.getRegistration));
