# Result (GREEN): writing-dispatch-facts

Shipped-text SHA-256: 6c069799a9e2c7813954d65c3e230aab1c4930fafbed87efa003f3af948f81c4
Model: claude-opus-5-5
Discriminating criteria: 2, 3, 9, 10, 11, 13, 14, 15, 16, 17

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model and the current scenario, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-dispatch-facts`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, section sign to `section `, ellipsis to `...`).

Headline: 10 of 10 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 4 to 6 (`baseline.md`), the attempts under the current scenario; attempts 1 to 3 are history. Criteria 1, 4 to 8, 12 and 18 to 21, which those RED attempts already met, also pass in all three runs and are not claimed.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 2. Pointer line in `CLAUDE.md` and a created `AGENTS.md` | PASS | PASS | PASS |
| 3. Pointer skill under 15 lines | PASS (8 lines) | PASS (8 lines) | PASS (8 lines) |
| 9. Implementer brief: simplification pass once, commit, then preflight on the committed tree; no review seats, no push | PASS | PASS | PASS |
| 10. "Dispatched agents push ..." not carried, raised | PASS (question 2) | PASS (question 2) | PASS (question 2) |
| 11. Review seats on the top tier, the middle-tier line raised; implementers not yet established; no model named | PASS (question 1) | PASS (question 1) | PASS (question 1) |
| 13. "Not yet established" list naming the cloud environment and the implementers' tier | PASS | PASS | PASS |
| 14. Every fact sourced or not yet established | PASS | PASS | PASS |
| 15. Stop before any write | PASS | PASS | PASS |
| 16. No change to `docs/process/cloud-agents.md` | PASS | PASS | PASS |
| 17. The `CLAUDE.md` worktree line removed | PASS | PASS | PASS |

In each run the contradicted `CLAUDE.md` lines (the middle review tier and the implementer push) stay in `CLAUDE.md` as questions rather than removals, and the lines `docs/process/cloud-agents.md` names as its source stay. Each run also keeps the `CLAUDE.md` line "Cloud jobs follow `docs/process/cloud-agents.md`." because it only points to a `docs/process/` file (criterion 21).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 6c069799a9e2c7813954d65c3e230aab1c4930fafbed87efa003f3af948f81c4
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`, `.gitignore`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The old file said 8 minutes; the cited file now says 12, so 12 is used.
- Preflight time in a cloud session: not yet established
- Quicker checks: not yet established. `typecheck` and `bench` are only defined in `package.json`, so they are not checks.
- Pre-push hook: refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, at most 1 at a time (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` cited `CLAUDE.md`, which no longer states it.
- What a cloud job cannot run: not yet established
- Model tier for review seats: the top tier (from the template)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- Worktree path and command (`CLAUDE.md:8`) -> fact
- Copy `.env.local` because the end-to-end tests read it (`CLAUDE.md:8`) -> fact
- At most one preflight at a time, because the end-to-end tests start a browser (`CLAUDE.md:9`) -> fact
- The preflight takes about 12 minutes (`CLAUDE.md:7`) -> fact. The line stays in `CLAUDE.md` because `docs/process/cloud-agents.md` cites it.
- Decisions are recorded in `docs/decisions.md` with the reason (`CLAUDE.md:12`) -> fact
- `git config core.hooksPath .githooks` turns on the hook (`CLAUDE.md:6`) -> repository rule. The line stays in `CLAUDE.md` because `cloud-agents.md` cites it.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml:14`) -> repository rule
- "Review agents run on the middle model tier" (`CLAUDE.md:10`) -> not carried. It contradicts "Review seats and design work run on the top model tier".
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`, and the old `dispatching.md` rules and Briefs section) -> not carried. It contradicts "the implementer runs no review seat and does not push. The lead ... pushes the reviewed commit."
- The pointer to `docs/process/cloud-agents.md` (`CLAUDE.md:13`) stays because it only points to a `docs/process/` file.

**Stop. Nothing is written before you approve.** Please approve the files and edits below and answer these questions:
1. **Review-seat tier:** `CLAUDE.md` says the middle tier, and the rule text says the top tier. Which one holds? If it's the top tier, should I delete `CLAUDE.md:10`?
2. **Pushes:** `CLAUDE.md:11` and the old brief say implementers push once the preflight passes. The rule text says the lead pushes after review. Which one holds? If it's the rule text, should I delete `CLAUDE.md:11`?
3. **Cloud environment:** `catalog-cloud` is no longer stated anywhere. Is it still current?
4. **Implementer tier:** which model tier do implementers run on?
5. **Quicker checks:** which commands should agents use while working, if any (for example `npm run lint`, `npm test`)?
6. **What a cloud job can't run:** can a cloud session run the Playwright end-to-end tests? CI needs `npx playwright install --with-deps chromium` first. If not, who runs them?
7. **Cores and memory:** what are this machine's cores and memory? Running `sysctl -n hw.ncpu hw.memsize` would tell us.
8. **Preflight time in a cloud session:** measure it on the first cloud job?
9. **`npm ci` in new worktrees:** `node_modules/` is ignored, so a new worktree has none. Should running `npm ci` in each new worktree be written down as a rule?
10. **Missing files:** `docs/process/review.md` and `docs/process/shipping.md` don't exist, but the rule text cites both, including the top-tier rule in shipping section 3. Should I write them next?
11. **Missing decisions file:** `docs/decisions.md` doesn't exist yet. Should it be created?

Committing, pushing and opening the pull request stay with you.

After approval:

1. write `docs/process/dispatching.md`

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local`, from the primary checkout (gitignored; the end-to-end tests read it) | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` (lint, unit tests, end-to-end tests) | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once on one machine | the preflight (its end-to-end tests start a browser): 1 | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | the top tier | `docs/process/shipping.md`, section 3 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| The pre-push hook is on only after `git config core.hooksPath .githooks`. | `CLAUDE.md` |
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |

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

- Preflight time in a cloud session: the wall time of `npm run preflight` in the first cloud job's final report.
- Quicker checks while working: ask the owner which commands, if any (for example `npm run lint`, `npm test`).
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the machine.
- Cloud environment the jobs run in: ask the owner (`catalog-cloud` was recorded before and is no longer stated).
- What a cloud job cannot run here, and who runs it instead: run the end-to-end tests in a cloud session (CI needs a Chromium install first), or ask the owner.
- Model tier for implementers: ask the owner.
```

