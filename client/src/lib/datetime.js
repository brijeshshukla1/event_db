const TIME_ZONE = 'Asia/Kolkata';
const IST_OFFSET_MINUTES = 330;

const dateTimeFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, dateStyle: 'medium', timeStyle: 'short' });
const dateFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, dateStyle: 'medium' });
const timeFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, timeStyle: 'short' });

export const formatDateTime = (iso) => dateTimeFormat.format(new Date(iso));
export const formatDate = (iso) => dateFormat.format(new Date(iso));
export const formatTime = (iso) => timeFormat.format(new Date(iso));

export function formatEventDates(startsAt, endsAt) {
  if (formatDate(startsAt) === formatDate(endsAt)) {
    return `${formatDate(startsAt)}, ${formatTime(startsAt)} - ${formatTime(endsAt)}`;
  }
  return `${formatDateTime(startsAt)} - ${formatDateTime(endsAt)}`;
}

// datetime-local inputs carry no zone; whatever the organizer types is treated as IST,
// regardless of the browser's own zone.
export function istInputToIso(value) {
  return new Date(`${value}:00+05:30`).toISOString();
}

export function isoToIstInput(iso) {
  const shifted = new Date(new Date(iso).getTime() + IST_OFFSET_MINUTES * 60_000);
  return shifted.toISOString().slice(0, 16);
}

export const formatRegistrationCode = (code) => `REG-${code}`;
