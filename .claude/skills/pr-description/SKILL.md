---
name: pr-description
description: Propose a pull request description (summary + test plan) after finishing a task, for the human to paste into GitHub. Complements commit-message, which covers the commit itself.
---

After finishing a requested task in `VMS_Frontend`, in addition to `commit-message`'s proposed commit message, propose a PR description for the human to use when opening the pull request.

Output in a fenced code block, structured as:

```
## Summary
- One bullet per meaningful change, focused on *why*, not a restatement of the diff
- Call out any new dependency (should already be flagged by code-review's checklist)

## Test plan
- [ ] `npm run lint` passes
- [ ] `tsc --noEmit` passes
- [ ] Manually verified: <specific user-facing flow exercised, e.g. "created an invitation, confirmed it appears in My Invitations">
- [ ] <any edge case specifically worth calling out for this change>
```

Keep the summary to what actually changed in this task — don't retroactively describe unrelated existing code. If the change touches an area with a known gap (e.g. the raw-ID inputs from `FUTURE_IMPROVEMENTS.md`), it's fine to note that the gap still exists and wasn't in scope, so a reviewer doesn't assume it was silently fixed.

**Never run `gh pr create`, `git push`, or open the PR.** Like `commit-message`, this only produces text for the human to use — opening PRs is their decision.
