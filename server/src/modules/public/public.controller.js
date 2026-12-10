import * as publicService from './public.service.js';

export async function getPublicEvent(req, res) {
  const publicEvent = await publicService.getPublicEvent(req.params.slug);
  res.json(publicEvent);
}

// No validate() middleware: the schema depends on the event's form fields, so the service builds it.
export async function register(req, res) {
  const registration = await publicService.register(req.params.slug, req.body);
  res.status(201).json({ registration });
}
