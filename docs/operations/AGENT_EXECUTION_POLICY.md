# Multi-Agent Execution Policy

**Status:** Active for repository governance · **Updated:** 2026-12-04

This policy governs how human coordinators and AI agents collaborate on DPS GPT. It complements [AGENTS.md](../../AGENTS.md) and [agents/ROLES.md](../../agents/ROLES.md).

## 1. Agent Responsibility Matrix

These are preferred responsibilities based on tool strengths, not rigid restrictions that override actual capability or availability:

| Agent | Primary Responsibility |
|---|---|
| **Claude Code** | Complex implementation, architecture, difficult debugging, authoritative integrations, and final corrections |
| **Codex CLI** | Backend development, Android runtime testing, builds, Linux operations, and automated validation |
| **Hydrogen (AGY)** | Bounded implementation, repository maintenance, documentation, and routine engineering |
| **Grok CLI** | Independent reviews, root-cause analysis, dependency assessment, and regression investigation |
| **Neon** | Browser testing, visual QA, UX, interactive workflows, and dashboard inspection |
| **ChatGPT** | Project coordination, prompt architecture, evidence verification, and release planning |

## 2. Execution Principles

1. **Sequential:** Issue only the first dependent agent's assignment. Review its completed report before preparing the next dependent assignment.
2. **Parallel:** Run independent assignments concurrently only where files, branches, devices, sessions, and infrastructure do not overlap.
3. **Partially Dependent:** Separate independent preparation from tasks that require another agent's output.
4. **Exclusive Ownership:** Never permit conflicting simultaneous modifications to the same branch, worktree, or file scope.
5. **Conditional Assignments:** Do not start an agent merely to wait for another agent's result.
6. **Evidence-Driven:** Determine the next task from actual observed findings and test outputs rather than predetermined review cycles.
7. **Efficiency:** Avoid redundant code reviews, unnecessary builds, and repeated qualification when nothing relevant changed.
8. **Human-Controlled:** ChatGPT and the human user coordinate agent selection. **No CLI agent may autonomously summon another CLI agent or execute a consolidated multi-agent workflow.**

## 3. Branch, Worktree & Handoff Rules

- Every agent works in an isolated branch/worktree; never commit directly to `main`.
- Never merge PRs, deploy to production, or modify another active workstream's branch without explicit human coordination.
- Every completed assignment must return a structured handoff containing: starting commit, branch/worktree, files changed, validation commands actually run with exact results, blockers, and recommended next task.
