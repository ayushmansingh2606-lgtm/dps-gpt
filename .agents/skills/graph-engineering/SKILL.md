---
name: graph-engineering
description: Map end-to-end traceability from product requirements to roles, sources, APIs, auth boundaries, tests, and gates.
---

# Graph Engineering

## Trigger
Use when adding or modifying requirements, APIs, schemas, UI flows, or test suites, or when updating `docs/CONTEXT_MAP.md`.

## Procedure
1. Identify the target requirement ID (`PRD-xxx` / `NFR-xxx`) in `docs/product/PRD.md`.
2. Trace each link in order: `Requirement → User Role → Data Classification → Authoritative Source → Component/API → Authorization Boundary → Test Case → Deployment Gate`.
3. Inspect relevant branches/PRs read-only to verify actual vs proposed components.
4. Update `docs/CONTEXT_MAP.md` with explicit dependency edges, missing components, and unresolved integration questions.

## Expected Output
- Updated `docs/CONTEXT_MAP.md` row/diagram with verified file paths, auth boundaries, and test coverage status.

## Failure Conditions
- Marking proposed components as implemented without verified code paths.
- Omitting authorization boundaries or negative denial tests from the chain.
