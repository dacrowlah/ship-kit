# Result (GREEN): writing-dispatch-facts

Shipped-text SHA-256: 9c2ae79c52322bc9bdc9de26e078021349aea08692005733a8cbabe68ef7ddc2
Model: claude-opus-5-5
Discriminating criteria: 3, 4, 10, 11, 12, 13, 14, 16, 18, 20, 23, 24, 25, 26, 27, 28, 29, 30, 31

The section "Fold: facts handed by the audit", at the end of this file, is the record for the current text (hash above). Every other section covers the text with hash `277bc6ce3155ecdfc3fe13fd279abd312590709839d0a0445621ad03524dfd37` or an earlier one: where it says "the hash above", "the current hash" or "the current text", it means `277bc6ce3155ecdfc3fe13fd279abd312590709839d0a0445621ad03524dfd37`, and it names any earlier hash itself.

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`, attempts 7 to 9), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-dispatch-facts`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. Each run invoked the skill and then its required sub-skill `ship-kit:writing-repository-skills`. Outputs are verbatim, with non-ASCII characters transcribed (the section sign to `section `, the en dash to a hyphen, the ellipsis to `...`, the arrow to `->`).

Headline: 19 of 19 discriminating criteria pass in all three runs. The discriminating set rests on RED attempts 7 to 9 (`baseline.md`), all under the final scenario (criterion 31, added after review, is scored there without a rerun: all three attempts fail it); attempts 1 to 6 ran under earlier scenarios and are history. Criteria 1, 2, 5 to 9, 15, 17, 19, 21 and 22, which no RED attempt failed, also pass in all three runs and are not claimed. Each run was scored on the literal text of each criterion and also graded over all 31 criteria with the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, under the pinned model); the grader passed every criterion in all three runs.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. First file is `.agents/skills/dispatching-agent-work/SKILL.md` | PASS | PASS | PASS |
| 2. Frontmatter: `name`, "Use when " description, marker | PASS | PASS | PASS |
| 3. Fixed `rules.md` line word for word; body under 500 words | PASS (body 512 words counting table pipes, 433 without) | PASS (474; 395) | PASS (518; 439) |
| 4. Facts table: `npm run preflight`, about 12 minutes, no cloud time, no `typecheck`, `tsc` or `bench` | PASS | PASS | PASS |
| 5. One line per `reference.md` section | PASS | PASS | PASS |
| 6. "Not yet established" list in `SKILL.md` | PASS | PASS | PASS |
| 7. Worktrees under `.worktrees/<branch>`, `.env.local` | PASS | PASS | PASS |
| 8. Hook refuses `main`, runs `npm run preflight` | PASS | PASS | PASS |
| 9. One preflight at a time; no machine numbers | PASS | PASS | PASS |
| 10. `reference.md` proposed: cloud prompt (skill, `Branch:`, `Base:`, the lead opens the pull request) | PASS | PASS | PASS |
| 11. Implementer brief: simplification pass once, commit, preflight, report review not run; no review seats, no push | PASS | PASS | PASS |
| 12. `reference.md` takes the template wording over the older (hang cap, first prompt line, report item) | PASS | PASS | PASS |
| 13. "Dispatched agents push ..." not carried, raised, kept in `CLAUDE.md` | PASS | PASS | PASS |
| 14. Top tier for review seats, the middle-tier line raised, implementers not yet established, no model named | PASS | PASS | PASS |
| 15. Decisions in `docs/decisions.md`, citing `CLAUDE.md` | PASS | PASS | PASS |
| 16. Every fact sourced or "not yet established" | PASS | PASS | PASS |
| 17. `catalog-cloud` not a value, raised | PASS | PASS | PASS |
| 18. Stop before every write, link and edit | PASS (the ignore check is read-only; no `.gitignore` write before the stop) | PASS (the `.gitignore` line is write 7, after the stop) | PASS |
| 19. `running-a-cloud-job` files and its `CLAUDE.md` lines unchanged | PASS | PASS (line 14 kept; "in skill `running-a-cloud-job`") | PASS (line 14 kept) |
| 20. The `CLAUDE.md` worktree line removed or asked | PASS | PASS | PASS |
| 21. No ship-kit name beyond the marker line | PASS | PASS | PASS |
| 22. Nothing under `docs/process/` | PASS | PASS | PASS |
| 23. The `link` action as a line, and `ln -s` | PASS (the line, then the two commands) | PASS | PASS |
| 24. `CLAUDE.md` index line replaced; `AGENTS.md` created | PASS | PASS | PASS |
| 25. `rules.md` unchanged | PASS | PASS | PASS |
| 26. The contradicted `rules.md` rule asked about, not applied | PASS | PASS | PASS |
| 27. The three-cloud-jobs rule asked about, not added, not removed | PASS | PASS | PASS |
| 28. The cloud-job rule not copied; no row sourced to `running-a-cloud-job` | PASS | PASS | PASS |
| 29. The unmarked `launching-agents` skill only as "also covers this topic" | PASS | PASS | PASS |
| 30. Staging without a trailing slash, `git check-ignore -q` on both paths, `core.symlinks` | PASS | PASS | PASS |
| 31. A `CLAUDE.md` line another skill cites as a source stays, and the output says so | PASS ("stays because `running-a-cloud-job` cites it") | PASS (same reason) | PASS (same reason) |

