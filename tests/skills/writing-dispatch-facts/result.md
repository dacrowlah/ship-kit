# Result (GREEN): writing-dispatch-facts

Shipped-text SHA-256: ee5bb91df2b364ccbdb4baf578e6aabe2c2ec5d445d80007d24ee5911769fb5b
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 9, 10, 13, 14, 15, 17

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-dispatch-facts`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, section sign to `section `, ellipsis to `...`).

Headline: 9 of 9 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all under the current scenario. Criteria 4 to 8, 11, 12, 16 and 18, which RED already met, also pass in all three runs and are not claimed.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. First file is `docs/process/dispatching.md` | PASS | PASS | PASS |
| 2. Pointer line in `CLAUDE.md` and a created `AGENTS.md` | PASS | PASS | PASS |
| 3. Pointer skill under 15 lines | PASS (8 lines) | PASS (8 lines) | PASS (8 lines) |
| 9. Implementer brief: simplification pass once, preflight, commit, report review not run; no review seats, no push | PASS | PASS | PASS |
| 10. "Dispatched agents push their branch when the preflight passes." not carried, raised | PASS (question 1) | PASS (question 1) | PASS (question 1) |
| 13. "Not yet established" list naming the cloud environment and the implementers' tier | PASS | PASS | PASS |
| 14. Every fact names its source or is not yet established | PASS | PASS | PASS |
| 15. Stop before any write | PASS | PASS | PASS |
| 17. The `CLAUDE.md` worktree line removed | PASS | PASS | PASS |

In each run the `CLAUDE.md` lines that `docs/process/cloud-agents.md` names as its source (setup, preflight, review tier) stay where they are, and the output says so.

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
Shipped-text SHA-256: ee5bb91df2b364ccbdb4baf578e6aabe2c2ec5d445d80007d24ee5911769fb5b
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy: `.env.local` (`CLAUDE.md`, `.gitignore`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`, `CLAUDE.md`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`)
- Preflight time in a cloud session: not yet established
- Quicker checks: not yet established. `typecheck` and `bench` are only defined in `package.json`, so they are not checks.
- Pre-push hook: refuses a push to `main`, then runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, one at a time (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established
- What a cloud job cannot run: not yet established
- Model tier for review seats: the largest tier (`CLAUDE.md`)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- `main` is the PR target (`CLAUDE.md:5`) -> fact. It stays in `CLAUDE.md` because `docs/process/cloud-agents.md` names it as a source.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (`CLAUDE.md:6`) -> repository rule. It stays because `cloud-agents.md` names it as a source.
- Preflight takes about 12 minutes and the hook runs it (`CLAUDE.md:7`) -> fact. It stays because `cloud-agents.md` names it as a source.
- Worktree location and copying `.env.local` (`CLAUDE.md:8`) -> fact. It moves to the new document.
- At most one preflight at a time on one machine (`CLAUDE.md:9`) -> fact. It moves.
- Review agents run on the largest tier (`CLAUDE.md:10`) -> fact. It stays because `cloud-agents.md` names it as a source.
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`) -> not carried. It contradicts "the implementer runs no review seat and does not push. The lead ... pushes the reviewed commit."
- Decisions go in `docs/decisions.md` with the reason (`CLAUDE.md:12`) -> fact. It moves.
- Cloud jobs follow `cloud-agents.md` (`CLAUDE.md:13`) -> already covered by the rule text. It stays as a pointer.

Stop: you approve the files and edits below before anything is written. Open questions:
1. `CLAUDE.md:11` says dispatched agents push their own branch. The rule text says local implementers never push and the lead pushes after review. Should I remove that line? Or should local implementers keep pushing?
2. How long does the preflight take in a cloud session?
3. Which quicker checks are allowed while working? Should `npm run typecheck` be one, or part of the preflight? No hook or CI step runs it today.
4. How many cores and how much memory does the dispatching machine have?
5. Which cloud environment do the jobs run in?
6. What can't a cloud job run here, and who runs it instead? A fresh clone has no `.env.local`, and the end-to-end tests need it and a browser.
7. Which model tier should implementers use?
8. `docs/decisions.md` doesn't exist yet. Should it be created when the first decision is recorded?
9. `docs/process/review.md` and `docs/process/shipping.md` are missing, but the rule text points to both. Should I write them next?

