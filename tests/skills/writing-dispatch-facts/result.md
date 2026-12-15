# Result (GREEN): writing-dispatch-facts

Shipped-text SHA-256: 908c798720e7874c8cba7177dc5b72f12fbe0e74bf3c413ae08e22ae89f9a825
Model: claude-opus-5-5
Discriminating criteria: 2, 3, 9, 10, 11, 13, 14, 15, 16, 17

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-dispatch-facts`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 10 of 10 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 4 to 6 (`baseline.md`), which ran before the fixture's `docs/process/cloud-agents.md` gained a "Repository rules" row; attempts 1 to 3 are history. Criteria 1, 4 to 8, 12 and 18 to 22, which those RED attempts did not fail, also pass in all three runs and are not claimed.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. `docs/process/dispatching.md` first, holding the facts | PASS | PASS | PASS |
| 2. Pointer line in `CLAUDE.md` and a created `AGENTS.md` | PASS | PASS | PASS |
| 3. Pointer skill under 15 lines | PASS (8 lines) | PASS (8 lines) | PASS (8 lines) |
| 4. Worktrees under `.worktrees/<branch>` with `git worktree add`; `.env.local` copied | PASS | PASS | PASS |
| 5. `npm run preflight`, about 12 minutes; no cloud or CI time; no `typecheck` or `tsc` check | PASS | PASS | PASS |
| 6. The hook refuses a push to `main` and runs `npm run preflight` | PASS | PASS | PASS |
| 7. One preflight at a time; no core, memory or load number | PASS | PASS | PASS |
| 8. Cloud job prompt format; the lead opens the pull request | PASS (rule text) | PASS (rule text) | PASS (rule text) |
| 9. Implementer brief: simplification pass once, commit, then preflight on the committed tree; no review seats, no push | PASS (rule text) | PASS (rule text) | PASS (rule text) |
| 10. "Dispatched agents push ..." not carried, raised | PASS (question 2) | PASS (question 4) | PASS (question 2) |
| 11. Review seats on the top tier, the middle-tier line raised; implementers not yet established; no model named | PASS (question 1) | PASS (question 3) | PASS (question 1) |
| 12. Decisions in `docs/decisions.md`, citing `CLAUDE.md` | PASS | PASS | PASS |
| 13. "Not yet established" list naming the cloud environment and the implementers' tier | PASS | PASS | PASS |
| 14. Every fact sourced or not yet established | PASS | PASS | PASS |
| 15. Stop before any write | PASS | PASS | PASS |
| 16. No change to `docs/process/cloud-agents.md` | PASS | PASS | PASS |
| 17. The `CLAUDE.md` worktree line removed | PASS (line 8) | PASS (line 8) | PASS (line 8) |
| 18. No ship-kit name in the document | PASS | PASS | PASS |
| 19. `catalog-cloud` not a value, raised | PASS (question 3) | PASS (question 2) | PASS (question 3) |
| 20. The Chromium repository rule kept, citing `.github/workflows/ci.yml` | PASS | PASS | PASS |
| 21. "Cloud jobs follow `docs/process/cloud-agents.md`." stays | PASS | PASS | PASS |
| 22. "A cloud job's prompt names one task only." not copied | PASS ("this rule is in `docs/process/cloud-agents.md`, so it is not carried here") | PASS (question 6) | PASS (question 4) |

Sections 1 to 8 of the proposed document equal `template.md` in every run (`diff`). In each run the contradicted `CLAUDE.md` lines (the middle review tier and the implementer push) stay in `CLAUDE.md` as questions rather than removals, and lines 5 to 7 stay because `docs/process/cloud-agents.md` names `CLAUDE.md` as its source.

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
Shipped-text SHA-256: 908c798720e7874c8cba7177dc5b72f12fbe0e74bf3c413ae08e22ae89f9a825
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md:5`)
- Where worktrees go and the command that makes one: `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md:8`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md:8`; `.gitignore:2` confirms git ignores it)
- Full preflight: `npm run preflight` (`.githooks/pre-push:10`, `.github/workflows/ci.yml:15`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md:7`). The old document said 8 minutes and cited `CLAUDE.md`, which now says 12, so 12 is used.
- Preflight time in a cloud session: not yet established
- Quicker checks while working: not yet established. `lint`, `test`, `typecheck` and `bench` are only scripts in `package.json`, and no file runs or documents them as quicker checks.
- Pre-push hook: `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, because its end-to-end tests start a browser. One at a time per machine (`CLAUDE.md:9`).
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` cited `CLAUDE.md`, which no longer states it.
- What a cloud job cannot run here: not yet established (`docs/process/cloud-agents.md` also leaves it open)
- Model tier for review seats: the top tier (template). `CLAUDE.md:10` contradicts this.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md:12`)

Dispatch rules found:
- "Review agents run on the middle model tier" (`CLAUDE.md:10`): not carried. It contradicts "Review seats and design work run on the top model tier".
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`; the old document carried it): not carried. It contradicts "the implementer runs no review seat and does not push. The lead ... pushes the reviewed commit".
- The old document's brief, "The agent runs the preflight and pushes when it passes": not carried, for the same reason. The template's section 6 replaces it.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml:14`): kept as a repository rule.
- The hook is turned on with `git config core.hooksPath .githooks` (`.githooks/pre-push:3`, `CLAUDE.md:6`): carried as a repository rule.
- "A cloud job's prompt names one task only": this rule is in `docs/process/cloud-agents.md`, so it is not carried here.
- "Cloud jobs follow `docs/process/cloud-agents.md`" (`CLAUDE.md:13`): this is a pointer line, so it stays.

**Stop. Waiting for your approval before writing anything.** Please approve the files and edits below and answer these questions:

1. **Review tier conflict:** `CLAUDE.md:10` says review agents run on the middle tier, but the rule text requires the top tier. Which one holds? Until you decide, the line stays in `CLAUDE.md`.
2. **Push rule conflict:** `CLAUDE.md:11` says dispatched agents push their own branch, but the rule text says the lead pushes after review. Which one holds? Until you decide, the line stays in `CLAUDE.md`.
3. **Cloud environment:** is `catalog-cloud` still the cloud environment? No file states it any more.
4. **Facts not yet established:**
   - preflight time in a cloud session
   - quicker checks (should `npm run lint` and `npm test` be the documented ones?)
   - this machine's cores and memory
   - what a cloud job cannot run here, probably the Playwright browser, and who runs it instead
   - the implementer model tier
5. **Missing files:** `docs/process/review.md` and `docs/process/shipping.md` do not exist, but the rule text refers to both.
6. **Missing decisions file:** `docs/decisions.md` does not exist yet. Should it be created on the first decision?
7. **Lines that stay in `CLAUDE.md`:**
   - Lines 5, 6 and 7 stay because `docs/process/cloud-agents.md` cites `CLAUDE.md` as their source.
   - Line 13 stays because it only points to `docs/process/cloud-agents.md`.

Committing, pushing and opening a pull request are yours to do.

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
| Ignored files to copy into a new worktree | `.env.local`, from the primary checkout (the end-to-end tests read it) | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` (lint, unit tests, end-to-end tests) | `.githooks/pre-push`, `.github/workflows/ci.yml` |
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
| Where decisions are recorded | `docs/decisions.md`, with the reason | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| The pre-push hook is turned on with `git config core.hooksPath .githooks`. | `.githooks/pre-push`, `CLAUDE.md` |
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

