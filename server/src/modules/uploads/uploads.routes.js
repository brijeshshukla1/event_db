import { Router } from 'express';
import { requireOrg } from '../../middleware/requireOrg.js';
import { uploadImage } from '../../middleware/upload.js';
import * as uploadsController from './uploads.controller.js';

export const uploadsRouter = Router();

// requireOrg before multer, so anonymous requests are refused before anything is written to disk.
uploadsRouter.post('/', requireOrg, uploadImage.single('file'), uploadsController.uploadFile);