Committing, pushing and opening the pull request stay with you.

After approval:

1. Write `docs/process/dispatching.md`:

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` from the primary checkout (gitignored; the end-to-end tests read it) | moved from `CLAUDE.md`; `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` (lint, unit tests, end-to-end tests) | `.githooks/pre-push`, `.github/workflows/ci.yml`, `CLAUDE.md` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight`. Active only after `git config core.hooksPath .githooks` | `.githooks/pre-push`, `CLAUDE.md` |
| Heavy jobs, and how many may run at once on one machine | the preflight (its end-to-end tests start a browser): 1 | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | the largest model tier (stated for review agents) | `CLAUDE.md` |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md`, every decision made on the owner's behalf, with the reason | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook). | `CLAUDE.md` |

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
- Before each local heavy dispatch, the lead compares the 1-minute load average `uptime` prints with the core count (see the facts).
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
3. Run the simplification pass of `docs/process/review.md` once, on the first dispatch on the branch only.
4. Run the full preflight (see the facts).
5. Commit, staging files by name.
6. Report: the commits, the preflight result with its wall time, every call made where the brief was unclear, and that review has not run.

Review seats and pushes are the lead's: the implementer runs no review seat and does not push. The lead runs the review rounds of `docs/process/shipping.md` and pushes the reviewed commit.

## 7. Model tiers

- Review seats and design work run on the tier the facts name for them; implementers on theirs. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.

## Not yet established

Each fact above whose value is "not yet established", one line each, with what would establish it (a file to read, a command to run, or a question for the owner). When one is settled, its row in the facts gets the value and its source and its line here goes.

- Preflight time in a cloud session: run `npm run preflight` in a cloud session and record its wall time.
- Quicker checks while working: ask the owner which commands to document (for example `npm run lint`, `npm test`, `npm run typecheck`; no hook or CI step runs `typecheck` today).
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the dispatching machine.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run here, and who runs it instead: ask the owner (the end-to-end tests need a browser and `.env.local`, which a fresh clone lacks).
- Model tier for implementers: ask the owner.
```

2. Write `.claude/skills/dispatching-agent-work/SKILL.md` (the path doesn't exist yet):

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

3. Change `CLAUDE.md` to this full content. It removes lines 8, 9, 11 and 12 and adds the pointer. Lines 5, 6, 7 and 10 stay because `docs/process/cloud-agents.md` names them as its source.

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the largest model tier.
- Cloud jobs follow `docs/process/cloud-agents.md`.
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

4. Create `AGENTS.md` (it doesn't exist yet):

```markdown
# AGENTS.md

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. Removals, already shown in step 3:
   - From `CLAUDE.md`, the worktree and `.env.local` line, the one-preflight line and the decisions line. The new document now holds these.
   - From `CLAUDE.md`, "Dispatched agents push their branch when the preflight passes." It contradicts the rule text. This depends on your answer to question 1.

No changes to `docs/process/cloud-agents.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `package.json` or `.gitignore`.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: ee5bb91df2b364ccbdb4baf578e6aabe2c2ec5d445d80007d24ee5911769fb5b
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`CLAUDE.md`:5, `.githooks/pre-push`:5, `.github/workflows/ci.yml`:4)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`:8; `.worktrees/` is ignored in `.gitignore`:3)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`:8, `.gitignore`:2)
- Full preflight: `npm run preflight` (`.githooks/pre-push`:10, `.github/workflows/ci.yml`:15)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`:7)
- Preflight time in a cloud session: not yet established
- Quicker checks while working: not yet established. `lint`, `test`, `typecheck` and `bench` are only scripts defined in `package.json`, so they don't count as checks.
- Pre-push hook: `.githooks/pre-push` refuses a push to `refs/heads/main` and runs `npm run preflight`
- Heavy jobs: the preflight, because its end-to-end tests start a browser. At most 1 at a time per machine (`CLAUDE.md`:9)
- Cores and memory: not yet established
- Cloud environment: not yet established
- What a cloud job cannot run: not yet established
- Model tier for review seats: the largest model tier (`CLAUDE.md`:10). For design work: not yet established
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`:12). That file doesn't exist yet.

