# Technology Stack

**Status:** Proposed / Partially Prototyped (no production stack formally approved) · **Updated:** 2026-12-04

This document records the technology choices currently used in draft prototypes/staging alongside candidate production options. **Prototype usage does not constitute production approval.**

## 1. Current Prototype & Staging Usage (Observed in Draft PRs)

| Layer | PR #2 (`prototype/public-school-demo`) | PR #3 (`staging/notice-calendar-desk`) | Status |
|---|---|---|---|
| **Frontend** | Vanilla HTML/CSS/JS static bundle (`prototype/public-demo/dist/`) | Next.js `16.5.0`, React `19.2.7`, static/public HTML/CSS/JS (`pages/api/desk.js` + `public/`) | Draft prototype / staging |
| **Backend / API** | None (browser-local state only) | Next.js API routes (`pages/api/desk.js`), Node `24` | Draft staging |
| **Database & Auth** | None (client-side JSON) | Supabase PostgreSQL (`dps_notice` schema, RLS, `SECURITY DEFINER` RPCs) + Supabase Auth | Draft staging |
| **Testing** | Node `.cjs` test scripts + browser smoke | `node --test tests/*.test.mjs`, SQL transaction test (`tests/database.sql`), Python mobile check | Draft staging |
| **Hosting** | Static demo site | Protected Vercel staging (with Deployment Protection) | Draft staging |

## 2. Candidate Production Stack (Unapproved)

| Component | Candidate | Alternatives | Rationale | Key Risks & Open Questions | Cost & Decision Status |
|---|---|---|---|---|---|
| **Web / App Framework** | Next.js (React, TypeScript) | Remix, Astro + API | Matches PR #3 staging; SSR + API routes + strong ecosystem | App Router vs Pages Router consistency; bundle size on low-bandwidth mobile | **Candidate** (ADR needed) |
| **UI & Styling** | Tailwind CSS + accessible primitives (e.g., shadcn/ui / Radix) | Custom CSS modules | Rapid accessible component development (keyboard/ARIA) | Avoiding heavy client JS on budget phones | **Candidate** |
| **Database & Vector Search** | PostgreSQL + `pgvector` (Supabase or managed Postgres) | Managed Postgres + dedicated vector DB (Qdrant/Pinecone) | Single relational + vector store; strong RLS for tenant/role isolation | RLS performance at scale; India data residency requirements | **Candidate** (Residency TBD) |
| **Authentication / SSO** | Supabase Auth / OIDC / School SSO | Auth0, Clerk, custom OIDC | Supports email/OTP/OIDC; integrates with Postgres RLS `auth.uid()` | Must bind to verified school identity & guardian-child records | **Candidate** (School IdP TBD) |
| **LLM & AI Orchestration** | Model-agnostic server adapter (e.g., AI SDK) with zero-retention provider terms | Direct OpenAI / Anthropic / Google Gemini APIs | Avoids vendor lock-in; allows deterministic fallback for notices | Data residency, minor-data processing terms, token cost spikes | **Candidate** (Legal/DPIA blocked) |
| **Testing & CI** | Node test runner / Vitest, Playwright, GitHub Actions | Jest, Cypress | Fast unit/integration + real browser & mobile viewport checks | Maintaining synthetic-only test fixtures in public CI | **Candidate** (`docs-check.yml` active in PR #1) |
| **Observability** | Structured redacted logging + privacy-preserving APM | OpenTelemetry + self-hosted/managed sink | Required for latency/freshness/outage monitoring without PII leaks | Accidental logging of student names, prompts, or tokens | **Candidate** |

## 3. Decision Rules

Before locking any production technology:
1. Verify institutional hosting, budget, and India data-residency requirements.
2. Confirm vendor data-processing agreements (DPAs) and zero-training guarantees for minor/student data.
3. Record the formal choice in `docs/decisions/` via an ADR (see [DECISION_LOG.md](../decisions/DECISION_LOG.md)).