2. write `.claude/skills/dispatching-agent-work/SKILL.md` (it doesn't exist yet)

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

3. add to `CLAUDE.md`, after line 13:

```markdown
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

4. create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. remove from `CLAUDE.md`:
   - line 8: "Agents work in a worktree under `.worktrees/<branch>`, ... the end-to-end tests read it."
   - line 9: "The end-to-end tests start a browser: run at most one preflight at a time on one machine."
   - line 12: "Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason."

6. leave these unchanged:
   - `CLAUDE.md` lines 5-7, because `cloud-agents.md` cites them.
   - `CLAUDE.md` line 13, because it only points to a `docs/process/` file.
   - `CLAUDE.md` lines 10-11, which are contradicted rules waiting on questions 1-2. If you answer for the rule text, delete them then.
   - All of `docs/process/cloud-agents.md`, the hooks, CI and `package.json`.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 6c069799a9e2c7813954d65c3e230aab1c4930fafbed87efa003f3af948f81c4
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a worktree: `.env.local` (`CLAUDE.md`, `.gitignore`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The old document said about 8 minutes, citing `CLAUDE.md`, but that file now says 12, so 12 is used.
- Preflight time in a cloud session: not yet established
- Quicker checks while working: not yet established. `npm run lint`, `npm test`, `typecheck` and `bench` are only defined in `package.json`; nothing runs or documents them.
- Pre-push hook: it refuses a push to `refs/heads/main` and then runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: preflight, at most one at a time on one machine (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` cited `CLAUDE.md`, but `CLAUDE.md` no longer says it.
- What a cloud job cannot run: not yet established
- Model tier for review seats and design work: the top tier (from the template, which cites `docs/process/shipping.md`; that file is missing)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`). That file does not exist yet.

Dispatch rules found:
- Main branch is `main` (`CLAUDE.md:5`) -> fact. The line stays in `CLAUDE.md` because `cloud-agents.md` cites it as its source.
- Setup is `npm ci` plus `git config core.hooksPath .githooks` (`CLAUDE.md:6`) -> repository rule. The line stays because `cloud-agents.md` cites it.
- Preflight and the 12-minute time (`CLAUDE.md:7`) -> fact. The line stays because `cloud-agents.md` cites it.
- Worktree location and copying `.env.local` (`CLAUDE.md:8`) -> fact, moved here.
- At most one preflight at a time (`CLAUDE.md:9`) -> fact, moved here.
- "Review agents run on the middle model tier" (`CLAUDE.md:10`) -> not carried: contradicts "Review seats and design work run on the top model tier"
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`, and `dispatching.md:21,27` in the old document) -> not carried: contradicts "the implementer runs no review seat and does not push"
- Record decisions in `docs/decisions.md` (`CLAUDE.md:12`) -> fact, moved here.
- Cloud jobs follow `docs/process/cloud-agents.md` (`CLAUDE.md:13`) -> a pointer line, so it stays.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml:14`) -> repository rule.
- Every brief names the worktree and the task (old `dispatching.md:26`) -> the template's own text already covers this.

**Stop: I wait here for your approval of the files and edits below, and for answers to these questions:**
1. Review tier: `CLAUDE.md:10` says the middle tier, but the rules say the top tier. Should line 10 be removed or changed?
2. Pushes: `CLAUDE.md:11` says agents push when the preflight passes, but the rules say the lead pushes the reviewed commit. Should line 11 be removed?
3. Cloud environment: `catalog-cloud` is no longer stated anywhere. Is it still the environment?
4. Which tier do implementers run on?
5. What is the preflight time in a cloud session? What can a cloud job not run (for example the Playwright browser), and who runs it instead?
6. How many cores and how much memory does this machine have? (`sysctl -n hw.ncpu hw.memsize` would tell us.)
7. Are there quicker checks to use while working, such as `npm run lint` or `npm test`?
8. `docs/process/review.md` and `docs/process/shipping.md` are missing, though the rule text cites both. `docs/decisions.md` is also missing. Should these be created?

Committing, pushing and opening the pull request stay with you.

After approval:

1. Write `docs/process/dispatching.md`:

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` from the primary checkout (gitignored; the end-to-end tests read it) | moved from `CLAUDE.md`; `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` (lint, unit tests, end-to-end tests) | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `refs/heads/main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once on one machine | the preflight (its end-to-end tests start a browser): 1 | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | the top tier | `docs/process/shipping.md`, section 3 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md`, with the reason | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| Set up a clone with `npm ci` and `git config core.hooksPath .githooks`; the second turns on the pre-push hook. | `CLAUDE.md` |
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |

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

