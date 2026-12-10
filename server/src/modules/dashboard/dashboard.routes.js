import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import { requireOrg } from '../../middleware/requireOrg.js';
import * as dashboardController from './dashboard.controller.js';

export const dashboardRouter = Router();

dashboardRouter.get('/', requireOrg, asyncHandler(dashboardController.getDashboard));
