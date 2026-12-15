# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `<branch>` | `<file that names it>` |
| Where worktrees live, and the command that makes one | `<path>`, `<command>` | `<file>` |
| Ignored files to copy into a new worktree | `<file>`, or none | `<file that says so>` |
| Full preflight: the checks a push needs | `<command>` | `<the hook, CI workflow or documented rule that runs it>` |
| Preflight time on a developer machine | about `<time>` | `<file that states it, or the measured run>` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | `<command>` | `<file that runs or documents it>` |
| Pre-push hook: what it refuses and what it runs | `<path>`: `<what it refuses>`; runs `<command>` | `<the hook file>` |
| Heavy jobs, and how many may run at once on one machine | `<job>`: `<limit>` | `<file>` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | the top tier | `docs/process/shipping.md`, section 3 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `<file>` | `<file that says so>` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| `<rule, in its own words>` | `<file it came from>` |

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (`docs/process/shipping.md`, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. A quicker check helps while working and never stands in for it.
- The preflight times set the hang cap of a long run: three times the measured time, 60 minutes while unmeasured (`docs/process/cloud-agents.md`, long runs). Record each measured time in the facts with where it was measured.

## 3. The pre-push hook

- Every push runs the hook (see the facts); a push never skips it. When it refuses, follow the pre-push gate of `docs/process/shipping.md`.

## 4. Heavy jobs

- A heavy job is one the facts name as heavy (the preflight, a full suite, a build, a browser or device run). One machine runs at most the number of heavy jobs the facts allow, and one at a time while that is not yet established. Cloud jobs run in their own sandboxes and do not count.
- Before each local heavy dispatch, the lead reads the 1-minute load average `uptime` prints and waits while it is above the core count (see the facts).
- An agent waiting on a long run writes nothing for up to one wait call. It counts as stopped only after more than 10 minutes with no transcript change and no commit.

## 5. Cloud job prompts

A cloud job reads only what is pushed, so a job is dispatched only once its base is on the remote. Its prompt carries, in this order:

1. The first line: "Read `docs/process/cloud-agents.md` first; it binds this job."
2. A `Branch: <name>` line, and a `Base: <sha>` line when the branch starts somewhere other than `origin/<main branch>`.
3. The task: what to change, the files it touches, and what counts as done.
4. What the job cannot run here (see the facts), and who runs it instead.
5. For a job that continues an earlier job's branch, that job's final report: it is the starting review ledger.

Runs longer than one tool call follow the long-run section of `docs/process/cloud-agents.md`. A job's final report starts with "converged and pushed", "work in progress" or "unpushed"; a "Waiting for" line means it is still running. No second job starts on a branch until the first has reported or its session has stopped. The job pushes only its own branch; the lead opens the pull request.

## 6. The local implementer brief

Every brief to a local implementer says:

1. The worktree and the branch to work in.
2. The task, the files it touches, and what counts as done.
3. Run the simplification pass of `docs/process/review.md` once, on the first dispatch on the branch only, and record it in one line.
4. Commit, staging files by name.
5. Run the full preflight (see the facts) on the committed tree.
6. Report: the commits, the SHA the preflight ran on with its result and wall time, the one-line simplification-pass record, every call made where the brief was unclear, and that review has not run.

Review seats and pushes are the lead's: the implementer runs no review seat and does not push. The lead runs the review rounds of `docs/process/shipping.md` and pushes the reviewed commit.

## 7. Model tiers

- Review seats and design work run on the top model tier (`docs/process/shipping.md`, section 3); implementers on the tier the facts name. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.

## Not yet established

Each fact above whose value is "not yet established", one line each, with what would establish it (a file to read, a command to run, or a question for the owner). When one is settled, its row in the facts gets the value and its source and its line here goes.

- `<fact>`: `<what would establish it>`
