# Canonical Project State

**Reviewed:** 2026-12-04 · **Phase:** Documentation & Agent Foundation Consolidation (M0) · **Status:** Not institutionally approved.

## 1. Verified Repository & PR State

| Workstream | Branch | PR | Status | Scope & Notes |
|---|---|---|---|---|
| **Mainline** | `main` (`d01b238`) | — | Clean | Initial repository commit (`README.md`, `.gitignore`). |
| **Documentation Baseline** | `docs/product-foundation` (`ea7e001`) | PR #1 (Draft) | Open | Initial governance, PRD, architecture, security, and CI `docs-check.yml`. |
| **Public School Demo** | `prototype/public-school-demo` (`f4b8ad2`) | PR #2 (Draft) | Open | Fictional-data static browser prototype (`prototype/public-demo/`). Uses client-side role selector (not auth). |
| **Notice & Calendar Desk** | `staging/notice-calendar-desk` (`534ee3e`) | PR #3 (Draft) | Open | Protected Next.js + Supabase staging app (`staging/notice-calendar-desk/`) with fictional notices and `dps_notice` RLS/RPCs. |
| **Foundation v2 (This Work)** | `docs/agent-foundation-v2` | Draft PR targeting `docs/product-foundation` | In Progress | Consolidated canonical docs, `CONTEXT_MAP.md`, `AGENT_EXECUTION_POLICY.md`, CLI adapters, and 10 consolidated skills. |

> [!NOTE]
> Per multi-agent ownership rules, PR #2 and PR #3 were inspected **read-only** for traceability mapping in [CONTEXT_MAP.md](CONTEXT_MAP.md). Their application test suites were not modified or independently executed in this documentation task.

## 2. Status by Capability

| Area | Current State | Evidence / Location | Next Gate |
|---|---|---|---|
| **Product & Governance Docs** | **Drafted (v2)** | `docs/product/*`, `docs/architecture/*`, `docs/operations/*` | Human review of PR #1 and Foundation v2 |
| **Agent Instructions & Skills** | **Drafted (v2)** | `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.agents/skills/*`, `.claude/agents/*` | Human review & CLI discovery check |
| **Public / Synthetic Chat UI** | **Prototype Built** | PR #2 (`prototype/public-demo/dist/`) | Codex/Neon validation; not production-approved |
| **Notice & Calendar Desk** | **Staging Built** | PR #3 (`staging/notice-calendar-desk/`) | Codex staging validation + Supabase Auth test users |
| **Authenticated Identity & SSO** | **Proposed / Blocked** | `PRD-001`, `TRD.md` | School IdP selection & DPIA approval |
| **LLM RAG & Citations** | **Proposed** | `PRD-009`, `AI_EVALS.md` | Synthetic evaluation suite + provider DPA |
| **Edunext / ERP Integration** | **Blocked** | `TRD.md`, `SECURITY_PRIVACY.md` | Written school & vendor API authorization |
| **Production Deployment** | **Blocked** | `ROADMAP.md`, `RUNBOOK.md` | Institutional sponsor, IP/brand rights, DPIA, security audit |

## 3. Open Blockers & Required Human Decisions

1. Confirm institutional sponsor, campus scope, and IP/brand permissions ([LICENSE_NOTE.md](../LICENSE_NOTE.md)).
2. Complete DPIA, child-safety review, and Indian data-protection legal review.
3. Confirm identity provider (SSO) and authoritative Edunext/ERP modules.
4. Approve hosting, data residency, zero-training LLM terms, and [COST_MODEL.md](operations/COST_MODEL.md) budget.

## 4. Evidence Rules

Only mark a feature **IMPLEMENTED** with commit + code; **TESTED** with executed command logs; **DEPLOYED** with live environment verification. Proposed, prototype, staging, and approved are distinct states.
