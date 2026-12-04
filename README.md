# DPS GPT — Product & Engineering Foundation

**Status:** Proposal / pre-approval · **Updated:** 2026-12-04

DPS GPT is a proposed conversational interface for school communities, including students, guardians, teachers, staff, school leadership, alumni, and visitors. Its core interaction is: **“What’s new for me today?”** Results must be timely, source-backed, and permitted for the current user.

> Independent proposal and engineering documentation. No claim of school approval, official DPS affiliation, or live production integrations. Do not use actual school records or licensed branding without authorization.

## Canonical Documentation Index

### Governance & Agent Instructions
- [AGENTS.md](AGENTS.md) — Canonical operating contract for all AI agents.
- [CLAUDE.md](CLAUDE.md) / [GEMINI.md](GEMINI.md) — Lightweight CLI compatibility adapters.
- [Multi-Agent Execution Policy](docs/operations/AGENT_EXECUTION_POLICY.md) — Ownership, scheduling, handoffs, and evidence rules.
- [Agent Roles](agents/ROLES.md) — Functional roles and handoff expectations.
- [Project State](docs/PROJECT_STATE.md) — Verified progress, PRs (#1, #2, #3), blockers, and next steps.
- [Context & Traceability Map](docs/CONTEXT_MAP.md) — End-to-end requirement-to-gate traceability.

### Product & Design
- [Vision](docs/product/VISION.md) — Product north star and principles.
- [Product Requirements (PRD)](docs/product/PRD.md) — Personas, `PRD-001`–`PRD-012`, `NFR-001`–`NFR-005`, exclusions.
- [Roadmap](docs/product/ROADMAP.md) — Milestones `M0`–`M8`, gates, and unresolved approvals.
- [Role & Data Access Matrix](docs/product/ROLE_MATRIX.md) — Proposed entitlements and denial tests.
- [Daily Briefings](docs/product/DAILY_BRIEFING.md) — Product contract for *"What's new for me today?"*.
- [UX Design Standard](docs/product/UX_DESIGN.md) & [Design System](docs/design/DESIGN_SYSTEM.md) — Chat-first UX, accessibility, and components.

### Architecture, Security & Operations
- [Technical Requirements (TRD)](docs/architecture/TRD.md) — Technical controls, Edunext boundaries, staging contracts.
- [System Design](docs/architecture/SYSTEM_DESIGN.md) & [Data Contracts](docs/architecture/DATA_CONTRACTS.md) — Logical architecture and schemas.
- [Tech Stack](docs/architecture/TECH_STACK.md) — Prototype/staging usage vs unapproved production candidates.
- [Security, Privacy & Child Safety](docs/security/SECURITY_PRIVACY.md) — Classification, controls, threat model, release gates.
- [Testing Strategy](docs/operations/TEST_STRATEGY.md) & [AI Evals](docs/operations/AI_EVALS.md) — Verification layers and RAG evaluation gates.
- [Delivery Plan](docs/operations/DELIVERY_PLAN.md), [Runbook](docs/operations/RUNBOOK.md), [Cost Model](docs/operations/COST_MODEL.md), [Changelog](docs/operations/CHANGELOG.md).
- [Decision Log](docs/decisions/DECISION_LOG.md) & [ADR-0001](docs/decisions/ADR-0001-docs-as-code.md).

## Engineering Governance
- GitHub issues → traceable requirement IDs → isolated branches/worktrees → draft PRs → validation → human review → merge.
- Maintain public-safe specifications in GitHub. Keep school-internal material in access-controlled storage and never sync confidential records into this public repo.
- **Proposed**, **approved**, **prototype/staging**, **implemented**, **tested**, and **deployed** are distinct statuses.

## Ownership & Licensing
The relevant school/campus, product sponsor, ownership rights, and licensing have not been established. See [LICENSE_NOTE.md](LICENSE_NOTE.md).
