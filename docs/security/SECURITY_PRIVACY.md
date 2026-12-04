# Security, Privacy and Child-Safety Baseline

**Status:** Proposed guardrails; requires institutional security, legal, child-protection, and data-protection sign-off before live use. **Do not treat this draft as legal advice.** · **Updated:** 2026-12-04

Applicable Indian data-protection law, children's consent/processing rules, and education policies must be reviewed against current law before any pilot with real data.

## 1. Data Classification

| Class | Examples | Storage & Sharing Rules |
|---|---|---|
| **PUBLIC** | Approved brochures, public school hours, published public circulars | Allowed in public repo only if explicitly approved or synthetic |
| **INTERNAL** | Staff circulars, operational schedules, non-sensitive workflows | Restricted to authenticated staff; **never** in public GitHub |
| **CONFIDENTIAL** | Enrollment, identifiable attendance, marks, guardian links, HR, finance | Strict server-side authorization; **never** in public GitHub, logs, or external LLM training |
| **RESTRICTED** | Health, counseling, safeguarding incidents, disciplinary records | Highest isolation, minimal retention, explicit human escalation only |

## 2. Core Security & Privacy Controls

1. **Written Authority & DPAs:** Require named school approval, ownership, vendor/processor agreements, DPIA/privacy review, consent/legal basis, and retention rules before processing real school records.
2. **Server-Side Default-Deny Authorization:** Enforce tenant/campus, role, verified guardian-student linkage, and object-level permissions on every API/tool/DB call.
3. **Child-Data Minimization:** Minimize collected child data; prohibit using school/student data to train foundation models; configure zero-retention/no-training provider terms.
4. **Secrets & Transport Security:** Encrypt in transit and at rest; rotate secrets; keep service-role keys strictly server-side; isolate demo, staging, and production environments.
5. **Child Safety & Safeguarding:** Age-appropriate UX, clear AI disclosure, no manipulative engagement, no clinical or disciplinary determinations, and clear human escalation for safeguarding concerns.
6. **Prompt Injection Defense:** Separate system instructions from untrusted retrieved documents/web pages; allowlist tools; validate output citations; check for data exfiltration.
7. **No Real Data in Engineering Artifacts:** Never place real student, guardian, or staff records in GitHub issues, PRs, prompts, test fixtures, or build logs.
8. **Edunext & External ERP Boundary:** Treat Edunext as authoritative only for school-confirmed modules; use vendor-supported APIs or approved exports only; **never scrape authenticated portals** or assume demo access grants production access.

## 3. Threat Model Summary

- **Actors:** Outsider, student seeking peer records, compromised staff account, malicious notice author, accidental internal publisher, third-party model/provider.
- **Assets:** Identities, attendance, grades, finance, private circulars, child safety.
- **Trust Boundaries:** Browser → API; API → Policy Engine → Retrieval/DB; AI Orchestrator → Tool/Action; Campus → Campus; Institution → Vendor.

## 4. Mandatory Security Testing & Release Gates

- **Tests:** Authentication, IDOR, role leakage, cross-campus isolation, expired guardian links, revoked staff accounts, replay, rate limiting, prompt injection, and secret/dependency scans.
- **Release Gates:** Named school sponsor and privacy/security approver; completed DPIA; signed vendor DPAs; signed access matrix; passed penetration/permission tests; rehearsed incident response.

## 5. Incident Procedure

Contain access immediately, revoke compromised credentials, preserve redacted evidence, notify designated school responders and security owner, evaluate legal reporting obligations, and document corrective actions. **No autonomous external disclosures by AI agents.**
