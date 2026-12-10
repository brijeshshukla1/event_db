import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../lib/AppError.js';

const TICKET_CATEGORY_FIELDS = { id: true, name: true, quantity: true, registeredCount: true };

// The (event_id, name) unique index decides, so two saves at once can't both create "Student Pass".
function rethrowDuplicateName(error, name) {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
    throw new AppError(409, `${name} already exists in this event`);
  }
  throw error;
}

async function findTicketCategory(eventId, ticketCategoryId) {
  const ticketCategory = await prisma.ticketCategory.findFirst({ where: { id: ticketCategoryId, eventId } });
  if (!ticketCategory) throw new AppError(404, 'Ticket category not found');
  return ticketCategory;
}

export function listTicketCategories(eventId) {
  return prisma.ticketCategory.findMany({
    where: { eventId },
    select: TICKET_CATEGORY_FIELDS,
    orderBy: { createdAt: 'asc' },
  });
}

export function createTicketCategory(eventId, { name, quantity }) {
  return prisma.ticketCategory
    .create({ data: { eventId, name, quantity }, select: TICKET_CATEGORY_FIELDS })
    .catch((error) => rethrowDuplicateName(error, name));
}

export async function updateTicketCategory(eventId, ticketCategoryId, { name, quantity }) {
  // The quantity check is part of the UPDATE, so a registration landing between a read and
  // this write can't leave registeredCount above quantity (same idea as decision 6).
  const { count } = await prisma.ticketCategory
    .updateMany({
      where: { id: ticketCategoryId, eventId, registeredCount: { lte: quantity } },
      data: { name, quantity },
    })
    .catch((error) => rethrowDuplicateName(error, name));

  // Nothing updated: either the id is wrong (404) or the new quantity is too low (409).
  const ticketCategory = await findTicketCategory(eventId, ticketCategoryId);
  if (count === 0) {
    throw new AppError(
      409,
      `${ticketCategory.name} already has ${ticketCategory.registeredCount} registrations; quantity cannot be lower`,
    );
  }
  return { id: ticketCategory.id, name, quantity, registeredCount: ticketCategory.registeredCount };
}

export async function deleteTicketCategory(eventId, ticketCategoryId) {
  const { count } = await prisma.ticketCategory.deleteMany({
    where: { id: ticketCategoryId, eventId, registeredCount: 0 },
  });
  if (count > 0) return;

  const ticketCategory = await findTicketCategory(eventId, ticketCategoryId);
  throw new AppError(409, `${ticketCategory.name} has registrations and cannot be deleted`);
}
