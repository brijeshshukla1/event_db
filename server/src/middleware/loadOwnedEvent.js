import { prisma } from '../lib/prisma.js';
import { AppError } from '../lib/AppError.js';

// 404 rather than 403 for another org's event, so ids can't be probed to learn which exist (decision 1).
export async function loadOwnedEvent(req, res, next) {
  const event = await prisma.event.findFirst({ where: { id: req.params.eventId, orgId: req.orgId } });
  if (!event) throw new AppError(404, 'Event not found');

  req.event = event;
  next();
}
