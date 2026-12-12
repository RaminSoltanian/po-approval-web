# PO Approval Web

A React UI for the PO Approval API (separate repo: po-approval-api).
Managers and Finance view purchase orders (POs) and approve or reject them.
Built contract-first: the API is mocked with MSW, using the API's OpenAPI contract and the designs.

## Stack
- React 19, TypeScript (strict), Vite
- React Router
- Tests: Vitest, Testing Library (with user-event), jsdom
- API mocks: MSW, the same handlers in the browser and in tests
- API types: generated from contract/openapi.json with openapi-typescript

## Structure
- contract/openapi.json – the API contract. Never edit it by hand.
- src/api/schema.d.ts – generated types (npm run gen:api). Never edit it by hand.
- src/api/ – the API client. All API calls go through it.
- src/components/ – shared components and tokens.css
- src/mocks/ – MSW handlers and seed data
- src/pages/ – one page component per screen
- docs/design/ – the designs (PNGs) and design-notes.md
- docs/specs/ – feature specs. Always read the spec before starting a task.
- docs/AI-NOTES.md – mistakes caught in review

## Commands
- Run: npm run dev
- Test: npm test -- --run
- Lint: npm run lint
- Type check: npm run typecheck
- Build: npm run build
- Generate API types: npm run gen:api

## Domain
- Roles: Requester, Manager, Finance
- Statuses: Submitted, ManagerApproved, Approved, Rejected
- The current user comes from the "Acting as" picker and is sent as the X-User-Id header (demo only, not real auth)
- Seed data: 3 users (1 Alice = Requester, 2 Mark = Manager, 3 Fiona = Finance) and 7 POs. The mocks match the API's SeedData.cs.

## Rules for the agent
- Do only the task I give you. Do not change files outside the task.
- Never edit, delete or skip tests to make them pass. If a test looks wrong, stop and tell me.
- Write only the test cases listed in the spec. Suggest missing cases, do not add them.
- Do not add npm packages without asking me first. Use only packages that exist.
- Match the design in docs/design/. If the design and the spec disagree, stop and ask. Do not guess.
- Screens use only the shared components in src/components/. No one-off buttons, colors or spacing in screens.
- No business rules in the UI. Every user sees Approve and Reject; the API decides.
- All API calls go through the client in src/api/. Use the types from schema.d.ts, never hand-written copies.
- Show errors the way docs/design/design-notes.md says: the heading by status code, the text from the ProblemDetails detail.
- Tests find elements by role, label or text, not by CSS class or test id.
- In tests, mock the API with MSW. Do not mock fetch or the API client.
- Use fake seed data only. No real names, emails or secrets.
- Only write comments that explain why. Do not describe what the code does.
- Keep changes small. When done, list the files you changed and run npm run lint, npm run typecheck and npm test -- --run.
