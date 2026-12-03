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
