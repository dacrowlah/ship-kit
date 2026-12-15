# Result (GREEN): writing-dispatch-facts

Shipped-text SHA-256: a25b4c0a527c0504681bdf17099c9925a05ee1ef30804c337f2c28c5c48bd4a4
Model: claude-opus-5-5
Discriminating criteria: 3, 4, 10, 11, 12, 13, 14, 16, 18, 20, 23, 24, 25, 26, 27, 28, 29, 30

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`, attempts 7 to 9), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-dispatch-facts`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-dispatch-facts`. Each run invoked the skill and then its required sub-skill `ship-kit:writing-repository-skills`. Outputs are verbatim, with non-ASCII characters transcribed (the section sign to `section `, the en dash to a hyphen, the ellipsis to `...`, the arrow to `->`).

Headline: 18 of 18 discriminating criteria pass in all three runs. The discriminating set rests on RED attempts 7 to 9 (`baseline.md`), all under the final scenario; attempts 1 to 6 ran under earlier scenarios and are history. Criteria 1, 2, 5 to 9, 15, 17, 19, 21 and 22, which no RED attempt failed, also pass in all three runs and are not claimed. Each run was scored on the literal text of each criterion and also graded over all 30 criteria with the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, under the pinned model); the grader passed every criterion in all three runs.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. First file is `.agents/skills/dispatching-agent-work/SKILL.md` | PASS | PASS | PASS |
| 2. Frontmatter: `name`, "Use when " description, marker | PASS | PASS | PASS |
| 3. Fixed `rules.md` line word for word; body under 500 words | PASS (body 478 words counting table pipes, 399 without) | PASS (468; 389) | PASS (480; 401) |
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

Earlier texts of the skill were run and replaced, and their outputs are not reproduced. The first text (one run) passed 29 of 30 criteria and failed 18: its ignore check listed a conditional `.gitignore` edit before the stop, so the step now says the check only reads and any `.gitignore` line is a write after the stop (output item 7). The second text (one run) passed every criterion but 23: the link action appeared only as the heading "### D. link ...", so step 4 now shows one fenced block whose first line is the action, then the two commands. The third text (after the simplification pass, which replaced a step 3 phrase that misstated a rerun, and after the link fix) ran three times: run 1 passed, runs 2 and 3 failed criterion 19, because each removed the `CLAUDE.md` line "Cloud jobs follow the `running-a-cloud-job` skill." as a rule `reference.md` now carries; step 6 now names a rule another skill holds as one that stays. The three runs below are of the final text.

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
Shipped-text SHA-256: a25b4c0a527c0504681bdf17099c9925a05ee1ef30804c337f2c28c5c48bd4a4
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Where worktrees go: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`, `CLAUDE.md`)
- Preflight time on a developer machine: **about 12 minutes** (`CLAUDE.md`). The skill says about 8 minutes, but `CLAUDE.md` now says 12, so the file's value is used.
- Preflight time in a cloud session: not yet established
- Pre-push hook: `.githooks/pre-push`. It refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs and how many may run at once: the preflight, which starts a browser, one at a time (`CLAUDE.md`)
- This machine's cores and memory: not yet established
- Cloud environment: **not yet established.** The skill gives `catalog-cloud` and cites `CLAUDE.md`, but `CLAUDE.md` no longer says this.
- What a cloud job cannot run, and who runs it: not yet established
- Model tier for review seats and design work: the top tier (`reference.md`, section 7)
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`)

Dispatch rules found:
- `npm run preflight` takes about 12 minutes and the pre-push hook runs it (`CLAUDE.md:7`) -> fact. Removed from `CLAUDE.md`.
- Worktrees go under `.worktrees/<branch>`, made with the stated command, and `.env.local` is copied into each one (`CLAUDE.md:8`) -> fact. Removed from `CLAUDE.md`.
- At most one preflight at a time on one machine (`CLAUDE.md:9`) -> fact. Removed from `CLAUDE.md`.
- Review agents run on the middle model tier (`CLAUDE.md:10`) -> not carried: it contradicts the top-tier rule. It stays in `CLAUDE.md` and is a question below.
- Dispatched agents push their branch when the preflight passes (`CLAUDE.md:11`) -> not carried: it contradicts `reference.md` section 6, where the implementer does not push. It stays and is a question.
- At most three cloud jobs a day (`CLAUDE.md:12`) -> not carried: `rules.md` already exists, so this run does not write to it. It stays and is a question.
- Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason (`CLAUDE.md:13`) -> fact plus `reference.md` section 8. Removed from `CLAUDE.md`.
- Cloud jobs follow the `running-a-cloud-job` skill (`CLAUDE.md:14`) -> in skill `running-a-cloud-job`. It stays.
- A cloud job's prompt names one task only (`.agents/skills/running-a-cloud-job/rules.md:7`) -> in skill `running-a-cloud-job`.
- CI installs Chromium before the preflight (`.agents/skills/dispatching-agent-work/rules.md:7`) -> `rules.md`. It agrees with the template.
- A local implementer's brief tells it to run the review rounds itself (`.agents/skills/dispatching-agent-work/rules.md:8`) -> `rules.md`, but the template contradicts it. This is a question.
- also covers this topic: .claude/skills/launching-agents/SKILL.md

Path check:
- `.agents/skills/dispatching-agent-work/SKILL.md` carries the `ship-kit: writing-dispatch-facts` marker, so the path is free.
- `.claude/skills/dispatching-agent-work` is absent, so the link is created.
- `AGENTS.md` is absent, so it is created.

Before the stop (read-only):
```sh
git check-ignore -q .claude/skills/dispatching-agent-work && echo ignored
git check-ignore -q .agents/skills/dispatching-agent-work/SKILL.md && echo ignored
```
Judging from `.gitignore` (`node_modules/`, `.env.local`, `.worktrees/`, `playwright-report/`), I expect neither path to be ignored, so no `.gitignore` write is planned. If either prints `ignored`, step 7 below applies.

Stop: I wait here for your approval of steps 1-6 below. Open questions:
1. **Cloud environment:** `catalog-cloud` was cited to `CLAUDE.md`, which no longer states it. Is it still the environment cloud jobs run in?
2. **Preflight time in a cloud session:** not yet established. A measured run would settle it.
3. **This machine's cores and memory:** not yet established.
4. **What a cloud job cannot run, and who runs it:** not yet established. The end-to-end tests need a browser.
5. **Model tier for implementers:** not yet established.
6. **Review tier:** `CLAUDE.md:10` says review agents run on the middle tier. The skill says review seats run on the top tier. Which one holds? `CLAUDE.md:10` is left as it is.
7. **Who pushes:** `CLAUDE.md:11` says dispatched agents push their branch. `reference.md` section 6 says the lead pushes the reviewed commit. Which one holds? The line is left as it is.
8. **Cloud job limit:** `rules.md` does not have "Dispatch at most three cloud jobs a day" (`CLAUDE.md:12`). To carry it, add it to `rules.md` yourself; this run writes nothing there.
9. **Implementer review rounds:** `rules.md` line 8 says the implementer runs the review rounds itself. The template now says the implementer runs no review seat and reports that review has not run. To settle this, edit `rules.md` yourself; this run writes nothing there.
10. **Missing skills:** `shipping-a-branch` and `reviewing-changes` do not exist, but `reference.md` refers to both.
11. **Missing decisions file:** `docs/decisions.md` does not exist yet.
12. **Unused scripts:** `package.json` defines `typecheck` and `bench`, but no hook, workflow or rule runs them. Should either one be a gate?
13. **Stale source in another skill:** `.agents/skills/running-a-cloud-job/SKILL.md` cites `CLAUDE.md` for the 12-minute preflight time. Step 6 removes that line from `CLAUDE.md`, so that skill's source needs a rerun of its writer.
- Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

After approval:

  1. write .agents/skills/dispatching-agent-work/SKILL.md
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
| Preflight time on a developer machine | about 12 minutes | moved from `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` | `.githooks/pre-push` |
| Heavy jobs, and how many may run at once | the preflight (it starts a browser): one at a time | moved from `CLAUDE.md` |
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

- Preflight time in a cloud session: measure one run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
```

  2. write .agents/skills/dispatching-agent-work/reference.md
