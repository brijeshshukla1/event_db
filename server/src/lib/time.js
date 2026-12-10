// Decision 11: stored in UTC, shown to people in Asia/Kolkata.
const kolkataDateTime = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});

export const formatKolkataDateTime = (date) => kolkataDateTime.format(date);
