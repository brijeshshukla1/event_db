import { z } from 'zod';

const day = z.iso.date('Use the format YYYY-MM-DD');

// Shared by the list and the CSV export, so "export" always downloads what the table shows.
export const registrationFiltersQuery = z.object({
  search: z.string().trim().max(100).optional(),
  ticketCategoryId: z.string().min(1).optional(),
  from: day.optional(),
  to: day.optional(),
});

export const listRegistrationsQuery = registrationFiltersQuery.extend({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
