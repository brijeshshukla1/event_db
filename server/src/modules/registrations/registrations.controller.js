import { listRegistrationsQuery, registrationFiltersQuery } from './registrations.schema.js';
import * as registrationsService from './registrations.service.js';

// Query strings are parsed here, not by validate(): Express 5 makes req.query read-only.
export async function listRegistrations(req, res) {
  const query = listRegistrationsQuery.parse(req.query);
  const page = await registrationsService.listRegistrations(req.event.id, query);
  res.json(page);
}

export async function getRegistration(req, res) {
  const registration = await registrationsService.getRegistration(req.event.id, req.params.registrationId);
  res.json({ registration });
}

export async function exportRegistrationsCsv(req, res) {
  const filters = registrationFiltersQuery.parse(req.query);
  const csv = await registrationsService.exportRegistrationsCsv(req.event.id, filters);
  res.attachment(`${req.event.slug}-participants.csv`);
  res.type('text/csv; charset=utf-8').send(csv);
}
