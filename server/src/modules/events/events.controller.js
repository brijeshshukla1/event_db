import { listEventsQuery } from './events.schema.js';
import * as eventsService from './events.service.js';

export async function listEvents(req, res) {
  // Parsed here, not by validate(): Express 5 makes req.query read-only.
  const { status } = listEventsQuery.parse(req.query);
  const events = await eventsService.listEvents(req.orgId, status);
  res.json({ events });
}

export async function createEvent(req, res) {
  const event = await eventsService.createEvent(req.orgId, req.body);
  res.status(201).json({ event });
}

export function getEvent(req, res) {
  res.json({ event: req.event });
}

export async function updateEvent(req, res) {
  const event = await eventsService.updateEvent(req.event, req.body);
  res.json({ event });
}

export async function changeStatus(req, res) {
  const event = await eventsService.changeStatus(req.event, req.body.status);
  res.json({ event });
}

export async function saveLandingPage(req, res) {
  const landingPage = await eventsService.saveLandingPage(req.event, req.body.landingPage);
  res.json({ landingPage });
}

export async function getEventStats(req, res) {
  const stats = await eventsService.getEventStats(req.event);
  res.json(stats);
}

export async function deleteEvent(req, res) {
  await eventsService.deleteEvent(req.event);
  res.status(204).end();
}
