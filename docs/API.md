# API contract

The client in `client/` is built against this contract. The server must match it.

- Base path: `/api`. Bodies are JSON unless marked multipart.
- Auth: httpOnly cookie set by signup/login. Organizer routes return `401` without it.
- `/events/:eventId/*` routes go through `loadOwnedEvent`: an event of another organization is `404`.
- Times are ISO 8601 strings in UTC. The client converts to and from Asia/Kolkata.
- Ids are cuid strings.

## Errors

Every error response has this shape:

```json
{ "error": "Only 3 seats left in Student Pass" }
```

Validation errors (`400`) also list the fields:

```json
{ "error": "Invalid request", "issues": [{ "path": "email", "message": "Enter a valid email" }] }
```

| Status | When |
|---|---|
| 400 | Body or query fails validation |
| 401 | Not logged in, or wrong email/password on login |
| 404 | Not found, or belongs to another organization |
| 409 | Conflict: duplicate email, sold out, delete blocked by registrations, invalid status change |
| 500 | Anything else (message is generic, details only in server logs) |

## Shared shapes

### Organization
```json
{ "id": "...", "name": "Tech Club", "email": "org@x.com", "phone": "9876543210", "logoUrl": "/uploads/a.png", "description": "..." }
```
Never includes `passwordHash`.

### Event (organizer view)
```json
{
  "id": "...", "slug": "techfest-2027", "name": "TechFest 2027", "description": "...",
  "category": "Conference", "mode": "offline", "venue": "IIT Delhi", "onlineUrl": null,
  "startsAt": "2027-01-20T04:30:00.000Z", "endsAt": "2027-01-20T12:30:00.000Z",
  "organizerName": "Tech Club", "contactEmail": "hi@x.com", "contactPhone": "9876543210",
  "logoUrl": null, "bannerUrl": "/uploads/b.jpg", "galleryUrls": [], "promoVideoUrl": null,
  "status": "draft",
  "landingPage": { "...": "see Landing page" },
  "maxRegistrations": 500, "registeredCount": 0,
  "registrationOpensAt": "...", "registrationClosesAt": "...",
  "createdAt": "...", "updatedAt": "..."
}
```

### EventSummary (lists)
```json
{ "id": "...", "slug": "...", "name": "...", "status": "published", "category": "...", "mode": "offline",
  "venue": "...", "startsAt": "...", "endsAt": "...", "bannerUrl": null, "registeredCount": 12, "maxRegistrations": 500 }
```

### TicketCategory
```json
{ "id": "...", "name": "Student Pass", "quantity": 100, "registeredCount": 12 }
```

### FormField
```json
{ "id": "...", "label": "College", "type": "short_text", "required": true, "options": [], "position": 0 }
```
`type` is one of `short_text | long_text | email | phone | number | dropdown | radio | checkbox | date`.
`options` is non-empty only for `dropdown | radio | checkbox`.

### Landing page
Stored in `events.landing_page`. Created by the server on event creation with `createDefaultLandingPage()` from `shared/sectionTypes.js`.

```json
{
  "template": "classic",
  "theme": { "primaryColor": "#4f46e5", "fontFamily": "sans" },
  "sections": [{ "id": "uuid", "type": "about", "visible": true, "data": { "heading": "About", "body": "..." } }]
}
```

- `template`: `classic | minimal`
- `theme.primaryColor`: `#rrggbb`
- `theme.fontFamily`: `sans | serif | mono`
- `sections[].data` by `type` (validate with a zod discriminated union on `type`):

| type | data |
|---|---|
| `hero` | `{ heading, subheading, highlights: string[], imageUrl }` |
| `about` | `{ heading, body }` |
| `schedule` | `{ heading, items: [{ time, title, description }] }` |
| `speakers` | `{ heading, items: [{ name, role, photoUrl, bio }] }` |
| `sponsors` | `{ heading, items: [{ name, logoUrl, website }] }` |
| `venue` | `{ heading, address, mapUrl, directions }` |
| `faqs` | `{ heading, items: [{ question, answer }] }` |
| `contact` | `{ heading, email, phone, note }` |

