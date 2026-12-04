# Claude Code Adapter — DPS GPT

Read [AGENTS.md](AGENTS.md) and [docs/operations/AGENT_EXECUTION_POLICY.md](docs/operations/AGENT_EXECUTION_POLICY.md) first. `AGENTS.md` is the canonical operating contract; this file is a lightweight adapter for Claude Code (`2.1.x`).

- **Project subagents:** Defined in `.claude/agents/*.md` for scoped delegation when explicitly authorized.
- **Reusable skills:** Canonical `SKILL.md` playbooks live in `.agents/skills/` (single source of truth; not duplicated in `.claude/skills/`).
- **Boundaries:** Never modify `main` directly, never autonomously merge or deploy, and never summon other CLI agents.
