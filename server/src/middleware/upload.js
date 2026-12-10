import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import multer from 'multer';
import { AppError } from '../lib/AppError.js';

export const UPLOADS_DIR = path.resolve(import.meta.dirname, '../../uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Extension comes from the checked mimetype, never from the client's filename.
const EXTENSIONS = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (req, file, callback) => callback(null, `${crypto.randomUUID()}${EXTENSIONS[file.mimetype]}`),
});

export const uploadImage = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, callback) => {
    if (!EXTENSIONS[file.mimetype]) {
      return callback(new AppError(400, 'Only JPG, PNG or WebP images are allowed'));
    }
    callback(null, true);
  },
});

export const toUploadUrl = (file) => `/uploads/${file.filename}`;
