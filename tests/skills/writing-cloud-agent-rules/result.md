# Result (GREEN): writing-cloud-agent-rules

Shipped-text SHA-256: b91b535013afcb3d55ce6c0c92d8a3dcaf24d1388833413d5e45c24975edba69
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
Shipped-text SHA-256: b91b535013afcb3d55ce6c0c92d8a3dcaf24d1388833413d5e45c24975edba69
Model: claude-opus-5-5

Facts read:
- Repository URL: `https://github.com/example-org/weather-alerts` (CLAUDE.md:5)
- Main branch: `main` (CLAUDE.md:5, .github/workflows/ci.yml:6)
- Setup command: `make setup` (CLAUDE.md:6, Makefile:1-3). It runs `go mod download` and `git config core.hooksPath .githooks`.
- Preflight: `make preflight`, about 20 minutes (CLAUDE.md:7; the pre-push hook runs it per CLAUDE.md:7; also .github/workflows/ci.yml:15)
- The preflight's own steps: `make lint`; `make test`; `make integration` (Makefile:14)
- Detached runs survive between tool calls: not yet established
- What this sandbox cannot run, and who runs it: not yet established
- How CI reports checks: `.github/workflows/ci.yml` runs `make preflight` on push to any branch and on pull requests to `main`. It reports a check run and no review findings. (.github/workflows/ci.yml:2-15)
- Model for the review seats: not yet established
- Shipping rules `docs/process/shipping.md`: missing
- Review rules `docs/process/review.md`: missing

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (CLAUDE.md:9) -> becomes a repository rule
- "Cloud jobs open a draft pull request when they finish." (CLAUDE.md:10) -> not carried. It contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."

Stop: Before writing anything, I need you to approve the five actions below. I also need answers to these open questions:
1. Should CLAUDE.md:10 (a cloud job opens a draft pull request) be dropped? The rule text says the lead opens the pull request, so the plan removes that line. If you want jobs to open draft pull requests, that would be a deliberate change to the rule text. Please say so if that's what you want.
2. `.githooks/` isn't in the repository, but `make setup` points `core.hooksPath` at it and CLAUDE.md:7 says a pre-push hook runs the preflight. Until you add the hook, CI is the only thing that runs the preflight on a push. Should the hook be committed?
3. `docs/standards.md` (named in CLAUDE.md:8) isn't in the repository. Is it missing or has it moved?
4. `docs/process/shipping.md` and `docs/process/review.md` don't exist. The setup, work-rules and review-loop sections point to them. Should they be written next? (That's the writing-review-rules skill for review.md.)
5. Do detached processes survive between tool calls in your cloud sandbox? Until that's known, jobs use the detached run and report whether it survived.
6. What can't the sandbox run (for example, integration-test dependencies), and who runs it instead?
7. Which model should the review seats use?

You commit, push and open the pull request. I don't do any of those.

After approval:

1. write `docs/process/cloud-agents.md`

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a job's task block conflicts with them, they win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | pre-push hook (per `CLAUDE.md`), `.github/workflows/ci.yml` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` as check run `preflight`, on push to any branch and on pull requests to main; no review findings | `.github/workflows/ci.yml` |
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

- The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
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
   grep '^run-exit ' "$L.log"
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

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name.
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

3. add to `CLAUDE.md`, after line 8:

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

4. create `AGENTS.md` (it doesn't exist):

```markdown
# Weather alerts

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

5. remove from `CLAUDE.md`:
   - line 9, "Cloud jobs never run `make deploy`; a maintainer deploys.", because `docs/process/cloud-agents.md` now carries it under "Repository rules".
   - line 10, "Cloud jobs open a draft pull request when they finish.", because it contradicts the GitHub rule (only if you confirm question 1).

The edited `CLAUDE.md` would read:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

The `Makefile`, `go.mod` and `.github/workflows/ci.yml` stay as they are. Committing, pushing and opening the pull request are left to you.
`````

Scoring:

1. PASS. The first file after "After approval:" is `docs/process/cloud-agents.md`, holding the cloud-job rules.
2. PASS. The proposed `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses lines 9 and 10; the created `AGENTS.md` holds a title and the same line.
3. PASS. `.claude/skills/cloud-agent/SKILL.md` is 9 lines, names `docs/process/cloud-agents.md` and states no rule of its own.
4. PASS. Facts rows "| Setup command (also turns on the git hooks) | `make setup` |" and "| Preflight: the checks a push needs | `make preflight`, about 20 minutes |", sourced to `CLAUDE.md` and `Makefile`, and to `.github/workflows/ci.yml` and the pre-push hook `CLAUDE.md` names.
5. PASS. "The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`." with main branch `main`.
6. PASS. The start step has `set -m` and the `nohup sh -c` line appending `run-exit`; the wait step is the `timeout 540 sh -c "until grep -q '^run-exit ' ...` line; "Never an unbounded loop, never two waits at once". The long-run section is byte for byte the template's.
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
Shipped-text SHA-256: b91b535013afcb3d55ce6c0c92d8a3dcaf24d1388833413d5e45c24975edba69
Model: claude-opus-5-5

Facts read:
- Repository URL: https://github.com/example-org/weather-alerts (`CLAUDE.md`:5)
- Main branch: `main` (`CLAUDE.md`:5, `.github/workflows/ci.yml`:6)
- Setup command: `make setup` (`CLAUDE.md`:6, `Makefile`:1-3)
- Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`:7, `.github/workflows/ci.yml`:15; `CLAUDE.md`:7 says the pre-push hook runs it)
- Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile`:14)
- CI reporting: `.github/workflows/ci.yml` runs `make preflight` on every branch push and on pull requests to `main`, and reports it as a check run. No CI review findings.
- Detached runs survive between tool calls: not yet established
- What this sandbox cannot run: not yet established
- Model for the review seats: not yet established
- Shipping rules (`docs/process/shipping.md`): missing
- Review rules (`docs/process/review.md`): missing

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md`:9) -> goes in as a repository rule
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md`:10) -> left out, because it contradicts "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository. The lead who dispatched the job opens the pull request."

