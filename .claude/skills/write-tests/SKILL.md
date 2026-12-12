---
description: Write failing tests for a spec task. Use when asked to write tests for a task.
disable-model-invocation: true
argument-hint: [spec file and task number]
---
Write tests for: $ARGUMENTS

- Read the Tests section of the spec. Write exactly one test per listed case.
- Do not add extra cases. If you think a case is missing, list it at the end as a suggestion.
- Do not write the real implementation. Only add empty components or function signatures so the tests compile.
- Use Vitest, Testing Library and user-event. Mock the API with MSW handlers, never by mocking fetch.
- Find elements by role, label or text, the way a user would. No CSS classes or test ids.
- Name tests: ComponentOrPage_Condition_ExpectedResult.
- Run npm test -- --run and confirm the new tests fail for the right reason.