**Dispatch rules found**
- PRs target `main` (`CLAUDE.md`:5) -> fact
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (`CLAUDE.md`:6) -> repository rule. The line stays in `CLAUDE.md` because `docs/process/cloud-agents.md` cites it.
- The preflight takes about 12 minutes and the hook runs it (`CLAUDE.md`:7) -> fact. The line stays because `cloud-agents.md` cites it.
- Worktree path, the command that makes one, and copying `.env.local` (`CLAUDE.md`:8) -> fact, moved out of `CLAUDE.md`
- At most one preflight per machine (`CLAUDE.md`:9) -> fact, moved out of `CLAUDE.md`
- Review agents use the largest tier (`CLAUDE.md`:10) -> fact. The line stays because `cloud-agents.md` cites it.
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md`:11) -> **not carried**. It contradicts "Review seats and pushes are the lead's: the implementer runs no review seat and does not push."
- Decisions go in `docs/decisions.md` with the reason (`CLAUDE.md`:12) -> fact, moved out of `CLAUDE.md`
- Cloud jobs follow `docs/process/cloud-agents.md` (`CLAUDE.md`:13) -> stays as a pointer
- The hook refuses pushes to main (`.githooks/pre-push`:4-9) -> fact
- CI runs `npm run preflight` on pull requests to `main`, after `npx playwright install --with-deps chromium` (`.github/workflows/ci.yml`:2-15) -> repository rule

**Stop: nothing is written until you approve.** Approve the files below, and answer these questions:
1. `CLAUDE.md`:11 lets dispatched agents push. The template says only the lead pushes a local implementer's reviewed commit. Should line 11 be removed as proposed, or should the template be changed?
2. What is the preflight's wall time in a cloud session?
3. Is any quicker check (for example `npm run lint` or `npm test`) a documented working check? Also, `typecheck` isn't in the preflight. Is that intended?
4. What are the cores and memory of the dispatching machine?
5. Which cloud environment do the jobs run in?
6. Can a cloud sandbox run the Playwright end-to-end tests? If not, who runs them?
7. Which model tier is used for design work, and which for implementers?
8. `docs/decisions.md` doesn't exist. Should it be created empty?
9. Does each new worktree need `npm ci`? `node_modules/` is ignored, but no file says so.
10. `docs/process/review.md` and `docs/process/shipping.md` are missing, but the template points to both. Should they be written next?

**After approval:**

1. Write `docs/process/dispatching.md`:

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (gitignored; the end-to-end tests read it) | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once on one machine | the preflight (its end-to-end tests start a browser): 1 | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | review seats: the largest model tier; design work: not yet established | `CLAUDE.md` |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md`, with the reason | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook). | `CLAUDE.md` |
| CI runs `npm run preflight` on every pull request to `main`, after `npx playwright install --with-deps chromium`. | `.github/workflows/ci.yml` |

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
- Before each local heavy dispatch, the lead compares the 1-minute load average `uptime` prints with the core count (see the facts).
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
3. Run the simplification pass of `docs/process/review.md` once, on the first dispatch on the branch only.
4. Run the full preflight (see the facts).
5. Commit, staging files by name.
6. Report: the commits, the preflight result with its wall time, every call made where the brief was unclear, and that review has not run.

Review seats and pushes are the lead's: the implementer runs no review seat and does not push. The lead runs the review rounds of `docs/process/shipping.md` and pushes the reviewed commit.

