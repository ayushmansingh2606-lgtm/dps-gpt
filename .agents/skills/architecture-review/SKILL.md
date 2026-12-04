---
name: architecture-review
description: Review system design, technical requirements, tech stack choices, and ADRs for security and boundary compliance.
---

# Architecture Review

## Trigger
Use when proposing new services, database schemas, integrations, tech stack changes, or ADRs.

## Procedure
1. Inspect `docs/architecture/TRD.md`, `docs/architecture/SYSTEM_DESIGN.md`, `docs/architecture/DATA_CONTRACTS.md`, and `docs/architecture/TECH_STACK.md`.
2. Verify server-side default-deny authorization, tenant/campus isolation, timezone (`Asia/Kolkata`) handling, and freshness provenance.
3. Confirm external integrations (e.g., Edunext) use vendor-supported read APIs/exports only and never scrape portals.
4. Document material architecture decisions as a new ADR in `docs/decisions/` and register it in `docs/decisions/DECISION_LOG.md`.

## Expected Output
- Architecture review notes covering boundaries, risks, alternatives, and required ADR or gate updates.

## Failure Conditions
- Relying on client-side selectors or prompts for authorization.
- Introducing unapproved production dependencies or portal scraping.
