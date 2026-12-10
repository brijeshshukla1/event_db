import { z } from 'zod';
import { PHONE_PATTERN } from '@shared/buildRegistrationSchema';
import { istInputToIso, isoToIstInput } from '../../lib/datetime';

export const EVENT_CATEGORIES = {
  Conference: 'Conference',
  Workshop: 'Workshop',
  Meetup: 'Meetup',
  Hackathon: 'Hackathon',
  Webinar: 'Webinar',
  Seminar: 'Seminar',
  Cultural: 'Cultural',
  Sports: 'Sports',
  Other: 'Other',
};

const optionalUrl = z.union([z.literal(''), z.url('Enter a full URL starting with https://')]);
const dateTimeInput = (label) => z.string().min(1, `${label} is required`);

export const eventFormSchema = z
  .object({
    name: z.string().trim().min(3, 'Event name is required').max(120),
    category: z.string().min(1, 'Choose a category'),
    description: z.string().trim().min(10, 'Add a short description').max(5000),
    mode: z.enum(['offline', 'online']),
    venue: z.string().trim().max(300),
    onlineUrl: optionalUrl,
    startsAt: dateTimeInput('Start time'),
    endsAt: dateTimeInput('End time'),
    registrationOpensAt: dateTimeInput('Registration opening'),
    registrationClosesAt: dateTimeInput('Registration closing'),
    maxRegistrations: z.coerce.number().int('Use a whole number').min(1, 'At least 1 seat'),
    organizerName: z.string().trim().min(2, 'Organizer name is required').max(120),
    contactEmail: z.email('Enter a valid email'),
    contactPhone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
    logoUrl: z.string(),
    bannerUrl: z.string(),
    galleryUrls: z.array(z.string()).max(10, 'Up to 10 gallery images'),
    promoVideoUrl: optionalUrl,
  })
  .superRefine((values, context) => {
    const issue = (path, message) => context.addIssue({ code: 'custom', path: [path], message });

    if (values.mode === 'offline' && !values.venue) issue('venue', 'Venue is required for offline events');
    if (values.mode === 'online' && !values.onlineUrl) issue('onlineUrl', 'Meeting link is required for online events');
    // datetime-local strings ("2027-01-20T10:00") sort the same way as the times they represent.
    if (values.startsAt && values.endsAt && values.endsAt <= values.startsAt) {
      issue('endsAt', 'End time must be after the start time');
    }
    if (values.registrationOpensAt && values.registrationClosesAt && values.registrationClosesAt <= values.registrationOpensAt) {
      issue('registrationClosesAt', 'Registration must close after it opens');
    }
    if (values.registrationClosesAt && values.endsAt && values.registrationClosesAt > values.endsAt) {
      issue('registrationClosesAt', 'Registration must close before the event ends');
    }
  });

export const EMPTY_EVENT_FORM = {
  name: '',
  category: '',
  description: '',
  mode: 'offline',
  venue: '',
  onlineUrl: '',
  startsAt: '',
  endsAt: '',
  registrationOpensAt: '',
  registrationClosesAt: '',
  maxRegistrations: 100,
  organizerName: '',
  contactEmail: '',
  contactPhone: '',
  logoUrl: '',
  bannerUrl: '',
  galleryUrls: [],
  promoVideoUrl: '',
};

const TIME_FIELDS = ['startsAt', 'endsAt', 'registrationOpensAt', 'registrationClosesAt'];

export function toEventFormValues(event) {
  const values = { ...EMPTY_EVENT_FORM };
  for (const key of Object.keys(EMPTY_EVENT_FORM)) {
    values[key] = event[key] ?? EMPTY_EVENT_FORM[key];
  }
  for (const key of TIME_FIELDS) values[key] = isoToIstInput(event[key]);
  return values;
}

export function toEventPayload(values) {
  const isOnline = values.mode === 'online';
  return {
    ...values,
    ...Object.fromEntries(TIME_FIELDS.map((key) => [key, istInputToIso(values[key])])),
    venue: isOnline ? null : values.venue,
    onlineUrl: isOnline ? values.onlineUrl : null,
    logoUrl: values.logoUrl || null,
    bannerUrl: values.bannerUrl || null,
    promoVideoUrl: values.promoVideoUrl || null,
  };
}
