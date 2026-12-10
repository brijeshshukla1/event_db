import { z } from 'zod';
import { PHONE_PATTERN } from '../../../../shared/patterns.js';
import { FONT_FAMILIES, TEMPLATES } from '../../../../shared/sectionTypes.js';

const EVENT_STATUSES = ['draft', 'published', 'closed', 'cancelled'];

// offset: true accepts "+05:30" as well as "Z"; Prisma gets a Date either way.
const dateTime = z.iso.datetime({ offset: true, error: 'Enter a valid date and time' }).transform((value) => new Date(value));

// Either a full URL or an /uploads/... path from POST /uploads.
const imageUrl = z.string().trim().min(1).max(500);

export const eventSchema = z
  .object({
    name: z.string().trim().min(3, 'Event name is required').max(120),
    description: z.string().trim().min(10, 'Describe the event in a sentence or two').max(5000),
    category: z.string().trim().min(1, 'Choose a category').max(50),
    mode: z.enum(['online', 'offline']),
    venue: z.string().trim().max(200).nullable(),
    // http(s) only: these become links on the public page, where "javascript:" would run script.
    onlineUrl: z.url({ protocol: /^https?$/, error: 'Enter an https:// link' }).nullable(),
    startsAt: dateTime,
    endsAt: dateTime,
    registrationOpensAt: dateTime,
    registrationClosesAt: dateTime,
    maxRegistrations: z.int('Enter a whole number').min(1, 'Allow at least 1 registration').max(100000),
    organizerName: z.string().trim().min(2, 'Organizer name is required').max(100),
    contactEmail: z.email('Enter a valid email'),
    contactPhone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
    logoUrl: imageUrl.nullable(),
    bannerUrl: imageUrl.nullable(),
    galleryUrls: z.array(imageUrl).max(20, 'Add at most 20 gallery images'),
    promoVideoUrl: z.url({ protocol: /^https?$/, error: 'Enter an https:// video link' }).nullable(),
  })
  // Rules across fields; each issue gets a path so the form shows it under the right input.
  .superRefine((event, ctx) => {
    const fail = (path, message) => ctx.addIssue({ code: 'custom', path: [path], message });

    if (event.mode === 'offline' && !event.venue) fail('venue', 'Venue is required for offline events');
    if (event.mode === 'online' && !event.onlineUrl) fail('onlineUrl', 'Link is required for online events');
    if (event.endsAt <= event.startsAt) fail('endsAt', 'End must be after the start');
    if (event.registrationClosesAt <= event.registrationOpensAt) {
      fail('registrationClosesAt', 'Registration must close after it opens');
    }
    if (event.registrationClosesAt > event.endsAt) {
      fail('registrationClosesAt', 'Registration must close before the event ends');
    }
  });

export const listEventsQuery = z.object({
  status: z.enum(EVENT_STATUSES).optional(),
});

export const statusSchema = z.object({
  status: z.enum(EVENT_STATUSES),
});

// Section strings may all be empty: the organizer fills the builder in gradually and saves drafts.
const text = (max) => z.string().trim().max(max);
const heading = text(200);

// These end up in <a href>, <img src> and <iframe src> on the public page,
// so only http(s) or our own uploads: a "javascript:" link would run in the visitor's browser.
const isSafeLink = (value) =>
  value === '' || value.startsWith('/uploads/') || (/^https?:\/\//.test(value) && URL.canParse(value));
const link = text(500).refine(isSafeLink, 'Use an https:// link or an uploaded image');

const items = (shape) => z.array(z.object(shape)).max(50);

const section = (type, data) =>
  z.object({ id: z.string().min(1).max(64), type: z.literal(type), visible: z.boolean(), data: z.object(data) });

// Decision 3: "type" picks which data shape applies.
const sectionSchema = z.discriminatedUnion('type', [
  section('hero', { heading, subheading: text(300), highlights: z.array(text(100)).max(10), imageUrl: link }),
  section('about', { heading, body: text(5000) }),
  section('schedule', { heading, items: items({ time: text(50), title: text(200), description: text(1000) }) }),
  section('speakers', { heading, items: items({ name: text(100), role: text(100), photoUrl: link, bio: text(1000) }) }),
  section('sponsors', { heading, items: items({ name: text(100), logoUrl: link, website: link }) }),
  section('venue', { heading, address: text(500), mapUrl: link, directions: text(2000) }),
  section('faqs', { heading, items: items({ question: text(300), answer: text(2000) }) }),
  section('contact', { heading, email: z.literal('').or(z.email('Enter a valid email')), phone: text(30), note: text(1000) }),
]);

export const landingPageSchema = z.object({
  landingPage: z.object({
    template: z.enum(Object.keys(TEMPLATES)),
    theme: z.object({
      primaryColor: z.string().regex(/^#[0-9a-f]{6}$/i, 'Pick a colour like #4f46e5'),
      fontFamily: z.enum(Object.keys(FONT_FAMILIES)),
    }),
    sections: z.array(sectionSchema).max(30),
  }),
});
