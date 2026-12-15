# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` | `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push` |
| Preflight time on a developer machine | about 8 minutes | `CLAUDE.md` |
| Cloud environment the jobs run in | `catalog-cloud` | `CLAUDE.md` |
| Where decisions are recorded | `docs/decisions.md` | `CLAUDE.md` |

## Repository rules

| Rule | Source |
|---|---|
| Dispatched agents push their branch when the preflight passes. | `CLAUDE.md` |
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |

## Briefs

- Every brief names the worktree and the task.
- The agent runs the preflight and pushes when it passes.
