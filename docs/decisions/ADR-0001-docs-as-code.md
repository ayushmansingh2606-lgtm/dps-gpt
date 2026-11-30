# ADR-0001 — Docs as code with an access-controlled stakeholder workspace

**Status:** Proposed · **Date:** 2026-11-30 · **Approver:** TBD

## Context
Multiple AI coding agents need stable product, architecture and policy context; school stakeholders may have confidential material that cannot be published.

## Decision proposed
Use public-safe Markdown in GitHub, reviewed through PRs, as the versioned engineering source of truth. Use private Google Drive only for authorized institutional documents, meeting evidence and approvals. Link rather than duplicate confidential text.

## Alternatives
Drive-only (weak code review/version coupling); repo-only (unacceptable confidentiality risk); unmanaged chat histories (high drift).

## Consequences
Clear history, agent discoverability and traceability; requires ongoing doc maintenance and careful classification.

## Gate
Confirm IP, school authorization and publication policy before calling this approved.