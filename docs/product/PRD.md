# Product Requirements Document — Draft

**Status: Proposed.** Requirements need school stakeholder approval. Use requirement IDs when creating issues and PRs.

## Functional requirements
- **PRD-001 | Role identification:** authenticated identity and approved role/tenant mapping; deny access on ambiguity.
- **PRD-002 | Chat foundation:** accessible conversational UI, history and safe fallback to human assistance.
- **PRD-003 | Daily briefing:** “What's new for me today?” returns authorized notices, schedule and deadlines with citations/freshness.
- **PRD-004 | Student experience:** personal timetable, authorized assignments and exam reminders; no other student's data.
- **PRD-005 | Guardian experience:** only explicitly linked child records with verified relationship and consent/legal basis.
- **PRD-006 | Teacher experience:** assigned class schedules, approved duties, submission summaries and notices.
- **PRD-007 | Leadership experience:** aggregated authorized dashboards with suppression of unnecessarily identifying data.
- **PRD-008 | Staff/visitor experience:** scoped tasks and public announcements; public users see no personal records.
- **PRD-009 | Search/RAG:** answer only from eligible documents; show title, timestamp and source; abstain when missing.
- **PRD-010 | Language/accessibility:** mobile-first, keyboard accessible, usable in English and Hindi where validated.
- **PRD-011 | Audit:** capture provenance and authorized sensitive-action audit trails; retention policy TBD.
- **PRD-012 | Actions:** all write actions gated behind scoped permission, explicit confirmation and idempotency.

## Non-functional requirements
- **NFR-001:** enforce tenant/role/object authorization on server for every retrieval/action.
- **NFR-002:** prevent cross-student, cross-guardian and cross-campus leakage.
- **NFR-003:** record data freshness, handle source outages and avoid fabricating dates/marks.
- **NFR-004:** secure secrets, encrypt sensitive data, minimize retention.
- **NFR-005:** define latency, cost, availability and evaluation SLOs before pilot; do not invent targets.

## MVP gate
Use synthetic/public sources only until school, IP/privacy and integration approvals are documented. Every accepted requirement needs an owner, scenario, acceptance test and release gate.