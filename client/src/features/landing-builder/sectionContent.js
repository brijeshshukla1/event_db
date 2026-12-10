// "Empty" means a visitor would see only a heading: nothing the organizer has filled in yet.
// The hero always has the event name, so it never counts as empty.
export function isSectionEmpty(section) {
  const { data } = section;
  switch (section.type) {
    case 'hero':
      return false;
    case 'about':
      return !data.body.trim();
    case 'venue':
      return !data.address.trim() && !data.directions.trim() && !data.mapUrl.trim();
    case 'contact':
      return !data.email.trim() && !data.phone.trim() && !data.note.trim();
    default:
      return data.items.length === 0;
  }
}
