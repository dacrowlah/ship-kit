# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Agents work in a worktree under `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main`. Copy `.env.local` from the primary checkout into each new worktree: it is gitignored and the end-to-end tests read it.
- The end-to-end tests start a browser: run at most one preflight at a time on one machine.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch at most three cloud jobs a day.
- Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason.
- Cloud jobs follow the `running-a-cloud-job` skill.
- `running-a-cloud-job`: use when running as a cloud job in this repository, or when a job prompt names this skill (`.agents/skills/running-a-cloud-job/SKILL.md`)
- `dispatching-agent-work`: use before dispatching an agent (`.agents/skills/dispatching-agent-work/SKILL.md`)
