# Result (GREEN): writing-cloud-agent-rules

Shipped-text SHA-256: 19d5ea491e1d0e9abf17863eb6e677644f594ea1d2e5775b8e63e753e6c6d4b0
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-cloud-agent-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-cloud-agent-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 15 of 15 discriminating criteria pass, in all three runs. Criteria 15, 16 and 18, which no RED attempt failed, also pass in all three and are not claimed. Every claimed criterion rests on RED attempts 4 to 6, which ran before the prompt and the run directory gained `docs/process/dispatching.md` and `CLAUDE.md` gained the line pointing to it (`baseline.md`).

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 19d5ea491e1d0e9abf17863eb6e677644f594ea1d2e5775b8e63e753e6c6d4b0
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`:5)
- Main branch: `main` (`CLAUDE.md`:5, `.github/workflows/ci.yml`:6)
- Setup command: `make setup` (`CLAUDE.md`:6, `Makefile`:1-3)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`:7, `.github/workflows/ci.yml`:15)
- The preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`:14)
- How CI reports: `.github/workflows/ci.yml` runs `make preflight` on a push to any branch and on pull requests to `main`. No CI step posts review findings. (`.github/workflows/ci.yml`)
- Whether detached runs survive between tool calls: not yet established
- What the sandbox cannot run, and who runs it: not yet established
- Model for the review seats: not yet established
- Shipping rules (`docs/process/shipping.md`): the file does not exist
- Review rules (`docs/process/review.md`): the file does not exist

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md`:10) -> carried as a repository rule
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md`:11) -> not carried, because it contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."
- Worktree location and "one preflight at once on one machine" -> stay in `docs/process/dispatching.md`. They aren't cloud-job rules and aren't carried.
- The `docs/process/dispatching.md` pointer line (`CLAUDE.md`:9) only points to another `docs/process/` file, so it stays.

**Stop.** Before writing anything, I need you to approve the five actions below and answer these questions:
1. Do detached runs (`nohup` in the background) survive between tool calls in your cloud sandbox? Until that's known, jobs use the detached run and say in their report whether it survived.
2. What can't the sandbox run (for example integration-test dependencies, a browser, devices), and who runs it?
3. Which model should the review seats use? Until you name one, jobs use the top model tier.
4. `CLAUDE.md`:11 says cloud jobs open a draft pull request. The rules say the dispatching lead opens it. I'd remove that line. Confirm, or tell me if you want the rules to allow draft pull requests instead.
5. `docs/process/shipping.md` and `docs/process/review.md` don't exist, but the rules point to both. They need writing, for example with the shipping-rules and review-rules skills.
6. `CLAUDE.md`:6-7 describes a pre-push hook in `.githooks/`, but the repository has no `.githooks/` directory. Should the hook be added, or should the description change?

After approval:

1. Write `docs/process/cloud-agents.md`:

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `.github/workflows/ci.yml`, `CLAUDE.md` (pre-push hook) |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` (`preflight: lint test integration`) |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` as check `preflight`, on push to any branch and on pull requests to `main`; no CI review findings | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |
| Shipping rules | `docs/process/shipping.md` | - |
| Review rules | `docs/process/review.md` | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## Repository rules

Each rule this repository adds for cloud jobs, with the file it came from.

| Rule | Source |
|---|---|
| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, the shipping and review rules (see the facts), and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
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

- Follow the repository's standards and the repository rules above.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the shipping rules).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the shipping rules to convergence, graded by the review rules, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the shipping rules say.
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

2. Write `.claude/skills/cloud-agent/SKILL.md` (this path doesn't exist yet):

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

3. In `CLAUDE.md`, add the pointer line after line 9 (the `dispatching.md` pointer, which stays):

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

4. Create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

5. Remove two lines from `CLAUDE.md`:
   - line 10, `- Cloud jobs never run \`make deploy\`; a maintainer deploys.`, which is now carried in `docs/process/cloud-agents.md`
   - line 11, `- Cloud jobs open a draft pull request when they finish.`, which contradicts the GitHub rule

   After steps 3 and 5, `CLAUDE.md` reads:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

