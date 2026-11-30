# Operations and Incident Runbook — Draft

No application is deployed. This runbook is a template.

## Before deployment
Approve environment owner, service SLOs, data store/backup/restore, retention, model/provider access, spending budget, rollback, privacy and security gates.

## Operation
Monitor service health, latency, cost, data freshness, ingestion failure, policy denials and source outages without logging private records.

## Incident types
Unauthorized disclosure; incorrect school notice; source staleness; prompt injection; compromised credentials; unexpected outbound action; availability or cost spike.

## Response
Disable affected integrations, revoke compromised credentials, preserve redacted evidence, notify named incident/security and school owner, investigate, fix and re-test; restore only with approval.

## Recovery
Rollback tested release; reconcile source sync; invalidate unsafe cached results; review audit trails. Define RTO/RPO after actual infrastructure decisions.