---
description: Draft a feature spec in docs/specs/. Use when the user asks to write a spec.
disable-model-invocation: true
argument-hint: [feature description]
---
Write a spec for: $ARGUMENTS

First read docs/design/ (the PNGs and design-notes.md) and contract/openapi.json.

Save it as docs/specs/NN-feature-name.md (next number).
Use exactly these sections:

1. Goal – one or two sentences.
2. Users and roles – who does what.
3. Screens and behaviour – numbered, testable rules for each screen, including loading, empty and error states. Name the design file for each screen.
4. API usage – which endpoints each screen calls, and how each error code from the contract is shown.
5. Acceptance criteria – Given / When / Then.
6. Tests – one line per test case, grouped by task.
7. Tasks – small tasks, each one PR-sized: shared components first, then the API client and mocks, then one task per screen.
8. Out of scope – what we are NOT building.
9. Open questions – anything unclear. Do not guess behaviour the design or the contract does not show.

Point to the design and the contract instead of copying them.
Do not write any code. Keep it under 3 pages.