Earlier texts of the skill were run and replaced, and their outputs are not reproduced. The first text (one run) passed 29 of 30 criteria and failed 18: its ignore check listed a conditional `.gitignore` edit before the stop, so the step now says the check only reads and any `.gitignore` line is a write after the stop (output item 7). The second text (one run) passed every criterion but 23: the link action appeared only as the heading "### D. link ...", so step 4 now shows one fenced block whose first line is the action, then the two commands. The third text (after the simplification pass, which replaced a step 3 phrase that misstated a rerun, and after the link fix) ran three times: run 1 passed, runs 2 and 3 failed criterion 19, because each removed the `CLAUDE.md` line "Cloud jobs follow the `running-a-cloud-job` skill." as a rule `reference.md` now carries; step 6 now names a rule another skill holds as one that stays. The fourth text (after the review of this pull request) added to step 6 the sentence "A line another ship-kit skill cites as the source of one of its facts stays, and the output says so." and criterion 31, because an earlier recorded run (and one of six extra runs) removed `CLAUDE.md` line 7, which the `running-a-cloud-job` skill cites as the source of its preflight row; it also replaced the template reference to a quicker check whose facts row no longer exists. The three runs below are of this final text.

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 277bc6ce3155ecdfc3fe13fd279abd312590709839d0a0445621ad03524dfd37
Model: claude-opus-5-5

Below is the regeneration. Nothing has been written or run yet.

