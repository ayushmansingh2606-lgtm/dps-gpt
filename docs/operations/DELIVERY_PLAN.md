# Delivery Plan

**Status:** Proposed (reconciled with [ROADMAP.md](../product/ROADMAP.md)) · **Updated:** 2026-12-04

This document defines how the milestones in [ROADMAP.md](../product/ROADMAP.md) are executed and gated. Do not infer delivery dates or team capacity.

## Milestone Execution & Gates

- **M0 — Discovery & Governance Foundation:** Establish public-safe docs-as-code, agent governance, and traceability before application scaling. **Current blocker:** institutional sponsor, IP/brand rights, and DPIA owner not yet confirmed.
- **M1 — Public / Synthetic Prototype (PR #2):** Validate chat-first UX, role-scoped briefing concept, and public-topic routing using strictly synthetic data.
- **M2 — Identity, Authorization & Notice Desk (PR #3):** Validate server-side RBAC, revision-checked notice workflows, and database RLS on protected staging with synthetic notices.
- **M3 — Grounded Chat & Public Knowledge Pilot:** Enable sanctioned public notice/calendar RAG only after written school approval and passing [AI_EVALS.md](AI_EVALS.md) gates.
- **M4 — Authenticated Daily Briefings:** Enable student/guardian/teacher briefings only after DPIA, SSO, and relationship verification are approved and negative isolation tests pass.
- **M5 — Approved ERP / Edunext Integrations:** Integrate confirmed vendor-supported APIs/exports only after written authorization; never scrape authenticated portals.
- **M6 — Controlled Write Actions:** Add confirmed, idempotent, audited write workflows only for explicitly approved capabilities.
- **M7 — Security Pilot & Readiness:** Complete independent security/accessibility review, cost benchmarking, and incident rehearsal.
- **M8 — Wider Rollout:** Proceed only with named human sign-off, rollback plan, and active support escalation.

## Gate Rules

Every milestone transition requires:
1. Linked GitHub issue(s) with requirement IDs (`PRD-xxx`, `NFR-xxx`).
2. Executed test evidence (positive + negative/denial tests) recorded in the PR.
3. Updated [PROJECT_STATE.md](../PROJECT_STATE.md) and [CHANGELOG.md](CHANGELOG.md).
4. Named human approval for any security, privacy, legal, or production release gate.