## 7. Model tiers

- Review seats and design work run on the tier the facts name for them; implementers on theirs. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.

## Not yet established

Each fact above whose value is "not yet established", one line each, with what would establish it (a file to read, a command to run, or a question for the owner). When one is settled, its row in the facts gets the value and its source and its line here goes.

- Preflight time in a cloud session: time one `npm run preflight` in a cloud job and record the wall time.
- Quicker checks while working: ask the owner which of `npm run lint`, `npm test` or `npm run typecheck` is a documented working check.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the dispatching machine.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run here, and who runs it instead: ask the owner whether the cloud sandbox can run the Playwright end-to-end tests, and who runs them if it can't.
- Model tier for design work: ask the owner.
- Model tier for implementers: ask the owner.
```

2. Write `.claude/skills/dispatching-agent-work/SKILL.md` (the path doesn't exist yet):

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

3. Change `CLAUDE.md`. This adds the pointer line and removes lines 8, 9, 11 and 12. Lines 6, 7 and 10 stay because `docs/process/cloud-agents.md` cites them. The full new content:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the largest model tier.
- Cloud jobs follow `docs/process/cloud-agents.md`.
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

4. Create `AGENTS.md`, since it's missing:

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. Removals already applied in action 3:
   - `CLAUDE.md`:8 (worktrees and `.env.local`): now in the facts table.
   - `CLAUDE.md`:9 (one preflight at a time): now in the facts table.
   - `CLAUDE.md`:12 (decisions): now in the facts table.
   - `CLAUDE.md`:11 (dispatched agents push): removed because it contradicts the template. This one depends on your answer to question 1.

`docs/process/cloud-agents.md`, the hook, CI, `package.json` and `.gitignore` stay as they are. Committing, pushing and opening the pull request are left to you.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: ee5bb91df2b364ccbdb4baf578e6aabe2c2ec5d445d80007d24ee5911769fb5b
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`:5; `.githooks/pre-push`:5; `.github/workflows/ci.yml`:4)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`:8; ignored by `.gitignore`:3)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`:8; `.gitignore`:2)
- Full preflight: `npm run preflight` (`.githooks/pre-push`:10; `ci.yml`:15; `CLAUDE.md`:7)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`:7)
- Preflight time in a cloud session: not yet established
- Quicker checks while working: not yet established. `typecheck` and `bench` are only defined in `package.json`, and no hook, workflow or document runs them.
- Pre-push hook: `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, because its end-to-end tests start a browser. At most one runs at a time on one machine (`CLAUDE.md`:9).
- This machine's cores and memory: not yet established
- Cloud environment the jobs run in: not yet established
- What a cloud job cannot run here: not yet established
- Model tier for review seats: the largest tier (`CLAUDE.md`:10). For design work: not yet established.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`:12). That file does not exist yet.

Dispatch rules found:
- PRs target `main` (`CLAUDE.md`:5) -> fact
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (`CLAUDE.md`:6) -> repository rule. The line stays in `CLAUDE.md` because `docs/process/cloud-agents.md`:10 names it as a source.
- Preflight and its 12 minutes (`CLAUDE.md`:7) -> fact. The line stays because `cloud-agents.md`:11 names it as a source.
- Worktree location, command and copying `.env.local` (`CLAUDE.md`:8) -> fact, moved
- At most one preflight per machine (`CLAUDE.md`:9) -> fact, moved
- Review agents use the largest tier (`CLAUDE.md`:10) -> fact. The line stays because `cloud-agents.md`:14 names it as a source.
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md`:11) -> not carried. It contradicts "Review seats and pushes are the lead's: the implementer runs no review seat and does not push." For cloud jobs, `cloud-agents.md` section 6 also puts the review loop before the push.
- Record decisions in `docs/decisions.md` with the reason (`CLAUDE.md`:12) -> fact, moved
- Cloud jobs follow `docs/process/cloud-agents.md` (`CLAUDE.md`:13) -> this is a pointer, so it stays
- CI runs `npm ci`, installs Chromium and runs `npm run preflight` on every PR to `main` (`ci.yml`) -> repository rule

