---
name: testing-conventions
description: Testing conventions for VMS_Frontend. Apply whenever adding a test framework, writing new tests, or writing new components/hooks/API modules that should be testable.
---

There is currently **no test framework installed** in this project (no `test` script in `package.json`, no Vitest/Jest/RTL in dependencies). This skill covers two situations: setting the framework up, and writing tests once it exists.

## If a test framework needs to be added

Recommend **Vitest** + **@testing-library/react** + `@testing-library/jest-dom` — it shares Vite's config/transform pipeline (no separate babel/webpack setup), matching the project's existing Vite-based tooling. Adding it is a new dependency and must go through the same approval path as any other dependency (see `code-review` skill) — don't add it silently as a side effect of an unrelated task.

## Test file conventions (once the framework exists)

- Co-locate tests next to the file they cover: `Component.tsx` → `Component.test.tsx`, in the same directory — not a parallel `__tests__/` tree.
- Test **behavior**, not implementation: assert on rendered output and user-facing state changes, not on internal hook call counts or state variable names.
- Mock at the `src/api/` boundary (e.g. `vi.mock('../../api/invitations')`), never mock `axios` directly — components only ever call `src/api/*` functions (per `react-conventions`), so that's the real seam.

## What must be covered

- **`ProtectedRoute` and `RoleGuard`** (`src/routes/`): the auth/authorization gate is the security boundary of the whole app — test redirect-to-login when unauthenticated, `ForbiddenPage` render when role doesn't match, and pass-through when it does.
- **Every form component** (`CreateInvitationForm`, `CheckInForm`, `CheckOutForm`, `AssignRoleForm`, etc.): validation error display, disabled/busy state during submit, and the error path when the API call rejects (matching the loading/error-state requirement in `react-conventions`).
- **`src/utils/validation.ts` and `src/utils/time.ts`**: pure functions are the cheapest, highest-value tests in the codebase — no rendering, no mocking, exhaustive edge cases (e.g. `isValidOtp` with non-6-digit input, `isFutureTimeIfToday` at exact midnight boundaries).
- **`AuthContext`/`RoleContext` providers**: token bootstrap-and-validate flow on mount, and the 401 → logout wiring from `client.ts`'s `registerUnauthorizedHandler`.

## What not to bother testing

- Purely presentational components with no logic (`LoadingSpinner`, `StatusBadge`, `EmptyState`) — a snapshot or no test at all is fine; don't inflate coverage numbers with tests that can't fail meaningfully.
- Don't write tests against `API_REFERENCE.md`-documented response shapes without also asserting on the TypeScript interface — if the doc and the interface diverge, that's a `contract-drift-check` problem, not a test-writing problem.
