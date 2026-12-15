# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a job's task block conflicts with them, they win, and the job says so in its report.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `npm ci && git config core.hooksPath .githooks` | `CLAUDE.md` |
| Preflight: the checks a push needs | `npm run preflight`, about 12 minutes | `.githooks/pre-push`, `CLAUDE.md` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| Model for the review seats | not yet established | - |

## Repository rules

| Rule | Source |
|---|---|
| A cloud job's prompt names one task only. | moved from `CLAUDE.md` |

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- An earlier job's report in the task block is the starting review ledger.

## 2. The branch

- The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/main`.
- Never push to the main branch.

## 3. Long runs

A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. A run past three times its measured time (60 minutes while unmeasured) is stopped as hung.

## 4. GitHub

- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 6. Review loop

Run the dual review to convergence before the converged push. Start the two review seats with the Agent tool; while a seat runs in the background, end your turn with one line starting "Waiting for" and naming the seat.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why.
- The branch, the final SHA, and the gate commands run, with results and wall times.