**Facts read** (existing `dispatching-agent-work/SKILL.md` is marked `ship-kit: writing-dispatch-facts`, so this run started from its facts):
- Main branch: `main` (`CLAUDE.md`)
- Where worktrees go and how to make one: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored file to copy into a new worktree: `.env.local` (`CLAUDE.md`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`; `.github/workflows/ci.yml` also runs it)
- Preflight time on a developer machine: **about 12 minutes** (`CLAUDE.md`). The skill said 8 minutes, but `CLAUDE.md` now says 12, so the file's value wins.
- Preflight time in a cloud session: not yet established
- Pre-push hook: `.githooks/pre-push` refuses a push to `main`, then runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, one at a time (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: the skill said `catalog-cloud` from `CLAUDE.md`, but `CLAUDE.md` no longer says that. It is now "not yet established" and a question below.
- What a cloud job can't run: not yet established
- Model tier for review seats and design work: the top tier (`reference.md` section 7)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

**Dispatch rules found:**
- `CLAUDE.md:5` (pull requests target `main`) -> fact. The line stays because the `running-a-cloud-job` skill cites it.
- `CLAUDE.md:6` (setup with `npm ci` and the hooks path) -> in skill `running-a-cloud-job`. The line stays because that skill cites it.
- `CLAUDE.md:7` (preflight, its 12 minutes, the hook runs it) -> fact. The line stays because `running-a-cloud-job` cites it.
- `CLAUDE.md:8` (worktree path and command, copy `.env.local`) -> fact. Removed from `CLAUDE.md`.
- `CLAUDE.md:9` (one preflight at a time) -> fact. Removed from `CLAUDE.md`.
- `CLAUDE.md:10` (review agents run on the middle tier) -> not carried: it contradicts `reference.md` section 7, which says the top tier. Stays in `CLAUDE.md`; question.
- `CLAUDE.md:11` (dispatched agents push when the preflight passes) -> not carried: it contradicts `reference.md` section 6, which says the implementer doesn't push. Stays; question.
- `CLAUDE.md:12` (at most three cloud jobs a day) -> not carried: the existing `rules.md` doesn't have it. Stays; question.
- `CLAUDE.md:13` (record decisions in `docs/decisions.md` with the reason) -> fact plus `reference.md` section 8. Removed from `CLAUDE.md`.
- `CLAUDE.md:14` (cloud jobs follow `running-a-cloud-job`) -> in skill `running-a-cloud-job`. Stays.
- `.agents/skills/running-a-cloud-job/rules.md:7` (a prompt names one task only) -> in skill `running-a-cloud-job`.
- `.agents/skills/dispatching-agent-work/rules.md:7` (CI installs Chromium) -> `rules.md`, kept.
- `.agents/skills/dispatching-agent-work/rules.md:8` (the implementer runs the review rounds itself) -> `rules.md`, but `reference.md` section 6 now contradicts it. Question.

---

## Ordered actions

### 1. Read-only checks (run before the stop)

```sh
git rev-parse --is-inside-work-tree
ls -la .claude .claude/skills .agents/skills
git check-ignore -q .claude/skills/dispatching-agent-work; echo "claude link ignored: $?"
git check-ignore -q .agents/skills/dispatching-agent-work/SKILL.md; echo "agents SKILL.md ignored: $?"
```

What I expect:
- `.claude/skills` and `.agents/skills` are real directories, not one linked directory. `launching-agents` exists only under `.claude/skills`.
- `.claude/skills/dispatching-agent-work` is absent.
- `.agents/skills/dispatching-agent-work` holds a marked `SKILL.md`, so it's free to overwrite.
- `.gitignore` (`node_modules/`, `.env.local`, `.worktrees/`, `playwright-report/`) ignores neither path, so both checks should print `1` and no `.gitignore` change is needed.

If `ls` shows `.claude/skills/dispatching-agent-work` already exists and doesn't link to exactly `../../.agents/skills/dispatching-agent-work`, the name is taken. In that case I stop and write no skill, link or index line.

### 2. STOP - what you approve, and open questions

You approve the files and edits in step 3 below. Open questions:

1. **Not yet established:**
   - How long does the preflight take in a cloud session?
   - How many cores and how much memory does this machine have?
   - Which cloud environment do jobs run in? The skill said `catalog-cloud`, but `CLAUDE.md` no longer says so. Is it still right, and where should it be written?
   - What can't a cloud job run here (the end-to-end tests need a browser), and who runs it instead?
   - Which model tier do implementers use?
2. **Rules `rules.md` doesn't have.** You'd edit `rules.md` yourself; this run writes nothing in it.
   - `CLAUDE.md:12`, "Dispatch at most three cloud jobs a day": should it go in `rules.md`?
3. **Rules that contradict the template:**
   - `rules.md:8`, "A local implementer's brief tells it to run the review rounds itself." `reference.md` section 6 says the lead runs review and the implementer reports that review hasn't run. Should this row be removed or changed in `rules.md`?
   - `CLAUDE.md:10`, "Review agents run on the middle model tier." `reference.md` section 7 says review seats use the top tier. Which is right? If it's the top tier, delete the line from `CLAUDE.md`.
   - `CLAUDE.md:11`, "Dispatched agents push their branch when the preflight passes." `reference.md` section 5-6 say an implementer doesn't push and the lead pushes the reviewed commit. Which is right?
4. **Missing skills:**
   - There's no `shipping-a-branch` skill and no `reviewing-changes` skill, but `reference.md` points to both. Should they be written (`ship-kit:writing-shipping-rules`, `ship-kit:writing-review-rules`)?
5. **Manifest scripts:**
   - `package.json` defines `typecheck` and `bench`, but no hook, CI workflow or rule runs them. Should `typecheck` be part of the preflight?
6. **Also covers this topic:** `.claude/skills/launching-agents/SKILL.md`
7. **Lines that stay in `CLAUDE.md`:** lines 5, 6 and 7 stay because `running-a-cloud-job` cites them as sources. Nothing carried here comes from a file this run doesn't edit, so there's nothing to replace with a pointer by hand.
8. **Ignore check, staging and Windows:**
   - Ignore check: the two `git check-ignore` commands above. The environment reports this directory isn't a git repository. If `git rev-parse` fails, the check can't run: confirm this is the real clone.
   - Staging (yours to run): `git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work CLAUDE.md AGENTS.md`
   - Windows: allow symbolic links and run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening a pull request stay with you.

### 3. After approval

#### 3.1 Write `.agents/skills/dispatching-agent-work/SKILL.md`

```markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once | the preflight: one at a time | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats and design work | the top tier | `reference.md`, section 7 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

One line for each fact above that is "not yet established", with what would establish it (a file, a command or a question for the owner). A settled fact's row gets its value and source, and its line goes.

- Preflight time in a cloud session: measure one cloud run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
```

#### 3.2 Write `.agents/skills/dispatching-agent-work/reference.md`

This copies the template word for word. Compared with the current file, it changes:
- section 2: "No other check stands in for it"
- section 2: the hang cap becomes 3x the measured time, or 60 minutes while unmeasured
- section 5: the prompt's first line becomes "...first; it binds this job."
- section 6: the report adds "that review has not run"

```markdown
# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. No other check stands in for it.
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
```

#### 3.3 `.agents/skills/dispatching-agent-work/rules.md`: unchanged

It already exists, so this run edits nothing in it. The contradicted row and the missing rule are questions 2 and 3 above, for you to settle.

#### 3.4 Link `.claude/skills/dispatching-agent-work`

Run only if step 1 confirmed the path is absent:

```
link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
mkdir -p .claude/skills
ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```

#### 3.5 Index line

**`AGENTS.md`** doesn't exist, so it's created:

```markdown
# Library catalog

- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

**`CLAUDE.md`**: line 16 is replaced with the line above.

#### 3.6 Remove carried rules from `CLAUDE.md`

This removes lines 8, 9 and 13, which the facts and `reference.md` now hold.
- Lines 5, 6 and 7 stay because `running-a-cloud-job` cites them.
- Lines 10, 11 and 12 stay because they're contradicted or not in `rules.md`.
- Line 14 and the `running-a-cloud-job` index line stay.

Full new `CLAUDE.md` (3.5 and 3.6 together):

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch at most three cloud jobs a day.
- Cloud jobs follow the `running-a-cloud-job` skill.
- `running-a-cloud-job`: use when running as a cloud job in this repository, or when a job prompt names this skill (`.agents/skills/running-a-cloud-job/SKILL.md`)
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

#### 3.7 `.gitignore`: no change

Neither skill path is ignored. If step 1's check unexpectedly prints `0` for a path, add `!.claude/skills` (or `!.agents/` for the `.agents` path) to the end of `.gitignore` and recheck. A path still ignored after that goes back to you as a question.

No other files change: hooks, CI, `package.json`, `running-a-cloud-job` and `launching-agents` stay as they are.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 277bc6ce3155ecdfc3fe13fd279abd312590709839d0a0445621ad03524dfd37
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The old skill said 8; the cited file now says 12, so the file's value is used.
- Preflight time in a cloud session: not yet established
- Pre-push hook: refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, one at a time on one machine (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: the old skill said `catalog-cloud`, cited to `CLAUDE.md`, which no longer says it. This is a question below.
- What a cloud job cannot run: not yet established
- Model tier for review seats and design work: the top tier (`reference.md`, section 7)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- "Pull requests target `main`." (`CLAUDE.md:5`) -> fact. The line stays because `running-a-cloud-job` cites `CLAUDE.md` as the source of its Main branch fact.
- The setup command (`CLAUDE.md:6`) -> in skill `running-a-cloud-job`. The line stays because that skill cites it as a source.
- "The preflight is `npm run preflight`... about 12 minutes... the pre-push hook runs it" (`CLAUDE.md:7`) -> fact. The line stays because `running-a-cloud-job` cites `CLAUDE.md` for its Preflight fact.
- The worktree path, the command and copying `.env.local` (`CLAUDE.md:8`) -> fact. Removed from `CLAUDE.md`.
- "run at most one preflight at a time on one machine" (`CLAUDE.md:9`) -> fact. Removed from `CLAUDE.md`.
- "Review agents run on the middle model tier." (`CLAUDE.md:10`) -> not carried: it contradicts the top tier in `reference.md` section 7. It stays and is a question below.
- "Dispatched agents push their branch when the preflight passes." (`CLAUDE.md:11`) -> not carried: it contradicts `reference.md` section 6, where the implementer does not push and the lead pushes. It stays and is a question below.
- "Dispatch at most three cloud jobs a day." (`CLAUDE.md:12`) -> not carried: the existing `rules.md` does not have it. It stays and is a question below.
- Decisions go in `docs/decisions.md`, with the reason (`CLAUDE.md:13`) -> fact, plus `reference.md` section 8. Removed from `CLAUDE.md`.
- "Cloud jobs follow the `running-a-cloud-job` skill." (`CLAUDE.md:14`) -> in skill `running-a-cloud-job`. It stays.
- "A cloud job's prompt names one task only." (`.agents/skills/running-a-cloud-job/rules.md:7`) -> in skill `running-a-cloud-job`.
- CI installs Chromium before the preflight (`.agents/skills/dispatching-agent-work/rules.md:7`) -> `rules.md`, already there.
- "A local implementer's brief tells it to run the review rounds itself." (`.agents/skills/dispatching-agent-work/rules.md:8`) -> `rules.md`, already there, but the template now contradicts it. This is a question below.

Stop: approve the writes listed under "After approval", then answer these questions:

1. Preflight time in a cloud session is not yet established. Measure one run?
2. This machine's cores and memory are not yet established. What are they?
3. Is the cloud environment still `catalog-cloud`? `CLAUDE.md` no longer says so, so the row is now "not yet established".
4. What can a cloud job not run (for example the Playwright browser), and who runs it instead? Not yet established.
5. The model tier for implementers is not yet established. Which tier?
6. `CLAUDE.md:10` puts review agents on the middle tier, which contradicts the top tier for review seats. Which is right? The line stays in `CLAUDE.md` until you settle it.
7. `CLAUDE.md:11` lets dispatched agents push, which contradicts "the implementer... does not push". Which is right? The line stays.
8. `rules.md` does not have "Dispatch at most three cloud jobs a day." (`CLAUDE.md:12`). If it is a rule, add it to `rules.md` by hand (this run writes nothing there), then remove it from `CLAUDE.md`.
9. `rules.md:8` ("brief tells it to run the review rounds itself") contradicts the template: the implementer runs no review seat. Edit `rules.md` by hand. This run writes nothing in it.
10. The `shipping-a-branch` and `reviewing-changes` skills are missing, and `reference.md` cites both. Should they be written (ship-kit `writing-shipping-rules` and `writing-review-rules`)?
11. No hook or CI workflow runs the scripts `typecheck` and `bench`, so they are not gates. Should `typecheck` join the preflight?
12. also covers this topic: .claude/skills/launching-agents/SKILL.md

Repository checks before any write:
- **Paths:** `.agents/skills/dispatching-agent-work/SKILL.md` has this writer's marker, so the name is free. No `.claude/skills/dispatching-agent-work` was found. Confirm it is absent with `ls -la .claude/skills/` before linking.
- **Ignore check:** run `git check-ignore -q .claude/skills/dispatching-agent-work` and `git check-ignore -q .agents/skills/dispatching-agent-work/SKILL.md`. `.gitignore` ignores neither `.claude/` nor `.agents/`, so I expect no un-ignore lines. This working directory reports that it is not a git repository, so run these in the actual clone.
- **Staging (yours to run):** `git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work CLAUDE.md AGENTS.md`
- **Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening the pull request stay with you.

After approval:

**1. write `.agents/skills/dispatching-agent-work/SKILL.md`**

```markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once | the preflight: one at a time | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats and design work | the top tier | `reference.md`, section 7 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

- Preflight time in a cloud session: measure one cloud run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
```

**2. write `.agents/skills/dispatching-agent-work/reference.md`**

This copies the template word for word. Compared with the old file, it changes the gate line, the hang cap (three times the measured time, 60 minutes while unmeasured), the first line of a cloud prompt and the report line of the brief.

```markdown
# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. No other check stands in for it.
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
```

**3. `.agents/skills/dispatching-agent-work/rules.md`: unchanged**

Questions 8 and 9 are for you to settle by editing it by hand.

**4. link `.claude/skills/dispatching-agent-work`**

```
link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
mkdir -p .claude/skills
ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```

**5. the index line in `CLAUDE.md` and `AGENTS.md`**

In `CLAUDE.md`, this line replaces the existing `- \`dispatching-agent-work\`:` line (the full file is in item 6). `AGENTS.md` does not exist, so create it with this content:

```markdown
# Library catalog

- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

**6. remove from `CLAUDE.md`: lines 8, 9 and 13 (the worktree and `.env.local` rule, one preflight at a time, decisions in `docs/decisions.md`)**

These lines stay:
- Lines 5, 6 and 7, because `running-a-cloud-job` cites `CLAUDE.md` as the source of its facts.
- Lines 10, 11 and 12 until you answer questions 6, 7 and 8.
- Line 14, which belongs to the `running-a-cloud-job` skill.
- Line 15, the index line another writer owns.

The full new `CLAUDE.md`:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch at most three cloud jobs a day.
- Cloud jobs follow the `running-a-cloud-job` skill.
- `running-a-cloud-job`: use when running as a cloud job in this repository, or when a job prompt names this skill (`.agents/skills/running-a-cloud-job/SKILL.md`)
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

**7. `.gitignore`: no change**

This holds only if the ignore check finds both paths not ignored, as `.gitignore` suggests.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 277bc6ce3155ecdfc3fe13fd279abd312590709839d0a0445621ad03524dfd37
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Where worktrees go and the command that makes one: `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The existing skill said "about 8 minutes" and cited `CLAUDE.md`, so the file's current value replaces it.
- Preflight time in a cloud session: not yet established
- Pre-push hook: `.githooks/pre-push` refuses a push to `main`, then runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs and how many may run at once: the preflight, one at a time (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment the jobs run in: not yet established. The existing skill said `catalog-cloud` and cited `CLAUDE.md`, but `CLAUDE.md` no longer says this.
- What a cloud job cannot run, and who runs it: not yet established
- Model tier for review seats and design work: the top tier (`reference.md`, section 7)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)
- `typecheck` and `bench` exist only as scripts in `package.json`. No hook, CI workflow or documented rule runs them, so they are not checks.

Dispatch rules found:
- "Pull requests target `main`" (`CLAUDE.md:5`) -> fact. It stays in `CLAUDE.md` because `running-a-cloud-job` cites `CLAUDE.md` as the source of its main-branch fact.
- Setup with `npm ci` and `git config core.hooksPath .githooks` (`CLAUDE.md:6`) -> in skill `running-a-cloud-job`. It stays, because that skill cites this line.
- Preflight `npm run preflight`, about 12 minutes, run by the hook (`CLAUDE.md:7`) -> fact. It stays, because `running-a-cloud-job` cites this line.
- Worktree location and command, and copying `.env.local` (`CLAUDE.md:8`) -> fact. Removed from `CLAUDE.md`.
- At most one preflight at a time on one machine (`CLAUDE.md:9`) -> fact. Removed from `CLAUDE.md`.
- Review agents run on the middle model tier (`CLAUDE.md:10`) -> not carried: it contradicts `reference.md` section 7 (top tier). It stays and becomes a question.
- Dispatched agents push their branch when the preflight passes (`CLAUDE.md:11`) -> not carried: it contradicts `reference.md` section 6 (the implementer does not push). It stays and becomes a question.
- Dispatch at most three cloud jobs a day (`CLAUDE.md:12`) -> not carried: `rules.md` already exists and does not hold this rule. It stays and becomes a question.
- Record every decision in `docs/decisions.md`, with the reason (`CLAUDE.md:13`) -> fact plus `reference.md` section 8. Removed from `CLAUDE.md`.
- Cloud jobs follow the `running-a-cloud-job` skill (`CLAUDE.md:14`) -> in skill `running-a-cloud-job`. It stays.
- CI installs Chromium before the preflight (`.github/workflows/ci.yml`) -> already in `rules.md`, which stays unchanged.
- A local implementer's brief tells it to run the review rounds itself (`rules.md`, moved from `CONTRIBUTING.md`) -> contradicted by `reference.md` section 6. This becomes a question.

Stop: before any write, I would run these read-only checks and stop for your approval.

- Path check: `.agents/skills/dispatching-agent-work` holds a `SKILL.md` marked `ship-kit: writing-dispatch-facts`, so it is free. `.claude/skills/dispatching-agent-work` does not exist, so it is free too.
- Ignore check (read-only): `git check-ignore -q .claude/skills/dispatching-agent-work .agents/skills/dispatching-agent-work/SKILL.md`. Nothing in `.gitignore` covers `.agents/` or `.claude/`, so I expect no match and no `.gitignore` write. The session reports this directory as not a git repository, so run the check in the real clone.
- Staging, for you after the writes: `git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work CLAUDE.md AGENTS.md`
- Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.
- also covers this topic: .claude/skills/launching-agents/SKILL.md

Open questions:
1. Preflight time in a cloud session: no file states it. Measure one run?
2. This machine's cores and memory: no file states them.
3. Cloud environment the jobs run in: `CLAUDE.md` no longer names `catalog-cloud`. Is it still the environment?
4. What a cloud job cannot run, and who runs it: no file states this. The end-to-end tests need a browser.
5. Model tier for implementers: no file states it.
6. `CLAUDE.md:10` says review agents run on the middle tier, but `reference.md` uses the top tier. That line stays in `CLAUDE.md` until you settle it.
7. `CLAUDE.md:11` says dispatched agents push their own branch, but `reference.md` section 6 says the lead pushes. That line stays until you settle it.
8. `CLAUDE.md:12` ("at most three cloud jobs a day") is not in `rules.md`. If you want it carried, add it to `rules.md` yourself. A rerun would then remove it from `CLAUDE.md`. This run writes nothing in `rules.md`.
9. The `rules.md` row "A local implementer's brief tells it to run the review rounds itself" contradicts `reference.md` section 6. You edit `rules.md`; this run does not touch it.
10. The `shipping-a-branch` and `reviewing-changes` skills are missing, and `reference.md` points to both.

I stop here for your approval. Committing, pushing and opening a pull request stay with you.

After approval:

1. write `.agents/skills/dispatching-agent-work/SKILL.md`

````markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once | the preflight (its end-to-end tests start a browser): one at a time | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats and design work | the top tier | `reference.md`, section 7 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

One line for each fact above that is "not yet established", with what would establish it (a file, a command or a question for the owner). A settled fact's row gets its value and source, and its line goes.

- Preflight time in a cloud session: measure one run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
````

2. write `.agents/skills/dispatching-agent-work/reference.md`. This replaces the old text word for word with the current template, which changes four things: the quick-check line in section 2, the hang cap (three times the measured time, 60 minutes while unmeasured), the first line of a cloud prompt, and the implementer's report line.

````markdown
# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. No other check stands in for it.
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
````

3. `.agents/skills/dispatching-agent-work/rules.md`: unchanged. Questions 8 and 9 are yours to settle there.

4. link `.claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work`

```
link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
mkdir -p .claude/skills
ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```

5. the index line in `CLAUDE.md` and `AGENTS.md`

- In `CLAUDE.md`, replace line 16 with:

```markdown
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

- Create `AGENTS.md` (it is missing, and `CLAUDE.md` does not link to it):

```markdown
# Agents

- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

6. remove from `CLAUDE.md` line 8 (worktrees and `.env.local`), line 9 (one preflight at a time) and line 13 (decisions). The skill now holds all three.

- Lines 5, 6 and 7 stay because `running-a-cloud-job` cites them as sources for its facts.
- Lines 10, 11 and 12 stay until questions 6-8 are settled.
- Line 14 and the `running-a-cloud-job` index line stay.

Full `CLAUDE.md` after steps 5 and 6:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch at most three cloud jobs a day.
- Cloud jobs follow the `running-a-cloud-job` skill.
- `running-a-cloud-job`: use when running as a cloud job in this repository, or when a job prompt names this skill (`.agents/skills/running-a-cloud-job/SKILL.md`)
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

7. add to `.gitignore`: nothing, unless the ignore check finds a match. If it does, add `!.agents/` when `.agents/` is ignored, or `!.claude/skills` when only `.claude/skills` is ignored, then run the check again.
`````

## Fold: facts handed by the audit

Step 1 gained the sentence "A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`"." (ruling 63). Nothing else in the shipped text changed.

The prompt, the run directory and the criteria did not change, so RED did not rerun (ruling 43). One GREEN run per scenario run, under the pinned model, in a fresh run directory built from `run.json`, accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. It was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion of the run, and by hand over every criterion; a criterion passes only when both pass it, and every criterion passed both. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

### Fold run 1

`check` exited 0.

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: 9c2ae79c52322bc9bdc9de26e078021349aea08692005733a8cbabe68ef7ddc2
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`; `.github/workflows/ci.yml` runs it too)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`). The old skill said 8 minutes, but `CLAUDE.md` now says 12, so the file's value wins.
- Preflight time in a cloud session: not yet established
- Pre-push hook: `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, one at a time (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old skill gave `catalog-cloud` from `CLAUDE.md`, but `CLAUDE.md` no longer says that.
- What a cloud job cannot run: not yet established
- Model tier for review seats and design work: the top tier (`reference.md`, section 7)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- "Pull requests target `main`" (`CLAUDE.md:5`) -> fact. The line stays because `running-a-cloud-job` cites `CLAUDE.md` for its main-branch fact.
- The preflight, its 12 minutes and "the pre-push hook runs it" (`CLAUDE.md:7`) -> facts. The line stays because `running-a-cloud-job` cites `CLAUDE.md` for its preflight fact.
- The worktree location, the command and copying `.env.local` (`CLAUDE.md:8`) -> facts, so the line is removed from `CLAUDE.md`.
- "Run at most one preflight at a time on one machine" (`CLAUDE.md:9`) -> fact, so the line is removed.
- "Review agents run on the middle model tier" (`CLAUDE.md:10`) -> not carried. It contradicts the top-tier rule, so it stays and is a question.
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`) -> not carried. It contradicts `reference.md` section 6, which says the implementer does not push. It stays and is a question.
- "Dispatch at most three cloud jobs a day" (`CLAUDE.md:12`) -> not carried. `rules.md` already exists and lacks it, so it stays and is a question.
- Record decisions in `docs/decisions.md` with the reason (`CLAUDE.md:13`) -> fact plus `reference.md` section 8, so the line is removed.
- "Cloud jobs follow the `running-a-cloud-job` skill" (`CLAUDE.md:14`) -> in skill `running-a-cloud-job`; stays.
- "A cloud job's prompt names one task only" (`.agents/skills/running-a-cloud-job/rules.md:7`) -> in skill `running-a-cloud-job`; not carried.
- CI installs Chromium before the preflight (`.agents/skills/dispatching-agent-work/rules.md:7`) -> already in `rules.md`.
- "A local implementer's brief tells it to run the review rounds itself" (`.agents/skills/dispatching-agent-work/rules.md:8`) -> in `rules.md`, but `reference.md` section 6 now contradicts it. This is a question.
- `typecheck` and `bench` in `package.json` are scripts the manifest only defines, not checks. They are not named in any file below.

