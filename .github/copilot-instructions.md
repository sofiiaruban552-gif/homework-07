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

### General
- After every change, run `npm run test:run` and `npm run lint`. Never report completion unless both pass.
- Never modify existing tests to make them pass. If a test fails, stop and explain why.
- No `any`, `@ts-ignore`, or `eslint-disable`.
- Store state must always be updated immutably.
- Never modify `kanban-backend/db.json`.
- Follow Conventional Commits.

### CSS Variables — Mandatory
- Before creating or introducing any new CSS variables, inspect the existing `variables.css` file.
- Identify and reuse existing variables for colors, spacing, typography, border radius, shadows, dimensions, transitions, scrollbar styling, and other relevant properties.
- Always prefer existing CSS variables over hardcoded values.
- Do not introduce duplicate variables that represent values or purposes already covered by existing variables.
- Do not create new CSS variables when an existing variable can reasonably be reused.
- Only introduce new CSS variables when absolutely necessary and no suitable existing variable exists.
- When a new CSS variable is necessary:
  - Follow the existing CSS variable naming conventions.
  - Add it to the appropriate section of `variables.css`.
  - Keep naming consistent with the project's design system.
- Never rename, remove, or modify existing CSS variables unnecessarily.
- Before modifying CSS, inspect related stylesheets and understand how existing variables are used.
- When implementing UI changes, preserve the existing design system and visual consistency.
- Do not introduce arbitrary spacing, colors, dimensions, or styling values when existing design tokens are available.

### Design System First — Mandatory
- Before implementing any UI change, inspect the existing components, stylesheets, and design tokens.
- Reuse existing components and styling patterns wherever possible.
- Avoid introducing new design patterns or one-off styles without a clear justification.
- Prefer extending or composing existing components over creating new ones.
- Maintain visual consistency across the application.
- Ensure new UI follows the existing architecture, component conventions, and responsive behavior.
- Do not introduce unnecessary dependencies or duplicate UI implementations.

### Testing
- After every change, run `npm run test:run` and `npm run lint`.
- Never report completion unless both commands pass.
- Never modify existing tests to make them pass. If a test fails, stop and explain why.
- Prefer `getByRole` in tests.
- Use shared factories from `src/test/factories.ts`.
- Test user-visible behavior rather than implementation details.