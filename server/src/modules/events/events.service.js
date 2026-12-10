import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../lib/AppError.js';
import { uniqueSlug } from '../../lib/slug.js';
import { createDefaultLandingPage } from '../../../../shared/sectionTypes.js';

// EventSummary in docs/API.md; the dashboard lists events in the same shape.
export const EVENT_SUMMARY_FIELDS = {
  id: true,
  slug: true,
  name: true,
  status: true,
  category: true,
  mode: true,
  venue: true,
  startsAt: true,
  endsAt: true,
  bannerUrl: true,
  registeredCount: true,
  maxRegistrations: true,
};

export function listEvents(orgId, status) {
  return prisma.event.findMany({
    where: { orgId, status },
    select: EVENT_SUMMARY_FIELDS,
    orderBy: { startsAt: 'desc' },
  });
}

export async function createEvent(orgId, details) {
  const slug = await uniqueSlug(details.name);
  return prisma.event.create({
    data: { ...details, orgId, slug, landingPage: createDefaultLandingPage(details) },
  });
}

// The slug is left alone on rename so links that were already shared keep working.
export function updateEvent(event, details) {
  if (details.maxRegistrations < event.registeredCount) {
    throw new AppError(409, `${event.registeredCount} people have already registered; the limit cannot be lower`);
  }
  return prisma.event.update({ where: { id: event.id }, data: details });
}

// from -> allowed to. Cancelled is final: participants were told it is off.
const ALLOWED_STATUS_CHANGES = {
  draft: ['published'],
  published: ['draft', 'closed', 'cancelled'],
  closed: ['published', 'draft', 'cancelled'],
  cancelled: [],
};

export async function changeStatus(event, status) {
  if (!ALLOWED_STATUS_CHANGES[event.status].includes(status)) {
    throw new AppError(409, `A ${event.status} event cannot be changed to ${status}`);
  }

  if (status === 'published') {
    const ticketCategoryCount = await prisma.ticketCategory.count({ where: { eventId: event.id } });
    if (ticketCategoryCount === 0) throw new AppError(409, 'Add at least one ticket category before publishing');
  }

  return prisma.event.update({ where: { id: event.id }, data: { status } });
}

// The whole document is replaced; the builder always sends every section.
export async function saveLandingPage(event, landingPage) {
  const updated = await prisma.event.update({
    where: { id: event.id },
    data: { landingPage },
    select: { landingPage: true },
  });
  return updated.landingPage;
}

export async function getEventStats(event) {
  const byTicketCategory = await prisma.ticketCategory.findMany({
    where: { eventId: event.id },
    select: { id: true, name: true, quantity: true, registeredCount: true },
    orderBy: { createdAt: 'asc' },
  });

  return {
    totalRegistrations: event.registeredCount,
    maxRegistrations: event.maxRegistrations,
    seatsRemaining: event.maxRegistrations - event.registeredCount,
    byTicketCategory,
  };
}

export async function deleteEvent(event) {
  // The Restrict foreign key would refuse anyway; this gives the organizer a useful message.
  if (event.registeredCount > 0) throw new AppError(409, 'This event has registrations. Cancel it instead.');
  await prisma.event.delete({ where: { id: event.id } });
}