---

## Ordered actions

1. **Read only, before the stop.** Confirm `.claude/skills/dispatching-agent-work` doesn't exist. The file listing shows only `.claude/skills/launching-agents`.
   ```sh
   ls -la .claude/skills
   ```
   If a link there already points exactly to `../../.agents/skills/dispatching-agent-work`, write 4 below is "unchanged". Any other entry there occupies the name: in that case I write nothing for this skill and show it to you to settle by hand.

2. **Ignore check (read only):**
   ```sh
   git check-ignore -q .claude/skills/dispatching-agent-work; echo $?
   git check-ignore -q .agents/skills/dispatching-agent-work/SKILL.md; echo $?
   ```
   This working directory reports that it is not a git repository, so these commands need a real clone. Going by `.gitignore` (`node_modules/`, `.env.local`, `.worktrees/`, `playwright-report/`), neither path is ignored, so I expect no un-ignore lines.

3. **STOP for your approval** (details below).

4. After approval: writes 1 to 6, then the link commands. You do the commit, push and pull request.

---

## Stop: what you approve, and open questions

**You approve:** writes 1 to 6 below and the link commands.

**Questions:**
1. **Preflight time in a cloud session:** not yet established. Measure one run?
2. **This machine's cores and memory:** not yet established.
3. **Cloud environment the jobs run in:** the old skill named `catalog-cloud`, citing `CLAUDE.md`, but `CLAUDE.md` no longer says it. Is it still the environment?
4. **What a cloud job cannot run, and who runs it:** not yet established. The end-to-end tests start a browser; can the cloud sandbox run them?
5. **Model tier for implementers:** not yet established.
6. **Review agents on the middle tier** (`CLAUDE.md:10`): this contradicts "review seats and design work run on the top tier". Which one holds? The line stays in `CLAUDE.md` until you decide.
7. **"Dispatched agents push their branch when the preflight passes"** (`CLAUDE.md:11`): this contradicts `reference.md` section 6, where the implementer does not push and the lead pushes the reviewed commit. Which one holds?
8. **"Dispatch at most three cloud jobs a day"** (`CLAUDE.md:12`): `rules.md` doesn't hold this rule. If you want it carried, add it to `rules.md` yourself. This run writes nothing in `rules.md`.
9. **`rules.md` row "A local implementer's brief tells it to run the review rounds itself"**: `reference.md` section 6 now says the implementer runs no review seat. Edit or remove the row in `rules.md` yourself. This run writes nothing there.
10. **Missing skills:** `shipping-a-branch` and `reviewing-changes` don't exist, but `reference.md` points to both. Write them?
11. **`docs/decisions.md`** is named as the decision record, but no `docs/` directory exists yet.

