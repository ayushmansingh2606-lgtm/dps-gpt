# Public prototype QA

- Independent, fictional-data demonstration. No live student data, school logins, model credentials or integrations.
- Node: 18 retrieval and role-scope checks passed. Run `node tests/search.cjs` from this directory.
- Live browser smoke: sourced briefing loaded; typed science lab question returned 11:00; unlinked guardian received a fallback; returning to Student A reopened the earlier chat.
- [Public demo](https://dps-gpt-school-briefing-demo.silkyloon.chatgpt.site/) and [captioned walkthrough](https://dps-gpt-school-briefing-demo.silkyloon.chatgpt.site/walkthrough.mp4). Video is served from the demo Site and is not vendored here.
- Scope: English, fixed fictional day, seven selectable demo personas, browser-local chat. The selector is not identity verification. No mobile device or screen-reader audit; no claim of readiness for school production data.

## Guided tour and principal scenario (2026-12-03)

- Added an optional four-step tour: student briefing, linked guardian deadline, same question for an unlinked guardian, and principal aggregate overview.
- The ordinary text composer remains usable without starting the tour.
- The principal persona shows fictional aggregate attendance and operational notices; it never receives individual learner deadlines.
- 24 automated checks passed, including six new role and scenario checks. The existing video is an illustrated walkthrough of the original chat flow.

## Reply coverage (2026-12-03)

176 reply-coverage cases across all eight fictional personas passed, plus the prior 24 scope and tour checks. Vague inputs ask for detail, unsupported questions get an honest fallback, and context-appropriate follow-up buttons are derived only from each role's visible demo categories. This is tested coverage of the provided cases, not a claim that the demo knows every answer.

## Public website mode (2026-12-03)

Added six curated public website topics with direct links and a checked date. Public queries do not receive fictional records. Private details, live tracking and account requests are denied by this mode. The independent demo title and disclaimer remain; no official logo, site images, real student records or private data were copied. 13 new source, routing and privacy checks, plus existing tour and reply regressions, passed.

## Automatic school-topic routing (2026-12-03)

A screenshot exposed that “when new admission start” was incorrectly handled as a fictional student question. Public-topic routing now works without a mode switch, including that exact phrase, school hours, admissions enquiries, teacher meetings and holidays. Tests cover close variants, regular-hours/holiday questions, private application status, and retention of fictional homework/lab routing. No current official holiday calendar was verified; the UI directs people to the school office rather than guessing.

## DPS Varanasi design (2026-12-03)

The concept demo now uses the logo from the official school's homepage and a green palette. The public draft links to the source asset rather than redistributing the image as a repository file; the hosted demo serves the verified original. Added a plain-language proposed access guide. All role and public website regression checks passed; no private data, school login or new permissions were added.

## Staff workflows, language follow-ups, and phone UI

Added two clear starts, a role briefing with a fictional office profile, an isolated staff workspace (draft, publish, correct, retire), browser-local issue reports for staff review, and scoped English/Hindi/Hinglish follow-ups on selected public topics. Notice and feedback storage is local to the browser, no submission reaches the school, and no authentication or real role access is implemented. Ran 198 reply cases and prior retrieval tests, public source checks, context tests, 4 notice tests, and feedback storage tests. A narrow browser frame is provided at phone-preview.html; it is not an iPhone-device certification.