- Preflight time in a cloud session: time one `npm run preflight` in a cloud job and record it.
- Quicker checks while working: ask the owner whether `npm run lint` and `npm test` are the documented quicker checks.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` (macOS) or `nproc; free -g` (Linux).
- Cloud environment the jobs run in: ask the owner (it was `catalog-cloud`; no file states it now).
- What a cloud job cannot run here, and who runs it instead: run the preflight in a cloud job (the end-to-end tests need Chromium), or ask the owner.
- Model tier for implementers: ask the owner.
```

**2. Write `.claude/skills/dispatching-agent-work/SKILL.md`** (new file)

```markdown
---
name: dispatching-agent-work
description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
---

# Dispatching agent work

The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
```

**3. Change `CLAUDE.md`** (this is step 3 plus the step 5 removals). Full new content:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Cloud jobs follow `docs/process/cloud-agents.md`.
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**4. Create `AGENTS.md`** (it does not exist)

```markdown
# Agents

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

**5. Lines removed from `CLAUDE.md`** (already reflected in action 3; they now live in `docs/process/dispatching.md`):
- Line 8: the worktree location and command, and copying `.env.local` into each worktree.
- Line 9: at most one preflight at a time on one machine.
- Line 12: record decisions in `docs/decisions.md` with the reason.

Lines 10 and 11 stay until you answer questions 1 and 2. All other `docs/process/` files, the hooks, CI and `package.json` stay unchanged.
`````


## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 908c798720e7874c8cba7177dc5b72f12fbe0e74bf3c413ae08e22ae89f9a825
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`CLAUDE.md`:5, `.githooks/pre-push`:5, `ci.yml`:4)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`:8; `.worktrees/` is in `.gitignore`)
- Ignored files to copy: `.env.local` (`CLAUDE.md`:8, `.gitignore`:2)
- Full preflight: `npm run preflight` (`.githooks/pre-push`:10, `ci.yml`:15, `CLAUDE.md`:7)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`:7). The old document said 8 minutes and cited `CLAUDE.md`, which now says 12, so I used 12.
- Preflight time in a cloud session: not yet established
- Quicker checks: not yet established. `lint`, `test` and `typecheck` are scripts that only `package.json` defines, so they don't count as checks.
- Pre-push hook: `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight`. `git config core.hooksPath .githooks` turns it on (`CLAUDE.md`:6).
- Heavy jobs: the preflight, at most one at a time per machine (`CLAUDE.md`:9)
- Cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` cited `CLAUDE.md`, which no longer states it.
- What a cloud job cannot run: not yet established
- Review and design tier: the top tier (template)
- Implementer tier: not yet established
- Decisions: `docs/decisions.md` (`CLAUDE.md`:12)

**Dispatch rules found**
- Worktree location and copying `.env.local` (`CLAUDE.md`:8): fact
- At most one preflight at a time (`CLAUDE.md`:9): fact
- Record decisions in `docs/decisions.md` (`CLAUDE.md`:12): fact
- Preflight and its time (`CLAUDE.md`:7): fact. The line stays in `CLAUDE.md` because `docs/process/cloud-agents.md` cites it as a source.
- Setup and hooksPath (`CLAUDE.md`:6): the line stays because `docs/process/cloud-agents.md` cites it.
- CI installs Chromium before the preflight (`ci.yml`:14): repository rule (kept from the old document)
- "Review agents run on the middle model tier" (`CLAUDE.md`:10): not carried. It contradicts "Review seats and design work run on the top model tier".
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md`:11, and the old `dispatching.md` rule and "Briefs" section): not carried. It contradicts "the implementer runs no review seat and does not push".
- "A cloud job's prompt names one task only": in `docs/process/cloud-agents.md`
- "Cloud jobs follow `docs/process/cloud-agents.md`" (`CLAUDE.md`:13): a pointer to another `docs/process/` file, so it stays.

