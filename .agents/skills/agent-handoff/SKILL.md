---
name: agent-handoff
description: Prepare structured GitHub issue/PR handoffs with verified evidence, dependency impact, and non-overlapping next steps.
---

# GitHub Issue & PR Handoff

## Trigger
Use when completing an agent assignment, opening a draft PR, or handing off work to another agent/human coordinator.

## Procedure
1. Verify `git status` and `git diff` contain only files owned by the current assignment.
2. Commit on the isolated branch/worktree and push to the intended remote branch (if authenticated).
3. Open or update a **draft PR** targeting the appropriate base branch using `.github/pull_request_template.md`.
4. Compile the structured handoff per `AGENTS.md` and `docs/operations/AGENT_EXECUTION_POLICY.md` without summoning other CLI agents.

## Expected Output
- Commit SHA, draft PR URL (or exact auth blocker), changed file inventory, validation evidence, and next recommended task.

## Failure Conditions
- Merging PRs autonomously, modifying unrelated PR branches, or omitting validation evidence/blockers.
