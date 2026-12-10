import { z } from 'zod';
import { PHONE_PATTERN } from '../../../../shared/patterns.js';

// Lowercased so "Org@X.com" and "org@x.com" can't become two accounts.
const email = z.string().trim().toLowerCase().pipe(z.email('Enter a valid email'));

export const signupSchema = z.object({
  name: z.string().trim().min(2, 'Organization name is required').max(100),
  email,
  phone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
  // bcrypt ignores everything after 72 bytes, so longer passwords would silently match on a prefix.
  password: z.string().min(8, 'Use at least 8 characters').max(72, 'Use at most 72 characters'),
  description: z.string().trim().min(10, 'Describe your organization in a sentence or two').max(300, 'Keep it under 300 characters'),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password'),
  // false = session cookie that ends with the browser; true = the full 7-day cookie.
  rememberMe: z.boolean().default(false),
});
