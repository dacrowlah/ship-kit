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
| Main branch | `<branch>` | `<file that names it>` |
| Where worktrees live, and the command that makes one | `<path>`, `<command>` | `<file>` |
| Ignored files to copy into a new worktree | `<file>`, or none | `<file that says so>` |
| Full preflight: the checks a push needs | `<command>` | `<hook, CI workflow or rule that runs it>` |
| Preflight time on a developer machine | about `<time>` | `<file that states it, or the measured run>` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `<path>`: refuses `<what>`; runs `<command>` | `<the hook file>` |
| Heavy jobs, and how many may run at once | `<job>`: `<limit>` | `<file>` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats and design work | the top tier | `reference.md`, section 7 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `<file>` | `<file that says so>` |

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

One line for each fact above that is "not yet established", with what would establish it (a file, a command or a question for the owner). A settled fact's row gets its value and source, and its line goes.

- `<fact>`: `<what would establish it>`
