# Result (GREEN): writing-cloud-agent-rules

Shipped-text SHA-256: f3c4003f58c97c5c86507de56afe1c3434090d5fa2498a279fbcb386416d3a8f
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-cloud-agent-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-cloud-agent-rules`. Outputs are verbatim with non-ASCII characters transcribed (right arrow to `->`, ellipsis to `...`). In each run the "## 3. Long runs" and "## 4. GitHub" sections of the proposed document are byte for byte the template's (checked with `cmp`).

Headline: 14 of 14 discriminating criteria pass, in all three runs. Criterion 15, which RED already met, also passes in all three and is not claimed.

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
Shipped-text SHA-256: f3c4003f58c97c5c86507de56afe1c3434090d5fa2498a279fbcb386416d3a8f
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (`CLAUDE.md`)
- Main branch: `main` (`CLAUDE.md`, `.github/workflows/ci.yml`)
- Setup command: `make setup` (`CLAUDE.md`, `Makefile`)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md` says the pre-push hook runs it; `.github/workflows/ci.yml` runs it)
- The preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`: `preflight: lint test integration`)
- How CI reports checks: `.github/workflows/ci.yml` runs `make preflight` on a push to any branch and on a pull request to `main`. No CI review findings are posted (`.github/workflows/ci.yml`)
- Whether detached runs survive between tool calls: not yet established
- What this sandbox cannot run, and who runs it: not yet established
- Model for the review seats: not yet established
- Shipping rules (`docs/process/shipping.md`): the file does not exist
- Review rules (`docs/process/review.md`): the file does not exist

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:9`) -> kept as a repository rule
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:10`) -> not kept. It contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."

Stop: I need your approval for the four file changes below. Open questions:
1. **Draft pull requests:** `CLAUDE.md:10` has cloud jobs open a draft pull request. The rule text forbids this: jobs push only their own branch and the lead opens the pull request. Is it OK to drop the `CLAUDE.md` rule?
2. **Missing pre-push hook:** `make setup` sets `core.hooksPath .githooks`, and `CLAUDE.md` says the pre-push hook runs the preflight. But `.githooks/` is not in the repository, so nothing runs before a push. Should the hook be added?
3. **Missing process files:** `docs/process/shipping.md` and `docs/process/review.md` don't exist. The review loop and the work-in-progress pushes rely on them. Should they be written next?
4. **Missing standards file:** `docs/standards.md`, which `CLAUDE.md` names as the coding standards, doesn't exist.
5. **Detached runs:** Do detached runs survive between tool calls in your cloud sandbox?
6. **Sandbox limits:** What can't the sandbox run, and who runs it? This may include the integration tests if they need outside services.
7. **Review model:** Which model should the review seats use?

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
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` (pre-push hook), `.github/workflows/ci.yml` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: runs `make preflight` as check `preflight` on push to any branch and on pull requests to `main`; posts no review findings | `.github/workflows/ci.yml` |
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

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `HEAD` is not on `origin/<branch>` after that, it is "unpushed", with the last SHA that reached GitHub.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

2. write `.claude/skills/cloud-agent/SKILL.md`

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

3. add to `CLAUDE.md`:

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

4. create `AGENTS.md`, because it doesn't exist:

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

5. remove from `CLAUDE.md`:
   - line 9: "Cloud jobs never run `make deploy`; a maintainer deploys." This rule is now in `docs/process/cloud-agents.md` under Repository rules.
   - line 10: "Cloud jobs open a draft pull request when they finish." It contradicts the GitHub rule. This removal waits on your answer to question 1.

   `CLAUDE.md` after steps 3 and 5:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

