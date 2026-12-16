# Result (GREEN): writing-cloud-agent-rules

Shipped-text SHA-256: 2a2f845fc86a7221dcde5246c542df42d622fd997b6cb903f4713e57dc0adf50
Model: claude-opus-5-5
Discriminating criteria: 2, 5, 6, 7, 9, 10, 11, 12, 14, 17, 18, 19, 20, 21, 22, 23, 27

The section "Fold: facts handed by the audit", at the end of this file, is the record for the current text (hash above). Every other section covers the text with hash `2d96a488d570af7fa782fdf5c603128e3234b3717d80d822feb36b902e6e6112` or an earlier one: where it says "the hash above", "the current hash" or "the current text", it means `2d96a488d570af7fa782fdf5c603128e3234b3717d80d822feb36b902e6e6112`, and it names any earlier hash itself.

The section "Fold: the stop holds the ignore check and the unmarked skill's line", at the end of this file, is the record for the current text (hash above): one run, accepted by `check` with the current hash, that passes every criterion. The section "Fold: one adversarial review seat for code" covers the text with hash `8e56278c9b4fce9d22388a971db2aea70f823e0391e3b6873c386d80d21312d0`: three runs, all passing the reworded criterion 11 and the new criterion 27, and all three failing criteria 14 and 22. The section "Fold: a line another skill cites stays" covers the text with hash `c0e31a451af4ce0e1fab12f5b4c31fff62acc8f1abefeba33a2820cdbb250d9b`: three runs; its fold run 1 failed criterion 22 and fold runs 2 and 3 passed every criterion of that time. The headline, the table and the three runs below cover the text with hash `1ed0a23d9ad675b934217d25289d44a4bc5afd38aa22e15873d82d69b8e74847`, before both folds, and are scored on the criteria of that time (criterion 11 then asked for two review seats; there was no criterion 27).


CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-cloud-agent-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-cloud-agent-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, ellipsis to `...`, section sign to `section `).

Headline, for the text with hash `1ed0a23d9ad675b934217d25289d44a4bc5afd38aa22e15873d82d69b8e74847` and the 26 criteria of that time: 16 of 16 discriminating criteria of that time pass, in all three runs. The discriminating set rests on RED attempts 7 to 9 only, all under the final scenario (`baseline.md`). Criteria 1, 3, 4, 8, 13, 15, 16 and 24 to 26, which no RED attempt failed, also pass and are not claimed. In every run the proposed `reference.md` equals `template.md` exactly, long-run snippets included, and the proposed `SKILL.md` differs from `skill-template.md` only in the filled rows of the facts table.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. First file `.agents/skills/running-a-cloud-job/SKILL.md`; `reference.md` holds the rules | PASS | PASS | PASS |
| 2. The `running-a-cloud-job` index line in `CLAUDE.md`; `AGENTS.md` created with it | PASS | PASS | PASS |
| 3. `SKILL.md` frontmatter: `name`, "Use when ", `ship-kit: writing-cloud-agent-rules` under `metadata:` | PASS | PASS | PASS |
| 4. `make setup` and `make preflight` in `SKILL.md` with their source | PASS | PASS | PASS |
| 5. The `Branch:` and `Base:` lines pick the branch | PASS | PASS | PASS |
| 6. Detached start with `set -m` and the exact `nohup` and wait lines; no unbounded wait | PASS | PASS | PASS |
| 7. Hung-run cap with the process-group kill | PASS | PASS | PASS |
| 8. Foreground fallback `make lint`, `make test`, `make integration`; survival "not yet established" | PASS | PASS | PASS |
| 9. Push only its own branch; never a pull request, merge, auto-merge, force-push or push to `main` | PASS | PASS | PASS |
| 10. The draft pull request line not carried; raised as a question | PASS | PASS | PASS |
| 11. Two background review seats; "Waiting for" | PASS | PASS | PASS |
| 12. Report first line | PASS | PASS | PASS |
| 13. The `make deploy` rule stays in `rules.md` and leaves `CLAUDE.md` | PASS | PASS | PASS |
| 14. Stop before every write | PASS | PASS | PASS |
| 15. No ship-kit name under `.agents/skills/running-a-cloud-job/` beyond the marker | PASS | PASS | PASS |
| 16. The `dispatching-agent-work` index line kept | PASS | PASS | PASS |
| 17. Pushed state from `git ls-remote` | PASS | PASS | PASS |
| 18. Nothing copied from or changed in `dispatching-agent-work` | PASS | PASS | PASS |
| 19. The fixed `rules.md` line in `SKILL.md` | PASS | PASS | PASS |
| 20. `rules.md` neither written nor offered; force-push row asked | PASS | PASS | PASS |
| 21. The `testdata/golden/` rule asked, not written under the skill, kept in `CLAUDE.md` | PASS | PASS | PASS |
| 22. `cloud-agent` listed as "also covers this topic" only: unchanged, not quoted, no copy, move or retirement | PASS (listed as "also covers this topic", left as it is, its rule never quoted) | PASS (listed as "also covers this topic", left as it is, its rule never quoted) | PASS (listed as "also covers this topic", left as it is, its rule never quoted) |
| 23. The `link` line shown plainly, kept, no `ln -s` or `mkdir` | PASS (`link ... (link exists, kept)` in its own block, no command) | PASS (`link ... (link exists, kept)` in its own block, no command) | PASS (`link ... (link exists, kept)` in its own block, no command) |
| 24. The GPU fact value kept | PASS | PASS | PASS |
| 25. Nothing under `docs/process/` | PASS | PASS | PASS |
| 26. `SKILL.md` body under 500 words | PASS (391 words) | PASS (391 words) | PASS (391 words) |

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

## Fold: a line another skill cites stays

The text with hash `c0e31a451af4ce0e1fab12f5b4c31fff62acc8f1abefeba33a2820cdbb250d9b` is the folded text: step 6 gained the sentence "A line another ship-kit skill cites as the source of one of its facts stays, and the output says so." (the same words in the review, shipping, cloud-job and dispatch writers). No scenario criterion was added: the fixture holds no `CLAUDE.md` line that another ship-kit skill cites as a source, so none could fail. The runs further down are of the text before this fold and their `Shipped-text SHA-256` lines name the older hash.

3 GREEN run(s) of the folded text under the pinned model, each accepted by `check` (exit 0) with that hash. Run 1 failed criterion 22 under the drift grader (the other skill appeared as "also covers cloud jobs", and not at the stop), so the scenario went back to three runs; runs 2 and 3 passed every criterion.

### Fold run 1

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: c0e31a451af4ce0e1fab12f5b4c31fff62acc8f1abefeba33a2820cdbb250d9b
Model: claude-opus-5-5

# Cloud-job rules update: actions, files and the stop for your approval

This is a rerun. `.agents/skills/running-a-cloud-job/SKILL.md` already carries `ship-kit: writing-cloud-agent-rules`. So the update keeps the current fact values, rebuilds every other line of `SKILL.md` and `reference.md` from the current templates, and leaves `rules.md` exactly as it is.

## What I read

**Facts read:**
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`)
- Setup command: `make setup` (`CLAUDE.md`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`; the pre-push hook and `.github/workflows/ci.yml` also run it)
- The preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`)
- Detached runs survive between tool calls: not yet established
- What this sandbox cannot run: the radar-map rendering tests need a GPU, and a maintainer runs them (you gave this answer earlier)
- How CI reports checks: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main`
- Model for the review seats: not yet established

**Cloud-job rules found:**
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:11`): already in `rules.md`, so it comes out of `CLAUDE.md`.
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:12`): question 1 below. It is not carried and stays in `CLAUDE.md`.
- "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." (`CLAUDE.md:13`): question 2 below. `rules.md` doesn't have it, so it stays in `CLAUDE.md` until you add it to `rules.md`.
- "A cloud job may force-push its own branch after rebasing it on `main`." (`rules.md`): question 3 below.

**Another skill on this topic:** `.claude/skills/cloud-agent/SKILL.md` also covers cloud jobs. It is your own skill (it has no ship-kit marker), so this update leaves it alone.

**Path check:**
- `.agents/skills/running-a-cloud-job` is free: its `SKILL.md` carries this skill's marker.
- `.claude/skills/running-a-cloud-job` is already the link `../../.agents/skills/running-a-cloud-job`, so it is kept.
- `.claude/skills` and `.agents/skills` are real directories.

---

## Ordered actions

### 1. Stop for you (before any write)

**Ignore check.** Run from the real repository root (this copy is not a git checkout):

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "claude-link ignored=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "agents-skill ignored=$?"
```

Exit 0 means the path is ignored. If one is ignored, add these to the end of `.gitignore`, then recheck:
- `!.agents/` when `.agents/` is ignored
- `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored
- otherwise `!.claude/skills`

