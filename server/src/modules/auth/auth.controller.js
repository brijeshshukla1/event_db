import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { AppError } from '../../lib/AppError.js';
import { AUTH_COOKIE } from '../../middleware/requireOrg.js';
import { toUploadUrl } from '../../middleware/upload.js';
import * as authService from './auth.service.js';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

// clearCookie only matches a cookie set with the same options, so both use this object.
const COOKIE_OPTIONS = { httpOnly: true, secure: true, sameSite: 'lax' };

function setAuthCookie(res, orgId, rememberMe) {
  // The JWT always expires after 7 days; rememberMe only decides whether the cookie outlives the browser.
  const token = jwt.sign({ orgId }, env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie(AUTH_COOKIE, token, rememberMe ? { ...COOKIE_OPTIONS, maxAge: SEVEN_DAYS_MS } : COOKIE_OPTIONS);
}

export async function signup(req, res) {
  const logoUrl = req.file ? toUploadUrl(req.file) : null;
  const organization = await authService.signup(req.body, logoUrl);
  setAuthCookie(res, organization.id, true);
  res.status(201).json({ organization });
}

export async function login(req, res) {
  const organization = await authService.login(req.body);
  setAuthCookie(res, organization.id, req.body.rememberMe);
  res.json({ organization });
}

export function logout(req, res) {
  res.clearCookie(AUTH_COOKIE, COOKIE_OPTIONS);
  res.status(204).end();
}

export async function me(req, res) {
  const organization = await authService.getOrganization(req.orgId);
  // A valid token for an organization that no longer exists.
  if (!organization) throw new AppError(401, 'Please log in');
  res.json({ organization });
}
