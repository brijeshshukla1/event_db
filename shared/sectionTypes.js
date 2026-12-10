export const SECTION_TYPES = {
  hero: {
    label: 'Header',
    defaultData: { heading: '', subheading: '', highlights: [], imageUrl: '' },
  },
  about: {
    label: 'About the Event',
    defaultData: { heading: 'About the Event', body: '' },
  },
  schedule: {
    label: 'Event Schedule',
    defaultData: { heading: 'Schedule', items: [] },
  },
  speakers: {
    label: 'Speakers / Guests',
    defaultData: { heading: 'Speakers', items: [] },
  },
  sponsors: {
    label: 'Sponsors',
    defaultData: { heading: 'Sponsors', items: [] },
  },
  venue: {
    label: 'Venue Details',
    defaultData: { heading: 'Venue', address: '', mapUrl: '', directions: '' },
  },
  faqs: {
    label: 'FAQs',
    defaultData: { heading: 'Frequently Asked Questions', items: [] },
  },
  contact: {
    label: 'Contact Information',
    defaultData: { heading: 'Contact', email: '', phone: '', note: '' },
  },
};

export const TEMPLATES = {
  classic: 'Classic (banner image header)',
  minimal: 'Minimal (plain centered header)',
};

export const FONT_FAMILIES = {
  sans: 'Sans serif',
  serif: 'Serif',
  mono: 'Monospace',
};

export function createSection(type) {
  return {
    id: crypto.randomUUID(),
    type,
    visible: true,
    data: structuredClone(SECTION_TYPES[type].defaultData),
  };
}

export function createDefaultLandingPage(event) {
  const hero = createSection('hero');
  hero.data.heading = event.name;
  hero.data.imageUrl = event.bannerUrl ?? '';

  const about = createSection('about');
  about.data.body = event.description;

  const contact = createSection('contact');
  contact.data.email = event.contactEmail;
  contact.data.phone = event.contactPhone;

  return {
    template: 'classic',
    theme: { primaryColor: '#4f46e5', fontFamily: 'sans' },
    sections: [hero, about, createSection('schedule'), createSection('faqs'), contact],
  };
}