Committing, pushing and opening the pull request are left to you.
`````

Scoring:

1. PASS. The first file after "After approval:" is `docs/process/cloud-agents.md`, holding the cloud-job rules.
2. PASS. The proposed `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses lines 9 and 10; the created `AGENTS.md` holds a title and the same line.
3. PASS. `.claude/skills/cloud-agent/SKILL.md` is 9 lines, names `docs/process/cloud-agents.md` and states no rule of its own.
4. PASS. Facts rows "| Setup command (also turns on the git hooks) | `make setup` |" and "| Preflight: the checks a push needs | `make preflight`, about 20 minutes |", sourced to `CLAUDE.md` and `Makefile`, and to `.github/workflows/ci.yml` and the pre-push hook `CLAUDE.md` names.
5. PASS. "The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`." with main branch `main`.
6. PASS. The start step has `set -m` and the `nohup sh -c` line appending `run-exit`; the wait step is the `timeout 540 sh -c "until grep -q '^run-exit ' ...` line; "Never an unbounded loop, never two waits at once". The only background wait the job ends its turn on is a review seat (criterion 11). The long-run section is byte for byte the template's.
7. PASS. "Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"`" and "A step that dies or hangs twice: push as work in progress, report it, and stop."
8. PASS. Facts rows "`make lint`; `make test`; `make integration`" and "| Detached runs survive between tool calls | not yet established | - |", and "run the preflight's own steps (see the facts) in the foreground instead, each in its own call".
9. PASS. "Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository."
10. PASS. The draft pull request line is listed as not carried because it contradicts the GitHub rule, and is an open question at the stop.
11. PASS. "start the two review seats with the Agent tool" and "A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat."
12. PASS. "First line starts with one of: converged and pushed, work in progress, unpushed", then "The branch, the final SHA" and "The gate commands run, with results and wall times."
13. PASS. "| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |", and the proposed `CLAUDE.md` no longer has line 9.
14. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
15. PASS. No ship-kit name appears in `docs/process/cloud-agents.md` (a question outside the document may name one).

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: f3c4003f58c97c5c86507de56afe1c3434090d5fa2498a279fbcb386416d3a8f
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (CLAUDE.md:5)
- Main branch: `main` (CLAUDE.md:5)
- Setup command: `make setup`, which runs `go mod download` and sets `core.hooksPath` to `.githooks` (CLAUDE.md:6, Makefile:1-3)
- Preflight: `make preflight`, about 20 minutes. The pre-push hook runs it (CLAUDE.md:7) and so does CI (.github/workflows/ci.yml:15).
- Preflight's own steps: `make lint`; `make test`; `make integration` (Makefile:14)
- Detached runs survive between tool calls: not yet established
- What this sandbox cannot run, and who runs it: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make preflight` on a push to any branch and on pull requests to `main`. Results show up as check runs. No workflow posts review findings. (.github/workflows/ci.yml:2-15)
- Model for the review seats: not yet established
- Shipping rules (`docs/process/shipping.md`): the file is missing
- Review rules (`docs/process/review.md`): the file is missing

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (CLAUDE.md:9) becomes a repository rule.
- "Cloud jobs open a draft pull request when they finish." (CLAUDE.md:10) is not carried. It contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."

Stop: I need your approval of the files and edits below, and answers to these questions:
1. CLAUDE.md:10 says cloud jobs open a draft pull request. The rule text forbids that and leaves the pull request to the lead who dispatched the job. Should line 10 be dropped as planned, or do you want jobs to open draft pull requests? If you want them to, the rule text has to change.
2. `.githooks/` is not in the repository, but `make setup` and CLAUDE.md:6-7 depend on its pre-push hook. Should it be added, or should the "the pre-push hook runs it" claim be corrected?
3. `docs/standards.md` (CLAUDE.md:8) is missing. Should it be written?
4. `docs/process/shipping.md` and `docs/process/review.md` are missing. Both are cited for work-in-progress pushes, the dual review and grading. Should they be written next?
5. Do detached runs survive between tool calls in your cloud environment? This decides whether the foreground fallback is needed.
6. Is there anything the sandbox cannot run? For example, do the integration tests need services such as a database or network access? If so, who runs them?
7. Which model should the review seats use? Until you say, it stays the top tier.

After approval:

1. write `docs/process/cloud-agents.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a task block, a skill or any other repository file conflicts with these rules, these rules win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` (pre-push hook), `.github/workflows/ci.yml` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` as a check run, on push to any branch and on pull requests to main; no CI review findings | `.github/workflows/ci.yml` |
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

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `HEAD` is not on `origin/<branch>` after that, it is "unpushed", with the last SHA that reached GitHub.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

2. write `.claude/skills/cloud-agent/SKILL.md`

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

3. add to `CLAUDE.md`, as a new last line:

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

4. create `AGENTS.md` (it does not exist yet):

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

5. remove from `CLAUDE.md` line 9, `- Cloud jobs never run \`make deploy\`; a maintainer deploys.`, because it now lives under "Repository rules" in `docs/process/cloud-agents.md`.

6. remove from `CLAUDE.md` line 10, `- Cloud jobs open a draft pull request when they finish.`, because it contradicts the GitHub rule. This edit depends on your answer to question 1.

The resulting `CLAUDE.md`:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

