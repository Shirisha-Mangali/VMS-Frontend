---
name: commit-message
description: Propose a Conventional Commits-style message after finishing a task. Never runs git commit or git push itself.
---

After finishing a requested task, propose a commit message in the [Conventional Commits](https://www.conventionalcommits.org/) style (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, etc.), summarizing what changed and why.

Output the message in a fenced code block for the human to copy.

**Never run `git commit` or `git push`.** Committing and pushing are the human's decision, not this skill's.
