import { z } from 'zod';

export const ticketCategorySchema = z.object({
  name: z.string().trim().min(1, 'Ticket name is required').max(60),
  quantity: z.int('Enter a whole number').min(1, 'Allow at least 1 seat').max(100000),
});
