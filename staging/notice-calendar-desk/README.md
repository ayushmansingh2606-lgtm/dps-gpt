# DPS Varanasi Notice & Calendar Desk

A separate, restricted staging application. All seeded notices are fictional. Do not import
real school notices, identity records, credentials, or student or guardian details. The
existing public demo is a separate deployment and is unchanged.

## Workflow

- A viewer can see published staff and public items; an editor can draft; only a publisher
  can publish, correct a live notice by approving a revision, or retire a notice.
- A correction stays a draft until published. The previous revision remains visible in the
  meantime. The database checks revision numbers before writes and records each change.
- Family Q&A reads public published notices only, even when tested by a signed-in staff
  member. Answers use the requested effective date in India time and link to the published
  notice or a verified DPS Varanasi source. An unsigned user cannot see staff-only notices.
- The dashboard is not a student information system. The first scope is holidays, timing
  changes, admissions notices, and general circulars.

## Running staging

Use npm ci under Node 24, then npm test and npm run build. A designated staging administrator
applies pending migrations in numeric order through the Supabase migration mechanism,
configures the two values in .env.example on the server only, and provisions
separate test users via Supabase Auth. Map test-user UUIDs to viewer, editor, and publisher
in the private membership table. No school account is automatically made an admin. Never
grant blanket write access or use a service-role key in the client. Keep Vercel Deployment
Protection enabled and use only a protected staging URL.

tests/database.sql exercises database permissions and revision flows. tests/lookup.sql checks
date-scoped results and citations beyond the dashboard limit. Both roll back and simulate
database caller identities, so a successful result is not a real
school account sign-in test. The browser form should separately be tested with assigned
staging accounts and on a phone.

## Edunext: keep one source of truth

Edunext's parent guide documents circulars and annual calendar:
https://edunexttechnologies.com/portal-help.php

The school must confirm which Edunext modules and feeds are authoritative locally. Use only
school-approved, vendor-supported read access to published notices and calendar fields if
available. If no supported read interface exists, validate a vendor-approved export and
preview differences for approval. Do not scrape the authenticated portal, share credentials,
or duplicate day-to-day publishing into two systems. If a supported connection is added,
Edunext remains the source of truth; the DPS panel reviews imports, public visibility and
exceptions, and must not overwrite Edunext. Store a stable source ID and version, log
sync time, and test corrections, withdrawn records, access boundaries and stale feeds
before enabling the connection. Nothing in this branch connects to Edunext.
