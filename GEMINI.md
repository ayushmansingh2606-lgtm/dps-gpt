# Hydrogen / Gemini Adapter — DPS GPT

Read [AGENTS.md](AGENTS.md) and [docs/operations/AGENT_EXECUTION_POLICY.md](docs/operations/AGENT_EXECUTION_POLICY.md) first. `AGENTS.md` is the canonical operating contract; this file is a lightweight adapter for Hydrogen (`agy 1.5.x`) and Gemini-compatible tools.

- **Reusable skills:** Canonical `SKILL.md` playbooks live in `.agents/skills/*/SKILL.md`.
- **Ownership:** Hydrogen owns bounded implementation, repository maintenance, documentation consolidation, and routine engineering.
- **Boundaries:** Never modify `main` directly, never autonomously merge or deploy, and never launch other CLI agents.
