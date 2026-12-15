# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
- Cloud jobs never run `make deploy`; a maintainer deploys.
- Cloud jobs open a draft pull request when they finish.
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them.
