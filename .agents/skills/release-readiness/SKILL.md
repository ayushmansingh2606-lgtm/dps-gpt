---
name: release-readiness
description: Verify milestone exit criteria, security/privacy gates, runbooks, and human approvals before pilot or rollout.
---

# Release Readiness Verification

## Trigger
Use when evaluating readiness for a milestone transition (`M0`–`M8`) in `docs/product/ROADMAP.md` or `docs/operations/DELIVERY_PLAN.md`.

## Procedure
1. Check `docs/PROJECT_STATE.md`, `docs/operations/TEST_STRATEGY.md`, `docs/operations/RUNBOOK.md`, and `docs/operations/COST_MODEL.md`.
2. Verify all required negative security tests, AI evaluations (`docs/operations/AI_EVALS.md`), and rollback steps have recorded evidence.
3. Confirm all institutional, legal/DPIA, IP/branding, and vendor approvals are explicitly signed by named humans.
4. Report any missing gate as **Blocked**—never infer approval.

## Expected Output
- Gate-by-gate checklist showing `Pass`, `Fail`, or `Blocked` with named owner for each open approval.

## Failure Conditions
- Recommending pilot or production rollout with open security blockers, unverified tests, or missing human sign-offs.
