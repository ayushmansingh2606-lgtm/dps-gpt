# Cost Model & Budget Assumptions

**Status:** Proposed / Unbudgeted (no budget approved) · **Updated:** 2026-12-04

This document tracks expected cost drivers for DPS GPT. **No dollar/INR estimates or monthly budgets are approved yet.** Actual unit costs must be measured during M2/M3 staging before committing to production projections.

## 1. Cost Drivers

| Category | Components | Control Mechanism |
|---|---|---|
| **LLM Inference** | Input tokens (system prompt + retrieved context + history), output tokens (briefings/answers), embedding generation | Deterministic routing for simple notice/calendar queries (like PR #3) before invoking LLMs; context length caps; prompt caching |
| **Database & Vector Storage** | PostgreSQL (`dps_notice` / operational tables), `pgvector` embeddings, audit event logs | Retention policies per data class; index pruning; avoid storing duplicate raw blobs |
| **Application Hosting** | SSR/API compute (e.g., Vercel / Node container), bandwidth, preview environments | Static caching for public pages; `Cache-Control: private, no-store` for authenticated endpoints; rate limiting |
| **Ingestion & Scheduled Jobs** | Periodic sync from approved sources (e.g., Edunext if authorized), freshness checks | Incremental delta sync by `source_updated_at`/revision; backoff on upstream errors |
| **Observability & Security** | Redacted logs, error tracking, uptime/freshness alerts, CI runners | Sample non-error traces; retain audit logs per legal requirement only |

## 2. Measurement Plan (Pre-Pilot)

1. Measure average tokens per daily briefing and per follow-up turn during M3 synthetic/public pilot.
2. Track deterministic-hit ratio (queries answered without LLM calls) vs LLM-assisted queries.
3. Enforce per-user / per-IP rate limits and daily token/spend circuit breakers before any external pilot.
4. Obtain written budget sign-off from the school sponsor prior to M4/M7.