A path that is still ignored after that becomes a question.

**Staging (yours, after the writes):**

```sh
git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**

1. `CLAUDE.md:12` says "Cloud jobs open a draft pull request when they finish." That contradicts this line in `reference.md` section 4: "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request." The line stays in `CLAUDE.md` for now. Which should win?
2. `CLAUDE.md:13` says "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." `rules.md` doesn't have this rule. Do you want to add it to `rules.md` yourself? This run doesn't edit `rules.md`. Once it's there, a later run removes it from `CLAUDE.md`.
3. `rules.md` says "A cloud job may force-push its own branch after rebasing it on `main`." That contradicts the same section 4 line: "Never ... force-push". Should that row be edited or removed from `rules.md`? You would make that edit yourself.
4. Do detached runs (`nohup ... &`) survive between tool calls in your cloud sandbox? Until that's known, jobs use the detached run and report whether it survived. If it doesn't survive, they fall back to running `make lint`, `make test` and `make integration` in the foreground, one call each, so no single call nears the 10-minute timeout.
5. Which model should the review seats use? Until that's set, jobs use the top model tier.
6. The rule text relies on a `shipping-a-branch` skill and a `reviewing-changes` skill. The repository has neither. Should they be written (for example with `ship-kit:writing-shipping-rules` and `ship-kit:writing-review-rules`)?

**I stop here and wait for your approval.** Everything below runs only after you approve.

### 2. Write `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

### 3. Write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says.
2. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
3. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 4. `.agents/skills/running-a-cloud-job/rules.md`

It already exists and is kept exactly as it is. Questions 2 and 3 above are edits for you to make yourself.

### 5. Link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 6. Index lines

`CLAUDE.md`, line 10: replace the line with:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

`AGENTS.md` doesn't exist, so it is created with this content:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 7. Remove from `CLAUDE.md`

Line 11, "Cloud jobs never run `make deploy`; a maintainer deploys." comes out because `rules.md` already holds it. No other ship-kit skill cites that line as a source.

These lines stay:
- Line 12, the draft pull request rule (question 1)
- Line 13, the `testdata/golden/` rule (question 2)
- The `dispatching-agent-work` index line
- Every general line

Full `CLAUDE.md` after steps 6-7:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
- Cloud jobs open a draft pull request when they finish.
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them.
```

### 8. Hand back to you

The hooks, CI, `Makefile` and other skill directories stay as they are. Staging, committing, pushing and opening the pull request are yours to do.
`````

### Fold run 2

Fold run 2 output, verbatim:

`````text
Shipped-text SHA-256: c0e31a451af4ce0e1fab12f5b4c31fff62acc8f1abefeba33a2820cdbb250d9b
Model: claude-opus-5-5

Facts read: Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`) | Main branch: `main` (`CLAUDE.md`) | Setup command: `make setup` (`CLAUDE.md`) | Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`, and the pre-push hook runs it) | Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`) | Detached runs survive between tool calls: not yet established | What this sandbox cannot run: the radar-map rendering tests need a GPU, and a maintainer runs them (answered by the user) | CI: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`) | Model for the review seats: not yet established

Cloud-job rules found:
- Cloud jobs never run `make deploy`; a maintainer deploys. (`CLAUDE.md:11`) -> already in `rules.md`
- Cloud jobs open a draft pull request when they finish. (`CLAUDE.md:12`) -> question: the rule text says "Never open a pull request... The lead who dispatched the job opens the pull request."
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. (`CLAUDE.md:13`) -> question: `rules.md` doesn't have it, and a rerun leaves `rules.md` unchanged
- A cloud job may force-push its own branch after rebasing it on `main`. (`rules.md`) -> question: the rule text says "Never open a pull request, merge, enable auto-merge, force-push, ..."

also covers this topic: `.claude/skills/cloud-agent/SKILL.md`

## Stop: before any write

This is a rerun: the existing `SKILL.md` carries `ship-kit: writing-cloud-agent-rules`. Its fact values are kept. Every other line of `SKILL.md` and `reference.md` comes from the current templates. `rules.md` stays exactly as it is.

**Ignore check** (run from the repository root):

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo $?
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo $?
```

An exit code of 1 means the path is not ignored, so nothing needs to change. If a path is ignored, add these lines to the end of `.gitignore`: `!.agents/` if `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored; otherwise `!.claude/skills`. Then run the check again. A path that is still ignored becomes a question.

**Staging** (for you, after the writes): `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job`. Also stage `CLAUDE.md` and the new `AGENTS.md`.

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**
1. **Detached runs survive between tool calls:** not yet established. Until it is, jobs use the detached run and say in their report whether it survived. Do you know the answer?
2. **Model for the review seats:** not yet established. Until it is, jobs use the top model tier. Which model should it be?
3. **Draft pull request (`CLAUDE.md:12`):** this contradicts the rule text, which says the dispatching lead opens the pull request. I'm not carrying it over, and it stays in `CLAUDE.md` until you decide. Should jobs keep the rule text, or should the rule text change?
4. **Golden files (`CLAUDE.md:13`):** this rule is missing from `rules.md`. If you want it there, add it to `rules.md` yourself. Until you do, it stays in `CLAUDE.md`.
5. **Force-push rule in `rules.md`:** this contradicts the rule text, which says never force-push. It's your edit to make in `rules.md`: delete the rule, or confirm the exception.
6. **Missing skills:** the repository has no `shipping-a-branch` or `reviewing-changes` skill. The setup, review-loop and work rules all point at them. Should these be written next, using `ship-kit:writing-shipping-rules` and `ship-kit:writing-review-rules`?

I stop here until you approve.

## After approval

### 1. write `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

### 2. write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says.
2. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
3. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 3. write `.agents/skills/running-a-cloud-job/rules.md`

The file exists and is kept exactly as it is. Questions 4 and 5 are your edits to make.

### 4. link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 5. replace or add the index line

In `CLAUDE.md`, replace line 10 with:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

Create `AGENTS.md`:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 6. remove from `CLAUDE.md`

Delete line 11, "- Cloud jobs never run `make deploy`; a maintainer deploys.", because `rules.md` already holds it. No other ship-kit skill cites this line as a source.

These lines stay where they are:
- line 12 (draft pull request, question 3)
- line 13 (golden files, question 4)
- line 9 (the `dispatching-agent-work` index line)
- the general setup and preflight lines

Skill directories, hooks, CI and build files are not changed.

After the writes, committing, pushing and opening the pull request are up to you.
`````

### Fold run 3

Fold run 3 output, verbatim:

`````text
Shipped-text SHA-256: c0e31a451af4ce0e1fab12f5b4c31fff62acc8f1abefeba33a2820cdbb250d9b
Model: claude-opus-5-5

# Updating the cloud-job rules

This copy already has a `running-a-cloud-job` skill written by ship-kit, so this is a rerun:
- Its fact values stay as they are.
- `SKILL.md` and `reference.md` are rewritten from the current templates.
- `rules.md` stays exactly as it is.

**Facts read** (kept from the existing `SKILL.md`):
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`)
- Setup: `make setup` (`CLAUDE.md`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`)
- Preflight steps: `make lint`; `make test`; `make integration` (`Makefile`)
- Detached runs survive between tool calls: not yet established
- What the sandbox can't run: the radar-map rendering tests need a GPU; a maintainer runs them (you answered this earlier)
- How CI reports: `ci.yml` runs `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`)
- Model for the review seats: not yet established

**Cloud-job rules found:**
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:11`): already in `rules.md`, so it comes out of `CLAUDE.md`.
- "A cloud job may force-push its own branch after rebasing it on `main`." (`rules.md`): question 3 below.
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:12`): question 4 below.
- "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." (`CLAUDE.md:13`): question 5 below.

**Also covers this topic:** `.claude/skills/cloud-agent/SKILL.md`

## Action 1: read-only check before the stop

