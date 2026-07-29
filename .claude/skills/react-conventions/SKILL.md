---
name: react-conventions
description: Coding conventions for VMS_Frontend (React + TypeScript). Apply whenever writing or reviewing components, API client code, or types in this project.
---

## Component rules

- Functional components + hooks only. No class components.
- One component per file.

## Types

- Define a TypeScript interface for every API response shape.
- Interfaces must match `API_REFERENCE.md` exactly — if a field isn't documented there, don't invent it; flag the mismatch instead of guessing.

## API calls

- Isolate all API calls in `src/api/`, one file per backend resource (e.g. `src/api/visits.ts` for the visits endpoints).
- Components call functions from `src/api/`, never `fetch`/`axios` directly.

## Data-fetching components

- Every component that fetches data must handle both a loading state and an error state — no component may assume the request always succeeds.
