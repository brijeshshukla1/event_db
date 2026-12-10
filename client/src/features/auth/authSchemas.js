import { z } from 'zod';
import { PHONE_PATTERN } from '@shared/buildRegistrationSchema';

const MAX_LOGO_BYTES = 2 * 1024 * 1024;

export const loginSchema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(1, 'Enter your password'),
  rememberMe: z.boolean(),
});

export const DESCRIPTION_MAX_LENGTH = 300;

export const signupSchema = z
  .object({
    name: z.string().trim().min(2, 'Organization name is required').max(100),
    email: z.email('Enter a valid email'),
    phone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
    password: z.string().min(8, 'Use at least 8 characters').max(72, 'Use at most 72 characters'),
    confirmPassword: z.string(),
    description: z
      .string()
      .trim()
      .min(10, 'Describe your organization in a sentence or two')
      .max(DESCRIPTION_MAX_LENGTH, `Keep it under ${DESCRIPTION_MAX_LENGTH} characters`),
    // A FileList from <input type="file">; empty when no logo was chosen.
    logo: z
      .any()
      .refine((files) => !files?.[0] || files[0].size <= MAX_LOGO_BYTES, 'Logo must be 2 MB or smaller')
      .refine(
        (files) => !files?.[0] || ['image/jpeg', 'image/png', 'image/webp'].includes(files[0].type),
        'Logo must be a JPG, PNG or WebP image',
      ),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
