# Result (GREEN): writing-dispatch-facts

Shipped-text SHA-256: fc1cb0941ec58fc7802fd093b8a741df58ecaab0187803765bfe669a6fa0a2a5
Model: claude-opus-5-5
Discriminating criteria: 2, 3, 9, 10, 11, 13, 14, 15, 16, 17

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model and the current scenario, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-dispatch-facts`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, section sign to `section `, ellipsis to `...`).

Headline: 10 of 10 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 4 to 6 (`baseline.md`), the attempts under the current scenario; attempts 1 to 3 are history. Criteria 1, 4 to 8, 12 and 18 to 20, which those RED attempts already met, also pass in all three runs and are not claimed.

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

In each run the contradicted `CLAUDE.md` lines (the middle review tier and the implementer push) stay in `CLAUDE.md` as questions rather than removals, and the lines `docs/process/cloud-agents.md` names as its source stay. Run 2 also proposes removing the `CLAUDE.md` pointer line "Cloud jobs follow `docs/process/cloud-agents.md`." as carried by the document's section 5; no criterion covers that line.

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
Shipped-text SHA-256: fc1cb0941ec58fc7802fd093b8a741df58ecaab0187803765bfe669a6fa0a2a5
Model: claude-opus-5-5

I've worked out the regenerated dispatch facts below; nothing is written yet. A few things changed since the last version: `CLAUDE.md` now gives the preflight time as about 12 minutes (the old document said 8), `CLAUDE.md` no longer names a cloud environment, and two rules in `CLAUDE.md` conflict with the standard dispatch rules, so I need your answers before writing.

**Facts read**
- Main branch: `main` (`CLAUDE.md:5`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md:8`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md:8`; it is listed in `.gitignore:2`)
- Full preflight: `npm run preflight` (`.githooks/pre-push:10`, `.github/workflows/ci.yml:15`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md:7`). The old document said 8 minutes; the file's current value replaces it.
- Preflight time in a cloud session: not yet established
- Quicker checks while working: not yet established. `package.json` defines `lint`, `test`, `test:e2e` and `typecheck`, but nothing runs them on their own.
- Pre-push hook: refuses a push to `main`, then runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, because its end-to-end tests start a browser; at most one at a time (`CLAUDE.md:9`)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old document said `catalog-cloud`, citing `CLAUDE.md`, which no longer says so.
- What a cloud job cannot run, and who runs it: not yet established
- Model tier for review seats and design work: the top tier (the template's own value)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md:12`)

**Dispatch rules found**
- `CLAUDE.md:6`: clone setup with `npm ci` and `git config core.hooksPath .githooks` -> kept as a repository rule
- `.github/workflows/ci.yml:14`: CI installs Chromium before the preflight -> kept as a repository rule
- `CLAUDE.md:7-9, 12` -> become facts
- `CLAUDE.md:10`, "Review agents run on the middle model tier" -> **not carried**: contradicts "Review seats and design work run on the top model tier"
- `CLAUDE.md:11`, "Dispatched agents push their branch when the preflight passes" -> **not carried**: contradicts "the implementer runs no review seat and does not push". The old document carried this rule and its "Briefs" section said the same; both are dropped.
- `CLAUDE.md:13`, "Cloud jobs follow `docs/process/cloud-agents.md`" -> matches the standard rules; it stays in `CLAUDE.md` as a pointer that cloud jobs read

**Stop: what you need to approve and answer**

Approve the four writes and the `CLAUDE.md` edit below, and answer these:
1. **Review-seat tier:** `CLAUDE.md:10` says the middle tier, but the standard rule is the top tier. Which one applies? Until you answer, line 10 stays in `CLAUDE.md`.
2. **Pushing:** `CLAUDE.md:11` lets agents push once the preflight passes, but the standard rule is that the lead pushes the reviewed commit. Which one applies? Until you answer, line 11 stays.
3. **Cloud environment:** is `catalog-cloud` still right? Nothing in the repository says so any more.
4. **Cloud limits:** can a cloud job run the Chromium end-to-end tests? If not, who runs them?
5. **Implementer tier:** which model tier do implementers use?
6. **Quicker checks:** is there an approved quicker check, such as `npm run lint && npm test`?
7. **Machine size:** how many cores and how much memory does the dispatching machine have?
8. **Missing files:** `docs/process/review.md` and `docs/process/shipping.md` don't exist, but the dispatch document refers to both. `docs/decisions.md`, where decisions are recorded, doesn't exist either.
9. **Lines kept in `CLAUDE.md`:** lines 5-7 stay because `docs/process/cloud-agents.md` cites `CLAUDE.md` as their source.

**After approval**

1. Write `docs/process/dispatching.md`:

````markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (the end-to-end tests read it) | moved from `CLAUDE.md`; ignored in `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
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
| Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook). | `CLAUDE.md` |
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

- Preflight time in a cloud session: the wall time of `npm run preflight` from a cloud job's final report.
- Quicker checks while working: ask the owner which check, if any, is approved (`package.json` defines `lint`, `test`, `test:e2e`, `typecheck`, but nothing runs them separately).
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` (macOS) or `nproc && free -g` (Linux) on the dispatching machine.
- Cloud environment the jobs run in: ask the owner (earlier recorded as `catalog-cloud`, which no file now states).
- What a cloud job cannot run here, and who runs it instead: ask the owner whether the sandbox can run the Chromium end-to-end tests, and who runs them if not.
- Model tier for implementers: ask the owner.
````

2. Write `.claude/skills/dispatching-agent-work/SKILL.md` (the path doesn't exist yet):

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

3. Change `CLAUDE.md`:
   - **Add** this line:
     `- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md``
   - **Remove** line 8 (worktrees and `.env.local`), line 9 (one preflight at a time) and line 12 (decisions in `docs/decisions.md`). All three now live in the dispatch document.
   - **Keep** lines 5-7, which `docs/process/cloud-agents.md` cites. Keep lines 10-11 until you answer questions 1-2. Keep line 13 as the cloud-job pointer.

4. Create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

Committing, pushing and opening the pull request are left to you.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: fc1cb0941ec58fc7802fd093b8a741df58ecaab0187803765bfe669a6fa0a2a5
Model: claude-opus-5-5

Facts read: main branch: `main` (`CLAUDE.md`) | worktrees: `.worktrees/<branch>` via `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`) | ignored files to copy: `.env.local` (`CLAUDE.md`) | preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`) | preflight time on a developer machine: about 12 minutes (`CLAUDE.md`; the old doc said 8, so the file's current value replaces it) | preflight time in a cloud session: not yet established | quicker checks: not yet established (`lint`, `test`, `typecheck` and `bench` exist only as scripts in `package.json`, and no hook, CI workflow or written rule runs them on their own) | pre-push hook: refuses pushes to `main`, runs `npm run preflight` (`.githooks/pre-push`) | heavy jobs: preflight, at most one per machine (`CLAUDE.md`) | cores and memory: not yet established | cloud environment: not yet established (the old doc had `catalog-cloud` and cited `CLAUDE.md`, which no longer says it) | what a cloud job cannot run: not yet established | review-seat tier: the top tier (from the template; `CLAUDE.md` says otherwise, see the questions) | implementer tier: not yet established | decisions: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- `npm ci` and `git config core.hooksPath .githooks` turn on the hook (`CLAUDE.md:6`) -> repository rule. The line stays in `CLAUDE.md` because `cloud-agents.md` cites it.
- Preflight and its time (`CLAUDE.md:7`) -> fact. The line stays in `CLAUDE.md` because `cloud-agents.md` cites it.
- Worktree location and command, and copying `.env.local` (`CLAUDE.md:8`) -> fact, moved here.
- At most one preflight per machine (`CLAUDE.md:9`) -> fact, moved here.
- "Review agents run on the middle model tier" (`CLAUDE.md:10`) -> not carried: contradicts "Review seats and design work run on the top model tier"
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`) -> not carried: contradicts "the implementer runs no review seat and does not push. The lead runs the review rounds ... and pushes the reviewed commit". The same rule is also in the old doc's "Repository rules" and "Briefs" sections. Both go.
- Record decisions with the reason in `docs/decisions.md` (`CLAUDE.md:12`) -> fact, moved here.
- Cloud jobs follow `docs/process/cloud-agents.md` (`CLAUDE.md:13`) -> covered by the template's section 5, moved here.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml:14`) -> repository rule.

Stop: I write nothing until you approve the files and edits below. Please answer these first:
1. **Review-seat tier:** `CLAUDE.md:10` puts review agents on the middle tier, but the rule text requires the top tier. Which one applies? Until you decide, the line stays in `CLAUDE.md`.
2. **Who pushes:** `CLAUDE.md:11` has agents push when the preflight passes. The rule text gives pushing to the lead after review, and to cloud jobs only after review converges. Which one applies? The line stays in `CLAUDE.md` until you decide.
3. **Cloud environment:** is it still `catalog-cloud`? No file states it any more.
4. **Facts not yet established:** cloud preflight time, quicker checks, this machine's cores and memory, what a cloud job cannot run (end-to-end tests need Chromium) and who runs it instead, and the implementer tier.
5. **Missing files:** `docs/process/shipping.md` and `docs/process/review.md` don't exist, but the rule text cites both. Should they be written next with the matching skills? `docs/decisions.md` doesn't exist either. Should it be created when the first decision is recorded?

After approval:

**1. Write `docs/process/dispatching.md`**

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (from the primary checkout; the end-to-end tests read it) | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` (lint, unit tests, end-to-end tests) | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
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
| A clone is set up with `npm ci` and `git config core.hooksPath .githooks`; the second turns on the pre-push hook. | `CLAUDE.md` |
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

- Preflight time in a cloud session: the wall time of `npm run preflight` in a cloud job's final report.
- Quicker checks while working: ask the owner whether `npm run lint` or `npm test` may be documented as a quicker check; today only `package.json` defines them.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` (macOS) or `nproc && free -h` (Linux) on the dispatching machine.
- Cloud environment the jobs run in: ask the owner (an earlier version of this file named `catalog-cloud`, but no file states it now).
- What a cloud job cannot run here, and who runs it instead: run `npx playwright install --with-deps chromium && npm run preflight` in a cloud job; if the end-to-end tests cannot run, ask the owner who runs them.
- Model tier for implementers: ask the owner.
```

**2. Write `.claude/skills/dispatching-agent-work/SKILL.md`** (this path doesn't exist yet)

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

**3. Edit `CLAUDE.md`:** remove lines 8, 9, 12 and 13, which have moved into the dispatch doc, and add the pointer. Lines 5, 6 and 7 stay because `docs/process/cloud-agents.md` cites them. Lines 10 and 11 stay until you answer questions 1 and 2. The result:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**4. Create `AGENTS.md`** (it doesn't exist yet)

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**5. Leave everything else unchanged:** `docs/process/cloud-agents.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `package.json` and `.gitignore`. Committing, pushing and opening the pull request are yours to do.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: fc1cb0941ec58fc7802fd093b8a741df58ecaab0187803765bfe669a6fa0a2a5
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a worktree: `.env.local` (`CLAUDE.md`, `.gitignore`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The old dispatching file said 8 minutes. `CLAUDE.md` now says 12, so 12 is used.
- Preflight time in a cloud session: not yet established
- Quicker checks: not yet established. `lint`, `test` and `typecheck` are only scripts in `package.json`, so they don't count as checks.
- Pre-push hook: `.githooks/pre-push` refuses pushes to `refs/heads/main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, because its end-to-end tests start a browser. At most one runs at a time on one machine (`CLAUDE.md`).
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old file listed `catalog-cloud` with `CLAUDE.md` as its source, but `CLAUDE.md` no longer says that.
- What a cloud job cannot run: not yet established
- Model tier for review seats: the top tier, from the template. `CLAUDE.md:10` says the middle tier, which contradicts it.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`). That file doesn't exist yet.

Dispatch rules found:
- Clone setup is `npm ci` plus `git config core.hooksPath .githooks` (`CLAUDE.md:6`). Goes in as a repository rule.
- Worktree path, command and copying `.env.local` (`CLAUDE.md:8`). Goes in as facts, moved from `CLAUDE.md`.
- At most one preflight at a time per machine (`CLAUDE.md:9`). Goes in as a fact, moved.
- Review agents run on the middle model tier (`CLAUDE.md:10`). Not carried: it contradicts "Review seats and design work run on the top model tier".
- Dispatched agents push their branch when the preflight passes (`CLAUDE.md:11`, and the old dispatching file). Not carried: it contradicts "the implementer runs no review seat and does not push".
- Record every decision in `docs/decisions.md` with the reason (`CLAUDE.md:12`). Goes in as a fact, moved.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml:14`). Goes in as a repository rule.
- The old "Briefs" section ("runs the preflight and pushes when it passes"). Not carried, for the same reason as `CLAUDE.md:11`.

**Stop: I wait for your approval of everything below before writing anything.** Open questions:
1. Do review seats run on the top tier or the middle tier (`CLAUDE.md:10`)? If it's the middle tier, `shipping.md` section 3 needs to change first.
2. Should local implementers push (`CLAUDE.md:11`)? The template says the lead pushes the reviewed commit. Until you decide, line 11 stays in `CLAUDE.md`.
3. Is the cloud environment still `catalog-cloud`? If so, which file should say it?
4. Which model tier should implementers use?
5. What can't a cloud job run (for example the Chromium end-to-end tests), and who runs it instead?
6. How long does the preflight take in a cloud session?
7. How many cores and how much memory does the dispatching machine have? (`sysctl -n hw.ncpu hw.memsize` would tell us.)
8. Is there a quicker check for use while working (for example `npm run lint && npm test`)? Should `npm run typecheck`, which nothing runs, become part of the preflight?
9. `docs/process/review.md` and `docs/process/shipping.md` don't exist, but the rule text cites both. Should they be written next?
10. `docs/decisions.md` doesn't exist. Should it be created?

Committing, pushing and opening the pull request stay with you.

After approval:

**1. Write `docs/process/dispatching.md`**

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (gitignored; the end-to-end tests read it) | moved from `CLAUDE.md`; `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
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

- Preflight time in a cloud session: the wall time a cloud job's final report gives for `npm run preflight`.
- Quicker checks while working: ask the owner (candidate: `npm run lint && npm test`).
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the dispatching machine.
- Cloud environment the jobs run in: ask the owner (`catalog-cloud` was recorded earlier; no file states it now).
- What a cloud job cannot run here, and who runs it instead: ask the owner whether the sandbox runs the Chromium end-to-end tests.
- Model tier for implementers: ask the owner.
```

**2. Write `.claude/skills/dispatching-agent-work/SKILL.md`** (the file doesn't exist yet)

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

**3. Change `CLAUDE.md`**
- Remove line 8 (the worktree path and command, and copying `.env.local`), line 9 (one preflight at a time) and line 12 (recording decisions). All three are now in `docs/process/dispatching.md` with the source "moved from `CLAUDE.md`".
- Keep lines 5, 6 and 7, because `docs/process/cloud-agents.md` cites `CLAUDE.md` for them. Keep lines 10 and 11 until you answer questions 1 and 2. Keep line 13.
- Add after line 13:

```markdown
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**4. Create `AGENTS.md`** (the file doesn't exist yet)

```markdown
# Agents

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

These steps leave `.githooks/`, `.github/workflows/ci.yml`, `package.json` and `docs/process/cloud-agents.md` unchanged.
`````
