# Design System

**Status:** Draft (pending institutional brand & accessibility sign-off) · **Updated:** 2026-12-04

This document defines the component, accessibility, and responsive UX rules for DPS GPT, expanding on [UX_DESIGN.md](../product/UX_DESIGN.md).

## 1. Core UX Paradigm: Chat-First & Source-Backed

- **Primary Entry Point:** A prominent *"What's new for me today?"* briefing trigger paired with a standard conversational composer.
- **Role-Aware Framing:** Every authenticated session displays the active role/campus context clearly. Demo/prototype builds must display a persistent **Synthetic / Unofficial Demo** banner.
- **Source & Freshness Chips:** Every factual card or answer must render:
  - Source label (document title or system name)
  - `source_updated_at` timestamp in `Asia/Kolkata` (or explicit `"Unknown"` / stale warning)
  - Clear distinction between **quoted official notice** and **AI summary**.

## 2. Core Component Inventory

| Component | Purpose | Required States & Rules |
|---|---|---|
| **App Shell & Sidebar** | Role context, session history, quick prompts, human help link | Collapsible drawer on mobile (`< 768px`); keyboard-trapped modal drawer when open |
| **Daily Briefing Card** | Grouped updates (Schedule, Deadlines, Notices, Tasks) | Loading skeleton, empty state, stale-source badge, source link |
| **Chat Composer** | Text input, submit, language/prompt helpers | Disabled/throttled during send; clear character limit; accessible label |
| **Citation / Provenance Chip** | Links claim to eligible source | Opens source preview/URL; never links to restricted/unauthorized docs |
| **Action Confirmation Sheet** | Previews side effects (PRD-012) before execution | Explicit target, impact summary, Confirm / Cancel buttons; no pre-checked consent |
| **Error & Escalation Banner** | Safe fallback on auth failure, outage, or abstention | Plain-language message + school office / human support path; no stack traces |

## 3. Accessibility & Localization Rules

- **WCAG 2.1 AA Baseline (Target):** Semantic HTML landmarks (`main`, `nav`, `header`), visible focus indicators (`:focus-visible`), minimum 4.5:1 text contrast, and `aria-live="polite"` for streaming/briefing updates.
- **Touch & Mobile-First:** Minimum `44x44px` tap targets; readable base font (`>= 16px` on inputs to prevent mobile zoom); low-bandwidth friendly (minimal blocking assets).
- **Multilingual (English / Hindi):** Layout must accommodate Devanagari script line-height and longer translated labels without truncation or overlap.
- **Child-Safe Design:** No manipulative streaks, dark patterns, or persuasive nudges directed at minors. Clear AI disclosure on all generated responses.

## 4. Branding Boundary

Do not include official DPS Varanasi logos, trademarks, or proprietary assets in this public repository without written authorization (see [LICENSE_NOTE.md](../../LICENSE_NOTE.md)). Use neutral, accessible prototype styling by default.