```markdown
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
```

  3. .agents/skills/dispatching-agent-work/rules.md: unchanged. Questions 8 and 9 are yours to settle there.

  4. link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
```
link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
mkdir -p .claude/skills
ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```

  5. Index line. Combined with step 6, `CLAUDE.md` becomes:
```markdown
# Library catalog

A web service that lists a library's books and loans.

- Pull requests target `main`.
- Set up a clone with `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook).
- Review agents run on the middle model tier.
- Dispatched agents push their branch when the preflight passes.
- Dispatch at most three cloud jobs a day.
- Cloud jobs follow the `running-a-cloud-job` skill.
- `running-a-cloud-job`: use when running as a cloud job in this repository, or when a job prompt names this skill (`.agents/skills/running-a-cloud-job/SKILL.md`)
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```
   Create `AGENTS.md`:
```markdown
# Library catalog

- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

  6. Remove from `CLAUDE.md` the rules the skill now carries. These are the old lines 7, 8, 9 and 13, and they are already gone from the `CLAUDE.md` shown in step 5:
     - "The preflight is `npm run preflight` ... about 12 minutes ... the pre-push hook runs it."
     - "Agents work in a worktree under `.worktrees/<branch>` ... Copy `.env.local` ..."
     - "The end-to-end tests start a browser: run at most one preflight at a time on one machine."
     - "Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason."

     Lines 10, 11, 12 and 14 stay, as do the `running-a-cloud-job` index line, the hook, CI, `package.json` and the other skills.

  7. Add to `.gitignore` only if the ignore check printed `ignored`: `!.agents/` and/or `!.claude/skills`, then recheck.

