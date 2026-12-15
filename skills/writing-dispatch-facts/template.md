# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. A quicker check helps while working and never stands in for it.
- The preflight times set the hang cap of a long run: three times the measured time, 60 minutes while unmeasured (the `running-a-cloud-job` skill, long runs). Record each measured time in the facts with where it was measured.

## 3. The pre-push hook

- Every push runs the hook (see the facts); a push never skips it. When it refuses, follow the pre-push gate of the `shipping-a-branch` skill.

## 4. Heavy jobs

- A heavy job is one the facts name as heavy (the preflight, a full suite, a build, a browser or device run). One machine runs at most the number of heavy jobs the facts allow, and one at a time while that is not yet established. Cloud jobs run in their own sandboxes and do not count.
- Before each local heavy dispatch, the lead reads the 1-minute load average `uptime` prints and waits while it is above the core count (see the facts).
- An agent waiting on a long run writes nothing for up to one wait call. It counts as stopped only after more than 10 minutes with no transcript change and no commit.

## 5. Cloud job prompts

A cloud job reads only what is pushed, so a job is dispatched only once its base is on the remote. Its prompt carries, in this order:

1. The first line: "Use the `running-a-cloud-job` skill first; it binds this job."
2. A `Branch: <name>` line, and a `Base: <sha>` line when the branch starts somewhere other than `origin/<main branch>`.
3. The task: what to change, the files it touches, and what counts as done.
4. What the job cannot run here (see the facts), and who runs it instead.
5. For a job that continues an earlier job's branch, that job's final report: it is the starting review ledger.

Runs longer than one tool call follow the long-run section of the `running-a-cloud-job` skill. A job's final report starts with "converged and pushed", "work in progress" or "unpushed"; a "Waiting for" line means it is still running. No second job starts on a branch until the first has reported or its session has stopped. The job pushes only its own branch; the lead opens the pull request.

## 6. The local implementer brief

Every brief to a local implementer says:

1. The worktree and the branch to work in.
2. The task, the files it touches, and what counts as done.
3. Run the simplification pass of the `reviewing-changes` skill once, on the first dispatch on the branch only, and record it in one line.
4. Commit, staging files by name.
5. Run the full preflight (see the facts) on the committed tree.
6. Report: the commits, the SHA the preflight ran on with its result and wall time, the one-line simplification-pass record, every call made where the brief was unclear, and that review has not run.

Review seats and pushes are the lead's: the implementer runs no review seat and does not push. The lead runs the review rounds of the `shipping-a-branch` skill and pushes the reviewed commit.

## 7. Model tiers

- Review seats and design work run on the top model tier (the `shipping-a-branch` skill, section 3); implementers on the tier the facts name. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.