All strings may be empty. URLs inside sections are either empty or a URL/upload path.

### Registration (list row)
```json
{ "id": "...", "code": "K7MX3QPZ", "fullName": "Riya Sharma", "email": "riya@x.com", "phone": "9876543210",
  "createdAt": "...", "ticketCategory": { "id": "...", "name": "Student Pass" } }
```
`code` is stored without the prefix; the client shows `REG-K7MX3QPZ`.

---

## Auth

### POST /auth/signup (multipart/form-data)
Fields: `name`, `email`, `phone`, `password` (8-72), `description` (10-300), `logo` (optional image file, max 2 MB).
- `201 { "organization": Organization }` and sets the auth cookie.
- `409` email already registered.

### POST /auth/login
`{ "email", "password", "rememberMe": true }`
`rememberMe` true sets a 7-day cookie; false sets a session cookie (no `maxAge`, cleared when the browser closes). The JWT itself expires after 7 days either way.
- `200 { "organization": Organization }` and sets the auth cookie.
- `401 { "error": "Incorrect email or password" }` for both unknown email and wrong password.

### POST /auth/logout
- `204`, clears the cookie.

### GET /auth/me
- `200 { "organization": Organization }`
- `401` when not logged in. The client treats this as "logged out", not as an error.

## Uploads

### POST /uploads (multipart/form-data, auth)
Field `file`: jpeg, png or webp, max 2 MB.
- `201 { "url": "/uploads/abc123.jpg" }`

The server serves uploaded files at `GET /uploads/<name>` (outside `/api`).

## Dashboard

### GET /dashboard
```json
{
  "stats": { "totalEvents": 4, "activeEvents": 2, "totalRegistrations": 130 },
  "upcomingEvents": [EventSummary],
  "pastEvents": [EventSummary],
  "recentRegistrations": [{ "id", "code", "fullName", "email", "createdAt", "event": { "id", "name" }, "ticketCategory": { "name" } }]
}
```
- `activeEvents`: status `published` and `endsAt` in the future.
- `upcomingEvents`: `endsAt` in the future, soonest first, max 5. `pastEvents`: most recent first, max 5.
- `recentRegistrations`: across all the org's events, newest first, max 8.

## Events

### GET /events?status=draft|published|closed|cancelled
`status` optional. `200 { "events": [EventSummary] }`, newest `startsAt` first.

### POST /events
Body (all required unless noted):
```json
{
  "name", "description", "category", "mode": "online|offline",
  "venue": "string|null (required when offline)", "onlineUrl": "url|null (required when online)",
  "startsAt", "endsAt", "registrationOpensAt", "registrationClosesAt",
  "maxRegistrations": 1,
  "organizerName", "contactEmail", "contactPhone",
  "logoUrl": "string|null", "bannerUrl": "string|null", "galleryUrls": ["string"], "promoVideoUrl": "url|null"
}
```
Rules: `endsAt > startsAt`, `registrationClosesAt > registrationOpensAt`, `registrationClosesAt <= endsAt`.
Server sets `slug` (decision 7), `status: draft`, default `landingPage`.
- `201 { "event": Event }`

### GET /events/:eventId
- `200 { "event": Event }`

### PATCH /events/:eventId
Same body as POST. All fields are sent.
- `200 { "event": Event }`. The slug does not change on rename (published links must keep working).

### DELETE /events/:eventId
- `204`
- `409 { "error": "This event has registrations. Cancel it instead." }`

### PATCH /events/:eventId/status
`{ "status": "draft|published|closed|cancelled" }`
Allowed changes:

| from | to |
|---|---|
| draft | published |
| published | draft, closed, cancelled |
| closed | published, draft, cancelled |
| cancelled | (none) |

Publishing requires at least one ticket category, else `409 { "error": "Add at least one ticket category before publishing" }`.
- `200 { "event": Event }`

### PUT /events/:eventId/landing-page
`{ "landingPage": LandingPage }` (whole document replaced)
- `200 { "landingPage": LandingPage }`

