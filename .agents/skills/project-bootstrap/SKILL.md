---
name: project-bootstrap
description: Repository discovery, branch/PR inspection, and workspace bootstrapping before making changes.
---

# Project Bootstrap

## Trigger
Use at the start of any DPS GPT task, before designing changes, creating branches, or editing files.

## Procedure
1. Read `README.md`, `AGENTS.md`, `docs/PROJECT_STATE.md`, `docs/product/PRD.md`, `docs/security/SECURITY_PRIVACY.md`, and `docs/operations/AGENT_EXECUTION_POLICY.md`.
2. Inspect `git status`, `git branch -a`, `git worktree list`, and open PRs to avoid overlapping another agent's workstream.
3. Verify installed CLI capabilities and GitHub authentication before planning remote operations.
4. Create an isolated branch or Git worktree from the appropriate baseline; never work directly on `main`.

## Expected Output
- Concise baseline summary: starting commit, active branch/worktree, open PR relationships, and identified gaps or blockers.

## Failure Conditions
- Proceeding with edits while uncommitted changes or conflicting branch ownership are unresolved.
- Modifying `main` directly or overwriting another PR's workstream.
