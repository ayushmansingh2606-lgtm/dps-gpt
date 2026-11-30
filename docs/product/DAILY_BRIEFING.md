# Daily Briefings — Product Contract

## North-star question
**“What’s new for me today?”** should yield a short actionable answer based on current authorized school records.

## Inputs
Verified identity, campus, authorized roles, permitted associations (child/class/department), user timezone and locale, source data classified and time-stamped.

## Output contract
- Short headline / as-of time.
- Updates grouped by type: schedule, assignments/deadlines, notices, relevant operational tasks.
- Each fact includes source system/document and source-updated time or “unknown”.
- Clearly separate confirmed facts from suggestions.
- Display stale/missing source warnings; offer authorized follow-up.
- No content from a different role, campus or unlinked person.

## Refresh model
Initial MVP: on-demand briefing from synthetic/public data; later approved source connectors with scheduled synchronization or event-driven refresh. Publish only after validation and permissions check.

## Role examples (illustrative, not live)
Student: timetable, homework, tests.
Guardian: verified linked child attendance and teacher notices.
Teacher: teaching periods, substitutions, meetings.
Principal: aggregated attendance, approvals and incidents.
Accounts/HR: scoped queues and deadlines.
Visitor/alumni: public news and events.

## Acceptance tests
- correct scope and sorting; unique source citations; timezone handling; duplicate suppression; missing/outdated data fallback; no impersonation; negative guardian/tenant/object tests; prompt-injection rejection.
- Record how notifications are sent and how to disable them; no unsolicited outbound messages before approval.

## Open decisions
Source systems, refresh SLA, read permissions, notification channels, supported languages, guardian identity verification, accessibility and offline behavior.