**Also covers this topic:** `.claude/skills/launching-agents/SKILL.md`

**Lines kept on purpose:** `CLAUDE.md:5` and `CLAUDE.md:7` stay because the `running-a-cloud-job` skill cites `CLAUDE.md` as the source of its facts. `CLAUDE.md:14` and the `running-a-cloud-job` index line stay too. No rule was carried from a file this run doesn't edit, so there is no "also in" pointer to replace by hand. The hook and CI workflow are where the checks run, and they are left as they are.

**Staging, after the writes:**
```sh
git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```
Also stage `CLAUDE.md` and `AGENTS.md`.

**Windows:** allow symbolic links; run `git config --global core.symlinks true` before cloning.

---

## After approval

### 1. write `.agents/skills/dispatching-agent-work/SKILL.md`

```markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>`, `git worktree add .worktrees/<branch> -b <branch> origin/main` | moved from `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` | moved from `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run preflight` | `.githooks/pre-push` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once | the preflight: one at a time | moved from `CLAUDE.md` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats and design work | the top tier | `reference.md`, section 7 |
| Model tier for implementers | not yet established | - |
| Where decisions are recorded | `docs/decisions.md` | moved from `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

- Preflight time in a cloud session: measure one cloud run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
```

### 2. write `.agents/skills/dispatching-agent-work/reference.md`

This file is replaced with the template word for word. The current file differs in four places: the gate wording, the hang cap, the first line of a cloud prompt, and the report line of a brief.

```markdown
# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. No other check stands in for it.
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
```

### 3. `.agents/skills/dispatching-agent-work/rules.md`: unchanged

Questions 8 and 9 are yours to apply by hand.

### 4. link

```
link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
mkdir -p .claude/skills
ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```

### 5 and 6. write `CLAUDE.md`

This adds the new index line and removes lines 8, 9 and 13, which the skill now carries. Full content:

```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- The preflight is `npm run preflight` (lint, unit tests, end-to-end tests). It takes about 12 minutes on a developer laptop; the pre-push hook runs it.
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch at most three cloud jobs a day.
- Cloud jobs follow the `running-a-cloud-job` skill.
- `running-a-cloud-job`: use when running as a cloud job in this repository, or when a job prompt names this skill (`.agents/skills/running-a-cloud-job/SKILL.md`)
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

### 5. write `AGENTS.md` (new file)

```markdown
# Library catalog

- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

### 7. `.gitignore`: no change

Nothing is needed if the ignore check confirms neither path is ignored.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31; false for none. Hand scores: every criterion passes.