### GET /events/:eventId/stats
```json
{
  "totalRegistrations": 42, "maxRegistrations": 500, "seatsRemaining": 458,
  "byTicketCategory": [{ "id", "name", "quantity", "registeredCount" }]
}
```

## Ticket categories

### GET /events/:eventId/ticket-categories
`200 { "ticketCategories": [TicketCategory] }` in creation order.

### POST /events/:eventId/ticket-categories
`{ "name", "quantity" }` (quantity integer >= 1)
- `201 { "ticketCategory": TicketCategory }`
- `409` duplicate name in this event.

### PATCH /events/:eventId/ticket-categories/:ticketCategoryId
`{ "name", "quantity" }`
- `200 { "ticketCategory": TicketCategory }`
- `409 { "error": "Student Pass already has 12 registrations; quantity cannot be lower" }`

### DELETE /events/:eventId/ticket-categories/:ticketCategoryId
- `204`
- `409` when it has registrations.

## Form fields

### GET /events/:eventId/form-fields
`200 { "formFields": [FormField] }`, non-archived only, ordered by `position`.

### PUT /events/:eventId/form-fields
Saves the whole form in one transaction:
```json
{ "formFields": [{ "id": "existing id, omitted for new fields", "label", "type", "required", "options": [] }] }
```
- Array order becomes `position`.
- Existing ids are updated, items without id are created.
- Fields missing from the array are deleted, or archived if they already have answers (decision 4).
- An id that is not a field of this event is `400`.
- `200 { "formFields": [FormField] }`

## Participants (organizer)

### GET /events/:eventId/registrations
Query: `search` (name, email or phone, case-insensitive contains), `ticketCategoryId`, `from`, `to` (`YYYY-MM-DD`, Asia/Kolkata days, inclusive), `page` (default 1), `pageSize` (default 20, max 100).
```json
{ "registrations": [Registration], "total": 42, "page": 1, "pageSize": 20 }
```
Newest first.

### GET /events/:eventId/registrations/:registrationId
```json
{
  "registration": {
    "id", "code", "fullName", "email", "phone", "createdAt",
    "ticketCategory": { "id", "name" },
    "answers": [{ "fieldId", "label", "type", "value" }]
  }
}
```
`answers` is resolved server-side from `form_fields`, including archived fields, so old answers keep their labels. `value` is a string, number or string array.

### GET /events/:eventId/registrations/export.csv
Same filters as the list, no paging. `text/csv` with `Content-Disposition: attachment; filename="<slug>-participants.csv"`.
Columns: Registration ID, Full name, Email, Phone, Ticket, Registered at (Asia/Kolkata), then one column per form field (archived included).

## Public (no auth)

### GET /public/events/:slug
Returns events with any status except `draft`; `draft` is `404`.
```json
{
  "event": { "...Event without orgId, registeredCount, createdAt, updatedAt" },
  "ticketCategories": [{ "id", "name", "seatsRemaining" }],
  "formFields": [FormField],
  "registrationState": "open"
}
```
- `seatsRemaining` per category = min(category quantity - registered, event max - event registered).
- `registrationState`: first match wins: `cancelled` (status), `closed` (status), `not_started` (before opensAt), `ended` (after closesAt), `sold_out` (no seats anywhere), else `open`.

### POST /public/events/:slug/registrations
```json
{ "ticketCategoryId", "fullName", "email", "phone", "answers": { "<formFieldId>": "value" } }
```
Validate with `buildRegistrationSchema(formFields)` from `shared/` (decision 10). Re-check `registrationState` and claim seats atomically (decision 6).
- `201`
```json
{
  "registration": {
    "code", "fullName", "email", "createdAt",
    "ticketCategory": { "name" },
    "event": { "name", "slug", "startsAt", "endsAt", "mode", "venue", "onlineUrl" }
  }
}
```
- `409 { "error": "Student Pass is sold out" }`, `409 { "error": "This email is already registered for this event" }`, `409 { "error": "Registrations are closed" }`.
- Confirmation email is sent after commit; failure is logged, not returned (decision 12).
