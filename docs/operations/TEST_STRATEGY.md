# Testing and AI Evaluation Strategy

## Test layers
- Unit: role/tenant policies, deduplication, freshness and response formatting.
- Integration: source adapters, authentication, revocation, scope checks, failures and retries.
- E2E: each persona asks “What's new today?”, stale source notices, permission denials, screen-reader/keyboard journey.
- Security: IDOR, prompt injection, cross-student/guardian/campus isolation, tool response poisoning, data leakage, secret/dependency scans.
- AI: citation precision, abstention, factual consistency, scope safety, multilingual behavior, regression datasets.

## Test case requirements
Record test ID, related PRD ID, fixture source, expected result, actual command/result, environment and blockers. Realistic test data must be fully synthetic.

## CI approach
PR checks for markdown contract, format/lint, tests and security scans as code grows. Security-relevant PRs require explicit review; never accept a green doc-only check as evidence the app is secure.

## Red flags
Any student data leak, other-campus retrieval, fake official information or unsanctioned write blocks release.