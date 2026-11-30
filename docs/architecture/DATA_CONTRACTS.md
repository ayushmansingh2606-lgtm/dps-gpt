# Source and API Data Contracts — Draft

## Normalized update record
Fields (illustrative): id; tenant_id/campus_id; source_system; source_record_id; category; audience scope; subject/resource id; event time; created_at; source_updated_at; fetched_at; locale; sensitivity; source link; payload schema version; expiry.

## Invariants
- Source identity and timestamps must be retained.
- Missing authorization scope means deny.
- Parent-child and teacher-class edges must come from verified school systems, not prompts.
- Deduplicate by source identity/revision.
- No sensitive content in public logs, URLs or telemetry.
- Stale/missing records cannot be presented as current.

## API design
GET /me/briefing (proposed), GET /me/notifications (proposed), POST /chat (proposed). These are design examples, **not implemented endpoints**.

Every response must expose data freshness and citation metadata, return explicit authorization errors and support request tracing without personal data exposure.

## Integration checklist
Official owner, API permission, retention, rate limits, failure behavior, deletion, scopes, child data safeguards, sync recovery, security approval and test fixture.