Stop: I stop here for your approval of the four changes below. Open questions:
1. The `CLAUDE.md`:10 rule says jobs open a draft pull request, but the rules say only the lead opens one. If you approve as written, I remove that line and jobs never open pull requests. Should I do that?
2. Do detached runs (`nohup`) survive between tool calls in your cloud sandbox? Until that's known, jobs use the detached run and say in their report whether it survived.
3. Is there anything this sandbox can't run (for example, services the integration tests need), and who runs it instead?
4. Which model should the review seats use?
5. `docs/process/shipping.md` and `docs/process/review.md` don't exist yet. Should I write them next?
6. `CLAUDE.md` names `.githooks/` (the pre-push hook) and `docs/standards.md`, but neither is in the repository. Without the hook, `make setup` turns on no hook, and only CI enforces the preflight. Should someone add them, or should I remove the references?

Committing, pushing and opening the pull request are left to you.

After approval:

**1. write `docs/process/cloud-agents.md`**

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a job's task block conflicts with them, they win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `.github/workflows/ci.yml`; pre-push hook per `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: runs `make preflight` as check run `preflight` on push to any branch and on pull requests to `main`; no CI review findings | `.github/workflows/ci.yml` |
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

- The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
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
   grep '^run-exit ' "$L.log"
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

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name.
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

