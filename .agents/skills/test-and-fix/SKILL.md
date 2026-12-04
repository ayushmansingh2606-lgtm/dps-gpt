---
name: test-and-fix
description: Execute incremental validation loops, inspect real failures, fix defects, and record exact test evidence.
---

# Test and Fix Workflow

## Trigger
Use after any code, configuration, or documentation change, and before preparing a PR or handoff.

## Procedure
1. Identify checks relevant to the changed scope (docs/link validation, unit/integration tests, lint, typecheck, security scans).
2. Run the commands directly and inspect full stdout/stderr.
3. Fix discovered defects without weakening assertions or skipping failing tests.
4. Re-run until all scoped checks pass, or document exact blockers and failing outputs.

## Expected Output
- Exact commands executed, pass/fail counts, environment notes, and remaining blockers.

## Failure Conditions
- Reporting a test as passed without running it after the final edit, or masking failures by relaxing assertions.
