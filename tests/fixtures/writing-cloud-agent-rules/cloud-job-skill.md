---
name: running-a-cloud-job
description: Use when running as a cloud job in this repository.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

The rules every cloud job on this repository follows.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

## The rules, in `reference.md` beside this file

- "Long runs": read it before running the preflight.
- "GitHub": read it before pushing.
