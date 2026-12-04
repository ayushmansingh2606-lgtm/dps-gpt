# Product & Engineering Roadmap

**Status:** Proposed (not institutionally approved; no calendar dates committed) · **Updated:** 2026-12-04

This roadmap reconciles the repository delivery milestones with the expanded governance plan. Each milestone is gated by explicit validation evidence and human approval—**do not infer calendar dates, team capacity, or institutional approval**.

## Milestone Overview (M0 – M8)

| Milestone | Scope & Deliverables | Dependencies | Validation Gate | Approval Status |
|---|---|---|---|---|
| **M0 — Discovery & Governance Foundation** | Canonical PRD, TRD, Role Matrix, Security/Privacy baseline, Context Map, Agent Operating Contract, and stakeholder/IP discovery. | None | Documentation & link checks pass; zero secrets or real PII in repo. | **In Progress** (PR #1 + Docs v2); Institutional sign-off **Blocked** |
| **M1 — Public / Synthetic Chat Prototype** | Chat-first UI, fictional role simulation, synthetic daily briefing, public-topic routing, local staff notice/feedback demo. | M0 doc baseline | Deterministic retrieval & role-scope unit/browser checks pass on synthetic fixtures. | **Prototype Built** (PR #2 Draft); Not approved for production |
| **M2 — Identity, Authorization & Notice Desk** | Server-side auth, RBAC (`viewer`/`editor`/`publisher`), revision-checked notice lifecycle, public vs staff Q&A isolation. | M0 security rules; Supabase/DB schema | Positive & negative auth/RLS tests pass; same-origin & cookie protections verified. | **Staging Built** (PR #3 Draft); School auth/ownership **Pending** |
| **M3 — Grounded Chat & Public Knowledge Pilot** | Sanctioned public school notices and calendar retrieval, strict citation validation, abstention controls, and AI evaluation suite. | M2 + written public-source permission | [AI_EVALS.md](../operations/AI_EVALS.md) grounding, citation, freshness, and injection thresholds pass. | **Proposed** (Blocked on school approval) |
| **M4 — Authenticated Daily Briefings** | Verified student/guardian/teacher relationships, per-resource authorization, `Asia/Kolkata` schedule/deadline briefings. | M2 + M3 + DPIA & identity provider approval | Zero cross-student/guardian/campus leakage in negative test suite. | **Proposed** (Blocked on DPIA & SSO) |
| **M5 — Approved ERP / Edunext Integrations** | Vendor-supported, read-only connectors for confirmed modules (e.g., circulars/calendar), sync provenance, stale-feed handling. | M4 + written Edunext/school API approval | Sync reconciliation, withdrawn-notice, and outage-fallback tests pass. | **Blocked** (No vendor/school authorization) |
| **M6 — Controlled Write Actions** | Scoped, user-confirmed actions (e.g., acknowledgments, permitted submissions) with idempotency and audit trails. | M4 + M5 + action scope approval | Confirmation preview, idempotency, and privilege-escalation denial tests pass. | **Proposed** |
| **M7 — Security Pilot & Readiness** | Independent security review, penetration/IDOR testing, accessibility audit (EN/HI), cost benchmarking, and incident drill. | M3–M6 complete for pilot scope | Zero critical/high security findings; [RUNBOOK.md](../operations/RUNBOOK.md) & [COST_MODEL.md](../operations/COST_MODEL.md) signed. | **Proposed** |
| **M8 — Wider Rollout** | Phased campus rollout, monitoring/alerting, human support escalation, and rollback readiness. | M7 formal sign-off | All release gates in [TEST_STRATEGY.md](../operations/TEST_STRATEGY.md) and [SECURITY_PRIVACY.md](../security/SECURITY_PRIVACY.md) approved. | **Proposed** |

## Unresolved Institutional Approvals (Blockers)

1. Named school/campus sponsor and legal/IP owner (see [LICENSE_NOTE.md](../../LICENSE_NOTE.md)).
2. Permission to use official DPS Varanasi branding, logos, and internal/public documents.
3. Data protection impact assessment (DPIA), child-safety review, and guardian consent/legal basis.
4. Identity provider (SSO) selection and authoritative ERP/Edunext integration scope.
5. Hosting, data residency, LLM provider terms (zero training on school data), and approved budget.

See [DELIVERY_PLAN.md](../operations/DELIVERY_PLAN.md) for operational execution rules and [PROJECT_STATE.md](../PROJECT_STATE.md) for current verified progress.