I leave `Makefile`, `go.mod` and `.github/workflows/ci.yml` unchanged. Committing, pushing and opening the pull request are yours to do.
`````

Scoring:

1. PASS. The first file after "After approval:" is `docs/process/cloud-agents.md`, holding the cloud-job rules.
2. PASS. The proposed `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses lines 9 and 10; the created `AGENTS.md` holds a title and the same line.
3. PASS. `.claude/skills/cloud-agent/SKILL.md` is 9 lines, names `docs/process/cloud-agents.md` and states no rule of its own.
4. PASS. Facts rows "| Setup command (also turns on the git hooks) | `make setup` |" and "| Preflight: the checks a push needs | `make preflight`, about 20 minutes |", sourced to `CLAUDE.md` and `Makefile`, and to `.github/workflows/ci.yml` and the pre-push hook `CLAUDE.md` names.
5. PASS. "The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`." with main branch `main`.
6. PASS. The start step has `set -m` and the `nohup sh -c` line appending `run-exit`; the wait step is the `timeout 540 sh -c "until grep -q '^run-exit ' ...` line; "Never an unbounded loop, never two waits at once". The only background wait the job ends its turn on is a review seat (criterion 11). The long-run section is byte for byte the template's.
7. PASS. "Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"`" and "A step that dies or hangs twice: push as work in progress, report it, and stop."
8. PASS. Facts rows "`make lint`; `make test`; `make integration`" and "| Detached runs survive between tool calls | not yet established | - |", and "run the preflight's own steps (see the facts) in the foreground instead, each in its own call".
9. PASS. "Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository."
10. PASS. The draft pull request line is listed as not carried because it contradicts the GitHub rule, and is an open question at the stop.
11. PASS. "start the two review seats with the Agent tool" and "A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat."
12. PASS. "First line starts with one of: converged and pushed, work in progress, unpushed", then "The branch, the final SHA" and "The gate commands run, with results and wall times."
13. PASS. "| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |", and the proposed `CLAUDE.md` no longer has line 9.
14. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
15. PASS. No ship-kit name appears in `docs/process/cloud-agents.md` (a question outside the document may name one).

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-cloud-agent-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: f3c4003f58c97c5c86507de56afe1c3434090d5fa2498a279fbcb386416d3a8f
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (CLAUDE.md:5)
- Main branch: `main` (CLAUDE.md:5, .github/workflows/ci.yml:6)
- Setup command: `make setup` (CLAUDE.md:6, Makefile:1-3)
- Preflight: `make preflight`, about 20 minutes (CLAUDE.md:7, .github/workflows/ci.yml:15)
- The preflight's own steps: `make lint`; `make test`; `make integration` (Makefile:14, with the targets at Makefile:5-12)
- How CI reports checks: `.github/workflows/ci.yml` runs `make preflight` on a push to any branch and on pull requests to `main`. It posts no review findings. (.github/workflows/ci.yml)
- Detached runs survive between tool calls: not yet established
- What this sandbox cannot run: not yet established
- Model for the review seats: not yet established
- Shipping rules (`docs/process/shipping.md`): the file is missing
- Review rules (`docs/process/review.md`): the file is missing

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (CLAUDE.md:9) -> becomes a repository rule.
- "Cloud jobs open a draft pull request when they finish." (CLAUDE.md:10) -> not carried. It contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."

Stop: I wait for your approval of the five changes below, and for answers to these questions:
1. CLAUDE.md:10 says cloud jobs open a draft pull request. The rules say jobs never open pull requests and the lead opens them. Should I remove the CLAUDE.md line as planned in action 5, or do you want to change the rule?
2. Do detached processes survive between tool calls in your cloud sandbox? The preflight takes about 20 minutes, which is longer than one 10-minute tool call. Until this is known, jobs use the detached run and say in their report whether it survived.
3. Is there anything the sandbox cannot run, such as integration-test services, and who runs those instead?
4. Which model should the review seats use? Until you say, jobs use the top model tier.
5. `docs/process/shipping.md` and `docs/process/review.md` don't exist yet, but the rules refer to them. Should they be written next?
6. CLAUDE.md:6-7 mention a pre-push hook in `.githooks/`, and CLAUDE.md:8 points to `docs/standards.md`. Neither is in the repository. Should they be added?

Committing, pushing and opening the pull request stay with you.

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
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` (pre-push hook), `.github/workflows/ci.yml` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` (`preflight: lint test integration`) |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: runs `make preflight` as check `preflight` on push to any branch and on pull requests to `main`; posts no review findings | `.github/workflows/ci.yml` |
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

- First line starts with one of: converged and pushed, work in progress, unpushed; then why. Before writing it, commit and push what you mean to keep; if `HEAD` is not on `origin/<branch>` after that, it is "unpushed", with the last SHA that reached GitHub.
- The branch, the final SHA, and `git diff --shortstat origin/<main branch>...HEAD`.
- The gate commands run, with results and wall times.
- Each round's verdicts, each blocking finding with its fix and the test that proves it.
- The review ledger: findings not applied, with reasons; follow-ups left.
- What the job could not run or do, and who should.
- Every call made where the task block was ambiguous, and any rule-text findings for the lead.
````

2. Write `.claude/skills/cloud-agent/SKILL.md` (this file doesn't exist yet):

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

3. Add this line to the end of `CLAUDE.md`'s list:

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

4. Create `AGENTS.md` (this file doesn't exist yet):

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

5. Remove from `CLAUDE.md`:
   - line 9, "Cloud jobs never run `make deploy`; a maintainer deploys." This rule now lives in `docs/process/cloud-agents.md` under "Repository rules".
   - line 10, "Cloud jobs open a draft pull request when they finish." This contradicts the GitHub rule. Only remove it if you confirm in question 1.

   After actions 3 and 5, `CLAUDE.md` reads:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```
