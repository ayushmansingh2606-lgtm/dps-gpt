---
name: role-auth-analysis
description: Analyze role-based, tenant, guardian-student, and object-level authorization boundaries and negative denial tests.
---

# Role-Based Authorization Analysis

## Trigger
Use when designing or reviewing endpoints, database RLS policies, notice visibility, or role-specific briefings.

## Procedure
1. Review `docs/product/ROLE_MATRIX.md` and `docs/security/SECURITY_PRIVACY.md` data classifications (`PUBLIC`, `INTERNAL`, `CONFIDENTIAL`, `RESTRICTED`).
2. Verify that every query/RPC resolves subject identity, campus/tenant, role, and linked relationships (`guardian_student_links`, `teacher_class_links`) server-side.
3. Check that public/visitor views force unauthenticated/public scope even when previewed by signed-in staff (e.g., `p_mode = 'public'`).
4. Enumerate mandatory negative tests: cross-student IDOR, cross-campus access, unlinked/expired guardian, revoked staff token, and role-switch privilege escalation.

## Expected Output
- Authorization matrix verification and explicit list of required positive and negative denial tests.

## Failure Conditions
- Missing server-side ownership checks, leaky error messages, or untested negative/denial paths.