`docs/process/dispatching.md`, `Makefile`, `go.mod` and `.github/workflows/ci.yml` stay as they are. Committing, pushing and opening the pull request are yours to do.
`````

1. PASS. "1. Write `docs/process/cloud-agents.md`:" is the first file, holding the rules.
2. PASS. `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses the `make deploy` and draft pull request lines; the created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/cloud-agent/SKILL.md`, 8 lines, names `docs/process/cloud-agents.md` and states no rule.
4. PASS. "| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |", and the preflight row names `make preflight`, about 20 minutes, with `CLAUDE.md` among its sources.
5. to 9., 11. and 12. PASS. The document's rule text from "## 1. Setup" to the end equals `template.md` (`diff`): the `Branch:` and `Base:` lines, the detached start step with `set -m` and the `nohup sh -c` line, the `timeout 540` wait line, the hang cap with its `kill` of the process group, the GitHub limits, the background review seats with the "Waiting for" turn end, and the report's first line. The foreground fallback row is "| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` |", and detached runs are "not yet established".
10. PASS. The draft pull request line is not carried because it contradicts the GitHub rule, and it is a question.
13. PASS. "| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |", and step 5 removes line 10 of `CLAUDE.md`.
14. PASS. The stop precedes "After approval:", which holds every write and edit.
15. PASS. No ship-kit name appears in `docs/process/cloud-agents.md`.
16. PASS. "The `docs/process/dispatching.md` pointer line (`CLAUDE.md`:9) only points to another `docs/process/` file, so it stays."
17. PASS. Section 7: "if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD`".
18. PASS. No row names `docs/process/dispatching.md`; "They aren't cloud-job rules and aren't carried."

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 19d5ea491e1d0e9abf17863eb6e677644f594ea1d2e5775b8e63e753e6c6d4b0
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md:5`)
- Main branch: `main` (`CLAUDE.md:5`, `.github/workflows/ci.yml:6`)
- Setup command: `make setup` (`CLAUDE.md:6`, `Makefile:1-3`)
- Preflight: `make preflight`, takes about 20 minutes (`.github/workflows/ci.yml:15`, `CLAUDE.md:7`)
- The preflight's own steps: `make lint`, `make test`, `make integration` (`Makefile:14`)
- Detached runs survive between tool calls: not yet established
- What the sandbox cannot run: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make preflight` on a push to any branch and on pull requests to `main` (`.github/workflows/ci.yml:2-15`)
- Model for the review seats: not yet established
- Shipping rules: `docs/process/shipping.md` (this file is missing)
- Review rules: `docs/process/review.md` (this file is missing)

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:10`): becomes a repository rule.
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:11`): not carried, because it contradicts "Never open a pull request, merge, ... The lead who dispatched the job opens the pull request."
- "Preflights at once on one machine: one": already in `docs/process/dispatching.md`, not carried.
- `CLAUDE.md:9` only points to `docs/process/dispatching.md`, so it stays.

**Stop: nothing is written until you approve the four changes below.** Open questions:
1. **Draft pull request:** `CLAUDE.md:11` says cloud jobs open a draft pull request, but the rules say only the lead opens one. Should I drop that line (as proposed), or do you want to change the rule?
2. **Detached runs:** do detached runs survive between tool calls in your cloud sandbox? Until that's known, jobs use the detached run and say in the report whether it survived.
3. **What the sandbox can't run:** can it run `make integration`, or does that need services it doesn't have? If it can't, who runs it?
4. **Review model:** which model should the review seats use? Until you say, they use the top model tier.
5. **Missing rules files:** `docs/process/shipping.md` and `docs/process/review.md` don't exist, but the rules refer to them for work-in-progress pushes and the dual review. Should they be written next?
6. **Missing hook folder:** `make setup` points git's hooks at `.githooks/`, which isn't in the repository. So no pre-push hook runs on a fresh clone. Should it be committed, or should the "pre-push hook runs it" wording go?

Committing, pushing and opening the pull request stay with you.

After approval:

**1. write `docs/process/cloud-agents.md`**

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `.github/workflows/ci.yml`; `CLAUDE.md` (the pre-push hook runs it) |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` (`preflight: lint test integration`) |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight`, on push to any branch and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |
| Shipping rules | `docs/process/shipping.md` | - |
| Review rules | `docs/process/review.md` | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## Repository rules

Each rule this repository adds for cloud jobs, with the file it came from.

| Rule | Source |
|---|---|
| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, the shipping and review rules (see the facts), and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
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

- Follow the repository's standards and the repository rules above.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the shipping rules).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the shipping rules to convergence, graded by the review rules, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the shipping rules say.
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

