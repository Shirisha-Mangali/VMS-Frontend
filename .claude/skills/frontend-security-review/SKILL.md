---
name: frontend-security-review
description: Frontend-specific security checks for VMS_Frontend, beyond the secrets/URL check already in code-review. Apply whenever writing or reviewing auth code, forms that render user/visitor-supplied data, or anything touching tokens.
---

`code-review` already checks for hardcoded secrets/URLs. This skill covers frontend-specific risk classes that checklist doesn't reach.

## Token handling

- Tokens live in `sessionStorage` via `src/api/tokenStore.ts` **by design** — tab-scoped, cleared on browser close, deliberately not `localStorage`. Don't "fix" this to `localStorage` for persistence convenience; that trades a real XSS-exfiltration mitigation for UX polish. If persistence across restarts is genuinely needed, that's a product decision for a human, not a silent code change.
- Never `console.log` a token, a full `Authorization` header, or a decoded JWT payload — even in a temporary debug statement. Remove debug logging of auth state before considering a task done.
- The current login flow (`LoginForm.tsx`) is an intentional **dev-mode stopgap** (paste-a-JWT) documented as pending real Azure AD/MSAL integration — don't treat its informality as license to skip validation elsewhere; it still round-trips through `GET /api/roles/me` to confirm the token is real before trusting it.

## Rendering untrusted data

Visitor names, purposes, and other invitation fields are user/visitor-supplied and rendered throughout `InvitationsTable`, `InvitationDetailCard`, `TodayVisitsTable`, etc.
- Never use `dangerouslySetInnerHTML` on any visitor/invitation/employee field. Plain JSX text interpolation is already safe (React escapes by default) — don't reach for raw HTML injection for formatting convenience.
- If a field ever needs rich formatting, sanitize server-side or with a vetted sanitizer library, not by hand-rolling a regex strip.

## OTP handling

Check-in/checkout OTPs (`CheckInForm`, `CheckOutForm`) are validated client-side via `isValidOtp` (6-digit format check) purely for UX — the backend re-validates and is the actual source of truth (OTPs are hashed server-side). Don't add client-side OTP *verification* logic (e.g., comparing against a value fetched to the client) — the OTP's hash must never be exposed to the frontend at all.

## Error messages

`ErrorBanner` renders `AppError.message`/`errors[]` directly from the backend. Since the backend's centralized error handler already sanitizes what it sends (per `VMS-Backend`'s `error.middleware.js`), the frontend doesn't need additional filtering — but never enrich an error message client-side with anything from local state that could leak (e.g., don't append a raw request payload or token to a displayed error for "debugging").

## Environment/config

- `VITE_API_BASE_URL` is the only expected env var (`.env.example`). Any new `VITE_*` variable is bundled into the client build and is **public** — never put a secret behind a `VITE_` prefix; that's a build-time leak, not a runtime one, so it can't be fixed after the fact without rotating whatever it was.
