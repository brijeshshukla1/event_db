import { prisma } from '../../lib/prisma.js';
import { EVENT_SUMMARY_FIELDS } from '../events/events.service.js';

export async function getDashboard(orgId) {
  const now = new Date();
  const ownEvents = { orgId };
  const ownRegistrations = { event: { orgId } };

  // Independent reads, so they run in parallel rather than one after another.
  const [totalEvents, activeEvents, totalRegistrations, upcomingEvents, pastEvents, recentRegistrations] =
    await Promise.all([
      prisma.event.count({ where: ownEvents }),
      prisma.event.count({ where: { ...ownEvents, status: 'published', endsAt: { gt: now } } }),
      prisma.registration.count({ where: ownRegistrations }),
      prisma.event.findMany({
        where: { ...ownEvents, endsAt: { gt: now } },
        select: EVENT_SUMMARY_FIELDS,
        orderBy: { startsAt: 'asc' },
        take: 5,
      }),
      prisma.event.findMany({
        where: { ...ownEvents, endsAt: { lte: now } },
        select: EVENT_SUMMARY_FIELDS,
        orderBy: { endsAt: 'desc' },
        take: 5,
      }),
      prisma.registration.findMany({
        where: ownRegistrations,
        select: {
          id: true,
          code: true,
          fullName: true,
          email: true,
          createdAt: true,
          event: { select: { id: true, name: true } },
          ticketCategory: { select: { name: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 8,
      }),
    ]);

  return {
    stats: { totalEvents, activeEvents, totalRegistrations },
    upcomingEvents,
    pastEvents,
    recentRegistrations,
  };
}
