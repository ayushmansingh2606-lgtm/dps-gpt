# Context & Traceability Map

**Status:** Draft (read-only evidence mapped from PR #1, PR #2, PR #3) · **Updated:** 2026-12-04

This document implements the end-to-end dependency graph connecting:
`Product requirement → User role → Data classification → Authoritative source → Component/API → Authorization boundary → Test case → Deployment gate`

## 1. End-to-End Traceability Matrix (MVP Capabilities)

| Req ID | Capability | User Role(s) | Data Class | Authoritative Source | Component / API (Observed or Proposed) | Authorization Boundary | Test Coverage (Observed / Needed) | Deployment Gate | Responsible Agent |
|---|---|---|---|---|---|---|---|---|---|
| **PRD-001** | Role & Identity Verification | All authenticated roles | CONFIDENTIAL | School SSO / Supabase Auth (PR #3 staging) | **PR #3:** `pages/api/desk.js` (`login`/`logout`), `__Host-dpsdesk` cookie, `dps_notice.members`<br>**PR #2:** Client-side selector (demo only, not auth) | Server-side JWT/session lookup (`auth.uid()`); fail closed (`401`/`403`) on missing membership | **PR #3:** `tests/database.sql` (simulated caller)<br>**Needed:** Real IdP integration & revocation tests | School IdP & DPIA approval | Backend / Codex CLI |
| **PRD-002** | Chat Foundation | All roles | PUBLIC / INTERNAL | Deterministic/LLM response + human fallback | **PR #2:** `prototype/public-demo/dist/conversation.js`, `index.html`<br>**Proposed:** Next.js chat shell | Clear AI disclosure; no unauthenticated private data | **PR #2:** `tests/conversation.cjs`<br>**Needed:** Accessibility & streaming UI tests | UX & WCAG AA review | Frontend / Neon |
| **PRD-003** | **Daily Briefing** (*"What's new for me today?"*) | Student, Guardian, Teacher, Principal, Staff, Visitor | PUBLIC → CONFIDENTIAL | Approved notices, calendar, timetable, assignments (synthetic in PR #2; `dps_notice` in PR #3) | **PR #2:** `dist/notice-desk.js`, `dist/public-info.js`<br>**PR #3:** `lib/answer.mjs`, `POST /api/desk` (`action: 'ask'`)<br>**Proposed:** `GET /me/briefing` | Pre-retrieval filter by `campus_id`, `role`, `audience`, linked child/class, and `Asia/Kolkata` effective dates | **PR #2:** `tests/notice-desk.cjs`, `tests/search.cjs`<br>**PR #3:** `tests/answer.test.mjs`<br>**Needed:** Authenticated multi-role briefing & cross-tenant denial tests | M3/M4 eval + isolation gates | AI/RAG + Backend |
| **PRD-004** | Student Experience | Student | CONFIDENTIAL | Student timetable, homework, exam schedule | **PR #2:** `dist/search.js` (fictional)<br>**Proposed:** Student briefing adapter | `subject_id === auth.uid()` + `role = 'student'`; deny other students | **PR #2:** Fictional role scope checks<br>**Needed:** IDOR & cross-student denial tests | DPIA + M4 gate | Backend / Claude Code |
| **PRD-005** | Guardian Experience | Guardian | CONFIDENTIAL | Verified `guardian_student_links` + child records | **PR #2:** Linked vs unlinked guardian demo<br>**Proposed:** Relationship policy table | Verified active `guardian_student_links` + consent; deny unlinked/expired | **PR #2:** Unlinked guardian fallback check<br>**Needed:** Expired-link & revocation DB tests | Legal/guardian consent gate | Security + Backend |
| **PRD-006** | Teacher Experience | Teacher | INTERNAL / CONFIDENTIAL | Assigned class roster & duties | **PR #2:** Fictional teacher persona<br>**Proposed:** `teacher_class_links` | `teacher_class_links` check; deny unassigned classes & peer HR | **Needed:** Class-scope & HR-denial tests | M4 gate | Backend |
| **PRD-007** | Leadership Experience | Principal / Admin | INTERNAL / RESTRICTED | Aggregated attendance & operational alerts | **PR #2:** Principal aggregate persona<br>**Proposed:** Aggregate materialized views | Aggregate-only projection; suppress individual student PII unless authorized | **PR #2:** Principal no-individual-deadline check<br>**Needed:** Re-identification & scope tests | M4 gate | Data / Backend |
| **PRD-008** | Staff Notice & Calendar Desk + Visitor Q&A | Visitor, Staff (`viewer`/`editor`/`publisher`) | PUBLIC / INTERNAL | `dps_notice.entries` & `dps_notice.versions` (PR #3); official school site | **PR #3:** `public/desk.html`, `pages/api/desk.js`, `dps_notice_list`, `dps_notice_write` | `p_mode = 'public'` forces `m := null`; `draft` requires `editor`/`publisher`; `publish`/`retire` requires `publisher` + revision match | **PR #3:** `tests/database.sql`, `tests/answer.test.mjs`, `tests/staging_mobile.py`<br>**Needed:** Staging E2E auth walkthrough | Staging protection + publisher approval | Codex CLI + Neon |
| **PRD-009** | Grounded Search & RAG | All roles | PUBLIC → CONFIDENTIAL | Eligible documents with `source_updated_at` | **PR #3:** `lib/answer.mjs` (deterministic)<br>**Proposed:** `pgvector` + citation validator | Pre-retrieval RLS filter; untrusted-doc injection isolation; abstention on empty | **PR #3:** `tests/answer.test.mjs`<br>**Needed:** [AI_EVALS.md](operations/AI_EVALS.md) dataset | AI Evals gate (M3) | AI/RAG |
| **PRD-010** | Language & Accessibility | All roles | PUBLIC / INTERNAL | UI strings + localized templates (EN/HI) | **PR #2:** EN/HI/Hinglish follow-ups, `phone-preview.html`<br>**Proposed:** [DESIGN_SYSTEM.md](design/DESIGN_SYSTEM.md) | No hidden/unaccessible error states | **PR #3:** `tests/staging_mobile.py`<br>**Needed:** Screen-reader & Devanagari QA | WCAG AA & mobile QA (M7) | Frontend / Neon |
| **PRD-011** | Provenance & Audit Trail | Admin, Security | INTERNAL | `dps_notice.events` (PR #3); audit sink (Proposed) | **PR #3:** `dps_notice.events` append-only log<br>**Proposed:** Redacted request/action audit | Append-only; no PII/secrets in logs; admin-scoped read | **PR #3:** Event logging in `dps_notice_write`<br>**Needed:** Log redaction & retention check | Security & retention gate | Backend / Security |
| **PRD-012** | Controlled Write Actions | Authenticated roles (scoped) | INTERNAL / CONFIDENTIAL | Confirmed user intent + idempotency store | **PR #3:** Notice Desk write RPC<br>**Proposed:** Action preview & confirmation API | Explicit scope + confirmation preview + idempotency key | **PR #3:** Optimistic revision conflict (`409`)<br>**Needed:** Replay & escalation denial tests | M6 action approval gate | Claude Code / Security |

## 2. Priority Deep-Dive: `PRD-003` Daily Briefing Dependency Chain

```
[Verified Identity (PRD-001)]
        │
        ▼
[Role & Relationship Policy (ROLE_MATRIX.md)] ──► Deny if missing/ambiguous/expired
        │
        ├──► Public Visitor / Unauthenticated ──► [Public Notices & Calendar (PR #3 p_mode='public')]
        │
        └──► Authenticated Role (Student/Guardian/Teacher/Staff)
                ├──► [Public + Staff Notices (PR #3 dps_notice_list('desk'))]
                └──► [Approved ERP / Edunext Connectors (M5 - BLOCKED)]
                        │
                        ▼
             [Freshness & Timezone Check (Asia/Kolkata)] ──► Stale/Outage Warning
                        │
                        ▼
             [Grounded Synthesis & Citation Check (PRD-009)] ──► Abstain if missing
                        │
                        ▼
             [Briefing UI + Source Chips (DESIGN_SYSTEM.md)]
```

### Integration Assumptions & Unresolved Questions
1. **Edunext Authority:** Which exact Edunext modules (circulars, calendar, homework, attendance) will be exposed via vendor-supported read APIs or approved exports? (**Blocked** — never scrape portals.)
2. **Guardian Verification:** How are guardian-to-student links verified and revoked when a student graduates or custody/contact details change?
3. **Freshness SLA:** What is the maximum acceptable staleness window before a daily briefing must warn the user?
4. **PR #2 & PR #3 Validation:** Codex CLI and Neon hold separate assignments to execute and verify PR #2 and PR #3 runtime/browser tests.
