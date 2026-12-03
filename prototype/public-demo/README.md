# DPS GPT public school briefing demo

Independent prototype containing fictional school data only. It is not an official school service. Visitors can switch fictional roles, ask school questions and inspect cited results. Typed text stays in the browser and is not sent to a model or school system. The role selector filters what is displayed; it is not authentication. No real data belongs in this project.

Run a local static server with `python3 -m http.server 8765 --bind 127.0.0.1 --directory dist`. Run search checks with `node tests/search.cjs`.

Try “When is my science lab?”, “What’s due today?”, and “When is the open house?” Questions outside the fictional records receive a clear fallback. This is a demo release, not a production school deployment.
