import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../lib/AppError.js';

export const AUTH_COOKIE = 'token';

// Every org-owned query filters by req.orgId (decision 1), so this is the only place it gets set.
export function requireOrg(req, res, next) {
  const token = req.cookies[AUTH_COOKIE];
  if (!token) throw new AppError(401, 'Please log in');

  try {
    req.orgId = jwt.verify(token, env.JWT_SECRET).orgId;
  } catch {
    throw new AppError(401, 'Your session has expired. Please log in again');
  }
  next();
}
