import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { AppError } from './lib/AppError.js';
import { errorHandler } from './middleware/errorHandler.js';
import { UPLOADS_DIR } from './middleware/upload.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { uploadsRouter } from './modules/uploads/uploads.routes.js';
import { eventsRouter } from './modules/events/events.routes.js';
import { dashboardRouter } from './modules/dashboard/dashboard.routes.js';
import { publicRouter } from './modules/public/public.routes.js';

export const app = express();

// credentials: true so the browser sends the auth cookie cross-origin; that requires an exact origin, not '*'.
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
// Outside /api so <img src="/uploads/..."> works directly; filenames are random UUIDs, so they can't be guessed.
app.use('/uploads', express.static(UPLOADS_DIR));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/uploads', uploadsRouter);
app.use('/api/events', eventsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/public', publicRouter);

app.use((req, res) => {
  throw new AppError(404, `Route not found: ${req.method} ${req.path}`);
});

app.use(errorHandler);
