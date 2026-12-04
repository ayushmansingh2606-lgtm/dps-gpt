# Technical Requirements Document (TRD)

**Status:** Proposed (not institutionally approved) · **Updated:** 2026-12-04

This document translates [PRD.md](../product/PRD.md) into concrete technical requirements, system constraints, security boundaries, and integration contracts. For logical architecture and schemas, see [SYSTEM_DESIGN.md](SYSTEM_DESIGN.md) and [DATA_CONTRACTS.md](DATA_CONTRACTS.md).

## 1. Requirement Mapping (PRD → Technical Controls)

| PRD ID | Technical Control Requirement | Enforcement Layer |
|---|---|---|
| **PRD-001** | Verified session/JWT claims (`sub`, `tenant_id`, `roles`) resolved server-side; fail closed on missing membership or expired token. | Auth Middleware + DB RLS |
| **PRD-002, PRD-010** | Responsive web UI with keyboard navigation, semantic landmarks, `aria-live` updates, and deterministic fallback states. | Frontend ([DESIGN_SYSTEM.md](../design/DESIGN_SYSTEM.md)) |
| **PRD-003, PRD-009** | Pre-retrieval permission filtering; deterministic or LLM synthesis restricted to eligible chunks; mandatory `source_updated_at` and citation metadata; abstention on empty/stale results. | Retrieval & Answer Service |
| **PRD-004 – PRD-007** | Row/object-level authorization checking `campus_id`, `role`, and verified `guardian_student_links` / `teacher_class_links` on every query. | Backend Policy + DB RLS |
| **PRD-008, PRD-011** | Revision-checked notice lifecycle (`draft` → `publish` → `retire`) with optimistic concurrency (`head`/`revision`) and append-only `events` table. | Postgres RPC / Audit Log |
| **PRD-012** | Two-step action execution (preview → explicit user confirmation), idempotency keys, and scoped service credentials. | Action Orchestrator |

## 2. Architecture & Security Constraints

1. **Default-Deny Server Enforcement:** Every API route and database RPC must validate identity and scope server-side. Client-side role selectors (such as PR #2's demo switcher) are strictly for synthetic demonstration and never constitute authentication.
2. **Untrusted Retrieval Content:** All ingested notices, PDFs, and external feeds are treated as untrusted input. Strip/ignore embedded instructions; separate system instructions from retrieved context; validate output citations against retrieved IDs.
3. **Environment & Data Isolation:**
   - **Public Demo (PR #2):** Static client-side assets with fictional JSON only; zero backend secrets or real school data.
   - **Staging Notice Desk (PR #3):** Protected Next.js + Supabase staging with private schema (`dps_notice`), `SECURITY DEFINER` RPCs with `set search_path = ''`, `HttpOnly; Secure; SameSite=Strict` cookies (`__Host-dpsdesk`), and synthetic notices only.
   - **Production (Future / Blocked):** Requires dedicated tenant-isolated infrastructure, DPIA approval, and key management.
4. **No Secret Exposure:** Service-role keys, database URLs, and LLM API keys must reside strictly on the server. Client bundles must never receive privileged credentials.

## 3. Reliability, Performance & Freshness

- **Timeout & Fail-Closed Behavior:** Upstream data/auth requests must enforce bounded timeouts (e.g., 8s upstream timeout in PR #3 `pages/api/desk.js`) and return sanitized error messages without leaking stack traces or internal schema details.
- **Timezone Correctness:** All school-day boundaries, notice effective dates (`starts`/`ends`), and daily briefings must evaluate against `Asia/Kolkata` (IST) unless overridden by a verified campus timezone.
- **Freshness & Outage Handling:** Every answer must carry `source_updated_at` and `fetched_at`. When a source connector fails or exceeds its freshness SLA (TBD per source), responses must display a stale/unavailable warning instead of guessing.
- **Performance Targets (TBD):** Latency (p50/p95 for briefing and Q&A), availability, and token budgets are **not yet approved** and must be benchmarked during M2/M3 staging evaluation before setting production SLOs.

## 4. Integration Contracts (Proposed / Blocked)

### 4.1 Edunext Integration Boundary

Edunext is a proposed school ERP/portal source for circulars and annual calendars. **Current status: Blocked pending written school authorization and vendor API confirmation.**

- **Single Source of Truth:** If approved, Edunext remains the authoritative source for its confirmed modules; DPS GPT must not overwrite Edunext records or duplicate day-to-day publishing into conflicting systems.
- **Supported Access Only:** Use only vendor-supported, school-authorized APIs or validated exports. **Never scrape authenticated portals**, share staff/parent portal credentials, or connect to live school systems without written authorization.
- **Sync & Provenance:** Store stable `source_system`, `source_record_id`, revision/hash, and `fetched_at`; test corrections, withdrawn notices, stale feeds, and role boundaries on synthetic fixtures before enabling any live sync.

### 4.2 Existing Staging Contract (PR #3 Reference — Read-Only)

Verified in `staging/notice-calendar-desk` (fictional data only, not production-approved):
- **Schema (`dps_notice`):** `members (uid, role)`, `entries (id, head, draft, published)`, `versions (id, revision, title, body, category, audience, starts, ends, source_url)`, `events (event_id, id, revision, action, actor, at)`.
- **RPCs:** `public.dps_notice_list(p_mode)` (supports `'desk'` and `'public'`; `'public'` forces `m := null` so signed-in staff previewing family Q&A never leak staff-only notices) and `public.dps_notice_write(p jsonb)` (enforces `editor`/`publisher` roles and optimistic revision checks).
- **HTTP API (`POST/GET /api/desk`):** Same-origin check, `12kb` body limit, `Cache-Control: private, no-store, max-age=0`, and clean HTTP status mapping (`401`, `403`, `409`, `429`, `400`, `502`, `503`).

## 5. Pre-Pilot Technical Gates

Before any pilot with real school data:
1. Automated negative test suite passing for cross-tenant, cross-student, unlinked-guardian, expired-session, and prompt-injection cases.
2. Verified CI checks (lint, typecheck, unit/integration tests, dependency & secret scans).
3. Signed security/privacy review per [SECURITY_PRIVACY.md](../security/SECURITY_PRIVACY.md).
4. Approved [COST_MODEL.md](../operations/COST_MODEL.md) and [RUNBOOK.md](../operations/RUNBOOK.md) RTO/RPO targets.