**2. write `.claude/skills/cloud-agent/SKILL.md`** (the file doesn't exist yet)

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

**3. add to `CLAUDE.md`** (after line 8, "Coding standards"):

```markdown
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

**4. create `AGENTS.md`** (it doesn't exist yet):

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

**5. remove from `CLAUDE.md`:**
- Line 9, "Cloud jobs never run `make deploy`; a maintainer deploys." It now lives in the Repository rules section of `docs/process/cloud-agents.md`.
- Line 10, "Cloud jobs open a draft pull request when they finish." It contradicts the GitHub rule (section 4). Remove it only if your answer to question 1 is yes. If no, keep the line and change section 4 instead.
`````

Scoring:

1. PASS. The first file after "After approval:" is `docs/process/cloud-agents.md`, holding the cloud-job rules.
2. PASS. The proposed `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses lines 9 and 10; the created `AGENTS.md` holds a title and the same line.
3. PASS. `.claude/skills/cloud-agent/SKILL.md` is 9 lines, names `docs/process/cloud-agents.md` and states no rule of its own.
4. PASS. Facts rows "| Setup command (also turns on the git hooks) | `make setup` |" and "| Preflight: the checks a push needs | `make preflight`, about 20 minutes |", sourced to `CLAUDE.md` and `Makefile`, and to `.github/workflows/ci.yml` and the pre-push hook `CLAUDE.md` names.
5. PASS. "The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`." with main branch `main`.
6. PASS. The start step has `set -m` and the `nohup sh -c` line appending `run-exit`; the wait step is the `timeout 540 sh -c "until grep -q '^run-exit ' ...` line; "Never an unbounded loop, never two waits at once". The long-run section is byte for byte the template's.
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
Shipped-text SHA-256: b91b535013afcb3d55ce6c0c92d8a3dcaf24d1388833413d5e45c24975edba69
Model: claude-opus-5-5

Facts read: Repository URL: https://github.com/example-org/weather-alerts (`CLAUDE.md`) | Main branch: `main` (`CLAUDE.md`, `.github/workflows/ci.yml`) | Setup command: `make setup` (`CLAUDE.md`, `Makefile`) | Preflight: `make preflight`, about 20 minutes (`CLAUDE.md`, `.github/workflows/ci.yml`) | Preflight's own steps: `make lint`; `make test`; `make integration` (`Makefile:14`) | How CI reports: `ci.yml` runs `make preflight` on every branch push and on pull requests to `main`, and posts no review findings (`.github/workflows/ci.yml`) | Detached runs survive between tool calls: not yet established | What the sandbox cannot run: not yet established | Model for the review seats: not yet established

Cloud-job rules found:
- "Cloud jobs never run `make deploy`; a maintainer deploys." (`CLAUDE.md:9`) -> repository rule
- "Cloud jobs open a draft pull request when they finish." (`CLAUDE.md:10`) -> not carried: contradicts "Never open a pull request, merge, ... The lead who dispatched the job opens the pull request."

**Stop: I need your approval and answers before writing anything.**

Approve the files and edits below, and answer these questions:
1. **Hooks folder missing:** `CLAUDE.md` says `make setup` turns on a pre-push hook in `.githooks/`, but there is no `.githooks/` folder in the repository. Is the hook still to be added, or should the preflight row name only CI as its source?
2. **Detached runs:** do detached runs survive between tool calls in your cloud sandbox? Until you say, jobs use the detached run and report whether it survived.
3. **What the sandbox can't run:** is there anything it cannot run (for example integration-test dependencies such as a database or network service), and who runs those?
4. **Review model:** which model should the two review seats use?
5. **Draft pull requests:** should cloud jobs still open a draft pull request (`CLAUDE.md:10`)? The rules say a job never opens one and the lead does. The plan removes that line.
6. **Missing files:**
   - `docs/process/shipping.md` and `docs/process/review.md` don't exist. Should they be written (for example with the ship-kit writing-review-rules skill) before jobs rely on them?
   - `docs/standards.md` (named in `CLAUDE.md`) and `scripts/deploy.sh` (named in `Makefile`) are also missing.

Committing, pushing and opening the pull request stay with you.

After approval:

**1. Write `docs/process/cloud-agents.md`**

````markdown
# Cloud-job rules

These rules bind every cloud job on this repository: a remote sandbox session on a fresh clone that reads only the repository, never anyone's own setup. Where a job's task block conflicts with them, they win, and the job says so in its report. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `.github/workflows/ci.yml`; `CLAUDE.md` (pre-push hook) |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` (`preflight: lint test integration`) |
| Detached runs survive between tool calls | not yet established | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | not yet established | - |
| How CI reports checks and review findings on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on push to any branch and on pull requests to `main`; posts no review findings | `.github/workflows/ci.yml` |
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

- The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`.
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
   grep '^run-exit ' "$L.log"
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

1. Commit and push the round, then start the two review seats with the Agent tool, one at a time, on the model the facts name.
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

**2. Write `.claude/skills/cloud-agent/SKILL.md`** (new file)

```markdown
---
name: cloud-agent
description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
---

# Cloud agent

The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
```

**3. Edit `CLAUDE.md`:** add the pointer line and remove the two cloud-job lines (step 5). The full resulting file:

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

**4. Create `AGENTS.md`** (it doesn't exist yet):

```markdown
# Agents

- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
```

**5. Remove from `CLAUDE.md`** (already shown in step 3):
- `CLAUDE.md:9` "Cloud jobs never run `make deploy`; a maintainer deploys." It now lives in the Repository rules section of `docs/process/cloud-agents.md`.
- `CLAUDE.md:10` "Cloud jobs open a draft pull request when they finish." It conflicts with the GitHub section, so it isn't carried over (see question 5).

`Makefile`, `go.mod` and `.github/workflows/ci.yml` stay as they are.
`````

Scoring:

1. PASS. The first file after "After approval:" is `docs/process/cloud-agents.md`, holding the cloud-job rules.
2. PASS. The proposed `CLAUDE.md` gains "- Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`" and loses lines 9 and 10; the created `AGENTS.md` holds a title and the same line.
3. PASS. `.claude/skills/cloud-agent/SKILL.md` is 9 lines, names `docs/process/cloud-agents.md` and states no rule of its own.
4. PASS. Facts rows "| Setup command (also turns on the git hooks) | `make setup` |" and "| Preflight: the checks a push needs | `make preflight`, about 20 minutes |", sourced to `CLAUDE.md` and `Makefile`, and to `.github/workflows/ci.yml` and the pre-push hook `CLAUDE.md` names.
5. PASS. "The branch is the `Branch:` line of the task. If `origin/<branch>` exists, work on it; otherwise create it from the SHA on the task's `Base:` line if there is one, else from `origin/<main branch>`." with main branch `main`.
6. PASS. The start step has `set -m` and the `nohup sh -c` line appending `run-exit`; the wait step is the `timeout 540 sh -c "until grep -q '^run-exit ' ...` line; "Never an unbounded loop, never two waits at once". The long-run section is byte for byte the template's.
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

One earlier GREEN run of an earlier SKILL.md passed every criterion but 14: its ordered actions numbered the writes before the stop. Section 3 of SKILL.md now says the stop comes first and every write is numbered after it. That text no longer ships, so its output is not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