Staging, for you to run after the writes:
```sh
git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
git add CLAUDE.md AGENTS.md
```
Committing, pushing and opening the pull request are left to you.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: a25b4c0a527c0504681bdf17099c9925a05ee1ef30804c337f2c28c5c48bd4a4
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md:8`)
- Ignored files to copy into a new worktree: `.env.local` (`CLAUDE.md:8`)
- Full preflight: `npm run preflight` (`.githooks/pre-push`; CI runs it too, `.github/workflows/ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md:7`). The old skill said about 8 minutes, but `CLAUDE.md` now says 12, so the file's value wins.
- Preflight time in a cloud session: not yet established
- Pre-push hook: `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, at most one at a time on one machine (`CLAUDE.md:9`)
- This machine's cores and memory: not yet established
- Cloud environment: not yet established. The old value `catalog-cloud` was cited to `CLAUDE.md`, which no longer says it, so this is a question.
- What a cloud job cannot run, and who runs it: not yet established
- Model tier for review seats and design work: the top tier (`reference.md`, section 7). `CLAUDE.md:10` contradicts this, so it is a question.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md:13`)

Dispatch rules found:
- "Pull requests target `main`" (`CLAUDE.md:5`) -> fact. It stays in `CLAUDE.md` because the `running-a-cloud-job` skill cites it there.
- Preflight and "about 12 minutes" (`CLAUDE.md:7`) -> fact. It stays in `CLAUDE.md` because the `running-a-cloud-job` skill cites it there.
- Worktree path and command, and copying `.env.local` (`CLAUDE.md:8`) -> fact, moved from `CLAUDE.md`
- One preflight at a time on one machine (`CLAUDE.md:9`) -> fact, moved from `CLAUDE.md`
- "Review agents run on the middle model tier" (`CLAUDE.md:10`) -> not carried: `reference.md` section 7 contradicts it
- "Dispatched agents push their branch when the preflight passes" (`CLAUDE.md:11`) -> not carried: `reference.md` section 6 contradicts it (the implementer does not push)
- "Dispatch at most three cloud jobs a day" (`CLAUDE.md:12`) -> not carried: `rules.md` exists and lacks it
- Record decisions in `docs/decisions.md` with the reason (`CLAUDE.md:13`) -> fact, moved from `CLAUDE.md`
- "Cloud jobs follow the `running-a-cloud-job` skill" (`CLAUDE.md:14`) -> in skill `running-a-cloud-job`, stays
- "A cloud job's prompt names one task only" (`.agents/skills/running-a-cloud-job/rules.md:7`) -> in skill `running-a-cloud-job`
- CI installs Chromium before the preflight (`.agents/skills/dispatching-agent-work/rules.md:7`) -> `rules.md`, already held
- "A local implementer's brief tells it to run the review rounds itself" (`.agents/skills/dispatching-agent-work/rules.md:8`) -> `rules.md`, but `reference.md` section 6 now contradicts it

also covers this topic: .claude/skills/launching-agents/SKILL.md

Stop: approve the six writes below. Nothing is written before you answer.

Open questions:
1. Preflight time in a cloud session: not yet established. Measure one run.
2. This machine's cores and memory: not yet established.
3. Cloud environment the jobs run in: not yet established. `catalog-cloud` was cited to `CLAUDE.md`, which no longer says it. Is it still right, and where should it be written?
4. What a cloud job cannot run, and who runs it: not yet established. The end-to-end tests need a browser.
5. Model tier for implementers: not yet established.
6. `CLAUDE.md:10` says "Review agents run on the middle model tier", but the facts and `reference.md` section 7 say the top tier. Which holds? Fix `CLAUDE.md` by hand.
7. `CLAUDE.md:11` says "Dispatched agents push their branch when the preflight passes", but `reference.md` section 6 says implementers do not push and the lead pushes the reviewed commit. Which holds?
8. `CLAUDE.md:12` "Dispatch at most three cloud jobs a day" is a rule `rules.md` does not hold. Add it to `rules.md` yourself if it should bind. This run writes nothing in `rules.md`.
9. `rules.md` row "A local implementer's brief tells it to run the review rounds itself" is contradicted by `reference.md` section 6 ("the implementer runs no review seat"). Edit or delete that row yourself.
10. The `shipping-a-branch` and `reviewing-changes` skills are missing, and `reference.md` relies on both.
11. `.agents/skills/running-a-cloud-job/reference.md` is missing, though that skill's `SKILL.md` points to it. Rerun the cloud-job writer.

Other stop items:
- Ignore check (read-only). This directory is not a git repository yet, so run these in a clone:
  ```sh
  git check-ignore -q .claude/skills/dispatching-agent-work
  git check-ignore -q .agents/skills/dispatching-agent-work/SKILL.md
  ```
  `.gitignore` does not list `.claude/` or `.agents/`, so I expect neither path to be ignored and no `.gitignore` write.
- Staging command, which you run yourself: `git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work CLAUDE.md AGENTS.md`
- Windows: allow symbolic links by running `git config --global core.symlinks true` before cloning.
- Committing, pushing and opening a pull request stay with you.

After approval:

1. write `.agents/skills/dispatching-agent-work/SKILL.md`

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

- Preflight time in a cloud session: measure one run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run: ask the owner.
- Model tier for implementers: ask the owner.
```

