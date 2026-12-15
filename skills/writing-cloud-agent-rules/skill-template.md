---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `<URL>` | `<file that names it>` |
| Main branch | `<branch>` | `<file that names it>` |
| Setup command (also turns on the git hooks) | `<command>` | `<file that runs or documents it>` |
| Preflight: the checks a push needs | `<command>`, about `<time>` | `<hook, CI workflow or documented rule that runs it>` |
| The preflight's own steps, for the foreground fallback | `<command>`; `<command>` | `<file that defines the preflight as these steps>` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `<workflow file>`: `<what it runs, on which events>` | `<file>` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
