import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../lib/AppError.js';
import { formatKolkataDateTime } from '../../lib/time.js';

const DAY_MS = 24 * 60 * 60 * 1000;

const REGISTRATION_ROW_FIELDS = {
  id: true,
  code: true,
  fullName: true,
  email: true,
  phone: true,
  createdAt: true,
  ticketCategory: { select: { id: true, name: true } },
};

// India has no daylight saving, so a Kolkata day is always [00:00+05:30, next 00:00+05:30).
const startOfKolkataDay = (day) => new Date(`${day}T00:00:00+05:30`);

function buildWhere(eventId, { search, ticketCategoryId, from, to }) {
  const where = { eventId, ticketCategoryId };
  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { phone: { contains: search } },
    ];
  }
  if (from || to) {
    where.createdAt = {
      gte: from && startOfKolkataDay(from),
      // "to" is inclusive, so the range ends at the start of the following day.
      lt: to && new Date(startOfKolkataDay(to).getTime() + DAY_MS),
    };
  }
  return where;
}

// Archived fields too, so answers to a removed question keep their label (decision 4).
function listAllFormFields(eventId) {
  return prisma.formField.findMany({
    where: { eventId },
    orderBy: [{ archivedAt: { sort: 'asc', nulls: 'first' } }, { position: 'asc' }],
  });
}

export async function listRegistrations(eventId, { page, pageSize, ...filters }) {
  const where = buildWhere(eventId, filters);
  const [registrations, total] = await Promise.all([
    prisma.registration.findMany({
      where,
      select: REGISTRATION_ROW_FIELDS,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.registration.count({ where }),
  ]);
  return { registrations, total, page, pageSize };
}

export async function getRegistration(eventId, registrationId) {
  const registration = await prisma.registration.findFirst({
    where: { id: registrationId, eventId },
    select: { ...REGISTRATION_ROW_FIELDS, answers: true },
  });
  if (!registration) throw new AppError(404, 'Registration not found');

  const formFields = await listAllFormFields(eventId);
  const answers = formFields
    .filter((formField) => registration.answers[formField.id] !== undefined)
    .map((formField) => ({
      fieldId: formField.id,
      label: formField.label,
      type: formField.type,
      value: registration.answers[formField.id],
    }));

  return { ...registration, answers };
}

function toCsvCell(value) {
  const text = Array.isArray(value) ? value.join('; ') : String(value ?? '');
  // A cell starting with = + - @ is run as a formula by Excel ("CSV injection"); a leading ' makes it plain text.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

export async function exportRegistrationsCsv(eventId, filters) {
  const [registrations, formFields] = await Promise.all([
    prisma.registration.findMany({
      where: buildWhere(eventId, filters),
      select: { ...REGISTRATION_ROW_FIELDS, answers: true },
      orderBy: { createdAt: 'desc' },
    }),
    listAllFormFields(eventId),
  ]);

  const header = ['Registration ID', 'Full name', 'Email', 'Phone', 'Ticket', 'Registered at (Asia/Kolkata)'];
  const rows = registrations.map((registration) => [
    `REG-${registration.code}`,
    registration.fullName,
    registration.email,
    registration.phone,
    registration.ticketCategory.name,
    formatKolkataDateTime(registration.createdAt),
    ...formFields.map((formField) => registration.answers[formField.id]),
  ]);

  const lines = [[...header, ...formFields.map((formField) => formField.label)], ...rows];
  // BOM so Excel opens the file as UTF-8 (names like "Zoë" stay intact); CRLF per RFC 4180.
  return '﻿' + lines.map((cells) => cells.map(toCsvCell).join(',')).join('\r\n');
}
