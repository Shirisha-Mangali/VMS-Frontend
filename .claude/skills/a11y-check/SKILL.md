---
name: a11y-check
description: Accessibility conventions for VMS_Frontend. Apply whenever writing or reviewing components, forms, modals, tables, or navigation in this project.
---

This app is used by front-desk staff and employees, often quickly and on shared kiosks — keyboard and screen-reader support are not optional.

## Baseline already established (don't regress these)

- Modals use `role="dialog"` + `aria-modal="true"` + a label (see `src/components/common/Modal.tsx`).
- Icon-only buttons (e.g. a modal's `×` close button) always get `aria-label`.
- Status/loading indicators use `role="status"` + `aria-live="polite"` (see `LoadingSpinner.tsx`).
- Error messages use `role="alert"` (see `ErrorBanner.tsx`) so screen readers announce them without a page reload.

## Checks to apply on new/changed code

**Modals (`Modal.tsx` and anything built on it, e.g. `ConfirmDialog.tsx`, form modals)**
- Focus must move into the modal on open (first focusable element or the dialog container) and return to the triggering element on close.
- `Escape` must close the modal; clicking the backdrop should call the same `onClose` as the close button.
- Focus must not escape the modal while open (trap tab/shift-tab within it).
- Prefer `aria-labelledby` pointing at the visible `<h2>` title over a duplicate `aria-label` string, so the label can't drift from the visible heading.

**Forms** (`LoginForm`, `CreateInvitationForm`, `CheckInForm`, `CheckOutForm`, `AssignRoleForm`, etc.)
- Every input has a `<label htmlFor>` tied to the input's `id` — no placeholder-only labels.
- Field-level validation errors are associated with their input via `aria-describedby`, and the input gets `aria-invalid="true"` when failing.
- Required fields are marked with `aria-required` or the native `required` attribute, not just a visual `*`.
- Submit buttons show a disabled/busy state (`aria-busy` or disabled + accessible "Working…" text) during async submission — don't rely on a spinner icon alone.

**Tables** (`InvitationsTable`, `TodayVisitsTable`, `AllVisitsTable`, `RoleAssignmentsTable`, `MasterRolesTable`)
- Use real `<table>`/`<thead>`/`<th scope="col">` markup, not divs styled as a grid.
- Row actions that are icon-only buttons need `aria-label`s that include enough context to disambiguate rows (e.g. `aria-label="Cancel invitation for Jane Doe"`, not just `"Cancel"`).
- Empty/loading states inside a table go through `EmptyState`/`LoadingSpinner`, not a silently blank `<tbody>`.

**Navigation** (`Navbar`, `Sidebar`, `NavSection`)
- The current route's nav link gets `aria-current="page"`.
- Nav landmarks use `<nav aria-label="...">` so multiple `<nav>` regions (top bar vs. sidebar) are distinguishable to screen readers.
- Role-gated nav items that are hidden (not just disabled) for the current user must not leave a focusable-but-invisible element behind.

**Status/color**
- `StatusBadge` and anything else that communicates state via color must also communicate it via text — never color alone.

## What this skill does not cover

Full WCAG audits, automated tooling (axe-core, Lighthouse CI) — if the project wants automated a11y regression checks later, that's a separate hook/CI step, not this skill. This skill is about not introducing new a11y regressions while writing code, not a substitute for a real audit.