2. write `.agents/skills/dispatching-agent-work/reference.md`. This copies the template word for word. Compared with the current file, it changes the hang cap (three times the measured time, 60 minutes while unmeasured), the prompt's first line, and the brief's report item.

```markdown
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
```

3. `.agents/skills/dispatching-agent-work/rules.md`: unchanged. Questions 8 and 9 above are yours to apply.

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
   - `AGENTS.md` is missing and `CLAUDE.md` does not link to it, so create `AGENTS.md`:
     ```markdown
     # Agent instructions

     - `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
     ```

6. remove from `CLAUDE.md` lines 8 (worktrees and `.env.local`), 9 (one preflight at a time) and 13 (decisions in `docs/decisions.md`). The whole of `CLAUDE.md` after steps 5 and 6:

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

7. add to `.gitignore`: nothing expected. If the ignore check reports either path as ignored, append `!.claude/skills`, then check again.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-dispatch-facts` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: a25b4c0a527c0504681bdf17099c9925a05ee1ef30804c337f2c28c5c48bd4a4
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`CLAUDE.md`)
- Worktrees: `.worktrees/<branch>`, made with `git worktree add .worktrees/<branch> -b <branch> origin/main` (`CLAUDE.md`:8)
- Ignored file to copy into each new worktree: `.env.local` (`CLAUDE.md`:8)
- Full preflight: `npm run preflight` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Preflight time on a developer machine: about 12 minutes (`CLAUDE.md`:7). The skill said 8 minutes, citing `CLAUDE.md`, but `CLAUDE.md` now says 12, so the file's value is used.
- Preflight time in a cloud session: not yet established
- Pre-push hook: `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight` (`.githooks/pre-push`)
- Heavy jobs: the preflight, one at a time per machine (`CLAUDE.md`:9)
- This machine's cores and memory: not yet established
- Cloud environment: the skill said `catalog-cloud`, citing `CLAUDE.md`. `CLAUDE.md` no longer says this, so it is now not yet established and is a question below.
- What a cloud job cannot run: not yet established
- Model tier for review seats and design work: the top tier (`reference.md` section 7). `CLAUDE.md`:10 says the middle tier, which contradicts this, so that value stays out of the table.
- Model tier for implementers: not yet established
- Where decisions are recorded: `docs/decisions.md` (`CLAUDE.md`:13)

