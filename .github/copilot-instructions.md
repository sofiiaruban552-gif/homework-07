# Kanban

## Stack
React 19 + TypeScript, Vite, Zustand, react-hook-form + zod, dnd-kit.
Backend: json-server у kanban-backend/ (port 4000).

## Commands (run from kanban-app/)
- `npm run dev`       — Start the Vite development server.
- `npm run build`     — Run TypeScript project checks and build the production application.
- `npm run preview`   — Preview the production build locally.
- `npm run lint`      — Run ESLint to check the codebase for linting errors and code quality issues.
- `npm test`          — Start Vitest in interactive/watch mode.
- `npm run test:run`  — Run all Vitest tests once and exit.
- `npm run coverage`  — Run all tests once and generate a test coverage report.

## Structure
- src/api — API clients, backend requests, and response handling.
- src/components — Reusable UI components. Components should be small and have a single responsibility.
- src/constants — Shared constants, configurations, and static values.
- src/hooks — Custom React hooks. Move reusable logic here.
- src/schemas — Validation schemas and input validation.
- src/store — Global application state, actions, and selectors. Keep state management logic separate from UI components.
- src/style — Shared styles, CSS variables, themes, and styling utilities.
- src/test — Test utilities, configuration, factories, and shared fixtures.
- src/types — Shared TypeScript types and interfaces.
- src/utils — Pure functions without side effects. Keep unit tests next to their implementations (*.test.ts).
- App.tsx — Root application component.
- main.tsx — Application entry point.

## Rules
- After every change, run npm run test:run and npm run lint. Never report completion unless both pass.
- Never modify existing tests to make them pass. If a test fails, stop and explain why.
- No any, @ts-ignore, or eslint-disable.
- Store state must always be updated immutably.
- Tests: prefer getByRole, use shared factories from src/test/factories.ts, and test user-visible behavior.
- Never modify kanban-backend/db.json.
- Follow Conventional Commits.