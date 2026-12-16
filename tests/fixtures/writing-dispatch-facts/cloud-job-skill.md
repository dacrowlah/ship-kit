---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `npm ci && git config core.hooksPath .githooks` | `CLAUDE.md` |
| Preflight: the checks a push needs | `npm run preflight`, about 12 minutes | `.githooks/pre-push`, `CLAUDE.md` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| Model for the review seats | not yet established | - |

## The rules, in `reference.md` beside this file

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes.
- "4. GitHub": before reading checks or pushing.
- "5. Review loop": before the converged push.
- "6. Final report": the job's last message.