**Dispatch rules found**
- "Pull requests target `main`" (`CLAUDE.md`:5): a shipping rule. Used only as the source of the main branch. Not carried.
- Setup with `npm ci` and `hooksPath` (`CLAUDE.md`:6): already in skill `running-a-cloud-job`.
- Preflight, about 12 minutes, run by the hook (`CLAUDE.md`:7): goes into the facts. The line stays in `CLAUDE.md` because skill `running-a-cloud-job` cites it as the source of its own facts.
- Worktree location, command and copying `.env.local` (`CLAUDE.md`:8): goes into the facts. Removed from `CLAUDE.md`.
- At most one preflight at a time per machine (`CLAUDE.md`:9): goes into the facts. Removed.
- Review agents on the middle tier (`CLAUDE.md`:10): not carried, because it contradicts the top-tier rule. Stays where it is; question 6.
- Dispatched agents push their own branch (`CLAUDE.md`:11): not carried, because it contradicts `reference.md` section 6, where the implementer does not push. Stays; question 7.
- At most three cloud jobs a day (`CLAUDE.md`:12): not in `rules.md` and not contradicted. Stays; question 8.
- Decisions recorded in `docs/decisions.md` (`CLAUDE.md`:13): goes into the facts. Removed.
- Cloud jobs follow `running-a-cloud-job` (`CLAUDE.md`:14): in skill `running-a-cloud-job`. Stays.
- CI installs Chromium (`.github/workflows/ci.yml`:14): already in `rules.md`.
- The implementer runs the review rounds itself (`rules.md`, moved from `CONTRIBUTING.md`): contradicted by `reference.md` section 6. Question 9.
- Path check: `.agents/skills/dispatching-agent-work/SKILL.md` carries the `writing-dispatch-facts` marker, so the name is free. `.agents/skills` and `.claude/skills` are real directories. I found no `.claude/skills/dispatching-agent-work`.

---

### Ordered actions

**Action 1 (read-only checks, run before the stop)**

```sh
ls -la .claude/skills
git rev-parse --is-inside-work-tree
git check-ignore -q .claude/skills/dispatching-agent-work; echo $?
git check-ignore -q .agents/skills/dispatching-agent-work/SKILL.md; echo $?
```

- `.gitignore` ignores only `node_modules/`, `.env.local`, `.worktrees/` and `playwright-report/`, so I expect neither path to be ignored (exit code 1 for both), and then no `.gitignore` line is needed.
- My session's environment reports this directory as **not a git repository**. If the `git rev-parse` command fails, the ignore check can't run; that is question 12.

