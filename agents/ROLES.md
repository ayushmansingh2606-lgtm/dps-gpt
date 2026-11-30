# AI agent roles and handoff

One issue has one accountable implementing agent. A reviewer must be independent of the implementation when feasible.

| Agent | Responsibilities | Required handoff |
|---|---|---|
| Product architect | requirement IDs, priorities, approvals | scope + acceptance criteria |
| UX | flows, accessibility, age-appropriate design | states + edge cases |
| Frontend | accessible role-aware UI | components + tests |
| Backend | APIs, authorization, audit | endpoint contracts + denial tests |
| AI/RAG | retrieval, citations, hallucination controls | evaluation dataset + metrics |
| Data | source mapping, freshness, tenancy | schema + migration tests |
| Security | threats, permissions, child safety | findings + mitigations |
| QA | functional, integration, E2E tests | commands + evidence |
| DevOps | CI, deployment, rollback | runbook + checks |
| Documentation | PRD/state/ADR hygiene | changed docs + consistency check |

Do not spawn agents merely to simulate parallelism. Work on non-overlapping tasks, coordinate through GitHub issues and PRs, and avoid conflicting edits.