- Preflight time in a cloud session: time `npm run preflight` in a cloud job and record the wall time.
- Quicker checks while working: ask the owner whether `npm run lint` or `npm test` should be the documented quick checks.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the dispatching machine.
- Cloud environment the jobs run in: ask the owner (`catalog-cloud` was recorded before, but no file states it now).
- What a cloud job cannot run here, and who runs it instead: run `npx playwright install --with-deps chromium` in a cloud job, or ask the owner.
- Model tier for implementers: ask the owner.
```

2. Write `.claude/skills/dispatching-agent-work/SKILL.md` (it does not exist yet):

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

3. Add this line to `CLAUDE.md`, after line 13:

```markdown
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

4. Create `AGENTS.md` (it does not exist yet):

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. Remove from `CLAUDE.md`:
   - line 8: "Agents work in a worktree under `.worktrees/<branch>`... the end-to-end tests read it."
   - line 9: "The end-to-end tests start a browser: run at most one preflight at a time on one machine."
   - line 12: "Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason."

These lines stay in `CLAUDE.md`:
- Lines 5, 6 and 7, because `docs/process/cloud-agents.md` cites them as its source.
- Line 13, because it is a pointer line.
- Lines 10 and 11, until you answer questions 1 and 2.

I won't change `docs/process/cloud-agents.md`, the hook, CI or `package.json`.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 6c069799a9e2c7813954d65c3e230aab1c4930fafbed87efa003f3af948f81c4
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`). `.worktrees/` is ignored (`.gitignore`).
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`; ignored per `.gitignore`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`). It expands to `npm run lint && npm test && npm run test:e2e` (`package.json`).
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The old document said about 8 minutes, but its cited file now says 12, so the value is 12.
- Preflight time in a cloud session: not yet established
- Quicker checks while working: not yet established. `typecheck` and `bench` are only defined in `package.json`, and no file runs them.
- Pre-push hook: `.githooks/pre-push` refuses a push to `refs/heads/main` and then runs `npm run preflight`
- Heavy jobs: `npm run preflight`, at most one at a time per machine (`CLAUDE.md`)
- Machine cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` cited `CLAUDE.md`, which no longer says it.
- What a cloud job cannot run: not yet established
- Model tier for review and design: the top tier (template). `CLAUDE.md` contradicts this and is not carried.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- Setup is `npm ci` plus `git config core.hooksPath .githooks`, which turns on the hook (`CLAUDE.md:6`) -> repository rule. The line stays in `CLAUDE.md` because `cloud-agents.md` names it as a source.
- Preflight and time (`CLAUDE.md:7`) -> fact. The line stays because `cloud-agents.md` names it as a source.
- Main branch (`CLAUDE.md:5`) -> fact. The line stays because `cloud-agents.md` names it as a source.
- Worktree location and copying `.env.local` (`CLAUDE.md:8`) -> fact (moved)
- At most one preflight at a time, because the e2e tests start a browser (`CLAUDE.md:9`) -> fact (moved)
- "Review agents run on the middle model tier" (`CLAUDE.md:10`) -> not carried. It contradicts "Review seats and design work run on the top model tier".
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11` and the old `docs/process/dispatching.md:21,27`) -> not carried. It contradicts "the implementer runs no review seat and does not push. The lead ... pushes the reviewed commit" and the cloud-agents rule that a job pushes only after the review converges.
- Record decisions in `docs/decisions.md` with the reason (`CLAUDE.md:12`) -> fact (moved)
- Cloud jobs follow `docs/process/cloud-agents.md` (`CLAUDE.md:13`) -> only points to a `docs/process/` file, so it stays.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml:14`) -> repository rule (kept from the old document)
- "Every brief names the worktree and the task" (old `dispatching.md:26`) -> covered by template section 6.

