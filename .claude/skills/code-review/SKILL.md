---
name: code-review
description: Self-review checklist to run before marking any task done in this project.
---

Before marking anything "done," verify:

- [ ] Matches this project's coding standards (see `react-conventions`).
- [ ] No hardcoded secrets or URLs.
- [ ] Lint passes.
- [ ] `tsc --noEmit` passes.
- [ ] The change is scoped to what was actually asked — nothing extra.
- [ ] No new dependency was added without approval.

If any item fails, fix it before reporting the task complete, or explain to the user why it can't be fixed right now.
