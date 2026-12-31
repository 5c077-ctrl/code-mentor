# Project rules
Goal: finish this existing learning app. Keep its main idea, stack, design and working features. No rewrite, no new framework.

## Token economy
- Read STATUS.md first. Open only files needed for the current task.
- Edit with targeted diffs; never reprint whole files.
- No long explanations. Report in 5 lines max.
- No browser testing or screenshots unless asked.
- One phase per conversation. At the end, update STATUS.md (done, remaining, decisions) and stop.

## Standards
- All UI text and content go through the i18n system; no hardcoded strings.
- Content lives in data files (JSON/Markdown), one per course and language, loaded on demand.
- Everything must work offline except YouTube videos and external links, which show an "online only" message.
- No API keys or secrets in front-end code.
- A task is done only when the build passes with no errors.