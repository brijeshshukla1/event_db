// Which inputs each section editor shows. The data shapes themselves live in shared/sectionTypes.js.
// kind: text | textarea | image | stringList | list (list items use `itemFields`).
const heading = { name: 'heading', label: 'Section heading', kind: 'text' };

export const SECTION_FIELDS = {
  hero: [
    { name: 'heading', label: 'Page heading', kind: 'text', placeholder: 'Defaults to the event name' },
    { name: 'subheading', label: 'Tagline', kind: 'textarea' },
    { name: 'highlights', label: 'Highlights', kind: 'stringList', itemLabel: 'highlight', placeholder: '24-hour hackathon' },
    { name: 'imageUrl', label: 'Header image', kind: 'image', hint: 'Used by the Classic template. Defaults to the event banner.' },
  ],
  about: [heading, { name: 'body', label: 'Text', kind: 'textarea', rows: 6 }],
  schedule: [
    heading,
    {
      name: 'items',
      label: 'Sessions',
      kind: 'list',
      itemLabel: 'session',
      newItem: { time: '', title: '', description: '' },
      itemFields: [
        { name: 'time', label: 'Time', kind: 'text', placeholder: '10:00 AM' },
        { name: 'title', label: 'Title', kind: 'text' },
        { name: 'description', label: 'Description', kind: 'textarea', rows: 2 },
      ],
    },
  ],
  speakers: [
    heading,
    {
      name: 'items',
      label: 'People',
      kind: 'list',
      itemLabel: 'speaker',
      newItem: { name: '', role: '', photoUrl: '', bio: '' },
      itemFields: [
        { name: 'name', label: 'Name', kind: 'text' },
        { name: 'role', label: 'Role / organization', kind: 'text' },
        { name: 'photoUrl', label: 'Photo', kind: 'image' },
        { name: 'bio', label: 'Short bio', kind: 'textarea', rows: 2 },
      ],
    },
  ],
  sponsors: [
    heading,
    {
      name: 'items',
      label: 'Sponsors',
      kind: 'list',
      itemLabel: 'sponsor',
      newItem: { name: '', logoUrl: '', website: '' },
      itemFields: [
        { name: 'name', label: 'Name', kind: 'text' },
        { name: 'logoUrl', label: 'Logo', kind: 'image' },
        { name: 'website', label: 'Website', kind: 'text', placeholder: 'https://' },
      ],
    },
  ],
  venue: [
    heading,
    { name: 'address', label: 'Address', kind: 'textarea', rows: 2 },
    { name: 'directions', label: 'How to get there', kind: 'textarea', rows: 3 },
    { name: 'mapUrl', label: 'Map link', kind: 'text', placeholder: 'https://maps.google.com/...' },
  ],
  faqs: [
    heading,
    {
      name: 'items',
      label: 'Questions',
      kind: 'list',
      itemLabel: 'question',
      newItem: { question: '', answer: '' },
      itemFields: [
        { name: 'question', label: 'Question', kind: 'text' },
        { name: 'answer', label: 'Answer', kind: 'textarea', rows: 2 },
      ],
    },
  ],
  contact: [
    heading,
    { name: 'note', label: 'Message', kind: 'textarea', rows: 2 },
    { name: 'email', label: 'Email', kind: 'text' },
    { name: 'phone', label: 'Phone', kind: 'text' },
  ],
};
