---
name: contract-drift-check
description: Re-verifies that VMS_Frontend's hand-maintained TypeScript types and src/api/ calls still match the real VMS-Backend contract. Invoke explicitly with /contract-drift-check; stops after writing a report for human review.
disable-model-invocation: true
---

## Purpose

`react-conventions` requires every API response type to match `API_REFERENCE.md` "exactly," but nothing re-checks that as the backend evolves — `API_REFERENCE.md` itself is a snapshot produced once by the `backend-discovery` skill, and `src/types/*.ts` / `src/api/*.ts` are hand-written against it. This skill re-runs discovery and diffs the result against what the frontend currently assumes, so drift gets caught before it causes a silent runtime mismatch (e.g. a field renamed on the backend, a route's auth requirement changed, a new required field added).

This is **read-only** against `VMS-Backend` (same constraint as `backend-discovery` — never edit anything under `VMS-Backend/`, reachable via `additionalDirectories` at its full path `D:/VMS/VMS-Backend/...`).

## Steps

1. If `VMS_Frontend/API_REFERENCE.md` doesn't exist yet, tell the human to run `/backend-discovery` first and stop — there's nothing to diff against.
2. Re-inspect the live backend the same way `backend-discovery` does: routes in `src/modules/<feature>/<feature>.routes.js` as mounted in `src/app.js` (not the dead `src/routes/` tree), Drizzle schema in `src/db/schema/owned/*.js` and `src/db/schema/external/employee.js`, auth/RBAC middleware per route.
3. Compare against three things in this project:
   - `API_REFERENCE.md`'s endpoint table and TypeScript interfaces — flag anything the live backend now contradicts (new/removed/renamed fields, changed types, changed auth requirement).
   - `src/types/*.ts` — flag any interface that no longer matches the (possibly updated) `API_REFERENCE.md`.
   - `src/api/*.ts` — each resource module documents the route + required role in comments (e.g. `invitations.ts`, `roles.ts`, `visits.ts`); flag any comment that no longer matches the live route.
4. Also re-check the two gaps already tracked in `FUTURE_IMPROVEMENTS.md` (no employee-search endpoint, no visit-categories listing endpoint) — note if either has since been added, since that would let `EmployeeIdLookup.tsx` and `CreateInvitationForm.tsx`'s raw-ID/UUID inputs finally be replaced with real pickers.

## Output

Write findings to `VMS_Frontend/CONTRACT_DRIFT.md` (create fresh each run, don't append):
- A short table: item (route / table / type), what's documented/assumed, what's actually live now, drift or none.
- Call out anything security-relevant first (an auth/role requirement that changed is more urgent than a renamed optional field).

## Stop condition

After writing `CONTRACT_DRIFT.md`, stop. Do not update `API_REFERENCE.md`, `src/types/`, or `src/api/` yourself — a human decides whether drift is real work or a stale doc, the same review gate `backend-discovery` already established.
