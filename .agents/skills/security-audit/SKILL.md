---
name: security-audit
description: Audit changes for privacy, child safety, IDOR, prompt injection, secret exposure, and school integration boundaries.
---

# Security & Child-Safety Review

## Trigger
Use when reviewing PRs, auth/RLS changes, external integrations, or scanning repositories for secrets and sensitive data.

## Procedure
1. Check `docs/security/SECURITY_PRIVACY.md` and `LICENSE_NOTE.md`.
2. Scan changed files for secrets, API keys, private keys, real student/guardian/staff PII, or internal school documents.
3. Verify server-side authorization, input validation, cookie/origin flags, and untrusted-document prompt-injection isolation.
4. Confirm Edunext/ERP boundaries: no portal scraping, no live school credentials, no production data in fixtures or logs.

## Expected Output
- Security findings categorized by severity, verified mitigations, and explicit release blockers.

## Failure Conditions
- Any secret, real PII, unapproved branding asset, or missing server-side authorization check in the diff.