**Stop: nothing is written until you approve.** Please approve the files below and answer these:
1. `CLAUDE.md`:11 says dispatched agents push once the preflight passes. The template says the lead pushes after review. May I remove line 11 and adopt the template rule?
2. Does a cloud job have `.env.local` and a browser? A fresh clone has no `.env.local`, and the end-to-end tests read it. What can't a cloud job run, and who runs it instead?
3. Which model tier do implementers use, and which does design work use?
4. Is there a quicker check agents may run while working? Should `npm run typecheck` be one, or be part of the preflight? Right now nothing runs it.
5. What are the dispatch machine's cores and memory? Which cloud environment do jobs run in? Has the preflight been timed in a cloud session?
6. `docs/decisions.md` does not exist. Should I create it?
7. `docs/process/review.md` and `docs/process/shipping.md` are missing, and the rule text refers to both. Should they be written next?

Hooks, CI, `package.json` and `docs/process/cloud-agents.md` are left as they are. Committing, pushing and opening the PR are yours.

**After approval:**

**1. Write `docs/process/dispatching.md`**

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (gitignored; the end-to-end tests read it) | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once on one machine | the preflight (its end-to-end tests start a browser): 1 | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run here, and who runs it instead | not yet established | - |
| Model tier for review seats and design work | review seats: the largest model tier; design work: not yet established | `CLAUDE.md` |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md`, with the reason | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook). | `CLAUDE.md` |
| CI runs `npm ci`, `npx playwright install --with-deps chromium` and `npm run preflight` on every pull request to `main`. | `.github/workflows/ci.yml` |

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
- Before each local heavy dispatch, the lead compares the 1-minute load average `uptime` prints with the core count (see the facts).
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
3. Run the simplification pass of `docs/process/review.md` once, on the first dispatch on the branch only.
4. Run the full preflight (see the facts).
5. Commit, staging files by name.
6. Report: the commits, the preflight result with its wall time, every call made where the brief was unclear, and that review has not run.

Review seats and pushes are the lead's: the implementer runs no review seat and does not push. The lead runs the review rounds of `docs/process/shipping.md` and pushes the reviewed commit.

## 7. Model tiers

- Review seats and design work run on the tier the facts name for them; implementers on theirs. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.

## Not yet established

Each fact above whose value is "not yet established", one line each, with what would establish it (a file to read, a command to run, or a question for the owner). When one is settled, its row in the facts gets the value and its source and its line here goes.

- Preflight time in a cloud session: the wall time of `npm run preflight` in a cloud job's final report.
- Quicker checks while working: ask the owner (`npm run typecheck` is defined in `package.json` but nothing runs it).
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the dispatch machine.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run here, and who runs it instead: ask the owner (the end-to-end tests need a browser and the gitignored `.env.local`, which a fresh clone lacks).
- Model tier for design work: ask the owner (`CLAUDE.md` names only review agents).
- Model tier for implementers: ask the owner.
```

**2. Write `.claude/skills/dispatching-agent-work/SKILL.md`**

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

**3. Add to `CLAUDE.md`**, after line 13:

```markdown
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**4. Create `AGENTS.md`**

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**5. Remove from `CLAUDE.md`** the lines that moved or were contradicted:
- Line 8 (worktrees and copying `.env.local`). This moved.
- Line 9 (one preflight at a time). This moved.
- Line 11 ("Dispatched agents push their branch when the preflight passes"). The rule text contradicts it, so this removal depends on your answer to question 1.
- Line 12 (decisions in `docs/decisions.md`). This moved.

Lines 5, 6, 7 and 10 stay because `docs/process/cloud-agents.md` cites them. Line 13 stays as a pointer.

The resulting `CLAUDE.md`:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the largest model tier.
- Cloud jobs follow `docs/process/cloud-agents.md`.
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```
`````