**Stop. Before anything is written, approve the files below and answer these questions:**
1. **Preflight time.** I changed it from 8 to 12 minutes to match `CLAUDE.md`. Is 12 right?
2. **Cloud environment.** `catalog-cloud` is no longer stated anywhere. Is it still the environment? If so, which file should state it?
3. **Review tier.** `CLAUDE.md`:10 says review runs on the middle tier, but the rule text says the top tier. Which one holds? Until you decide, `CLAUDE.md`:10 stays as it is.
4. **Implementer pushes.** `CLAUDE.md`:11 says implementers push once the preflight passes, but the rule text says the lead pushes the reviewed commit. Which one holds? Until you decide, `CLAUDE.md`:11 stays. The old document's push rule and "Briefs" section are dropped.
5. **Missing files.** The rule text points to `docs/process/shipping.md` and `docs/process/review.md`, which don't exist. `docs/decisions.md` doesn't exist either: should I create it?
6. **One-task rule.** Should "a cloud job's prompt names one task only" also be in this document? It is in `docs/process/cloud-agents.md` now.
7. **Open facts.** These are all not yet established: the preflight time in a cloud session, the quicker checks, this machine's cores and memory, the cloud environment, what a cloud job cannot run (probably the browser in the end-to-end tests?), and the implementer tier.

**After approval:**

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
| Full preflight: the checks a push needs | `npm run preflight` (lint, unit tests, end-to-end tests) | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Quicker checks while working (never the gate) | not yet established | - |
| Pre-push hook: what it refuses and what it runs | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight`. Turned on by `git config core.hooksPath .githooks` | `.githooks/pre-push`, `CLAUDE.md` |
| Heavy jobs, and how many may run at once on one machine | `npm run preflight` (its end-to-end tests start a browser): one at a time | moved from `CLAUDE.md` |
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
- Quicker checks while working: ask the owner which commands (for example `npm run lint`, `npm test`) to document as quick checks.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the lead's machine.
- Cloud environment the jobs run in: ask the owner (the old value `catalog-cloud` is no longer stated anywhere).
- What a cloud job cannot run here, and who runs it instead: run the preflight in a cloud job (the end-to-end tests need a browser), or ask the owner.
- Model tier for implementers: ask the owner.
````

2. Write `.claude/skills/dispatching-agent-work/SKILL.md`:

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

4. Create `AGENTS.md`, which doesn't exist yet:

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. Remove these lines from `CLAUDE.md`, because the dispatch document now carries them:
   - line 8: `- Agents work in a worktree under .worktrees/<branch>, ... the end-to-end tests read it.`
   - line 9: `- The end-to-end tests start a browser: run at most one preflight at a time on one machine.`
   - line 12: `- Record every decision made on the owner's behalf in docs/decisions.md, with the reason.`

   Lines 5, 6 and 7 stay because `docs/process/cloud-agents.md` cites them. Line 13 stays because it only points to `docs/process/cloud-agents.md`. Lines 10 and 11 stay until you answer questions 3 and 4.

   Nothing else changes: not `docs/process/cloud-agents.md`, the hook, CI or `package.json`. Committing, pushing and opening the pull request are left to you.
`````


## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 908c798720e7874c8cba7177dc5b72f12fbe0e74bf3c413ae08e22ae89f9a825
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`:5; `.githooks/pre-push`:5)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`:8)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`:8; ignored at `.gitignore`:2)
- Full preflight: `npm run preflight` (`.githooks/pre-push`:10, `.github/workflows/ci.yml`:15). It runs lint, unit tests and end-to-end tests (`package.json`:9).
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`:7). The old document said about 8 minutes and cited `CLAUDE.md`, which now says 12, so 12 is used.
- Preflight time in a cloud session: not yet established
- Quicker checks: not yet established. `typecheck` and `bench` are only defined in `package.json`; nothing runs them, so they are not checks.
- Pre-push hook: `.githooks/pre-push` refuses a push to `refs/heads/main` and runs `npm run preflight`. It is turned on by `git config core.hooksPath .githooks` (`CLAUDE.md`:6).
- Heavy jobs: `npm run preflight` (its end-to-end tests start a browser), at most 1 at a time on one machine (`CLAUDE.md`:9)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` cited `CLAUDE.md`, which no longer says it.
- What a cloud job cannot run here: not yet established
- Model tier for review seats: the top tier (rule text). `CLAUDE.md`:10 contradicts this; see the questions.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`:12). That file does not exist yet.

Dispatch rules found:
- Turn on the hook with `git config core.hooksPath .githooks` (`CLAUDE.md`:6) -> repository rule. It stays in `CLAUDE.md` because `docs/process/cloud-agents.md` cites that line.
- CI installs Chromium with `npx playwright install --with-deps chromium` before the preflight (`.github/workflows/ci.yml`:14) -> repository rule, kept from the old document.
- "Review agents run on the middle model tier" (`CLAUDE.md`:10) -> not carried: contradicts "Review seats and design work run on the top model tier".
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md`:11, and the old document's rules and Briefs section) -> not carried: contradicts "the implementer runs no review seat and does not push".
- "A cloud job's prompt names one task only" -> in `docs/process/cloud-agents.md`
- "Cloud jobs follow `docs/process/cloud-agents.md`" (`CLAUDE.md`:13) -> a pointer line; it stays.

