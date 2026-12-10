import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import * as publicController from './public.controller.js';

// No requireOrg: these are the pages participants open from a shared link.
export const publicRouter = Router();

publicRouter.get('/events/:slug', asyncHandler(publicController.getPublicEvent));
publicRouter.post('/events/:slug/registrations', asyncHandler(publicController.register));
