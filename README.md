# DPS GPT — Product & Engineering Foundation

**Status:** Proposal / pre-approval · **Updated:** 2026-11-30

DPS GPT is a proposed conversational interface for school communities, including students, guardians, teachers, staff, school leadership, alumni and visitors. Its core interaction is: **“What’s new for me today?”** Results must be timely, source-backed and permitted for the current user.

> Independent proposal and engineering documentation. No claim of school approval, official DPS affiliation or working integrations. Do not use actual school records or licensed branding without authorization.

## Read first
1. [AGENTS.md](AGENTS.md) — operating rules for all AI agents.
2. [Project state](docs/PROJECT_STATE.md) — confirmed facts, unknowns and blockers.
3. [Product requirements](docs/product/PRD.md), [role matrix](docs/product/ROLE_MATRIX.md), [daily briefing](docs/product/DAILY_BRIEFING.md).
4. [System design](docs/architecture/SYSTEM_DESIGN.md), [privacy/security](docs/security/SECURITY_PRIVACY.md).
5. [Delivery plan](docs/operations/DELIVERY_PLAN.md), [test strategy](docs/operations/TEST_STRATEGY.md).

## Engineering governance
- GitHub issues → traceable requirement IDs → small branches → draft PRs → validation → human review → merge.
- Every PR updates implementation status, decision records and test evidence as necessary.
- Maintain public-safe specifications in GitHub. Keep school-internal material in access-controlled storage and never sync confidential records into this public repo.
- AI answers about school operations must have authorized sources and as-of timestamps.
- Proposed, approved, implemented, tested and deployed are **distinct statuses**.

## Initial delivery scope
Document the concept; confirm stakeholders, IP and approvals; prototype with synthetic/public information. Real student/guardian/teacher information and ERP integrations require formal authorization.

## Ownership
The relevant school/campus, product sponsor, ownership rights and licensing have not been established. See [LICENSE_NOTE.md](LICENSE_NOTE.md).