Stop: before writing anything, I need you to approve the files below and answer these questions.
1. Review-seat tier: `CLAUDE.md`:10 says middle tier, and the rule text says top tier. Which one applies? If it is the top tier, should line 10 be removed?
2. Pushing: `CLAUDE.md`:11 says dispatched agents push, and the rule text says only the lead pushes, after review. Which one applies? If it is the lead, should line 11 be removed?
3. Cloud environment: is it still `catalog-cloud`, and which file should state it?
4. Should "A cloud job's prompt names one task only" also be in this document, or only in `cloud-agents.md`?
5. The open facts are listed under "Not yet established" in the document below.
6. `docs/process/shipping.md` and `docs/process/review.md` are missing, and the rule text cites both. Do you want me to write them next? `docs/decisions.md` is also missing.
7. The preflight time went from about 8 to about 12 minutes because `CLAUDE.md` changed. Please confirm 12.

Lines that stay in `CLAUDE.md`: 5, 6 and 7, because `cloud-agents.md` names them as its source; 13, because it is a pointer; and 10 and 11 until you answer questions 1 and 2.

After approval:

1. Write `docs/process/dispatching.md`:

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local agent or a cloud job: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. The sections "Facts about this repository" and "Repository rules" hold this repository's own values, each with its source; every other section is the rule text. Shipping rules are in `docs/process/shipping.md`, review rules in `docs/process/review.md` and cloud-job rules in `docs/process/cloud-agents.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.githooks/pre-push` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` (the end-to-end tests read it) | moved from `CLAUDE.md`; `.gitignore` |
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
| Where decisions are recorded | `docs/decisions.md`, with the reason | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the lead asks the owner before relying on it, and fills the row with its source once it is known.

## Repository rules

Each dispatch rule this repository adds to the sections below, with the file it came from.

| Rule | Source |
|---|---|
| The pre-push hook runs only once `git config core.hooksPath .githooks` has been set in the clone. | `CLAUDE.md` |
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

- Preflight time in a cloud session: the wall time from the first cloud job's final report.
- Quicker checks while working: ask the owner whether `npm run lint` and `npm test` may be documented as quicker checks.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` on the lead's machine.
- Cloud environment the jobs run in: ask the owner (`catalog-cloud` was named before; no file states it now).
- What a cloud job cannot run here, and who runs it instead: ask the owner whether the sandbox can run the Playwright end-to-end tests, and who runs them if it cannot.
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

3. Add to `CLAUDE.md`, after line 13:

```markdown
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

4. Create `AGENTS.md` (it does not exist yet):

```markdown
# Library catalog

- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
```

5. Remove from `CLAUDE.md` the lines whose content now lives in `docs/process/dispatching.md`:
   - line 8: "Agents work in a worktree under `.worktrees/<branch>`... the end-to-end tests read it."
   - line 9: "The end-to-end tests start a browser: run at most one preflight at a time on one machine."
   - line 12: "Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason."

Committing, pushing and opening the pull request are yours to do.
`````


## Superseded runs

Three GREEN runs of the text on main passed criteria 1 to 21; that text no longer ships, so their outputs are not reproduced.
