import { Router } from 'express';
import { asyncHandler } from '../../lib/asyncHandler.js';
import { requireOrg } from '../../middleware/requireOrg.js';
import { uploadImage } from '../../middleware/upload.js';
import { validate } from '../../middleware/validate.js';
import { loginSchema, signupSchema } from './auth.schema.js';
import * as authController from './auth.controller.js';

export const authRouter = Router();

// multer runs first: a multipart body is empty until it has parsed the text fields.
authRouter.post('/signup', uploadImage.single('logo'), validate(signupSchema), asyncHandler(authController.signup));
authRouter.post('/login', validate(loginSchema), asyncHandler(authController.login));
authRouter.post('/logout', authController.logout);
authRouter.get('/me', requireOrg, asyncHandler(authController.me));
