# Product Requirements Document (PRD)

**Status:** Proposed (not institutionally approved) · **Updated:** 2026-12-04

This document defines the proposed product requirements for **DPS GPT**, a role-aware conversational assistant for school communities. Use requirement IDs (`PRD-xxx`, `NFR-xxx`) when creating GitHub issues, pull requests, and traceability links in [CONTEXT_MAP.md](../CONTEXT_MAP.md).

> [!IMPORTANT]
> No requirement in this document is institutionally approved or live in production. See [PROJECT_STATE.md](../PROJECT_STATE.md) for verified implementation status across branches and PRs.

## 1. Product Goal and North-Star Interaction

- **Core question:** *"What's new for me today?"* — delivering a concise, source-backed, permission-scoped daily briefing and follow-up Q&A.
- **Vision reference:** See [VISION.md](VISION.md) and [DAILY_BRIEFING.md](DAILY_BRIEFING.md).

## 2. Target Personas

| Persona | Primary Need | Data Sensitivity | Current Prototype Coverage |
|---|---|---|---|
| **Student** | Personal timetable, homework, exam reminders, school notices | Confidential (own records only) | Synthetic demo only (PR #2) |
| **Guardian / Parent** | Linked child attendance, teacher notices, fee/calendar reminders | Confidential (verified linked children only) | Synthetic demo only (PR #2) |
| **Teacher** | Assigned class schedules, substitution duties, staff circulars | Internal / Confidential | Synthetic demo only (PR #2) |
| **Principal / Leadership** | Aggregated attendance, operational alerts, approval queues | Internal / Restricted (no gratuitous PII) | Synthetic demo only (PR #2) |
| **Admin / Staff** | Scoped departmental tasks, notice publishing & calendar desk | Internal / Public | Synthetic demo (PR #2) + Staging Notice Desk (PR #3) |
| **HR / Accounts / Transport** | Scoped operational queues, fee/route schedules | Confidential / Internal | Proposed only |
| **Visitor / Alumni** | Public admissions info, school hours, public circulars, events | Public | Synthetic/public demo (PR #2) + Public Q&A mode (PR #3) |

## 3. Functional Requirements

| ID | Title | Description & Acceptance Criteria | Priority | Status |
|---|---|---|---|---|
| **PRD-001** | Role & Identity Verification | Authenticate users via approved identity provider; map verified subject to campus/tenant and approved role(s); fail closed (deny) on missing or ambiguous claims. | P0 | Proposed (Staging auth prototype in PR #3 for notice desk staff only) |
| **PRD-002** | Chat Foundation | Accessible conversational UI with session history, clear AI disclosure, and safe fallback to human school assistance. | P0 | Prototype (PR #2 synthetic browser chat) |
| **PRD-003** | Daily Briefing | *"What's new for me today?"* returns authorized notices, schedule items, and deadlines grouped by type, each with source attribution and freshness timestamp. | P0 | Prototype (PR #2 synthetic); Public notice Q&A in Staging (PR #3) |
| **PRD-004** | Student Experience | Show personal timetable, assigned coursework, and exam reminders. Strictly deny access to any other student's records. | P0 | Prototype (PR #2 synthetic only) |
| **PRD-005** | Guardian Experience | Show records only for explicitly linked children with verified relationship and legal/consent basis. Deny unlinked or expired relationships. | P0 | Prototype (PR #2 synthetic only) |
| **PRD-006** | Teacher Experience | Show assigned class schedules, approved duties, submission summaries, and staff notices. Deny unassigned classes and peer HR records. | P1 | Prototype (PR #2 synthetic only) |
| **PRD-007** | Leadership Experience | Provide aggregated, authorized operational dashboards and alerts while suppressing unnecessary student-level PII. | P1 | Prototype (PR #2 synthetic only) |
| **PRD-008** | Staff, Visitor & Notice Desk | Public users see only public announcements/admissions/hours and zero personal records. Authorized staff can draft, publish, correct, and retire notices with revision history. | P0 | Prototype (PR #2) + Staging Notice Desk (PR #3) |
| **PRD-009** | Grounded Search & RAG | Retrieve and synthesize answers exclusively from permission-eligible documents; display title, source link/system, and `source_updated_at`; abstain (*"I cannot verify this"*) when evidence is missing. | P0 | Prototype (PR #2 deterministic) + Staging deterministic Q&A (PR #3); LLM RAG Proposed |
| **PRD-010** | Language & Accessibility | Mobile-first, keyboard-navigable, screen-reader-labeled UI supporting English and Hindi (where validated), usable on low-bandwidth connections. | P0 | Prototype (PR #2 partial EN/HI/Hinglish); Audit pending |
| **PRD-011** | Provenance & Audit Trail | Capture immutable audit logs for notice publishing, sensitive reads, and write actions without logging unnecessary personal content. Retention policy TBD. | P0 | Staging DB event log for notice desk (PR #3); full audit Proposed |
| **PRD-012** | Controlled Write Actions | Any state-changing action (messages, fee actions, approvals, record edits) requires explicit scope, user confirmation preview, idempotency key, and audit record. | P1 | Proposed (Notice Desk write RPC in PR #3; external actions Blocked) |

## 4. Non-Functional Requirements

- **NFR-001 (Server-Side Authorization):** Enforce tenant/campus, role, guardian linkage, and object-level permissions server-side on every retrieval and tool call. Prompts are never a security boundary.
- **NFR-002 (Isolation & Child Safety):** Prevent cross-student, cross-guardian, and cross-campus data leakage. Enforce age-appropriate UX and human safeguarding escalation.
- **NFR-003 (Freshness & Honesty):** Track `source_updated_at` and `fetched_at`; surface stale-source warnings; never fabricate dates, marks, or official policies.
- **NFR-004 (Data Minimization & Secrets):** Encrypt in transit and at rest, minimize retention, prohibit real school data in public repos/LLM training, and rotate all secrets.
- **NFR-005 (Measured SLOs):** Define latency, availability, evaluation, and cost targets before pilot based on measured staging telemetry; do not invent unverified SLAs.

## 5. Explicit Exclusions (MVP)

- No scraping of authenticated Edunext or third-party school portals.
- No live student attendance, grades, disciplinary, counseling, or financial data until written institutional, legal, and DPIA approvals are signed.
- No autonomous outbound WhatsApp/SMS/email broadcasts or payment execution without explicit human-approved workflow and confirmation.
- No official school branding or production deployment claims without written IP/brand authorization (see [LICENSE_NOTE.md](../../LICENSE_NOTE.md)).

## 6. MVP Gate

Use synthetic or verified public sources only until school sponsorship, IP/brand rights, privacy/DPIA sign-off, and integration contracts are documented. Every accepted requirement must trace to a role, data classification, authorization boundary, test case (including negative denial tests), and release gate in [CONTEXT_MAP.md](../CONTEXT_MAP.md).
