import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { saveFormFieldsSchema } from './formFields.schema.js';
import * as formFieldsController from './formFields.controller.js';

// Mounted under /events/:eventId by eventsRouter, which has already run requireOrg and loadOwnedEvent.
export const formFieldsRouter = Router();

formFieldsRouter.get('/', asyncHandler(formFieldsController.listFormFields));
formFieldsRouter.put('/', validate(saveFormFieldsSchema), asyncHandler(formFieldsController.saveFormFields));
