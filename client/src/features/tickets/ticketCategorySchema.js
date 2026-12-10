import { z } from 'zod';

export const ticketCategorySchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(60),
  quantity: z.coerce.number().int('Use a whole number').min(1, 'At least 1 seat'),
});
