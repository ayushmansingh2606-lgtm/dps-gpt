---
name: documentation-sync
description: Keep canonical product, architecture, state, and changelog documents synchronized with verified repository changes.
---

# Documentation Sync

## Trigger
Use before opening or updating any PR, or whenever scope, decisions, or verification status change.

## Procedure
1. Check `docs/PROJECT_STATE.md`, `docs/operations/CHANGELOG.md`, `docs/decisions/DECISION_LOG.md`, and `docs/CONTEXT_MAP.md`.
2. Verify all status labels distinguish `Proposed`, `Approved`, `Prototype/Staging`, `Implemented`, `Tested`, `Deployed`, and `Blocked`.
3. Validate relative Markdown links and ensure no secrets, real PII, or invented approvals are present.
4. Update `README.md` index if canonical document paths changed.

## Expected Output
- Synchronized documentation with valid relative links and accurate, evidence-backed status labels.

## Failure Conditions
- Broken relative links, contradictory status claims across docs, or presenting unapproved proposals as approved facts.