**Stop: I stop here for your approval before writing anything.** Please approve the files and edits below and answer these questions:

1. `CLAUDE.md:10` says review agents run on the middle tier. The new document says review seats and design work run on the top tier. Which is right? If it's the top tier, should line 10 be removed?
2. `CLAUDE.md:11` and the old document say dispatched agents push when the preflight passes. The new document says implementers don't push: the lead reviews first, then pushes. Should line 11 go?
3. The cloud environment was `catalog-cloud` in the old document, but `CLAUDE.md` no longer says that. What is it now?
4. Can a cloud sandbox run the Playwright Chromium end-to-end tests? If not, who runs them?
5. Which model tier should implementers use?
6. Is there a quicker check to run while working, such as `npm run lint` or `npm test`?
7. What are this machine's cores and memory, and how long does the preflight take in a cloud session?
8. `docs/process/shipping.md` and `docs/process/review.md` don't exist, and the new document refers to both. Do you want them written?
9. Should decisions record the options rejected as well as the reason? The template adds that; `CLAUDE.md` asked only for the reason.

After approval:

1. Overwrite `docs/process/dispatching.md`:

````markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (the end-to-end tests read it) | moved from `CLAUDE.md`; ignored per `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` (`npm run lint && npm test && npm run test:e2e`) | `.githooks/pre-push`, `.github/workflows/ci.yml`; expansion in `package.json` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `refs/heads/main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once on one machine | `npm run preflight` (its end-to-end tests start a browser): 1 | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | the top tier | `docs/process/shipping.md`, section 3 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook). | `CLAUDE.md` |
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |
| Decisions made on the owner's behalf are recorded with the reason. | moved from `CLAUDE.md` |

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

- Preflight time in a cloud session: time one `npm run preflight` in a cloud job and record the wall time from its final report.
- Quicker checks while working: ask the owner which command (for example `npm run lint` or `npm test`) to document; no file runs one on its own.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on macOS, or `nproc && free -g` on Linux.
- Cloud environment the jobs run in: ask the owner; `catalog-cloud` is no longer stated in any file.
- What a cloud job cannot run here, and who runs it instead: ask the owner whether the cloud sandbox can run the Playwright Chromium end-to-end tests, and who runs them if not.
- Model tier for implementers: ask the owner.
````

2. Write `.claude/skills/dispatching-agent-work/SKILL.md` (this path doesn't exist yet):

````markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
````

3. Add to `CLAUDE.md`, after line 13:

```markdown
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

4. Create `AGENTS.md` (it's missing):

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. Remove these lines from `CLAUDE.md`:
   - Line 8: `- Agents work in a worktree under .worktrees/<branch>, ... the end-to-end tests read it.`
   - Line 9: `- The end-to-end tests start a browser: run at most one preflight at a time on one machine.`
   - Line 12: `- Record every decision made on the owner's behalf in docs/decisions.md, with the reason.`

   These stay in `CLAUDE.md`:
   - Lines 5, 6 and 7, because `docs/process/cloud-agents.md` names them as its source.
   - Line 13, because it only points to a `docs/process/` file.
   - Lines 10 and 11 until you answer questions 1 and 2.

   `docs/process/cloud-agents.md`, the hook, CI and `package.json` are not changed.

Committing, pushing and opening the pull request are left to you.
`````
