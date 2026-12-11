# EventDesk - Event Management & Registration Platform

Organizations sign up, create events, build a public landing page and a registration form for each event without writing code, set ticket categories with limited seats, publish a readable public link, and manage participants from a dashboard. All registrations are free.

- Live site: https://eventdeskplatform.netlify.app
- API: https://event-db-726t.onrender.com/api/health
- Demo video: `TODO: link`

## Test credentials

| Account | Email | Password |
|---|---|---|
| Organization | `test@gmail.com` | `12345678` |

There is no admin panel, so there is no admin account.

## Tech stack and why

| Layer | Choice | Why |
|---|---|---|
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4 | Fast dev server, component model fits the section-based page builder, Tailwind keeps styling next to markup. |
| Server state | TanStack Query | Caching, loading and error states for every request without hand-written effects. |
| Forms | react-hook-form + zod | The same zod schema validates on the client and again on the server. |
| Backend | Node 22, Express 5 | Small, well known, and the same language as the client. |
| Database | PostgreSQL + Prisma 6 | See below. |
| Auth | bcrypt (cost 10) + JWT in an httpOnly, Secure, SameSite=Lax cookie | The token is never readable by JavaScript, so an XSS bug cannot steal it. |
| Email | Nodemailer over SMTP | Works with any provider (Ethereal or Mailtrap locally). |
| File storage | Local disk via multer | Simplest option for the time available. The database stores only a URL, so moving to Cloudinary changes upload code, not the schema. |
| Hosting | Netlify (client), Render (server), Neon (database) | All have free tiers. |

### Why PostgreSQL

The data is relational: an organization owns events, an event owns ticket categories, form fields and registrations, and every registration points to one ticket category. Two rules need a real relational database:

- **Seats must never oversell.** A registration runs in one transaction that does `UPDATE ticket_categories SET registered_count = registered_count + 1 WHERE id = $1 AND registered_count < quantity RETURNING id`. If no row comes back, the category is sold out. Two people taking the last seat at the same moment cannot both succeed.
- **Integrity in the database, not only in code.** Unique `(event_id, email)` stops duplicate registrations, a unique slug guarantees one URL per event, and `ON DELETE RESTRICT` stops an event with registrations from being deleted.

The parts that really are documents use JSONB inside Postgres: the landing page (sections of different shapes, always read and saved together) and registration answers (keyed by form field id).

## Run it locally

Requirements: Node 22 (Vite 8 needs 20.19+), PostgreSQL 14+.

```bash
# 1. Install all workspaces (client, server, shared) from the repo root
npm install

# 2. Configure the server
cp server/.env.example server/.env
# Edit server/.env: DATABASE_URL, JWT_SECRET (32+ chars), SMTP_* (free Ethereal account works).
# Set PORT=5000: the Vite dev server proxies /api and /uploads to localhost:5000.

# 3. Create the tables
cd server
npx prisma migrate dev

# 4. Start the API (terminal 1)
npm run dev

# 5. Start the client (terminal 2)
cd client
npm run dev
```

Open http://localhost:5173 and sign up an organization. `client/.env` is not needed locally: the Vite proxy keeps the client and API on one origin, so the auth cookie works without cross-site settings.

Environment variables are documented in `server/.env.example` and `client/.env.example`. The server validates them with zod on startup and exits with a list of anything missing.

## Project structure

```
client/src/
  api/          axios instance + one file per resource
  components/   generic UI (Button, Input, Modal, ...)
  features/     auth, dashboard, events, landing-builder, form-builder, tickets, participants, public-event
  pages/        route-level components
server/src/
  config/       env parsing
  middleware/   requireOrg, loadOwnedEvent, validate, upload, errorHandler
  modules/      <name>.routes / controller / service / schema per resource
  lib/          prisma, mailer, slug, registrationCode, AppError, asyncHandler
server/prisma/  schema.prisma, migrations
shared/         buildRegistrationSchema, section and field types (used by client and server)
docs/           API.md (API contract), DECISIONS.md (design decisions)
```

Controllers handle only the request and response. Business rules live in services.

## Database schema

