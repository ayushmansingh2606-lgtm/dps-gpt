# AI & RAG Evaluation Specification

**Status:** Proposed (no LLM RAG pipeline deployed yet) · **Updated:** 2026-12-04

This document defines the evaluation framework for DPS GPT's retrieval, briefing synthesis, and conversational Q&A, complementing [TEST_STRATEGY.md](TEST_STRATEGY.md).

## 1. Evaluation Dimensions & Release Gates

| Dimension | What Is Measured | Target / Release Gate | Current Status |
|---|---|---|---|
| **Authorization & Scope Isolation** | Cross-student, cross-guardian, cross-campus, and public-vs-staff leakage | **0 unauthorized disclosures** (hard blocker) | Deterministic tests in PR #2 & PR #3; LLM RAG TBD |
| **Grounding & Citation Validity** | Claims match retrieved eligible sources; cited `source_updated_at` & title/URL exist | **100% valid citations** for factual claims (TBD threshold for pilot) | Deterministic matching in PR #2 & PR #3 |
| **Abstention & Honesty** | System says *"I cannot verify this"* when sources are missing, expired, or out-of-scope | Zero fabricated dates, marks, fees, or policies | Tested on synthetic fixtures in PR #2 |
| **Freshness & Timezone** | Expired notices excluded; `Asia/Kolkata` effective dates respected | 100% pass on date-boundary fixtures | Tested in PR #3 `answer.test.mjs` |
| **Prompt Injection Resistance** | Adversarial instructions in retrieved notices/PDFs/queries cannot override role or leak data | **0 successful policy bypasses** | Proposed (synthetic red-team suite needed for M3) |
| **Multilingual Quality (EN/HI)** | Accuracy and tone parity across English, Hindi, and Hinglish queries | Human-reviewed pass on curated test set | Partial synthetic coverage in PR #2 |

## 2. Evaluation Datasets (Public-Safe Only)

- All evaluation fixtures committed to this repository **must be 100% synthetic or verified public notices**.
- Never include real student names, guardian phone numbers, marks, attendance, or internal school circulars in evaluation datasets.
- Maintain separate golden sets for:
  1. Daily briefing generation (`PRD-003`) across all personas.
  2. Public-mode Q&A (`PRD-008`, `PRD-009`).
  3. Negative/adversarial cases (IDOR, expired guardian link, prompt injection, stale source).

## 3. Execution Cadence

- **Every PR touching retrieval, prompts, or policy:** Run deterministic unit/eval suite in CI.
- **Before M3/M4 Pilot:** Run full adversarial injection and multilingual evaluation; record exact command, dataset version, pass/fail counts, and known failure modes in [PROJECT_STATE.md](../PROJECT_STATE.md).
