# Security, Privacy and Child Protection Baseline

**Draft for institutional review, not legal advice.**

## Rules
1. No real school personal data, credentials or internal documents in this public repository.
2. Require written authority and legally reviewed data-processing agreements before using student/guardian/staff records.
3. Enforce explicit campus/tenant, role, linked-person and row/object authorization server-side.
4. Protect secrets, encryption keys and access tokens. Least privilege, rotation and auditable access.
5. Separate public, internal, confidential and restricted information; deny by default.
6. Prevent prompt injection and cross-context data leakage; treat every retrieved source as untrusted.
7. Minimize collected data and model retention; support approved deletion and correction paths.
8. Provide age-appropriate experiences, clear AI disclosure, human escalation and safeguarding review.
9. Require human approval for communications, fee changes, approvals, edits and exports.
10. Test sessions, revocation, object IDs, guardian relationship expiry, role changes and cross-campus isolation.

## Threat register (starter)
Unauthorized guardian access; cross-tenant retrieval; document prompt injection; stale notices; leaked chat histories; insecure object references; poisoned knowledge base; exposed API keys; model-generated false official notices; excessive automated actions.

## Release gates
Named security owner and privacy approver; threat modeling; dependency and secret scans; authorization/regression tests; incident response; approved legal basis/consent where applicable; documented retention/data residency; penetration testing as proportionate.

## Incident procedure
Contain access, preserve minimal evidence, notify designated school responders, evaluate reporting obligations and document corrective actions. No autonomous disclosures by AI agents.