import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../lib/AppError.js';
import { sendMail } from '../../lib/mailer.js';
import { generateRegistrationCode } from '../../lib/registrationCode.js';
import { formatKolkataDateTime } from '../../lib/time.js';
import { listFormFields } from '../formFields/formFields.service.js';
import { buildRegistrationSchema } from '../../../../shared/buildRegistrationSchema.js';

// Every state except open and sold_out refuses outright. sold_out is left to the seat claim,
// which can name the exact ticket that ran out.
const CLOSED_MESSAGES = {
  cancelled: 'This event has been cancelled',
  closed: 'Registrations are closed',
  not_started: 'Registrations have not opened yet',
  ended: 'Registrations are closed',
};

// Drafts are 404 so an organizer's unfinished event can't be found by guessing its slug.
async function findPublicEvent(slug) {
  const event = await prisma.event.findFirst({
    where: { slug, status: { not: 'draft' } },
    include: { ticketCategories: { orderBy: { createdAt: 'asc' } } },
  });
  if (!event) throw new AppError(404, 'Event not found');
  return event;
}

// A category can have seats left while the event as a whole is full, so the smaller limit wins.
function seatsRemaining(event, ticketCategory) {
  return Math.min(
    ticketCategory.quantity - ticketCategory.registeredCount,
    event.maxRegistrations - event.registeredCount,
  );
}

// First match wins, in the order docs/API.md lists them.
function getRegistrationState(event, now = new Date()) {
  if (event.status === 'cancelled') return 'cancelled';
  if (event.status === 'closed') return 'closed';
  if (now < event.registrationOpensAt) return 'not_started';
  if (now > event.registrationClosesAt) return 'ended';
  if (event.ticketCategories.every((ticketCategory) => seatsRemaining(event, ticketCategory) <= 0)) return 'sold_out';
  return 'open';
}

export async function getPublicEvent(slug) {
  const event = await findPublicEvent(slug);
  const formFields = await listFormFields(event.id);
  // Left out: orgId and timestamps are internal, registeredCount would reveal sales figures.
  const { orgId, registeredCount, createdAt, updatedAt, ticketCategories, ...publicEvent } = event;

  return {
    event: publicEvent,
    ticketCategories: ticketCategories.map((ticketCategory) => ({
      id: ticketCategory.id,
      name: ticketCategory.name,
      seatsRemaining: Math.max(0, seatsRemaining(event, ticketCategory)),
    })),
    formFields,
    registrationState: getRegistrationState(event),
  };
}

async function createRegistration(event, ticketCategory, details) {
  try {
    return await prisma.$transaction(async (tx) => {
      // Decision 6: the WHERE clause is the capacity check, so two people can't both take the last seat.
      // Ticket row first, then event row, always in that order, so concurrent registrations can't deadlock.
      const claimedTicket = await tx.$queryRaw`
        UPDATE ticket_categories SET registered_count = registered_count + 1
        WHERE id = ${ticketCategory.id} AND registered_count < quantity
        RETURNING id`;
      if (claimedTicket.length === 0) throw new AppError(409, `${ticketCategory.name} is sold out`);

      const claimedEvent = await tx.$queryRaw`
        UPDATE events SET registered_count = registered_count + 1
        WHERE id = ${event.id} AND registered_count < max_registrations
        RETURNING id`;
      // Throwing inside the transaction also gives back the ticket seat claimed above.
      if (claimedEvent.length === 0) throw new AppError(409, 'This event is sold out');

      return tx.registration.create({
        data: { ...details, eventId: event.id, ticketCategoryId: ticketCategory.id, code: generateRegistrationCode() },
      });
    });
  } catch (error) {
    // The unique (event_id, email) index is the duplicate check; the seats claimed above roll back with it.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new AppError(409, 'This email is already registered for this event');
    }
    throw error;
  }
}

function sendConfirmation(event, ticketCategory, registration) {
  const where = event.mode === 'online' ? event.onlineUrl : event.venue;
  return sendMail({
    to: registration.email,
    subject: `You're registered for ${event.name}`,
    text: [
      `Hi ${registration.fullName},`,
      '',
      `You are registered for ${event.name}.`,
      '',
      `Registration ID: REG-${registration.code}`,
      `Ticket: ${ticketCategory.name}`,
      `Starts: ${formatKolkataDateTime(event.startsAt)} IST`,
      `Ends: ${formatKolkataDateTime(event.endsAt)} IST`,
      `Where: ${where}`,
      '',
      `Questions? Contact ${event.organizerName} at ${event.contactEmail}.`,
    ].join('\n'),
  });
}

export async function register(slug, body) {
  const event = await findPublicEvent(slug);

  const state = getRegistrationState(event);
  if (CLOSED_MESSAGES[state]) throw new AppError(409, CLOSED_MESSAGES[state]);

  // Decision 10: the same schema the client's form used, built from this event's current questions.
  const formFields = await listFormFields(event.id);
  const { ticketCategoryId, email, ...details } = buildRegistrationSchema(formFields).parse(body);

  const ticketCategory = event.ticketCategories.find((candidate) => candidate.id === ticketCategoryId);
  if (!ticketCategory) throw new AppError(400, 'Choose one of the tickets for this event');

  // Lowercased so "Riya@x.com" and "riya@x.com" hit the same unique (event_id, email) index.
  const registration = await createRegistration(event, ticketCategory, { ...details, email: email.toLowerCase() });

  // Decision 12: sent after commit and not awaited; a mail failure never fails the registration.
  sendConfirmation(event, ticketCategory, registration).catch((error) => {
    console.error(`Confirmation email for REG-${registration.code} failed:`, error.message);
  });

  return {
    code: registration.code,
    fullName: registration.fullName,
    email: registration.email,
    createdAt: registration.createdAt,
    ticketCategory: { name: ticketCategory.name },
    event: {
      name: event.name,
      slug: event.slug,
      startsAt: event.startsAt,
      endsAt: event.endsAt,
      mode: event.mode,
      venue: event.venue,
      onlineUrl: event.onlineUrl,
    },
  };
}
