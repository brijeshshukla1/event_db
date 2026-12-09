import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
  CLIENT_ORIGIN: z.url(),
});

const parsed = envSchema.safeParse(process.env);

// Fail at boot rather than on the first request that happens to need a missing var.
if (!parsed.success) {
  console.error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
  process.exit(1);
}

export const env = Object.freeze(parsed.data);
