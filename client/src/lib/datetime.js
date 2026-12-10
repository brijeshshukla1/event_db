const TIME_ZONE = 'Asia/Kolkata';
const IST_OFFSET_MINUTES = 330;

const dateTimeFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, dateStyle: 'medium', timeStyle: 'short' });
const dateFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, dateStyle: 'medium' });
const timeFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, timeStyle: 'short' });

const longDateFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const weekdayFormat =new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, weekday: 'long', day: 'numeric', month: 'short' });
const monthFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, month: 'short' });
const dayOfMonthFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, day: '2-digit' });
const hourFormat = new Intl.DateTimeFormat('en-IN', { timeZone: TIME_ZONE, hour: 'numeric', hourCycle: 'h23' });

export const formatDateTime = (iso) => dateTimeFormat.format(new Date(iso));
export const formatDate = (iso) => dateFormat.format(new Date(iso));
export const formatTime = (iso) => timeFormat.format(new Date(iso));
export const formatLongDate = (iso) => longDateFormat.format(new Date(iso));
export const formatWeekday = (date) => weekdayFormat.format(date);
export const formatMonth = (iso) => monthFormat.format(new Date(iso));
export const formatDayOfMonth = (iso) => dayOfMonthFormat.format(new Date(iso));
export const kolkataHour = (date) => Number(hourFormat.format(date));

// "4 min", "3 hr", "Yesterday", then a plain date: recent activity reads faster as an age than a timestamp.
export function formatTimeAgo(iso, now = Date.now()) {
  const minutes = Math.floor((now - new Date(iso).getTime()) / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr`;
  if (hours < 48) return 'Yesterday';
  return formatDate(iso);
}

export function formatEventDates(startsAt, endsAt) {
  if (formatDate(startsAt) === formatDate(endsAt)) {
    return `${formatDate(startsAt)}, ${formatTime(startsAt)} - ${formatTime(endsAt)}`;
  }
  return `${formatDateTime(startsAt)} - ${formatDateTime(endsAt)}`;
}

const isoDayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });
const plainDayFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

// "YYYY-MM-DD" for today in Kolkata, whatever zone the browser is in.
export const kolkataToday = () => isoDayFormat.format(new Date());

// Formats a zone-less "YYYY-MM-DD" from the date picker. Read as UTC midnight and formatted in UTC,
// so it never shifts a day in either direction.
export const formatPlainDate = (day) => plainDayFormat.format(new Date(`${day}T00:00:00Z`));

// The form's "YYYY-MM-DDTHH:mm" strings carry no zone; whatever the organizer picks is treated as IST,
// regardless of the browser's own zone.
export function istInputToIso(value) {
  return new Date(`${value}:00+05:30`).toISOString();
}

export function isoToIstInput(iso) {
  const shifted = new Date(new Date(iso).getTime() + IST_OFFSET_MINUTES * 60_000);
  return shifted.toISOString().slice(0, 16);
}

export const formatRegistrationCode = (code) => `REG-${code}`;