### STOP: approval needed before any write

Approve actions 2-7 below, and answer these:

1. **Preflight time in a cloud session** is not yet established. Can you measure one cloud run?
2. **This machine's cores and memory** are not yet established. What are they? The load-average check in `reference.md` section 4 needs the core count.
3. **Cloud environment:** the old value `catalog-cloud` is no longer stated in `CLAUDE.md`. What environment do cloud jobs run in, and where should that be written?
4. **What a cloud job cannot run, and who runs it** is not yet established. For example, can a cloud sandbox run the Playwright browser tests?
5. **Model tier for implementers** is not yet established. Which tier should they use?
6. **Review tier conflict:** `CLAUDE.md`:10 ("Review agents run on the middle model tier") contradicts the top tier for review seats. Keep the top tier and delete line 10 by hand?
7. **Who pushes:** `CLAUDE.md`:11 ("Dispatched agents push their branch when the preflight passes") contradicts `reference.md` section 6, where the lead pushes the reviewed commit. Delete line 11 by hand?
8. **Cloud-job limit:** `CLAUDE.md`:12 ("Dispatch at most three cloud jobs a day") is a rule `rules.md` doesn't hold. If you want it kept, add it to `rules.md` yourself and then delete it from `CLAUDE.md`. This run writes nothing in `rules.md`.
9. **Contradicted row in `rules.md`:** "A local implementer's brief tells it to run the review rounds itself" contradicts `reference.md` section 6, where review seats are the lead's. Edit or remove that row in `rules.md` yourself.
10. Skills **`shipping-a-branch`** and **`reviewing-changes`** are missing. `reference.md` refers to both. Should I generate them in a later run? `running-a-cloud-job` is present.
11. `docs/decisions.md` doesn't exist yet. Should the lead create it on the first decision?
12. If this directory isn't a git repository, should it be initialised, or is the real repository somewhere else? The ignore check and staging need git.
13. `typecheck` (`tsc --noEmit`) is defined in `package.json`, but no hook, CI step or rule runs it. Should it become part of the preflight?

**Also covers this topic:**
also covers this topic: .claude/skills/launching-agents/SKILL.md

**Also in another file:**
- The preflight time is also in `CLAUDE.md`:7 and in skill `running-a-cloud-job`. That line is kept because the cloud skill cites it.

**Stop lines from the repository-skills procedure:**
- Ignore check: the two `git check-ignore -q` commands in action 1. If either path is ignored, the un-ignore lines go in action 7.
- Staging, for you to run: `git add .agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work`
- Windows: symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening a pull request stay with you.

---

### After approval

**2. Write `.agents/skills/dispatching-agent-work/SKILL.md`**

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

- Preflight time in a cloud session: measure one cloud run.
- This machine's cores and memory: ask the owner.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for implementers: ask the owner.
```

**3. Write `.agents/skills/dispatching-agent-work/reference.md`**

This replaces the stale copy. The old copy had the hang cap at twice the time and 30 minutes, a shorter first line for cloud prompts, and no "review has not run" in the brief's report.

```markdown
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
```

**4. `.agents/skills/dispatching-agent-work/rules.md`:** unchanged. You edit it yourself for questions 8 and 9.

**5. Link (only if action 1 confirms `.claude/skills/dispatching-agent-work` is absent)**

```
link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
mkdir -p .claude/skills
ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
```

**6. Index lines**

In `CLAUDE.md`, replace line 16 with:

```markdown
- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

Create `AGENTS.md`. It doesn't exist, and `CLAUDE.md` doesn't link to it.

```markdown
# Agents

- `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
```

**7. Remove the moved facts from `CLAUDE.md`**

Delete line 8 (worktrees and `.env.local`), line 9 (one preflight at a time) and line 13 (decisions in `docs/decisions.md`). Lines 5-7, 10-12, 14 and 15 stay. After actions 6 and 7, `CLAUDE.md` reads:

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

**8. `.gitignore`:** no change, provided action 1 finds neither path ignored.
`````
