# System Design — Proposed

## Logical architecture
Client (web/mobile chat) → authenticated application backend → authorization policy enforcement → retrieval/tool orchestration → approved school source adapters → audited response with provenance.

## Boundaries
- Identity: SSO/verified claims; external login choice TBD.
- Authorization: fail closed, per subject/tenant/role/object/resource/action; never rely on model-generated permissions.
- Data: separate source connectors, normalized schema, update timestamp, visibility classification.
- AI: retrieval only from filtered eligible data; citation validation and abstention.
- Actions: confirmation, idempotency, scoped service credentials and audit.
- Observability: privacy-preserving tracing, alerting and incident response.

## Dependency graph
Role & identity → policy decision → authorized resource IDs → source adapters → freshness checks → retrieval → LLM summary → citation validation → UI. Each edge must have tests.

## Technology choices
No stack approved. Evaluate Next.js/React, TypeScript backend, Postgres, vector search and model providers using institution requirements, cost, residency, accessibility and operational skill. Reuse existing infrastructure if approved.

## Architecture review gates
Approved data model; security threat model; API contracts; tenant isolation tests; cost model; reliability and disaster recovery strategy. No live school integration before authorization.