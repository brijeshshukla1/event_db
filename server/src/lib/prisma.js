import { PrismaClient } from '@prisma/client';

// One client for the whole process; each instance opens its own connection pool.
export const prisma = new PrismaClient();
