---
name: rag-engineering
description: Design and evaluate grounded retrieval, citation validation, abstention, freshness, and prompt-injection defenses.
---

# AI & RAG Evaluation

## Trigger
Use when working on daily briefings (`PRD-003`), search/RAG (`PRD-009`), prompt templates, or evaluation datasets (`docs/operations/AI_EVALS.md`).

## Procedure
1. Verify pre-retrieval permission filtering occurs before any chunk reaches the model or answer builder.
2. Require every factual claim to cite a retrieved eligible document title/URL and `source_updated_at` in `Asia/Kolkata`.
3. Enforce explicit abstention (*"I cannot verify this"*) when sources are missing, stale, or out of scope.
4. Test against synthetic fixtures for grounding, citation validity, multilingual (EN/HI) accuracy, and prompt-injection resistance.

## Expected Output
- Evaluation report with exact fixture scope, pass/fail counts, citation validity, and abstention/injection results.

## Failure Conditions
- Any unauthorized cross-role disclosure, fabricated date/mark/policy, or ungrounded citation.