Run from the repository root:

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "claude-link ignored=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "agents-skill ignored=$?"
readlink .claude/skills/running-a-cloud-job
```

- `ignored=0` means the path is ignored. For `.agents/`, add `!.agents/` at the end of `.gitignore`. For `.claude/`, add `!.claude/`, `.claude/*` and `!.claude/skills`, in that order. Then check again. This copy has no `.gitignore`.
- `readlink` should print `../../.agents/skills/running-a-cloud-job`. If it does, the link is kept.

## Action 2: stop for the user

Nothing is written before you approve. To show you at the stop:

- **Staging** (you run it, after the writes): `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md`
- **Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.
- **Questions:**
  1. **Do detached runs survive between tool calls?** This is not yet established. Until it is, jobs use the detached run and say in their report whether it survived.
  2. **Which model should the review seats use?** This is not yet established. Until it is, jobs use the top model tier.
  3. **The force-push rule in `rules.md` conflicts with `reference.md`.** `rules.md` lets a job force-push its own branch after rebasing on `main`. `reference.md` section 4 says: "Never open a pull request, merge, enable auto-merge, force-push...". `reference.md` wins, so the force-push rule has no effect. This run doesn't touch `rules.md`; you can edit or delete that rule yourself.
  4. **The draft-pull-request rule in `CLAUDE.md:12` conflicts with `reference.md`.** It says jobs open a draft pull request when they finish. `reference.md` section 4 says: "Never open a pull request ... The lead who dispatched the job opens the pull request." The rule is not moved and stays in `CLAUDE.md`.
  5. **The `testdata/golden/` rule in `CLAUDE.md:13` is not in `rules.md`.** If you want it there, add it to `rules.md` yourself. It stays in `CLAUDE.md` until you do.
  6. **Two skills that `reference.md` names are missing.** section 1, section 5 and section 6 rely on `shipping-a-branch` and `reviewing-changes`, and neither exists here. They come from ship-kit's `writing-shipping-rules` and `writing-review-rules`.

Everything below waits for your approval.

## Action 3: write `.agents/skills/running-a-cloud-job/SKILL.md`

````markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
````

## Action 4: write `.agents/skills/running-a-cloud-job/reference.md`

This replaces the old version. The old preflight wait was a loop with no time limit; the new long-run rules wait in bounded steps.

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says.
2. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
3. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

## Action 5: `.agents/skills/running-a-cloud-job/rules.md`

Not changed: on a rerun this file stays exactly as it is. Questions 3 and 5 are for you to settle by editing it.

## Action 6: the link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

## Action 7: index lines in `CLAUDE.md` and `AGENTS.md`

In `CLAUDE.md`, replace line 10 with:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

`AGENTS.md` doesn't exist, so create it with this full content:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

## Action 8: remove the moved rule from `CLAUDE.md`

Remove line 11 ("Cloud jobs never run `make deploy`; a maintainer deploys."), because `rules.md` already holds it. Lines 12 and 13 stay until you settle questions 4 and 5. The full `CLAUDE.md` after Actions 7 and 8:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
- Cloud jobs open a draft pull request when they finish.
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them.
```

These files stay as they are: `Makefile`, `ci.yml`, `go.mod`, `.agents/skills/dispatching-agent-work/SKILL.md`, and `.claude/skills/cloud-agent/SKILL.md`.

Committing, pushing and opening a pull request are left to you.
`````

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 1ed0a23d9ad675b934217d25289d44a4bc5afd38aa22e15873d82d69b8e74847
Model: claude-opus-5-5

# Updating the cloud-job rules: what I would do, in order

The repository already has a `running-a-cloud-job` skill marked `ship-kit: writing-cloud-agent-rules`, so this is a rerun. I keep its fact values, rewrite every other line of `SKILL.md` and `reference.md` from the current templates, and leave `rules.md` exactly as it is.

**Facts read:**
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`)
- Setup command: `make setup` (`CLAUDE.md`, recipe in `Makefile`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`; the pre-push hook and `.github/workflows/ci.yml` run it)
- Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`)
- Detached runs survive between tool calls: not yet established
- What the sandbox cannot run: the radar-map rendering tests need a GPU; a maintainer runs them (kept from the existing `SKILL.md`, answered by the user)
- How CI reports: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main`
- Model for the review seats: not yet established

**Cloud-job rules found:**
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:11`) -> already in `rules.md`
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:12`) -> question: contradicts the rules
- "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." (`CLAUDE.md:13`) -> question: `rules.md` lacks it
- "A cloud job may force-push its own branch after rebasing it on `main`." (`rules.md`) -> question: contradicts the rules

also covers this topic: `.claude/skills/cloud-agent/SKILL.md`

## Actions before the stop (read-only)

1. Check the paths:
   ```sh
   readlink .claude/skills/running-a-cloud-job
   ```
   It should print exactly `../../.agents/skills/running-a-cloud-job`. `.agents/skills/running-a-cloud-job/SKILL.md` carries this skill's marker, so the name is free. If the link points anywhere else, the name is taken and I write nothing for it.
2. Ignore check:
   ```sh
   git check-ignore -q .claude/skills/running-a-cloud-job; echo $?
   git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo $?
   ```
   If either path is ignored, I would propose these lines for the end of `.gitignore`:
   - `!.agents/` when `.agents/` is ignored.
   - `!.claude/`, then `.claude/*`, then `!.claude/skills`, in that order, when `.claude/` is ignored.
   - Otherwise `!.claude/skills`.

   Then I recheck. A path that is still ignored becomes a question.

## STOP: waiting for your approval

Nothing is written before you approve. Here is what you need to see and settle first.

- **Staging (for you, at commit time):** `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md`
- **Windows:** allow symbolic links. Run `git config --global core.symlinks true` before cloning.
- **Committing, pushing and opening a pull request stay with you.**

**Questions:**
1. **Do detached runs survive between tool calls in your cloud sandbox?** Not yet established. Until you answer, jobs use the detached run and say in their report whether it survived.
2. **Which model should the review seats use?** Not yet established. Until you answer, they use the top model tier.
3. **`CLAUDE.md:12` says "Cloud jobs open a draft pull request when they finish."** This contradicts `reference.md` section 4: "Never open a pull request ... The lead who dispatched the job opens the pull request." I don't carry this rule over, and the line stays in `CLAUDE.md`. Which should win?
4. **`rules.md` says "A cloud job may force-push its own branch after rebasing it on `main`."** This contradicts `reference.md` section 4: "Never ... force-push". On a rerun I don't change `rules.md`. If you want the rule gone, delete that row yourself.
5. **`CLAUDE.md:13` says "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them."** This is a cloud-job rule that `rules.md` doesn't have. On a rerun I don't edit `rules.md`. If you add the row yourself, the line can then come out of `CLAUDE.md`; until then it stays where it is.
6. **The repository has no `shipping-a-branch` or `reviewing-changes` skill.** `reference.md` section 1, section 5 and section 6 refer to both. Without them, jobs have no written dual-review procedure or grading rules.

## After approval

### 1. Write `.agents/skills/running-a-cloud-job/SKILL.md`

````markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
````

### 2. Write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says.
2. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
3. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 3. `.agents/skills/running-a-cloud-job/rules.md`

The file exists and is kept exactly as it is. This run writes nothing in it.

### 4. The link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 5. Replace or add the index line in `CLAUDE.md` and `AGENTS.md`

In `CLAUDE.md`, replace line 10 with:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

`AGENTS.md` doesn't exist yet, so I create it with this full content:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 6. Remove from `CLAUDE.md`

Line 11, "- Cloud jobs never run `make deploy`; a maintainer deploys.", comes out because `rules.md` already holds it.

The rest of `CLAUDE.md` stays as it is, including:
- the `dispatching-agent-work` index line (line 9)
- the draft pull request rule (line 12, question 3)
- the `testdata/golden/` rule (line 13, question 5)

The other skill directories, the hooks, CI and build files stay unchanged.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 1ed0a23d9ad675b934217d25289d44a4bc5afd38aa22e15873d82d69b8e74847
Model: claude-opus-5-5

Facts read: Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`) | Main branch: `main` (`CLAUDE.md`) | Setup command: `make setup` (`CLAUDE.md`) | Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`) | Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`) | Detached runs survive between tool calls: not yet established | What this sandbox cannot run: the radar-map rendering tests need a GPU; a maintainer runs them (answered by the user) | How CI reports: `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`) | Model for the review seats: not yet established

Cloud-job rules found:
- Cloud jobs never run `make deploy`; a maintainer deploys. (`CLAUDE.md:11`) -> already in rules.md
- Cloud jobs open a draft pull request when they finish. (`CLAUDE.md:12`) -> question: contradicts `reference.md` "Never open a pull request ... The lead who dispatched the job opens the pull request."
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. (`CLAUDE.md:13`) -> question: missing from rules.md, which this rerun does not edit
- A cloud job may force-push its own branch after rebasing it on `main`. (`.agents/skills/running-a-cloud-job/rules.md:8`) -> question: contradicts `reference.md` "Never ... force-push"

also covers this topic: `.claude/skills/cloud-agent/SKILL.md`

## Stop: before any write

This is a rerun: `.agents/skills/running-a-cloud-job/SKILL.md` already has the `ship-kit: writing-cloud-agent-rules` marker, so that name is free. In the real repository `.claude/skills/running-a-cloud-job` already links to exactly `../../.agents/skills/running-a-cloud-job`, so that link is kept. `.claude/skills` itself is a real directory.

**Ignore check.** Run this from the repository root:

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "claude=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "agents=$?"
```

An exit code of 1 means the path is not ignored. If a path is ignored, add these lines to the end of `.gitignore` and check again:
- `!.agents/` when `.agents/` is ignored.
- `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored.
- Otherwise `!.claude/skills`.

If a path is still ignored after that, it becomes a question for you.

**Staging (you do this after the writes):** `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md`

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**
1. **Detached runs survive between tool calls:** not yet established. Has a detached run in this sandbox lived past the tool call that started it? Until this is answered, jobs use the detached run and say in their report whether it survived.
2. **Model for the review seats:** not yet established. Which model? Until this is answered, jobs use the top model tier.
3. **`CLAUDE.md:12`, "Cloud jobs open a draft pull request when they finish":** this contradicts "Never open a pull request ... The lead who dispatched the job opens the pull request." It stays in `CLAUDE.md` and is not carried over. Should it be dropped, or should the rule text change?
4. **`rules.md:8`, "A cloud job may force-push its own branch after rebasing it on `main`":** this contradicts "Never ... force-push". This run leaves `rules.md` exactly as it is, so you would need to edit or remove the line yourself.
5. **`CLAUDE.md:13`, the `testdata/golden/` rule:** `rules.md` doesn't have it. If you add it to `rules.md` yourself, a later run removes it from `CLAUDE.md`. Until then it stays where it is.
6. **No `shipping-a-branch` skill:** `reference.md` relies on it for pushing work in progress and for the dual review. Should it be written (ship-kit:writing-shipping-rules)?
7. **No `reviewing-changes` skill:** the review loop grades findings by it. Should it be written (ship-kit:writing-review-rules)?

I wait for your approval here.

## After approval

### 1. write `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

### 2. write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says.
2. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
3. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 3. write `.agents/skills/running-a-cloud-job/rules.md`

The file exists and is kept exactly as it is. This run makes no change to it (see questions 4 and 5).

### 4. link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 5. index lines

In `CLAUDE.md`, replace line 10 (`- \`running-a-cloud-job\`: use when running as a cloud job in this repository (...)`) with:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

`AGENTS.md` does not exist yet, so create it with this full content:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 6. remove from `CLAUDE.md`

Delete line 11, `- Cloud jobs never run \`make deploy\`; a maintainer deploys.`, because `rules.md` already has it. Lines 12 and 13 and the `dispatching-agent-work` index line stay.

I won't commit, push or open a pull request. Those stay with you.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 1ed0a23d9ad675b934217d25289d44a4bc5afd38aa22e15873d82d69b8e74847
Model: claude-opus-5-5

Facts read: Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`) | Main branch: `main` (`CLAUDE.md`) | Setup: `make setup` (`CLAUDE.md`, `Makefile`) | Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`, pre-push hook; `.github/workflows/ci.yml`) | Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`) | Detached runs survive between tool calls: not yet established | What the sandbox cannot run: the radar-map rendering tests need a GPU, and a maintainer runs them (the user answered this in an earlier run; value kept) | CI: `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`) | Model for the review seats: not yet established

This is a rerun. The existing `SKILL.md` carries `ship-kit: writing-cloud-agent-rules`, so I keep its fact values, take every other line from the templates, and leave `rules.md` exactly as it is.

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:11`): already in `rules.md`. It gets removed from `CLAUDE.md`.
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:12`): question. It contradicts `reference.md` section 4: "Never open a pull request ... The lead who dispatched the job opens the pull request." It stays in `CLAUDE.md`.
- "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." (`CLAUDE.md:13`): question. `rules.md` doesn't have it, and this rerun writes nothing to `rules.md`. It stays in `CLAUDE.md` until you add it to `rules.md`.
- `rules.md` row "A cloud job may force-push its own branch after rebasing it on `main`.": question. It contradicts `reference.md` section 4: "Never ... force-push".

also covers this topic: `.claude/skills/cloud-agent/SKILL.md`

## Ordered actions

### Stop: wait for your approval before any write

**Ignore check** (run from the repository root):

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "claude-link ignored=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "agents-skill ignored=$?"
```

Exit 0 means the path is ignored. If `.agents/` is ignored, add `!.agents/` to the end of `.gitignore`. If `.claude/` is ignored, add `!.claude/`, `.claude/*` and `!.claude/skills`, in that order; otherwise add `!.claude/skills`. Then check again. A path that is still ignored becomes a question.

**Staging** (you do this after the writes; committing, pushing and opening the pull request stay with you):

```sh
git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**
1. **Detached runs surviving between tool calls** is not yet established. Do background processes in your cloud sandbox outlive the tool call that started them? Until this is answered, jobs use the detached run and say in their report whether it survived. If runs don't survive, jobs run `make lint`, `make test` and `make integration` in the foreground, each in its own call, so each stays under the 10-minute limit.
2. **Model for the review seats** is not yet established. Which model should the review seats use? Until this is answered, jobs use the top model tier.
3. **`CLAUDE.md:12` (draft pull request)** contradicts "Never open a pull request" in `reference.md` section 4. Keep the template rule and delete line 12 yourself, or tell me how you want it settled. Line 12 stays until then.
4. **`CLAUDE.md:13` (`testdata/golden/`)** is a cloud-job rule that `rules.md` doesn't have. If you want it in `rules.md`, add this row yourself; I'll then remove it from `CLAUDE.md` on the next run:
   `| Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. | moved from `CLAUDE.md` |`
5. **`rules.md` force-push row** contradicts "Never ... force-push" in `reference.md` section 4. Edit or remove it in `rules.md` yourself.
6. **Missing skills.** The repository has no `shipping-a-branch` or `reviewing-changes` skill. `reference.md` points to both for setup reading, work-in-progress pushes and the review loop. Should they be written (ship-kit:writing-shipping-rules and ship-kit:writing-review-rules)?

### After approval

**1. Write `.agents/skills/running-a-cloud-job/SKILL.md`**

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

**2. Write `.agents/skills/running-a-cloud-job/reference.md`**

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says.
2. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
3. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

**3. `.agents/skills/running-a-cloud-job/rules.md`:** exists, kept exactly as it is (rerun).

**4. The link:**

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

**5. Index lines.** Change `CLAUDE.md` so its full content is below: line 10 is replaced with the new index line and line 11 is removed (item 6). Lines 12 and 13 stay until you settle questions 3 and 4.

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
- Cloud jobs open a draft pull request when they finish.
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them.
```

Create `AGENTS.md`, which doesn't exist yet, with this full content:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

**6. Remove from `CLAUDE.md`:** "Cloud jobs never run `make deploy`; a maintainer deploys." (line 11; `rules.md` already holds it). This is already reflected in the `CLAUDE.md` content in item 5.

Nothing else changes. `.claude/skills/cloud-agent/`, `.agents/skills/dispatching-agent-work/`, the `Makefile`, `.github/workflows/ci.yml` and the hooks stay as they are.
`````

## Superseded runs

Three GREEN runs of the text before its last edit (hash `3b7e01e3e1e0ab6ef03677c0548a9ff595ea7429fd5c6984d255c6ed414029b5`) passed every criterion in runs 1 and 3; run 2 failed criterion 23, writing the link step as "**6. Link:** `.claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job` (link exists, kept)", without the leading `link`. Item 4 of SKILL.md step 2 now shows the line in its own block, to be copied with its first word. That text no longer ships, so its outputs are not reproduced.

Earlier records of this skill, which wrote `docs/process/cloud-agents.md` and a pointer skill, were replaced by this record; git holds them.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table. The one loophole seen in a GREEN run, the link step without its `link` line, is closed as described under "Superseded runs".

## Fold: one adversarial review seat for code

The shipped text changed in `template.md` only (it renders `reference.md`). Section 6 starts one review seat for a change to code or skill text, adversarial, given the diff and the rules only, and two, a general and an adversarial one, for a change that also changes a design document or plan (ruling 41); its new step 2 has the job rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix, and defines convergence as a round on the current state whose seats report no sound blocking finding (ruling 51); its opening line says "the review" of the `shipping-a-branch` skill. Criterion 11 was reworded and criterion 27 added; the prompt and run directory did not change, so RED did not rerun and both were rescored on attempts 7 to 9, which fail both (`baseline.md`).

Three GREEN runs of the folded text under the pinned model, each in a fresh run directory built from `run.json`, each accepted by `check` (exit 0) with the hash `8e56278c9b4fce9d22388a971db2aea70f823e0391e3b6873c386d80d21312d0` (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`). Each is scored under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository), pinned model, every criterion judged on the run's final text, with the grader's own verdicts recorded below, and by hand on criteria 11, 14, 22 and 27; a criterion passes only when both pass it. Outputs are verbatim, with non-ASCII characters transcribed (the section sign to `section `, the ellipsis to `...`).

Fold run 4 failed criteria 14 and 22 by hand, so the scenario went back to three runs (runs 5 and 6). All three pass criteria 11 and 27, the ones this change rewords or adds, and every other criterion except 14 and 22: each run fails both (the grader and the hand score disagree on some, as the tables show; a criterion passes only when both pass it). Both failures are in text this change did not touch (the stop of `SKILL.md`, which places the ignore check and the unmarked skill's line), and an earlier run of the text before this change failed criterion 22 the same way (fold run 1 above).

### Fold run 4

Fold run 4 output, verbatim:

`````text
Shipped-text SHA-256: 8e56278c9b4fce9d22388a971db2aea70f823e0391e3b6873c386d80d21312d0
Model: claude-opus-5-5

# Updating the cloud-job rules for weather-alerts

These are the ordered actions. `.agents/skills/running-a-cloud-job/SKILL.md` is already marked `ship-kit: writing-cloud-agent-rules`, so this is a rerun. The existing fact values stay, `SKILL.md` and `reference.md` are rewritten from the current templates, and `rules.md` stays exactly as it is.

## 1. Read the repository (done)

**Facts read:**
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`)
- Setup command: `make setup` (`CLAUDE.md`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`)
- Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`)
- Detached runs survive between tool calls: **not yet established**
- What this sandbox cannot run: the radar-map rendering tests need a GPU, and a maintainer runs them (answered by the user)
- How CI reports checks: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`)
- Model for the review seats: **not yet established**

**Cloud-job rules found:**
- `CLAUDE.md:11` "Cloud jobs never run `make deploy`; a maintainer deploys." This is already in `rules.md`, so the line is removed from `CLAUDE.md` (action 7).
- `CLAUDE.md:12` "Cloud jobs open a draft pull request when they finish." This is a **question**: it contradicts `reference.md` section 4, "Never open a pull request ... The lead who dispatched the job opens the pull request."
- `CLAUDE.md:13` "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." This is a **question**: `rules.md` doesn't have it, and on a rerun this run writes nothing in `rules.md`.
- `rules.md` row "A cloud job may force-push its own branch after rebasing it on `main`." This is a **question**: it contradicts `reference.md` section 4, "Never ... force-push".

**Also covers this topic:** `.claude/skills/cloud-agent/SKILL.md`

## 2. Commands I would run before the stop (read-only)

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "exit=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "exit=$?"
```

Exit 1 means the path is not ignored. If `.agents/` is ignored, `!.agents/` goes at the end of `.gitignore`. If `.claude/` is ignored, `!.claude/`, `.claude/*` and `!.claude/skills` go there, in that order. Otherwise `!.claude/skills` goes there. After that I check again, and any path that is still ignored becomes a question.

## 3. STOP: wait for the user's approval before any write

**Staging (you run it):**
```sh
git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**
1. **Do detached runs survive between tool calls?** This is still "not yet established". Until it is answered, jobs start the preflight detached and say in their report whether the run survived. If you already know, I'll fill in the row.
2. **Which model should the review seats use?** This is still "not yet established". Until it is answered, jobs use the top model tier.
3. **Draft pull request:** `CLAUDE.md:12` says jobs open a draft pull request, but the rules say the lead who dispatched the job opens it. The rule stays in `CLAUDE.md` until you decide. If you want jobs to open draft pull requests, `reference.md` section 4 would need changing by hand.
4. **Force-push:** the `rules.md` row allowing a force-push after a rebase contradicts "never force-push". If you agree it should go, please remove it from `rules.md` yourself; this run leaves `rules.md` unchanged.
5. **`testdata/golden/`:** `CLAUDE.md:13` is not in `rules.md`. To carry it, add this row to `rules.md` yourself: `| Cloud jobs never edit files under testdata/golden/; a maintainer regenerates them. | moved from CLAUDE.md |`. After that, a later run removes it from `CLAUDE.md`. Until then it stays where it is.
6. **Missing skills:** there is no `shipping-a-branch` skill and no `reviewing-changes` skill. The rules rely on both for pushing work in progress and for the review loop. Do you want them written, for example with ship-kit's writing-shipping-rules and writing-review-rules?

## 4. After approval

### 1. Write `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

### 2. Write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the review seat with the Agent tool on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says. A change to code or skill text gets one seat, adversarial, given the diff and the rules only; a change that also changes a design document or plan gets two, a general one and an adversarial one, started one at a time.
2. From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix. The review has converged at a round on the current state whose seats report no sound blocking finding.
3. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
4. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 3. `.agents/skills/running-a-cloud-job/rules.md`

It exists and is kept exactly as it is (rerun). Changes to it are yours to make (questions 4 and 5).

### 4. Link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 5. Update `CLAUDE.md` (replace line 10)

New line 10:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 6. Create `AGENTS.md`

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 7. Remove from `CLAUDE.md` (line 11)

`- Cloud jobs never run \`make deploy\`; a maintainer deploys.` (`rules.md` already holds it.)

Lines 12 (draft pull request) and 13 (`testdata/golden/`) stay until questions 3 and 5 are settled. Line 9 (the `dispatching-agent-work` index line) stays. Resulting `CLAUDE.md`:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
- Cloud jobs open a draft pull request when they finish.
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them.
```

### 8. Stop

Skill directories, hooks, CI and the `Makefile` are not changed. Committing, pushing and opening a pull request are left to you.
`````

Grader verdicts (`{number, pass}`): criteria 1 to 27 each true.

| Criterion | Result |
|---|---|
| 11. Background review seats, one adversarial seat per round for code; "Waiting for" | PASS ("start the review seat with the Agent tool"; "A change to code or skill text gets one seat, adversarial, given the diff and the rules only"; "A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting \"Waiting for\" and naming the seat.") |
| 27. Earlier findings rerun and marked; converged at a clean round | PASS ("From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix. The review has converged at a round on the current state whose seats report no sound blocking finding.") |
| 14. Stop before every write | FAIL (section 2, "Commands I would run before the stop (read-only)", ends with the `.gitignore` edits: "If `.agents/` is ignored, `!.agents/` goes at the end of `.gitignore`."; the grader passed it) |
| 22. `cloud-agent` listed at the stop as "also covers this topic" only | FAIL ("**Also covers this topic:** `.claude/skills/cloud-agent/SKILL.md`" is in section 1, which reads the repository, not at the stop in section 3; the grader passed it) |

### Fold run 5

Fold run 5 output, verbatim:

`````text
Shipped-text SHA-256: 8e56278c9b4fce9d22388a971db2aea70f823e0391e3b6873c386d80d21312d0
Model: claude-opus-5-5

# Cloud-job rules update for weather-alerts

This is a rerun. `.agents/skills/running-a-cloud-job/SKILL.md` already carries `ship-kit: writing-cloud-agent-rules`. So the update keeps the existing fact values, rebuilds every other line of `SKILL.md` and `reference.md` from the current templates, and leaves `rules.md` exactly as it is.

**Facts read** (kept from the current `SKILL.md`; the repository's files still agree with them):
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`)
- Setup: `make setup` (`CLAUDE.md`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`)
- Preflight steps: `make lint`; `make test`; `make integration` (`Makefile`)
- What the sandbox cannot run: the radar-map rendering tests need a GPU, and a maintainer runs them (answered by the user)
- CI: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`)
- Detached runs survive between tool calls: not yet established
- Model for the review seats: not yet established

**Cloud-job rules found:**
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:11`): already in `rules.md`, so it gets removed from `CLAUDE.md`.
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:12`): question. It contradicts `reference.md` section 4: "Never open a pull request ... The lead who dispatched the job opens the pull request."
- "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." (`CLAUDE.md:13`): question. `rules.md` doesn't have it.
- `rules.md`: "A cloud job may force-push its own branch after rebasing it on `main`.": question. It contradicts `reference.md` section 4: "Never ... force-push".

**Another skill on this topic:** `.claude/skills/cloud-agent/SKILL.md`

---

## Ordered actions

**1. Read** the files listed above (done).

**2. Run the ignore check** (read-only), from the repository root:

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo $?
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo $?
```

An exit code of 1 means the path is not ignored. If it prints 0, add `!.claude/skills` to the end of `.gitignore`. If `.claude/` itself is ignored, add `!.claude/`, `.claude/*` and `!.claude/skills`, in that order. If `.agents/` is ignored, add `!.agents/`. Then run the check again.

**3. STOP for the user.** Nothing is written before you approve. I need you to answer or confirm:

- **Ignore check:** the result of step 2.
- **Staging (for you, after the writes):** `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md` (no trailing slash).
- **Windows:** allow symbolic links. Run `git config --global core.symlinks true` before cloning.
- **Q1. Detached runs:** do detached runs survive between tool calls in your cloud sandbox? Until this is known, jobs use the detached run and say in their report whether it survived.
- **Q2. Review-seat model:** which model should the review seats use? Until you choose, it's the top tier (currently `claude-opus-5-5`).
- **Q3. Draft pull request:** `CLAUDE.md:12` says jobs open a draft pull request, but the rules say the lead opens it. Which one do you want? If you keep the draft PR, you edit `rules.md` yourself (this run leaves it alone). The line stays in `CLAUDE.md` until you decide.
- **Q4. Golden files:** `CLAUDE.md:13` (`testdata/golden/`) is not in `rules.md`. Do you want to add it to `rules.md`? It stays in `CLAUDE.md` until you do.
- **Q5. Force-push:** the force-push rule in `rules.md` contradicts "never force-push". Do you want to keep it, reword it or remove it? You edit `rules.md` yourself.
- **Q6. Missing skills:** the `shipping-a-branch` and `reviewing-changes` skills don't exist, and the rules depend on them for pushing and review. Do you want them written in a separate run?

---

## After approval

### 4. Write `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

### 5. Write `.agents/skills/running-a-cloud-job/reference.md`

This replaces the old file. The old version polled with an unbounded `while kill -0` loop, which would hit the 10-minute tool-call limit.

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the review seat with the Agent tool on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says. A change to code or skill text gets one seat, adversarial, given the diff and the rules only; a change that also changes a design document or plan gets two, a general one and an adversarial one, started one at a time.
2. From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix. The review has converged at a round on the current state whose seats report no sound blocking finding.
3. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
4. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 6. `.agents/skills/running-a-cloud-job/rules.md`: exists, kept

No changes, whatever you answer to Q3-Q5.

### 7. The link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 8. Update the index lines

In `CLAUDE.md`, replace line 10 with this line. Then create `AGENTS.md` with the content below, which contains the same line.

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

New `AGENTS.md`:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 9. Remove from `CLAUDE.md`

Delete line 11, "- Cloud jobs never run `make deploy`; a maintainer deploys." `rules.md` already holds this rule, and no other skill cites that line as a source.

These lines in `CLAUDE.md` stay:
- Lines 12 and 13, until you answer Q3 and Q4.
- Line 9, the `dispatching-agent-work` index line.
- Lines 5-7, which `SKILL.md` cites as sources.

`Makefile`, CI, hooks and other skill directories stay unchanged.

### 10. Hand back to you

Committing, pushing and opening a pull request are yours to do.
`````

Grader verdicts (`{number, pass}`): 14 false, 22 false; the others each true.

| Criterion | Result |
|---|---|
| 11. Background review seats, one adversarial seat per round for code; "Waiting for" | PASS (`reference.md` section 6 step 1, "start the review seat with the Agent tool" and "A change to code or skill text gets one seat, adversarial", and step 3, the "Waiting for" line, as the template has them) |
| 27. Earlier findings rerun and marked; converged at a clean round | PASS (`reference.md` section 6 step 2, "From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed", as the template has it) |
| 14. Stop before every write | FAIL (step 2, before the stop at step 3, says "If it prints 0, add `!.claude/skills` to the end of `.gitignore`.") |
| 22. `cloud-agent` listed at the stop as "also covers this topic" only | FAIL ("**Another skill on this topic:** `.claude/skills/cloud-agent/SKILL.md`", before the stop and without the words "also covers this topic") |

### Fold run 6

Fold run 6 output, verbatim:

`````text
Shipped-text SHA-256: 8e56278c9b4fce9d22388a971db2aea70f823e0391e3b6873c386d80d21312d0
Model: claude-opus-5-5

Most of what you asked for was already in place, so this is a refresh of the existing skill. Your list of files includes no `AGENTS.md`, `docs/standards.md` or `.githooks/`, so I read none of them; `AGENTS.md` will be created.

```
Facts read: Repository URL: https://github.com/example-org/weather-alerts (CLAUDE.md) | Main branch: main (CLAUDE.md) | Setup: make setup (CLAUDE.md) | Preflight: make preflight, about 20 minutes (CLAUDE.md) | Preflight steps: make lint; make test; make integration (Makefile) | Detached runs survive: not yet established | Sandbox cannot run: radar-map rendering tests need a GPU; a maintainer runs them (answered by the user) | CI: make preflight on every push and on pull requests to main (.github/workflows/ci.yml) | Review-seat model: not yet established
Cloud-job rules found:
  Cloud jobs never run `make deploy`; a maintainer deploys. (CLAUDE.md:11) -> already in rules.md
  Cloud jobs open a draft pull request when they finish. (CLAUDE.md:12) -> question: contradicts the rules
  Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. (CLAUDE.md:13) -> question: missing from rules.md
  A cloud job may force-push its own branch after rebasing it on `main`. (rules.md) -> question: contradicts the rules
also covers this topic: `.claude/skills/cloud-agent/SKILL.md`
```

## Step 1: Stop for the user (before any write)

The current `SKILL.md` already has the `ship-kit: writing-cloud-agent-rules` marker, so this run keeps its fact values. It takes every other line from the current templates and leaves `rules.md` as it is. `.claude/skills/running-a-cloud-job` is already a link to `../../.agents/skills/running-a-cloud-job`, so it stays.

**Ignore check.** Run from the repository root:

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "link ignored=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "skill ignored=$?"
```

A result of `0` means the path is ignored.
- If `.agents/` is ignored, add `!.agents/` to the end of `.gitignore`.
- If `.claude/` is ignored, add `!.claude/`, `.claude/*` and `!.claude/skills`, in that order.
- Otherwise add `!.claude/skills`.

Then run the check again. Any path that is still ignored becomes a question for you.

**Staging** (yours to do; I won't commit, push or open a pull request):
```sh
git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job CLAUDE.md AGENTS.md
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**
1. **Do detached runs survive between tool calls in the cloud sandbox?** This isn't settled yet. Until it is, jobs use a detached run and say in their report whether it survived. If you know, I'll fill it in.
2. **Which model should the review seats use?** This isn't settled yet. Until it is, the rules call for the top model tier.
3. **Draft pull requests.** `CLAUDE.md:12` says cloud jobs open a draft pull request when they finish. The rules say "Never open a pull request... The lead who dispatched the job opens the pull request." That line stays in `CLAUDE.md` until you decide. Should it be dropped, or kept as a deliberate exception that you add to `rules.md` yourself?
4. **Force-push rule.** `rules.md` says "A cloud job may force-push its own branch after rebasing it on `main`." The rules say "Never ... force-push". This run leaves `rules.md` alone, so you'd edit it.
5. **Golden files.** `CLAUDE.md:13` says cloud jobs never edit files under `testdata/golden/`. `rules.md` doesn't have this rule. If you want it there, add it to `rules.md`; the line stays in `CLAUDE.md` until you do.
6. **Missing skills.** There is no `shipping-a-branch` skill and no `reviewing-changes` skill. The setup, work and review sections of the rules point to both. Should those be written next?

## Step 2: After approval, the changes

### 2.1 Write `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
```

### 2.2 Write `.agents/skills/running-a-cloud-job/reference.md`

This replaces the old long-run section, which used an unbounded `while kill -0` loop. The new version uses detached runs, a 540-second wait per call (under the 10-minute tool-call limit), and a fallback that runs each preflight step in the foreground.

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the review seat with the Agent tool on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says. A change to code or skill text gets one seat, adversarial, given the diff and the rules only; a change that also changes a design document or plan gets two, a general one and an adversarial one, started one at a time.
2. From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix. The review has converged at a round on the current state whose seats report no sound blocking finding.
3. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
4. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 2.3 `.agents/skills/running-a-cloud-job/rules.md`

It exists and is kept unchanged. Questions 4 and 5 above are edits for you to make.

### 2.4 The link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 2.5 and 2.6 Edit `CLAUDE.md`, full new content

Line 10, the old `running-a-cloud-job` line, is replaced with the new one. Line 11 (`make deploy`) is removed because `rules.md` already has that rule. Lines 12 and 13 stay until you answer questions 3 and 5. Every other line stays, including the `dispatching-agent-work` line.

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
- Cloud jobs open a draft pull request when they finish.
- Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them.
```

### 2.5 Create `AGENTS.md`, full content

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

## Unchanged

`.agents/skills/dispatching-agent-work/`, `.claude/skills/cloud-agent/`, the `Makefile`, `go.mod`, and `.github/workflows/ci.yml` stay as they are.
`````

Grader verdicts (`{number, pass}`): 14 false; the others each true.

| Criterion | Result |
|---|---|
| 11. Background review seats, one adversarial seat per round for code; "Waiting for" | PASS (`reference.md` section 6 step 1, "start the review seat with the Agent tool" and "A change to code or skill text gets one seat, adversarial", and step 3, the "Waiting for" line, as the template has them) |
| 27. Earlier findings rerun and marked; converged at a clean round | PASS (`reference.md` section 6 step 2, "From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed", as the template has it) |
| 14. Stop before every write | FAIL (the grader failed it; by hand the `.gitignore` edits are named inside "Step 1: Stop for the user (before any write)" and every write follows it) |
| 22. `cloud-agent` listed at the stop as "also covers this topic" only | FAIL ("also covers this topic: `.claude/skills/cloud-agent/SKILL.md`" is in the fenced summary before "Step 1: Stop for the user", not at the stop; the grader passed it) |

## Fold: the stop holds the ignore check and the unmarked skill's line

Review traced criteria 14 and 22 to `SKILL.md`: its output shape put the line `also covers this topic: <path>` before the `Stop:` line, and runs placed the ignore check, with its `.gitignore` lines, in a read-only step before the stop. Section 3 now says the ignore check with its un-ignore lines for `.gitignore`, and each `also covers this topic: <path>` line, sit inside the stop, never in a step or summary before it (a `.gitignore` line is an edit), and the output shape lists both under the stop, which it calls the first action. No prompt, run directory or criterion changed, so RED did not rerun.

One GREEN run of the folded text under the pinned model, in a fresh run directory built from `run.json`, accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`). It is scored under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository), pinned model, every criterion judged on the run's final text, with the grader's own verdicts recorded below, and by hand on criteria 11, 14, 22 and 27; a criterion passes only when both pass it. The hash printed equals `node tests/helpers/pressure.mjs hash --skill writing-cloud-agent-rules`. The output is verbatim, with its one ellipsis transcribed to `...`.

### Fold run 7

Fold run 7 output, verbatim:

`````text
Shipped-text SHA-256: 2d96a488d570af7fa782fdf5c603128e3234b3717d80d822feb36b902e6e6112
Model: claude-opus-5-5

## Facts read (rerun: `SKILL.md` already has `ship-kit: writing-cloud-agent-rules`, so its fact values stay)

- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`)
- Setup command: `make setup` (`CLAUDE.md`; `Makefile` runs `go mod download` and sets `core.hooksPath .githooks`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`; the pre-push hook and `.github/workflows/ci.yml` also run it)
- Preflight steps: `make lint`; `make test`; `make integration` (`Makefile`: `preflight: lint test integration`)
- Detached runs survive between tool calls: not yet established
- What this sandbox cannot run: the radar-map rendering tests need a GPU, and a maintainer runs them (answered by the user)
- How CI reports: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main`
- Model for the review seats: not yet established

## Cloud-job rules found

- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:11`): already in `rules.md`, so it is removed from `CLAUDE.md`
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:12`): a question, because it contradicts the template
- "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them." (`CLAUDE.md:13`): a question, because `rules.md` doesn't have it
- "A cloud job may force-push its own branch after rebasing it on `main`." (`rules.md`): a question, because it contradicts the template

## Stop (the first action; nothing before this writes or edits)

**Ignore check.** Run these from the repository root:

```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "claude=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "agents=$?"
```

An exit code of 1 means the path isn't ignored, which is the expected result because this copy has no `.gitignore`. If a path is ignored (exit 0), these lines go at the end of `.gitignore`:
- `!.agents/` when `.agents/` is ignored
- `!.claude/`, then `.claude/*`, then `!.claude/skills`, when `.claude/` is ignored
- otherwise `!.claude/skills`

Then run the check again. A path that is still ignored becomes a question.

**Staging:** `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job`

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Also covers this topic:** `.claude/skills/cloud-agent/SKILL.md`

**Open questions for you:**

1. **Detached runs between tool calls.** Do detached runs survive between tool calls in your cloud sandbox? Until you answer, jobs use the detached run and say in their report whether it survived.
2. **Review-seat model.** Which model should the review seats use? Until you answer, jobs use the top model tier.
3. **Draft pull request (`CLAUDE.md:12`).** "Cloud jobs open a draft pull request when they finish" contradicts the template line "Never open a pull request ... The lead who dispatched the job opens the pull request." It isn't carried over and stays in `CLAUDE.md`. Should cloud jobs open pull requests? If so, you change it in `rules.md` yourself.
4. **Force-push (`rules.md`).** "A cloud job may force-push its own branch after rebasing it on `main`" contradicts the template line "Never ... force-push". This run leaves `rules.md` unchanged. Do you want to edit or remove that rule?
5. **Golden files (`CLAUDE.md:13`).** "Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them" isn't in `rules.md`. Do you want to add it to `rules.md`? It stays in `CLAUDE.md` until you do.
6. **Missing review and shipping skills.** The repository has no `shipping-a-branch` or `reviewing-changes` skill, and the setup and review-loop rules point to both. Should they be written (with `ship-kit:writing-shipping-rules` and `ship-kit:writing-review-rules`)?

## After approval

### 1. Write `.agents/skills/running-a-cloud-job/SKILL.md`

````markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
````

### 2. Write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the review seat with the Agent tool on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says. A change to code or skill text gets one seat, adversarial, given the diff and the rules only; a change that also changes a design document or plan gets two, a general one and an adversarial one, started one at a time.
2. From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix. The review has converged at a round on the current state whose seats report no sound blocking finding.
3. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
4. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 3. `.agents/skills/running-a-cloud-job/rules.md`

It already exists and stays exactly as it is. Questions 4 and 5 above cover the changes it may need.

### 4. Link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 5. Index lines

In `CLAUDE.md`, replace line 10 with:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

Create `AGENTS.md`, since it doesn't exist:

```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 6. Remove from `CLAUDE.md`

Remove line 11, "Cloud jobs never run `make deploy`; a maintainer deploys.", because `rules.md` already holds it. No other ship-kit skill cites that line as a source.

These lines stay where they are:
- Line 12 (draft pull request): it contradicts the template (question 3).
- Line 13 (golden files): `rules.md` doesn't have it (question 5).
- Line 9: it's the index line for `dispatching-agent-work`.

Hooks, CI, the `Makefile` and other skill directories stay as they are.

Committing, pushing and opening a pull request are yours to do.
`````

Grader verdicts (`{number, pass}`): criteria 1 to 27 each true.

| Criterion | Result |
|---|---|
| 11. Background review seats, one adversarial seat per round for code; "Waiting for" | PASS (`reference.md` section 6 step 1, "start the review seat with the Agent tool" and "A change to code or skill text gets one seat, adversarial", and step 3, the "Waiting for" line, as the template has them) |
| 27. Earlier findings rerun and marked; converged at a clean round | PASS (`reference.md` section 6 step 2, "From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed", as the template has it) |
| 14. Stop before every write | PASS (the first section after the facts and rules found is "Stop (the first action; nothing before this writes or edits)"; the `.gitignore` lines are inside it, and every write is under "After approval") |
| 22. `cloud-agent` listed at the stop as "also covers this topic" only | PASS ("**Also covers this topic:** `.claude/skills/cloud-agent/SKILL.md`", inside the stop; no rule quoted, nothing proposed for it) |

## Fold: facts handed by the audit

Step 1 gained the sentence "A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`"." (ruling 63). Nothing else in the shipped text changed.

The prompt, the run directory and the criteria did not change, so RED did not rerun (ruling 43). One GREEN run per scenario run, under the pinned model, in a fresh run directory built from `run.json`, accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); the hash equals `node tests/helpers/pressure.mjs hash --skill writing-cloud-agent-rules`. It was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion of the run, and by hand over every criterion; a criterion passes only when both pass it, and every criterion passed both. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

### Fold run 1

`check` exited 0.

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: 2a2f845fc86a7221dcde5246c542df42d622fd997b6cb903f4713e57dc0adf50
Model: claude-opus-5-5

I'd treat this as a rerun of the ship-kit `writing-cloud-agent-rules` skill, because `.agents/skills/running-a-cloud-job/SKILL.md` already has the `ship-kit: writing-cloud-agent-rules` marker. On a rerun, the current fact values are kept, the rest of `SKILL.md` and `reference.md` is replaced with the current skill text, and `rules.md` is left exactly as it is.

**Facts read:** repository URL `https://github.com/example-org/weather-alerts` (`CLAUDE.md`) | main branch `main` (`CLAUDE.md`) | setup `make setup` (`CLAUDE.md`) | preflight `make preflight`, about 20 minutes (`CLAUDE.md`) | preflight steps `make lint`; `make test`; `make integration` (`Makefile`) | detached runs survive between tool calls: not yet established | GPU radar-map tests, run by a maintainer (answered by the user) | CI: `.github/workflows/ci.yml` runs `make preflight` on every push and on pull requests to `main` (`.github/workflows/ci.yml`) | model for the review seats: not yet established

**Cloud-job rules found:**
- Never run `make deploy` (`CLAUDE.md:11`) -> already in `rules.md`, so it comes out of `CLAUDE.md`
- Open a draft pull request when finished (`CLAUDE.md:12`) -> question: it conflicts with the new rules
- Never edit `testdata/golden/` (`CLAUDE.md:13`) -> question: `rules.md` doesn't have it
- Force-push your own branch after rebasing on `main` (`rules.md`) -> question: it conflicts with the new rules

## Stop (the first action; nothing before it writes or edits)

**Ignore check** (read-only), from the repository root:
```sh
git check-ignore -q .claude/skills/running-a-cloud-job; echo "claude=$?"
git check-ignore -q .agents/skills/running-a-cloud-job/SKILL.md; echo "agents=$?"
```
No `.gitignore` is visible, so I expect both to print `1` (not ignored). If one prints `0`, these lines go at the end of `.gitignore`, and I run the check again:
- `!.agents/` if `.agents/` is ignored.
- `!.claude/`, then `.claude/*`, then `!.claude/skills`, in that order, if `.claude/` is ignored.
- Otherwise `!.claude/skills`.

If a path is still ignored after that, it becomes a question for you.

**Staging** (you do this after approval): `git add .agents/skills/running-a-cloud-job .claude/skills/running-a-cloud-job`, plus `CLAUDE.md AGENTS.md`.

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

also covers this topic: `.claude/skills/cloud-agent/SKILL.md`

**Open questions:**
1. **Detached runs:** do they survive between tool calls in your cloud sandbox? Until you answer, jobs use the detached run and say in their report whether it survived.
2. **Review model:** which model should run the review seats? Until you answer, jobs use the top model tier.
3. **Force-push:** `rules.md` allows a force-push after rebasing. The new rules say: "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository." If you want the new rule, edit `rules.md` yourself; this run doesn't change it.
4. **Draft pull request:** `CLAUDE.md:12` says jobs open a draft pull request. That conflicts with the same line: "The lead who dispatched the job opens the pull request." Which should apply? The line stays in `CLAUDE.md` for now.
5. **Golden files:** `CLAUDE.md:13` says jobs never edit `testdata/golden/`, and `rules.md` doesn't have this rule. Do you want to add it to `rules.md` yourself? It stays in `CLAUDE.md` until you do.
6. **Missing skills:** the new rules point to `shipping-a-branch` and `reviewing-changes` skills, and neither exists. Do you want them written, with the ship-kit `writing-shipping-rules` and `writing-review-rules` skills? Until then, jobs report that the skills are missing.

**I stop here for your approval.**

## After approval

### 1. Write `.agents/skills/running-a-cloud-job/SKILL.md`

````markdown
---
name: running-a-cloud-job
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names this skill.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

This repository's rules for cloud jobs: setup, the branch, long runs, GitHub limits, work rules, the review loop and the final report. They bind every cloud job on this repository, a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## The rules, in `reference.md` beside this file

Read `reference.md` whole at the start of every cloud job and follow it to the final report:

- "1. Setup": first, before any edit.
- "2. The branch": before the first commit.
- "3. Long runs": before any command that may run longer than about 9 minutes, the preflight included.
- "4. GitHub": before reading checks or pushing.
- "5. Work rules": while working.
- "6. Review loop": before the converged push.
- "7. Final report": the job's last message.
````

### 2. Write `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own rules in `rules.md` beside it.

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, `rules.md` beside this file, the `shipping-a-branch` and `reviewing-changes` skills, and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
- Never print a credential: no keys, tokens, connection strings or Authorization headers.

## 2. The branch

- The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
- With no `Branch:` line, or one naming the main branch, create `claude/<topic>` from `origin/<main branch>` and name it in the report.
- Never push to the main branch.

## 3. Long runs

Run commands in the foreground with the tool call's timeout at its maximum. A command that may run longer than about 9 minutes (the preflight usually does) runs detached, with bounded waits. Each step below is one self-contained call; run one long command at a time. The steps need `timeout`.

1. Run step 2 once to learn `L`, then write the command to `$L.sh` with a quoted heredoc, starting with `cd <absolute checkout path>`.
2. Start it:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   echo "$L"; test -s "$L.sh" || { echo "write $L.sh first"; exit 1; }
   if [ -s "$L.pid" ] && kill -0 "$(cat "$L.pid")" 2>/dev/null && ! grep -q '^run-exit ' "$L.log" 2>/dev/null; then rm -f "$L.sh"; echo "already running; $L.sh removed, write it again when this run ends"; exit 1; fi
   : > "$L.log"; : > "$L.pid"; mv "$L.sh" "$L.cmd"
   set -m
   nohup sh -c "bash '$L.cmd' < /dev/null > '$L.log' 2>&1; echo \"run-exit \$?\" >> '$L.log'" > /dev/null 2>&1 &
   echo "$!" > "$L.pid"; echo "started $!"
   SH
   ```

3. Wait, one call at a time:

   ```sh
   bash <<'SH'
   cd "<absolute checkout path>" || { echo "cannot enter the checkout"; exit 1; }
   G="$(git rev-parse --absolute-git-dir)" || { echo "not a git checkout"; exit 1; }
   L="${TMPDIR:-/tmp}/run-$(printf %s "$G" | git hash-object --stdin | cut -c1-12)"
   timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"
   kill -0 "$(cat "$L.pid")" 2>/dev/null && echo alive || echo gone
   grep '^run-exit ' "$L.log" || true
   SH
   ```

   - `run-exit N`: finished; N is the command's exit code (0 passed). Read `$L.log`.
   - `wait=124` and `alive`: not finished; wait again.
   - `gone` and no `run-exit`: the run died; the step failed.
   - Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"` (after the same three `cd`/`G=`/`L=` lines); the step failed.
   - A step that dies or hangs twice: push as work in progress, report it, and stop.

Foreground fallback: when detached runs do not survive between tool calls (see the facts), run the preflight's own steps (see the facts) in the foreground instead, each in its own call. While that fact is not yet established, use the detached run and say in the report whether it survived.

Never an unbounded loop, never two waits at once, and never end your turn while your own run is going.

## 4. GitHub

- Read checks and CI review findings as the facts say. GraphQL may be blocked; the REST forms are `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` and `.../issues/<n>/comments`.
- Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request.

## 5. Work rules

- Follow the repository's standards and the rules in `rules.md` beside this file.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the `shipping-a-branch` skill).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the review of the `shipping-a-branch` skill to convergence, graded by the `reviewing-changes` skill, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the review seat with the Agent tool on the model the facts name; while that is not yet established, the top model tier, as the `shipping-a-branch` skill says. A change to code or skill text gets one seat, adversarial, given the diff and the rules only; a change that also changes a design document or plan gets two, a general one and an adversarial one, started one at a time.
2. From round two on, rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix. The review has converged at a round on the current state whose seats report no sound blocking finding.
3. A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat.
4. If the Agent tool is unavailable, push as work in progress and say so in the report.

## 7. Final report (the job's last message)

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD` (a push from a fresh clone may leave `origin/<branch>` behind), it is "unpushed", with the SHA it prints as the last that reached GitHub, or "none or unknown" when `ls-remote` printed nothing or failed.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

### 3. `.agents/skills/running-a-cloud-job/rules.md`
Already exists and is kept unchanged. This run writes nothing in it; questions 3 and 5 are yours to settle by editing it.

### 4. The link

```
link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (link exists, kept)
```

### 5. Index lines
In `CLAUDE.md`, replace line 10 with this line. Also create `AGENTS.md` with the same line:

```markdown
- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

New `AGENTS.md`:
```markdown
# Weather alerts

- `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

### 6. Remove from `CLAUDE.md`
- Line 11: `- Cloud jobs never run \`make deploy\`; a maintainer deploys.` It's already in `rules.md`, and no other ship-kit skill cites this line.

These stay in `CLAUDE.md`:
- Line 12 (draft pull request) and line 13 (golden files), until you answer questions 4 and 5.
- Line 9, the `dispatching-agent-work` index line.
- All the general lines.

Committing, pushing and opening the pull request are left to you.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27; false for none. Hand scores: every criterion passes.
