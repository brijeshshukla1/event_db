import { AppError } from '../../lib/AppError.js';
import { toUploadUrl } from '../../middleware/upload.js';

export function uploadFile(req, res) {
  // multer leaves req.file undefined when the form had no "file" field, rather than failing.
  if (!req.file) throw new AppError(400, 'Choose an image to upload');
  res.status(201).json({ url: toUploadUrl(req.file) });
}
