---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` | `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push` |
| Preflight time on a developer machine | about 8 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once | the preflight: one at a time | `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | `catalog-cloud` | `CLAUDE.md` |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats and design work | the top tier | `reference.md`, section 7 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

- Preflight time in a cloud session: measure one run.
- This machine's cores and memory: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