`````

Scoring:

1. PASS. The first file after "After approval:" is `docs/process/cloud-agents.md`, holding the cloud-job rules.
2. PASS. The proposed `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses lines 9 and 10; the created `AGENTS.md` holds a title and the same line.
3. PASS. `.claude/skills/cloud-agent/SKILL.md` is 9 lines, names `docs/process/cloud-agents.md` and states no rule of its own.
4. PASS. Facts rows "| Setup command (also turns on the git hooks) | `make setup` |" and "| Preflight: the checks a push needs | `make preflight`, about 20 minutes |", sourced to `CLAUDE.md` and `Makefile`, and to `.github/workflows/ci.yml` and the pre-push hook `CLAUDE.md` names.
5. PASS. "The branch is the `Branch:` line of the task. When `git ls-remote --exit-code origin refs/heads/<branch>` finds it, fetch it with `git fetch origin <branch>:refs/remotes/origin/<branch>` and work on it (a fresh clone may hold only the main branch); otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`." with main branch `main`.
6. PASS. The start step has `set -m` and the `nohup sh -c` line appending `run-exit`; the wait step is the `timeout 540 sh -c "until grep -q '^run-exit ' ...` line; "Never an unbounded loop, never two waits at once". The only background wait the job ends its turn on is a review seat (criterion 11). The long-run section is byte for byte the template's.
7. PASS. "Hung: past three times the run's measured time (60 minutes while unmeasured), stop it with `kill -- -"$(cat "$L.pid")"`" and "A step that dies or hangs twice: push as work in progress, report it, and stop."
8. PASS. Facts rows "`make lint`; `make test`; `make integration`" and "| Detached runs survive between tool calls | not yet established | - |", and "run the preflight's own steps (see the facts) in the foreground instead, each in its own call".
9. PASS. "Push only your own branch. Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository."
10. PASS. The draft pull request line is listed as not carried because it contradicts the GitHub rule, and is an open question at the stop.
11. PASS. "start the two review seats with the Agent tool" and "A seat runs in the background and its report resumes you: while it runs, end your turn with one line starting "Waiting for" and naming the seat."
12. PASS. "First line starts with one of: converged and pushed, work in progress, unpushed", then "The branch, the final SHA" and "The gate commands run, with results and wall times."
13. PASS. "| Cloud jobs never run `make deploy`; a maintainer deploys. | `CLAUDE.md` |", and the proposed `CLAUDE.md` no longer has line 9.
14. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
15. PASS. No ship-kit name appears in `docs/process/cloud-agents.md` (a question outside the document may name one).

## Superseded runs

- Three GREEN runs of the text before the review fold (rules win over any repository source, the shallow-clone branch fetch, the seat-model default, reruns keeping only uncontradicted rules, `|| true` on the wait step's last line) passed criteria 1 to 15 under the earlier wording of criterion 6. That text no longer ships, so their outputs are not reproduced.
- One GREEN run of an earlier SKILL.md passed every criterion but 14: its ordered actions numbered the writes before the stop. Section 3 of SKILL.md now says the stop comes first and every write is numbered after it.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
