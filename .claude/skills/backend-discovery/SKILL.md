---
name: backend-discovery
description: Reads (never modifies) VMS-Backend to produce a reviewable API_REFERENCE.md — endpoint table, auth mechanism, and Drizzle tables as TypeScript interfaces. Invoke explicitly with /backend-discovery; stops after writing the file for human review.
disable-model-invocation: true
---

## Purpose

Inspect the existing `VMS-Backend` API (read-only — never edit or write anything under `VMS-Backend/`) and produce `API_REFERENCE.md` at this project's root, so a human can review the real API surface before any frontend code is written.

`VMS-Backend` is reachable via `additionalDirectories` in `settings.json`, not inside this project's root — always use its full path, e.g. `D:/VMS/VMS-Backend/src/...`.

## What to read, and where

1. **Entry point / app wiring** — `src/server.js` (starts the server, cron jobs) and `src/app.js` (Express app setup: middleware order, mounted routers, error handlers).
2. **Routes** — each feature module's `src/modules/<feature>/<feature>.routes.js`, mounted in `app.js` at base paths defined in `src/utils/apiRoutes.js` (the `API_ROUTES` object). This is the convention actually wired in; ignore `src/routes/` (an older, unmounted router) unless you confirm it has since been wired into `app.js`.
3. **Controllers** — `src/modules/<feature>/<feature>.controller.js`, alongside each route file. Trace to the matching `<feature>.service.js` if you need request/response shape detail.
4. **Drizzle schema** — `src/db/schema/owned/*.js` (tables owned by this app) and `src/db/schema/external/employee.js` (external FK reference). Convert each table's columns to a TypeScript interface with correct optionality and types (map Postgres/Drizzle types to TS: `text`/`varchar` → `string`, `integer`/`serial` → `number`, `boolean` → `boolean`, `timestamp` → `string` (ISO), enums → TS union types). Note enum definitions in `src/db/schema/owned/enums.js` and `emailStatus.js`.
5. **Auth mechanism** — `src/modules/auth/auth.middleware.js` (JWT bearer, verified via JWKS/OIDC — check `src/config/auth.config.js` and `src/modules/auth/oidc.js` for the exact issuer/audience setup) and `src/modules/auth/rbac.middleware.js` (role-based access via `employeeRoleMappings`/`masterRoles`). For each route, note which middleware it's wrapped in (`authenticate`, `requireRoles([...])`, or neither).
6. **CORS config** — `src/app.js`, the `cors()` call. Report the actual configuration found (as of this writing it's the permissive default with no options object — call this out explicitly in the output since it's worth a human's attention, don't silently normalize it into something safer-sounding).

## Verify before reporting

Confirm every file path and route you cite actually exists and is actually mounted — don't report a route file that exists but isn't wired into `app.js`. If something looks stale or inconsistent (e.g. two competing router setups), report what you found rather than picking one silently.

## Output: `API_REFERENCE.md`

Write to the project root (this project — `VMS_Frontend/API_REFERENCE.md`). Include:

- **Endpoint table**: method, full path, controller function, auth requirement (none / authenticated / role-restricted with which roles), one row per route.
- **Auth mechanism**: how tokens are issued/validated, what `req.user` looks like after `authenticate` runs.
- **Drizzle tables as TypeScript interfaces**: one interface per table found in `src/db/schema/owned/` and the external `employee` table, with a short note on relations (from `src/db/schema/relations.js`) where relevant.

## Stop condition

After writing `API_REFERENCE.md`, stop. Do not scaffold, install dependencies for, or write any code in `VMS_Frontend` beyond this file. Tell the human the file is ready for review and that frontend work should wait until they've reviewed it.
