# PO Approval Web

A React UI for the [PO Approval API](https://github.com/RaminSoltanian/po-approval-api). Managers and Finance view purchase orders and approve or reject them.

**Status:** in progress.

## How it's built

Like a real frontend team with a separate backend:

- **Contract first:** the UI is built against the API's OpenAPI contract (`contract/openapi.json`). TypeScript types are generated from it.
- **Mocked API:** MSW returns the API's responses, so the UI and its tests run without the API.
- **Design handoff:** the screens follow the designs in `docs/design/`.
- **Spec and tests first:** each task has a spec, failing tests, then code, then review. One PR per task.

## Tech stack

- React 19, TypeScript, Vite
- React Router
- Vitest, Testing Library
- MSW (Mock Service Worker)
- openapi-typescript
- GitHub Actions
- Claude Code (AI coding agent)

## Run it

You need Node.js (LTS).

```bash
npm install
npm run dev
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the app at http://localhost:5173 |
| `npm test` | Runs the tests (watch mode) |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs the TypeScript compiler |
| `npm run build` | Builds the app |
| `npm run gen:api` | Generates `src/api/schema.d.ts` from the contract |

## Update the API contract

Run the API (see its README), then:

```bash
curl http://localhost:5021/openapi/v1.json -o contract/openapi.json
npm run gen:api
```

`openapi-typescript` runs with `npx` instead of being a dev dependency, because it doesn't support TypeScript 6 yet.