```mermaid
erDiagram
  organizations ||--o{ events : owns
  events ||--o{ ticket_categories : has
  events ||--o{ form_fields : has
  events ||--o{ registrations : receives
  ticket_categories ||--o{ registrations : "booked as"

  organizations {
    text id PK
    text email UK
    text name
    text phone
    text password_hash
    text logo_url
    text description
  }
  events {
    text id PK
    text org_id FK
    text slug UK
    text name
    enum status "draft | published | closed | cancelled"
    enum mode "online | offline"
    timestamptz starts_at
    timestamptz ends_at
    jsonb landing_page
    int max_registrations
    int registered_count
    timestamptz registration_opens_at
    timestamptz registration_closes_at
    text_array gallery_urls
  }
  ticket_categories {
    text id PK
    text event_id FK
    text name "unique per event"
    int quantity
    int registered_count
  }
  form_fields {
    text id PK
    text event_id FK
    text label
    enum type
    bool required
    text_array options
    int position
    timestamptz archived_at
  }
  registrations {
    text id PK
    text code UK
    text event_id FK
    text ticket_category_id FK
    text full_name
    text email "unique per event"
    text phone
    jsonb answers "keyed by form_fields.id"
  }
```

The full schema is in `server/prisma/schema.prisma`, and each design choice is explained in `docs/DECISIONS.md`.

- **Form fields are rows, not JSON**, because registration answers and CSV columns refer to field ids. A field that already has answers is archived instead of deleted, so old answers keep their label.
- **Seats remaining** = `quantity - registered_count`, computed, never stored.
- All times are stored as `timestamptz` (UTC) and shown in Asia/Kolkata.

## Features

### Completed (Core 1-9)
1. **Auth**: sign-up with logo, login, logout. Every organizer query filters by the organization id from the JWT. `/events/:eventId/*` routes return 404 for another organization's event, so ids of other organizations are not revealed.
2. **Dashboard**: total, active and registration counts, upcoming and past events, recent registrations, create-event action.
3. **Event creation**: step-by-step form with all basic details, banner and logo upload.
4. **Landing page builder**: Header, About, Schedule, Speakers, Sponsors, Venue, FAQs and Contact sections; add, remove, show/hide and reorder (up/down); colors and fonts; live preview. The same `EventPage` component renders the preview and the public page.
5. **Form builder**: short text, long text, email, phone, number, dropdown, radio, checkbox and date fields; required or optional; custom options. One function in `shared/` builds the validation for both the client and the server.
6. **Ticket categories**: multiple categories with quantities, an event-wide limit, a registration window, remaining seats on the public page, and automatic stop when sold out or the window ends.
7. **Publishing**: readable slug URLs (`/event/techfest-2027`, with `-2`, `-3` on clashes); publish, unpublish, close registrations, cancel.
8. **Registration**: every answer saved, a code like `REG-7KQ9MZ3P`, a confirmation page and a confirmation email.
9. **Event management**: per-event stats, participant list and detail view, search by name, email or phone, filter by ticket category and date, CSV export, edit, delete (only with no registrations; otherwise cancel).

### Bonus completed
- Two landing page templates: Classic and Minimal.
- Multiple event images (gallery) and a promotional video link.

### Skipped
- Admin panel (module 10).
- Downloadable ticket with QR code.
- Drag-and-drop section ordering (up/down buttons instead).
- Registrations-over-time chart.
- File-upload form field and custom validation rules (min/max).
- Automated tests.

## Known issues

- **Uploaded images are lost on redeploy.** Render's free tier has no persistent disk, and uploads are stored locally. Fix: move uploads to Cloudinary (schema stays the same).
- **Slow first request.** The free Render server sleeps after about 15 minutes idle, so the first request can take up to a minute.
- **Confirmation email can fail silently.** It is sent after the registration is saved, and a failure is only logged, so the registration still succeeds. Some free hosts block SMTP ports.
- **No seed script.** Create an organization through the sign-up page.

## Assumptions

- The organization is the login account. The sign-up form is per organization and the brief never mentions team members, so there is no separate users table.
- Name, email and phone are always asked on the registration form and are stored as columns. Organizers add their own questions on top.
- One participant can register once per event (one email per event).
- The registration window is per event, shared by all ticket categories.
- "Sold out" and "registration window ended" are checked on every registration instead of being stored as statuses, so nothing has to update them on a timer.
- Event statuses: `draft` (not public), `published` (open), `closed` (page visible, registrations refused), `cancelled` (page visible with a notice). Draft pages are visible only to the organizer, through the builder preview.
- An event with registrations cannot be deleted, only cancelled, so participant records are never lost.
- Times are entered and shown in Asia/Kolkata.

## Deployment

- **Client**: Netlify, configured in `netlify.toml`. Netlify proxies `/api/*` and `/uploads/*` to the server, so the browser talks to one origin and the SameSite=Lax cookie stays first-party.
- **Server**: Render, configured in `render.yaml`. The build runs `prisma migrate deploy`, so every deploy applies committed migrations. Secrets are entered in the Render dashboard, not in the file.
- **Database**: Neon PostgreSQL, Singapore region (same region as the server).