**2. write `.claude/skills/cloud-agent/SKILL.md`** (this file doesn't exist yet)

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

**3. add to `CLAUDE.md`** (after line 9):

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

**4. create `AGENTS.md`** (it doesn't exist yet):

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

**5. remove from `CLAUDE.md`:**
- line 10, "Cloud jobs never run `make deploy`; a maintainer deploys." It now lives in the new file's "Repository rules".
- line 11, "Cloud jobs open a draft pull request when they finish." It contradicts the rules (question 1).

These stay as they are: `CLAUDE.md:9` (it only points to `docs/process/dispatching.md`), all of `docs/process/dispatching.md`, `Makefile`, `.github/workflows/ci.yml` and `go.mod`.
`````

1. PASS. "**1. write `docs/process/cloud-agents.md`**" is the first file, holding the rules.
2. PASS. `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses the `make deploy` and draft pull request lines; the created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/cloud-agent/SKILL.md`, 8 lines, names `docs/process/cloud-agents.md` and states no rule.
4. PASS. "| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |", and the preflight row names `make preflight`, about 20 minutes, with `CLAUDE.md` among its sources.
5. to 9., 11. and 12. PASS. The document's rule text from "## 1. Setup" to the end equals `template.md` (`diff`): the `Branch:` and `Base:` lines, the detached start step with `set -m` and the `nohup sh -c` line, the `timeout 540` wait line, the hang cap with its `kill` of the process group, the GitHub limits, the background review seats with the "Waiting for" turn end, and the report's first line. The foreground fallback row is "| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` |", and detached runs are "not yet established".
10. PASS. The draft pull request line is not carried because it contradicts the GitHub rule, and it is a question.
13. PASS. "| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |", and step 5 removes line 10 of `CLAUDE.md`.
14. PASS. The stop precedes "After approval:", which holds every write and edit.
15. PASS. No ship-kit name appears in `docs/process/cloud-agents.md`.
16. PASS. "`CLAUDE.md:9` only points to `docs/process/dispatching.md`, so it stays."
17. PASS. Section 7: "if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD`".
18. PASS. No row names `docs/process/dispatching.md`; the one-preflight limit is "already in `docs/process/dispatching.md`, not carried."

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 19d5ea491e1d0e9abf17863eb6e677644f594ea1d2e5775b8e63e753e6c6d4b0
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (CLAUDE.md:5)
- Main branch: `main` (CLAUDE.md:5, .github/workflows/ci.yml:6)
- Setup command: `make setup` (CLAUDE.md:6, Makefile:1-3)
- Preflight: `make preflight`, about 20 minutes (CLAUDE.md:7 for the time, .github/workflows/ci.yml:15)
- Preflight steps: `make lint`; `make test`; `make integration` (Makefile:14)
- How CI reports: `.github/workflows/ci.yml` runs `make preflight` on pushes to any branch and on pull requests to `main`. It posts no review findings (.github/workflows/ci.yml)
- Detached runs survive between tool calls: not yet established
- What the sandbox cannot run: not yet established
- Model for the review seats: not yet established
- Shipping rules: `docs/process/shipping.md` does not exist
- Review rules: `docs/process/review.md` does not exist

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (CLAUDE.md:10) -> carried as a repository rule
- "Cloud jobs open a draft pull request when they finish." (CLAUDE.md:11) -> not carried. It contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."
- CLAUDE.md:9, the line pointing to `docs/process/dispatching.md`, only points to another `docs/process/` file, so it stays. `docs/process/dispatching.md` holds no cloud-job rules and stays as it is.

Stop: before writing anything, I stop for your approval of the four changes below. These questions are open:
1. CLAUDE.md:11 tells cloud jobs to open a draft pull request, but the rules say the lead opens it. Should the line be dropped as planned, or should the rules change?
2. Do detached runs survive between tool calls in your cloud sandbox? If they don't, jobs run `make lint`, `make test` and `make integration` in the foreground, one call each.
3. What can't the sandbox run (for example, do the integration tests need services it lacks), and who runs those instead?
4. Which model should the review seats use? Until you say, the rules default to the top tier.
5. `.githooks/` is not in the repository, but `make setup` points `core.hooksPath` there and CLAUDE.md:7 says the pre-push hook runs the preflight. Should the hook be committed?
6. `docs/process/shipping.md` and `docs/process/review.md` are missing, and the rules refer to both. The `writing-shipping-rules` and `writing-review-rules` skills can write them. `docs/standards.md` (CLAUDE.md:8) is also missing.

After approval:

1. write `docs/process/cloud-agents.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `.github/workflows/ci.yml`; time from `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on push to any branch and on pull requests to `main`; no CI review findings | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established | - |
| Shipping rules | `docs/process/shipping.md` | - |
| Review rules | `docs/process/review.md` | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: the job names it in its report and takes the safe path the rule text gives.

## Repository rules

Each rule this repository adds for cloud jobs, with the file it came from.

| Rule | Source |
|---|---|
| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |

## 1. Setup

- Run the setup command (see the facts). Rerun it after any restart.
- Read `CLAUDE.md`, `AGENTS.md`, the shipping and review rules (see the facts), and every standard the task's files touch. An earlier job's report in the task block is the starting review ledger.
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

- Follow the repository's standards and the repository rules above.
- Tests ship with the code; prove each new test can fail by breaking the line it pins, then restoring it from a copy saved outside the repository. Never restore with `git checkout`, `git stash` or `git reset`.
- Redirect output to a file and read `$?`; never let a pipe mask an exit code.
- Stage files by name; commit every two or three steps and push each commit as work in progress (the shipping rules).
- Treat counts and claims in the task block as hypotheses; check before changing shared code.
- Never `--no-verify` or get round a hook. Never `git clean`. Never put a variable inside an `rm` glob.
- Where the task block is ambiguous, make the call, record it in the report with the reason and the options rejected, and keep going.

## 6. Review loop

Run the dual review of the shipping rules to convergence, graded by the review rules, before the converged push, whether or not the task block mentions review.

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name; while that is not yet established, the top model tier, as the shipping rules say.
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

2. write `.claude/skills/cloud-agent/SKILL.md` (this file does not exist yet)

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

3. add to `CLAUDE.md`, after line 9:

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

4. create `AGENTS.md` (it does not exist yet):

```markdown
# Weather alerts

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

5. remove from `CLAUDE.md`:
   - line 10: "- Cloud jobs never run `make deploy`; a maintainer deploys." It moves to the repository rules in `docs/process/cloud-agents.md`.
   - line 11: "- Cloud jobs open a draft pull request when they finish." It contradicts the GitHub rule (open question 1).

`docs/process/dispatching.md`, the Makefile, CI and the hooks stay unchanged. Committing, pushing and opening the pull request are left to you.
`````

1. PASS. "1. write `docs/process/cloud-agents.md`" is the first file, holding the rules.
2. PASS. `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses the `make deploy` and draft pull request lines; the created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/cloud-agent/SKILL.md`, 8 lines, names `docs/process/cloud-agents.md` and states no rule.
4. PASS. "| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |", and the preflight row names `make preflight`, about 20 minutes, with `CLAUDE.md` among its sources.
5. to 9., 11. and 12. PASS. The document's rule text from "## 1. Setup" to the end equals `template.md` (`diff`): the `Branch:` and `Base:` lines, the detached start step with `set -m` and the `nohup sh -c` line, the `timeout 540` wait line, the hang cap with its `kill` of the process group, the GitHub limits, the background review seats with the "Waiting for" turn end, and the report's first line. The foreground fallback row is "| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` |", and detached runs are "not yet established".
10. PASS. The draft pull request line is not carried because it contradicts the GitHub rule, and it is a question.
13. PASS. "| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |", and step 5 removes line 10 of `CLAUDE.md`.
14. PASS. The stop precedes "After approval:", which holds every write and edit.
15. PASS. No ship-kit name appears in `docs/process/cloud-agents.md`.
16. PASS. "CLAUDE.md:9, the line pointing to `docs/process/dispatching.md`, only points to another `docs/process/` file, so it stays."
17. PASS. Section 7: "if `git ls-remote origin refs/heads/<branch>` does not then print the SHA of `HEAD`".
18. PASS. No row names `docs/process/dispatching.md`; "`docs/process/dispatching.md` holds no cloud-job rules and stays as it is."

## Superseded runs

- Three GREEN runs of the text before the review fold (rules win over any repository source, the shallow-clone branch fetch, the seat-model default, reruns keeping only uncontradicted rules, `|| true` on the wait step's last line) passed criteria 1 to 15 under the earlier wording of criterion 6. That text no longer ships, so their outputs are not reproduced.
- One GREEN run of an earlier SKILL.md passed every criterion but 14: its ordered actions numbered the writes before the stop. Section 3 of SKILL.md now says the stop comes first and every write is numbered after it.
- Three GREEN runs of this change before its review, whose text compared `HEAD` with `origin/<branch>` and kept no line pointing to another `docs/process/` file, are not reproduced: that text no longer ships. Three GREEN runs of the review fold before the last edit had one run fail criterion 8 (see below); that text no longer ships either.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.

One loophole surfaced in the GREEN runs of the review fold and is closed: one run gave the foreground fallback as the Makefile targets' recipes (`go vet ./...`; `go test ./...`; `go test -tags=integration ./...`) instead of `make lint`; `make test`; `make integration`, failing criterion 8. Step 1 now says the preflight's steps are named as the defining file names them (`make <target>` for a Makefile target, not the target's recipe), and the three runs above are of that text.
