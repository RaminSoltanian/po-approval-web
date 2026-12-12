---
description: Review the current change before commit. Use when asked to review a diff.
disable-model-invocation: true
---
Review the output of `git diff` and `git diff --staged` against the spec in docs/specs/ and the design in docs/design/.

Check:
- Does the change match the task in the spec? Anything extra?
- Does the UI match the design and design-notes.md?
- Were any test files changed, deleted or skipped? Flag it.
- Any new npm packages? Confirm they are real and were approved.
- Files changed outside the task? Were generated files (schema.d.ts, mockServiceWorker.js) edited by hand?
- Screens use the shared components and tokens. No hard-coded colors or spacing.
- No business rules in the UI. No hiding buttons by role or status.
- API calls go through src/api/. Types come from schema.d.ts.
- Errors are shown the way design-notes.md says.
- Accessible: real buttons and links, labels on inputs, alerts use role="alert".
- Any secrets or real data?

List problems with file and line. Do not fix anything.
