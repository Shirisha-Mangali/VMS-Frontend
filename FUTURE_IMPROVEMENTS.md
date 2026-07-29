# Future Development Notes

Suggestions and known gaps surfaced while building the frontend against
`VMS-Backend` as it exists today. These are backend follow-ups, not frontend
bugs — the frontend works around each of them with a stopgap (documented
in-app) rather than silently hiding the limitation.

## 1. No employee directory / search endpoint

**Gap:** `employee` is an external, read-only table with no route that
lists or searches it. There is no way for the frontend to look up "which
employees exist" or "find an employee by name."

**Where it bites today:**
- Create/Edit Invitation forms — `host_id` / `receiver_id` are plain numeric
  text inputs instead of a searchable picker
  (`src/components/invitations/CreateInvitationForm.tsx`,
  `UpdateInvitationForm.tsx`).
- Admin role screens — the `employeeId` field on Assign/Disable/Update Roles
  is also a raw numeric input (`src/components/roles/EmployeeIdLookup.tsx`).
  This component does resolve the ID to a real name via
  `GET /api/roles/employee/:employeeId` on blur, but only because that
  endpoint happens to exist for a different purpose — it's a lookup, not a
  search.

**Suggested fix:** add a read endpoint such as `GET /api/employees?search=`
(or `GET /api/employees` with pagination) returning at minimum
`{ id, employeename, email, department, isActive }` for active employees,
so the frontend can build a real autocomplete/picker in both places above.

## 2. No visit-categories listing endpoint

**Gap:** `POST /api/invitations` requires `visit_category_id` as a UUID, but
no route exposes the `visitCategories` table for the frontend to populate a
dropdown.

**Where it bites today:** `CreateInvitationForm.tsx` takes a raw UUID text
input for visit category, with a hint pointing at the three currently
seeded categories (`VMS-Backend/src/seeders/visitCategories.seed.js`):
Client Meeting, Interview, Vendor Visit. If those seed values change, the
hint text will go stale.

**Suggested fix:** add `GET /api/visit-categories` (ADMIN or any
authenticated employee) returning active categories as
`{ id, categoryName }[]`, mirroring the existing `GET /api/roles/master`
pattern, so the frontend can render a real dropdown instead of asking users
to paste UUIDs.

## Other minor backend observations (not blocking, worth a look)

- `src/db/schema/relations.js` references `emails` in `emailRelations` but
  never imports it — will throw a `ReferenceError` if that file is ever
  actually loaded/exercised.
- `getAllInvitations` and `getAllVisits` controllers read pagination
  straight from `req.query` even though `paginationValidator` already
  coerced/defaulted it onto `req.validated.pagination` — the validated
  values are computed and then discarded.
- `VISIT_ERRORS.NOT_FOUND` ("Visit log not found") is defined with
  `statusCode: 500` instead of `404`.
- `src/app.js` still has a couple of leftover debug routes (`/employees`
  hardcoded to a specific name, and `/sentry-test` which just throws) —
  worth removing before this goes past POC.
- Large blocks of commented-out legacy implementations remain in
  `invitation.service.js` / `visit.service.js` (pre-dating the current
  invitation-ID-based check-in/checkout flow) — candidates for cleanup.
