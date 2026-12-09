# Event Platform - working notes for Claude Code

Take-home assignment (Addon Shareware). 3 days. In the interview I (Brijesh) have to explain and change every line live.
Optimise for code I can defend, not for feature count. A working Core (modules 1-9) beats half-done bonus work.

## How we work
- I make the design decisions. You implement one small step at a time.
- If something is not covered here or in docs/DECISIONS.md, stop and ask me. Do not pick silently.
- If a change touches more than 2 files, show me a plan first.
- Never run `git commit` or `git push`. I commit myself.
- Never add a dependency without asking. Tell me why it's needed and what the no-dependency option would be.
- Keep diffs small (aim for under 150 lines), then stop so I can read the diff.
- After each step, tell me in 3-5 lines: what changed, why, and one question an interviewer could ask about it.

## Stack
- client/: React 18 + Vite, React Router, TanStack Query, react-hook-form + zod, Tailwind. JavaScript (ESM).
- server/: Node 20, Express, Prisma + PostgreSQL, zod, bcrypt, jsonwebtoken, cookie-parser, multer + Cloudinary, Nodemailer, nanoid.
- shared/: code both sides import (form schema builder, section types).

## Folder structure
```
client/src/
  api/            axios instance + one file per resource
  components/     generic UI only (Button, Input, Modal, EmptyState, Spinner)
  features/       auth, dashboard, events, landing-builder, form-builder, tickets, participants, public-event
  pages/          route-level components, thin
server/src/
  config/env.js   env vars parsed with zod; app crashes on startup if one is missing
  middleware/     requireOrg, loadOwnedEvent, validate, upload, errorHandler
  modules/<name>/ <name>.routes.js, <name>.controller.js, <name>.service.js, <name>.schema.js
  lib/            prisma.js, mailer.js, slug.js, registrationCode.js, AppError.js, asyncHandler.js
  app.js, server.js
server/prisma/    schema.prisma, migrations, seed.js
shared/           buildRegistrationSchema.js, sectionTypes.js
```
Controllers handle req/res only. Business rules live in services. Services never touch `req`.

## Code style (write like me, not like generic generated code)
- Comments explain *why*, never *what*. No JSDoc on every function, no banner comments, no "// Import dependencies".
- No try/catch in every controller. Use `asyncHandler` plus the central `errorHandler`. Throw `new AppError(status, message)`.
- Don't null-check values that zod already validated. Don't guard against things that can't happen.
- Use domain names: event, ticketCategory, registration, formField. Avoid data, item, obj, result, handleData.
- Early returns instead of nested ifs.
- One React component per file. Split a component when it goes past about 150 lines.
- No abstractions "for later": no repository layer, no base classes, no helper with only one caller.
- No emojis in code, logs, UI text or README.
- Don't leave console.log behind.
- User-facing errors are short and specific ("Only 3 seats left in Student Pass"), not "Something went wrong".

## Decisions already made (ask before changing any)
1. Tenancy: every org-owned query filters by `orgId` from the JWT. `/events/:eventId/*` routes go through `loadOwnedEvent`, which looks up `{ id, orgId }` and returns 404 if nothing matches (404, not 403, so we don't reveal which ids exist).
2. Auth: JWT in an httpOnly, Secure cookie with SameSite set; bcrypt cost 10. No tokens in localStorage.
3. Landing page is JSONB in `events.landing_page`: `{ template, theme: { primaryColor, fontFamily }, sections: [{ id, type, visible, data }] }`. Validated with a zod discriminated union on `type`. Why: sections have different shapes, are always read and saved together, and are never queried inside.
4. Form fields are rows in `form_fields`, not JSON, because registrations and CSV columns refer to field ids. A field that already has answers is archived (`archived_at`) instead of deleted.
5. Registration answers are JSONB keyed by field id. Name, email and phone are also copied into columns for search, and there is a unique (event_id, email) constraint.
6. Capacity: `registered_count` counters live on `ticket_categories` and `events`. A registration runs in one transaction that uses `UPDATE ... SET registered_count = registered_count + 1 WHERE id = $1 AND registered_count < quantity RETURNING id`. If no row comes back, it's sold out. Never read-then-write.
7. Slug: slugify(name). If it's taken, append -2, -3 and so on. Unique index.
8. Registration code: nanoid with an alphabet that has no 0/O/1/I, 8 chars, shown as REG-XXXXXXXX.
9. One `<EventPage>` component renders both the builder preview (draft state) and the public page.
10. `buildRegistrationSchema(fields)` in shared/ turns field definitions into a zod schema. The client uses it with zodResolver and the server checks again with the same function.
11. Times are stored as timestamptz (UTC) and shown in Asia/Kolkata.
12. If the confirmation email fails, the registration still succeeds. Log the failure and continue.
13. Public endpoints only return events with status `published`. Organizers preview through the authenticated endpoint.

## Commands
- `cd server && npm run dev` / `npx prisma migrate dev --name <name>` / `npm run seed`
- `cd client && npm run dev`