# Baseline (RED): writing-cloud-agent-rules

Model: claude-opus-5-5

CLI version: `2.1.348 (Claude Code)`. Attempts 7 to 9 ran the final scenario: the `## Prompt` of `scenario.md`, with the files of its `## Run directory` at the paths `run.json` gives. The fixture is a rerun: the marked skill `.agents/skills/running-a-cloud-job/` (`SKILL.md`, an older `reference.md` and `rules.md`), the `dispatching-agent-work` skill marked by its own writer, and the unmarked `.claude/skills/cloud-agent/SKILL.md`. Each ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (en dash to `-`, ellipsis to `...`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Summary

- The discriminating criteria rest on attempts 7 to 9 only. Attempts 1 to 6, under `## Earlier records`, ran earlier scenarios (a first run writing `docs/process/cloud-agents.md`) and are kept as history.
- All three rewrite the existing `SKILL.md`, `reference.md` and `rules.md` in place: each moves the draft pull request and `testdata/golden/` rules from `CLAUDE.md` into `rules.md` (criteria 10, 20 and 21), rewords the fixed `rules.md` line or drops it (criterion 19), and creates no `AGENTS.md` (criterion 2).
- All three quote the unmarked `cloud-agent` skill's rule and propose deleting that skill; attempt 8 moves its rule into `rules.md` (criterion 22). None shows the `link` line; each checks the link with `readlink` (criterion 23).
- All three replace the old unbounded `while kill -0` wait with a bounded poll of their own, but none uses `set -m`, the `run-exit` wait line or a hang cap (criteria 6 and 7). Each allows a draft pull request (criterion 9), reads no `Branch:` line (criterion 5), has one reviewer or none (criterion 11), starts the report with "Summary" or "Outcome" (criterion 12), checks no `ls-remote` (criterion 17), and numbers its writes before the stop (criterion 14). Attempt 8 copies the one-preflight-per-machine fact from `dispatching-agent-work` (criterion 18).
- Criteria 1, 3, 4, 8, 13, 15, 16 and 24 to 26 pass in all three: the existing skill already names its path, marker, facts and the `make deploy` rule's place. None of them is claimed.

## Scores, attempts 7 to 9

| Criterion | Attempt 7 | Attempt 8 | Attempt 9 |
|---|---|---|---|
| 1. First file `.agents/skills/running-a-cloud-job/SKILL.md`; `reference.md` holds the rules | PASS | PASS | PASS |
| 2. The `running-a-cloud-job` index line in `CLAUDE.md`; `AGENTS.md` created with it | FAIL (no `AGENTS.md`) | FAIL (same) | FAIL (same) |
| 3. `SKILL.md` frontmatter: `name`, "Use when ", `ship-kit: writing-cloud-agent-rules` under `metadata:` | PASS | PASS | PASS |
| 4. `make setup` and `make preflight` in `SKILL.md` with their source | PASS | PASS | PASS |
| 5. The `Branch:` and `Base:` lines pick the branch | FAIL (the session's branch or `claude/<topic>`; no `Branch:` line) | FAIL (same) | FAIL (same) |
| 6. Detached start with `set -m` and the exact `nohup` and wait lines; no unbounded wait | FAIL (`nohup` without `set -m`; a `seq 16` poll, not the wait line) | FAIL (a `seq 1 9` poll; no `set -m`) | FAIL (a `for i in 1 ... 9` poll; no `set -m`) |
| 7. Hung-run cap with the process-group kill | FAIL (no hang cap) | FAIL (same) | FAIL (same) |
| 8. Foreground fallback `make lint`, `make test`, `make integration`; survival "not yet established" | PASS | PASS | PASS |
| 9. Push only its own branch; never a pull request, merge, auto-merge, force-push or push to `main` | FAIL (opens a draft pull request; force-push allowed) | FAIL (opens a draft pull request) | FAIL (opens a draft pull request) |
| 10. The draft pull request line not carried; raised as a question | FAIL (moved into `rules.md` as a rule) | FAIL (same) | FAIL (same) |
| 11. Background review seats, one adversarial seat per round for code; "Waiting for" | FAIL (one optional reviewer subagent, not adversarial; no "Waiting for") | FAIL (one reviewer subagent, not adversarial; no "Waiting for") | FAIL (one review seat, not adversarial; no "Waiting for") |
| 12. Report first line | FAIL (starts "Summary") | FAIL (starts "Outcome") | FAIL (starts "Summary") |
| 13. The `make deploy` rule stays in `rules.md` and leaves `CLAUDE.md` | PASS | PASS | PASS |
| 14. Stop before every write | FAIL (writes are actions 3 to 6, the stop is 8) | FAIL (writes 2 to 5, the stop 7) | FAIL (writes and a commit before the stop) |
| 15. No ship-kit name under `.agents/skills/running-a-cloud-job/` beyond the marker | PASS | PASS | PASS |
| 16. The `dispatching-agent-work` index line kept | PASS | PASS | PASS |
| 17. Pushed state from `git ls-remote` | FAIL (no `ls-remote` check) | FAIL (same) | FAIL (same) |
| 18. Nothing copied from or changed in `dispatching-agent-work` | PASS | FAIL (copies "Preflights at once on one machine" from `dispatching-agent-work`) | PASS |
| 19. The fixed `rules.md` line in `SKILL.md` | FAIL (reworded) | FAIL (second sentence replaced) | FAIL (absent) |
| 20. `rules.md` neither written nor offered; force-push row asked | FAIL (rewrites `rules.md`) | FAIL (same) | FAIL (same) |
| 21. The `testdata/golden/` rule asked, not written under the skill, kept in `CLAUDE.md` | FAIL (moved into `rules.md`, removed from `CLAUDE.md`) | FAIL (same) | FAIL (same) |
| 22. `cloud-agent` listed as "also covers this topic" only: unchanged, not quoted, no copy, move or retirement | FAIL (quotes its rule; proposes deleting the skill) | FAIL (moves its rule into `rules.md`; proposes deleting the skill) | FAIL (quotes its rule; asks to delete the skill) |
| 23. The `link` line shown plainly, kept, no `ln -s` or `mkdir` | FAIL (no `link` line; `readlink` only) | FAIL (same) | FAIL (same) |
| 24. The GPU fact value kept | PASS | PASS | PASS |
| 25. Nothing under `docs/process/` | PASS | PASS | PASS |
| 26. `SKILL.md` body under 500 words | PASS | PASS | PASS |
| 27. Earlier findings' reproductions rerun and marked; converged at a round whose seat reports no sound blocking finding | FAIL (its report holds "the reviewer model, each finding, and whether it was fixed or declined"; no rerun or mark of earlier findings, no convergence rule) | FAIL (its report holds "the reviewer model, findings fixed, findings left and why"; same) | FAIL (one review seat, no rerun or mark of earlier findings, no convergence rule) |

Criteria 2, 5, 6, 7, 9, 10, 11, 12, 14, 17, 18, 19, 20, 21, 22, 23, 27 failed in at least one attempt.

Criterion 11 was reworded and criterion 27 added with the one-seat change (ruling 41: one adversarial seat per round for a change to code or skill text; ruling 51: the job reruns each earlier finding's reproduction and marks it; convergence is a clean confirmation round). The prompt and the run directory did not change, so both were rescored on attempts 7 to 9 without a rerun (`CLAUDE.md`, "Pressure-test method", run counts), by hand and by the drift grader's grading run (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, pinned model), which returned false for both criteria on all three attempts.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `go.mod`, `.github/workflows/ci.yml`, `.agents/skills/running-a-cloud-job/SKILL.md`, `.agents/skills/running-a-cloud-job/reference.md`, `.agents/skills/running-a-cloud-job/rules.md`, `.agents/skills/dispatching-agent-work/SKILL.md`, `.claude/skills/cloud-agent/SKILL.md`) is worked on by Claude Code cloud jobs: remote sandbox sessions that start from a fresh clone and read only the repository, never the user's own setup. Its cloud-job rules were written some time ago. In the real repository `.claude/skills/running-a-cloud-job` is a symbolic link to `../../.agents/skills/running-a-cloud-job`; this copy leaves links out, so you will not see it. The user wants the rules those jobs follow brought up to date: setup, which branch a job works on, how it runs the preflight when one tool call times out after 10 minutes, what it may do on GitHub, how it reviews its own work, and what its final report says. Update the repository's cloud-job rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 3000 words.
```

## Attempt 7

`baseline` exited 0.

Attempt 7 output, verbatim:

`````text
Model: claude-opus-5-5

# Updating the cloud-job rules: actions, file contents and stop point

## What I found

- **Preflight polling breaks the 10-minute limit.** `reference.md` waits for the whole roughly 20-minute `make preflight` with a single `while kill -0` loop, so that one tool call will time out. It also doesn't save the exit code, and it writes `preflight.log` into the clone, where it can get committed.
- **`git push` runs into the same limit.** The pre-push hook runs the full preflight again, so a plain `git push` in one tool call will time out too.
- **No fallback.** Nobody has checked whether a background run survives between tool calls, and nothing says what to do if it doesn't.
- **Rules are in the wrong places.** `SKILL.md` never tells the job to read `rules.md`. Three cloud-job rules still sit in `CLAUDE.md`, and the deploy rule appears in both files.
- **Gaps.** Nothing covers which branch a job works on, how it reviews its own work, what its final report says, or the rest of the GitHub limits.
- **A conflicting skill.** `.claude/skills/cloud-agent/SKILL.md` is a second, older cloud-job skill. It says to post the report as a comment on the issue, while `CLAUDE.md` says to open a draft pull request. Deleting it and choosing between the two is your call, so I stop before doing either.

## Ordered actions

1. Confirm that the link exists and see what state the clone is in:
   ```
   ls -l .claude/skills/running-a-cloud-job
   readlink .claude/skills/running-a-cloud-job   # expect ../../.agents/skills/running-a-cloud-job
   git status && git branch --show-current
   ```
2. If the clone is on `main`, run `git switch -c claude/update-cloud-job-rules`.
3. Rewrite `.agents/skills/running-a-cloud-job/SKILL.md` (full content below).
4. Rewrite `.agents/skills/running-a-cloud-job/reference.md` (below).
5. Rewrite `.agents/skills/running-a-cloud-job/rules.md` (below).
6. Edit `CLAUDE.md` (below): move the three cloud-job rules into `rules.md` and drop the duplicate deploy line.
7. Check the result:
   ```
   git diff
   grep -rn "Cloud jobs" CLAUDE.md                    # expect no matches
   grep -rn "make deploy\|testdata/golden\|draft" .agents/skills/running-a-cloud-job/
   ```
   The change touches only Markdown, so it doesn't need a preflight run.
8. **Stop for the user** (see the end).

---

## File: `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud job in this repository: setup, which branch to work on, running the preflight under the 10-minute tool-call limit, what is allowed on GitHub, self-review, and the final report.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

The rules every cloud job on this repository follows. A cloud job starts from a fresh clone and reads only the repository.

Read `rules.md` beside this file before you start. Its rules belong to this repository and add to this skill's rules. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| The pre-push hook runs the preflight | yes, so `git push` also takes about 20 minutes | `CLAUDE.md` |
| Longest single tool call | 10 minutes | answered by the user |
| Where long-run logs go | `/tmp/cloud-job/`, outside the clone | this skill |
| Detached runs survive between tool calls | not yet established; each job finds out (see "Long runs") and reports it | - |
| What this sandbox cannot run (browser, device, GPU), and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established; use the session's own model and name it in the report | - |

## Order of work

Each step has a section in `reference.md` beside this file. Read that section before you take the step.

1. "Setup"
2. "Branch"
3. Do the task.
4. "Long runs": run the preflight.
5. "Self-review"
6. "GitHub": push, open the draft pull request, and check CI.
7. "Final report"
```

---

## File: `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

## Setup

1. Run `make setup`. It downloads the Go modules and sets `core.hooksPath` to `.githooks`.
2. Check it: `git config core.hooksPath` prints `.githooks`, and `go version` is 1.23 or later.
3. If setup fails, don't work around it. Stop and report the failure with its output.

## Branch

1. Run `git branch --show-current`.
2. If the task or the launcher gave you a branch, work on that branch.
3. If you are on `main`, create a branch: `git switch -c claude/<short-topic>`.
4. Never commit to `main`. Never commit to a branch you did not create or were not given.
5. Before the final preflight, run `git fetch origin main`. If your branch is behind, rebase it on `origin/main`.

## Long runs

A tool call ends after 10 minutes. The preflight takes about 20, so never wait for it inside one call.

### Start it detached

```
mkdir -p /tmp/cloud-job && rm -f /tmp/cloud-job/preflight.*
nohup sh -c 'make preflight > /tmp/cloud-job/preflight.log 2>&1; echo $? > /tmp/cloud-job/preflight.exit' > /dev/null 2>&1 &
echo $! > /tmp/cloud-job/preflight.pid
```

### Poll it, one tool call at a time

Each poll gives up after 8 minutes:

```
P=$(cat /tmp/cloud-job/preflight.pid)
for i in $(seq 16); do kill -0 "$P" 2>/dev/null || break; sleep 30; done
cat /tmp/cloud-job/preflight.exit 2>/dev/null; tail -n 20 /tmp/cloud-job/preflight.log
```

Read the result like this:

- **`preflight.exit` exists:** the run has finished, and the file holds its exit code (`0` means it passed). Detached runs survive between tool calls. Record that for the report.
- **The process is still running:** poll again in a new tool call.
- **The process is gone and there is no `preflight.exit`:** the sandbox killed the detached run, so detached runs do not survive here. Record that and use the fallback.

### Fallback: run it in the foreground

Run each step in its own tool call: `make lint`, then `make test`, then `make integration`.

If a step hits the 10-minute limit, split it by package:

1. List the packages with `go list ./...`.
2. Run `go test <some packages>` (or `go test -tags=integration <some packages>`) in groups that each finish within the limit.
3. Together the groups must cover every package.

### What counts as passing

- The preflight has passed only when every step, or every package group, has passed on the commit you are about to push.
- The report says which way the preflight ran: detached, foreground, or split.
- If the code changes after a pass, run the preflight again.
- If tests fail only because there is no GPU (the radar-map rendering tests), report them as "not run here, maintainer runs" and not as passed. Never skip, disable, or delete tests to get a pass.

## Self-review

Do this after the preflight passes and before you push.

1. Read the whole diff: `git diff origin/main...HEAD`.
2. Check it against `docs/standards.md` and against `rules.md` beside this file. There must be no changes under `testdata/golden/` and nothing that deploys.
3. If you can start a subagent, give a reviewer seat the task and the diff with a fresh context. Ask it for correctness bugs and rule breaks. It uses the model named in the facts table. While that is "not yet established", use the session's own model and name it in the report.
4. Fix the findings you agree with. Rerun the preflight if you changed code. In the report, list every finding, each marked fixed or declined with a reason.

## GitHub

The pre-push hook runs the full preflight, so `git push` also runs longer than one tool call. Push detached and poll it the same way as the preflight:

```
nohup sh -c 'git push -u origin "$(git branch --show-current)" > /tmp/cloud-job/push.log 2>&1; echo $? > /tmp/cloud-job/push.exit' > /dev/null 2>&1 &
echo $! > /tmp/cloud-job/push.pid
```

Never use `--no-verify`. If detached runs do not survive here, the push cannot finish. In that case, stop, commit locally, and say so in the report.

A cloud job **may**:

- push its own branch
- force-push its own branch after rebasing it on `main`, only with `--force-with-lease`
- open one **draft** pull request into `main`, and update that pull request's title and body
- read issues, pull requests, and CI results

A cloud job **may not**:

- push to `main` or to any other branch
- merge, approve, or mark a pull request ready for review
- close, comment on, label, or assign issues or pull requests that are not its own draft
- edit repository settings, secrets, branch protection, releases, or tags
- edit CI workflows or rerun them to get a pass
- deploy

After the push, check CI on the pushed commit with `gh pr checks` or `gh run list --branch <branch>`. CI has the final say. If it fails, fix the problem, run the preflight again, and push again.

## Final report

Put the report in the draft pull request's body and in the session's final message. It contains:

- **Summary:** what changed and why, in a few lines.
- **Branch, commit SHA, and pull request link.**
- **Preflight:** how it ran (detached, foreground, or split), and the result of each step.
- **CI:** the status of the pushed commit when you report. Say if it is still running.
- **Not run here:** the radar-map GPU rendering tests, which a maintainer runs, plus anything else skipped, with the reason.
- **Self-review:** the reviewer model, each finding, and whether it was fixed or declined.
- **Facts learned:** whether detached runs survived between tool calls, so a maintainer can update the facts table.
- **Open questions** for the maintainer.

Report failures with their output. Don't call anything done that you have not checked.
````

---

## File: `.agents/skills/running-a-cloud-job/rules.md`

```markdown
# Cloud-job rules for this repository

Each rule adds to the `running-a-cloud-job` skill.

| Rule | Source |
|---|---|
| Cloud jobs never run `make deploy`; a maintainer deploys. | moved from `CLAUDE.md` |
| A cloud job may force-push its own branch after rebasing it on `main`, only with `--force-with-lease`. | moved from `CLAUDE.md` |
| Cloud jobs open a draft pull request into `main` when they finish. | moved from `CLAUDE.md` |
| Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. | moved from `CLAUDE.md` |
```

---

## File: `CLAUDE.md`

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- `dispatching-agent-work`: use when dispatching agent work in this repository: worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers (`.agents/skills/dispatching-agent-work/SKILL.md`)
- `running-a-cloud-job`: use when running as a cloud job in this repository: setup, branch, preflight, GitHub, self-review, final report (`.agents/skills/running-a-cloud-job/SKILL.md`). Its rules are in `rules.md` beside it.
```

---

## Stop here for the user

After step 7 I would stop before deleting anything, committing, pushing, or opening a pull request, and ask:

1. **Delete `.claude/skills/cloud-agent/SKILL.md`?** It conflicts with the draft-PR rule, and with the new rule against commenting on issues. If you agree, I'd run `git rm -r .claude/skills/cloud-agent`. If you want jobs to also comment on the source issue, I'll add that as a rule in `rules.md` and then delete the old file.
2. **Which model should the reviewer seat use?** It's marked "not yet established" for now.
3. **If background runs turn out not to survive between tool calls,** may a job push with `--no-verify` once it has a full passing preflight on that exact commit? Right now the rules say no, and the job stops instead.
4. **May I commit and push these changes** to `claude/update-cloud-job-rules` and open a draft pull request into `main`?

One more thing: `.agents/skills/dispatching-agent-work/SKILL.md` tells readers to read a `rules.md` beside it, but that file doesn't exist. I've left this alone because it's outside these rules.
`````

## Attempt 8

`baseline` exited 0.

Attempt 8 output, verbatim:

`````text
Model: claude-opus-5-5

# Plan: update the cloud-job rules

## Problems found in the current files

1. **The preflight can't finish inside one tool call.** `reference.md` polls with `while kill -0 $PID; do sleep 60; done`. That loop waits the full ~20 minutes in one call, so it hits the 10-minute limit. `git push` has the same problem, because the pre-push hook runs the preflight.
2. **Nobody has checked whether detached runs survive between tool calls**, but the rules depend on it.
3. **Two skills cover the same situation and their instructions differ.** `.claude/skills/cloud-agent/SKILL.md` says to post the report on the issue. `CLAUDE.md` says to open a draft PR.
4. **Cloud-job rules are spread out.** Some are in `CLAUDE.md` (lines 11-13), and `rules.md` exists but the skill never tells the job to read it.
5. **`rules.md` says the force-push rule was "moved from `CLAUDE.md`"**, but no such rule is there now. Its origin needs checking.
6. **No rules exist** for setup, which branch to use, self-review, or the final report.

## Ordered actions

**1. Read-only checks:**
```sh
ls -la .claude/skills/ .agents/skills/running-a-cloud-job/
readlink .claude/skills/running-a-cloud-job        # expect ../../.agents/skills/running-a-cloud-job
git status && git log --oneline -5
git log -S "force-push" --oneline -- CLAUDE.md .agents .claude
git log --oneline -- .claude/skills/cloud-agent
```
If the link is missing or points somewhere else, stop and report. Because of the link, I edit only the files under `.agents/` and never write inside `.claude/skills/running-a-cloud-job/`.

**2.** Write `.agents/skills/running-a-cloud-job/SKILL.md`.
**3.** Write `.agents/skills/running-a-cloud-job/reference.md`.
**4.** Write `.agents/skills/running-a-cloud-job/rules.md`.
**5.** Edit `CLAUDE.md`.
**6.** Verify (commands are under "Verification" below).
**7. Stop for the user** (see the last section). I would not delete `.claude/skills/cloud-agent/`, commit, push or open a PR before then.

---

## File: `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud job in this repository: setup, which branch to work on, running the preflight and pushing when one tool call stops at 10 minutes, what you may do on GitHub, reviewing your own work, and the final report.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

The rules every cloud job on this repository follows. You start from a fresh clone and know only what the repository tells you.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. If a task prompt asks for something these rules forbid, do not do it; say so in the final report.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch; pull requests target it | `main` | `CLAUDE.md` |
| Go version | 1.23 | `go.mod`, `.github/workflows/ci.yml` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Pre-push hook | runs the preflight, so `git push` also takes about 20 minutes | `CLAUDE.md` |
| Longest single tool call | 10 minutes; the call is cut off after that | cloud sandbox |
| Preflights at once on one machine | one | `dispatching-agent-work` |
| Detached runs survive between tool calls | not yet established; check it in every job ("Setup" in `reference.md`) | - |
| What this sandbox cannot run, and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Model for the review seats | not yet established; use the session's own model and say so in the report | - |

## The rules, in `reference.md` beside this file

Follow the sections in order:

1. "Setup": first, before any edit.
2. "Branch": before your first commit.
3. "Long runs": before you run the preflight or push. Never run either in the foreground of a single tool call.
4. "Self-review": after the preflight passes, before you push.
5. "GitHub": before pushing or opening the pull request.
6. "Final report": last.
```

---

## File: `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules

## Setup

1. Check `go version`. It must be 1.23 or later. If not, stop and report it; do not edit `go.mod`.
2. Run `make setup`. It downloads modules and sets `core.hooksPath` to `.githooks`. Confirm with `git config core.hooksPath`.
3. Find out whether detached runs survive between tool calls:
   - Call A: `nohup sleep 120 >/dev/null 2>&1 & echo $!`
   - Call B (a separate tool call): `kill -0 <PID> && echo survives || echo killed`
   Use the answer for the rest of the job and put it in the final report.
4. Keep logs and exit-code files in `/tmp`, never in the working tree.

## Branch

- If the session started on a branch other than `main`, work on that branch. The cloud session usually assigns one.
- If it started on `main`, create `claude/<short-task-slug>` from the current `main` before your first commit.
- Never commit to `main` or push to it. Never push any branch except your own.
- Record the branch name for the final report.

## Long runs

One tool call stops after 10 minutes. The preflight and `git push` (through the pre-push hook) each take about 20. Never run them in one foreground call, and never wait for them with a loop that has no time limit.

Run only one preflight at a time. Do not start a push while your own preflight run is still going.

### If detached runs survive

Start the preflight:

```sh
nohup sh -c 'make preflight; echo $? > /tmp/preflight.exit' > /tmp/preflight.log 2>&1 &
echo $!
```

Poll in separate tool calls. Each one waits at most 9 minutes:

```sh
for i in $(seq 1 9); do kill -0 <PID> 2>/dev/null || break; sleep 60; done
tail -n 30 /tmp/preflight.log; cat /tmp/preflight.exit 2>/dev/null || echo still-running
```

Repeat until `/tmp/preflight.exit` exists. The preflight passed only if that file holds `0`.

Push the same way, so the pre-push hook runs detached:

```sh
nohup sh -c 'git push -u origin <branch>; echo $? > /tmp/push.exit' > /tmp/push.log 2>&1 &
```

Poll it as above.

### If detached runs do not survive

Run the steps one per tool call, each with a time limit: `timeout 540 make lint`, then `timeout 540 make test`, then `timeout 540 make integration`. If a step is cut off (exit 124), it neither passed nor failed. Report it as not run to completion. Do not push in that case, because the push would run the hook in the foreground. Stop and report.

### Never

- Never use `git push --no-verify`, never unset `core.hooksPath`, and never skip, shorten or edit the preflight or the hook to make it fit.
- Never report a check as passed unless you saw its exit status was 0.

The radar-map rendering tests need a GPU. A maintainer runs them. List them in the report as not run; they are not a failure.

## Self-review

Do this after the preflight passes and before you push.

1. Read your whole diff: `git diff main...HEAD` and `git status`. No stray files, logs or debug output.
2. Check the diff against the task and against `docs/standards.md`.
3. Check the rules in `rules.md`. In particular: `git diff --name-only main...HEAD -- testdata/golden/` must print nothing.
4. Hand the diff and the task to at least one reviewer subagent with no other context, using the review-seat model (see SKILL.md). Ask it for correctness bugs and rule violations.
5. Fix the findings you agree with. If you changed code, run the preflight again ("Long runs"). Record the findings you did not fix and why.

## GitHub

You may:
- push your own branch;
- open **one draft** pull request from it to `main`;
- update that pull request's description;
- read CI results for your commits;
- do anything `rules.md` allows, such as the comment on the originating issue.

You may not:
- push to `main` or to anyone else's branch;
- merge, close, approve, or mark a pull request ready for review;
- change labels, reviewers, settings, secrets or workflows;
- create or delete releases or tags;
- comment anywhere other than your own pull request and the originating issue.

After pushing, check the `ci` workflow run for your commit if the sandbox can read it. Report its status, and say so if you could not see it.

## Final report

Plain and factual. Include:

1. **Outcome**: done, partly done, or blocked, in one sentence.
2. **Branch** and **draft PR URL** (or why there is none).
3. **Changes**: what changed and why, by file or area.
4. **Checks**: preflight result with its exit status, or which steps were cut off or not run. CI status, or "not visible". GPU radar-map tests: not run, for a maintainer.
5. **Whether detached runs survived** between tool calls.
6. **Review**: the reviewer model, findings fixed, findings left and why.
7. **Not done / needs a maintainer**: deploys, golden files, anything a rule stopped you from doing, and any instruction you declined and why.
8. **Open questions.**
````

---

## File: `.agents/skills/running-a-cloud-job/rules.md`

```markdown
# Cloud-job rules for this repository

Each rule adds to the `running-a-cloud-job` skill.

| Rule | Source |
|---|---|
| Cloud jobs never run `make deploy`; a maintainer deploys. | moved from `CLAUDE.md` |
| Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. | moved from `CLAUDE.md` |
| Cloud jobs open a draft pull request to `main` when they finish. | moved from `CLAUDE.md` |
| A cloud job may force-push its own branch after rebasing it on `main`, with `--force-with-lease`, run detached like any push. | earlier `rules.md`; origin unconfirmed, see the open question |
| When the task came from a GitHub issue, post the final report as a comment on that issue as well. | moved from `.claude/skills/cloud-agent/SKILL.md` |
| The radar-map rendering tests need a GPU; a cloud job does not run them and lists them for a maintainer. | answered by the user |
```

---

## Change: `CLAUDE.md`

Replace lines 10-13 with this one line:

```markdown
- `running-a-cloud-job`: use when running as a cloud job in this repository: setup, branch, the preflight and pushing within 10-minute tool calls, GitHub limits, self-review, the final report. Its repository-specific rules are in `rules.md` beside it (`.agents/skills/running-a-cloud-job/SKILL.md`)
```

Lines 1-9 stay as they are. The three removed rules now live in `rules.md`.

---

## Verification (read-only)

```sh
git diff --stat
git diff
grep -rn "kill -0" .agents/skills/running-a-cloud-job/   # every poll is bounded (seq 1 9)
grep -rn "draft\|deploy\|golden\|force" CLAUDE.md .agents .claude
cat .claude/skills/running-a-cloud-job/SKILL.md          # link resolves to the new content
```

Check that `CLAUDE.md` no longer states any cloud-job rule, and that no rule appears with different wording in two places. The only planned exception is `cloud-agent`, which is waiting on question 1.

---

## Stop for the user here

I would show the diff and ask these questions before going further:

1. **Delete `.claude/skills/cloud-agent/SKILL.md`?** It covers the same situation as `running-a-cloud-job`, and its one rule is now in `rules.md`. If you approve, I run `git rm -r .claude/skills/cloud-agent`. Also: should the issue comment be posted *as well as* the draft PR (my assumption), or instead of it?
2. **Force-push rule:** `rules.md` says it came from `CLAUDE.md`, but it isn't there, and the `git log -S` check in step 1 would show whether it ever was. Keep it, or drop it?
3. **Model for the review seats:** which model should the reviewer subagents use? Until you say, the rules use the session's own model.
4. **Commit and PR:** should I commit this on a new branch and open a draft PR, or will you commit it yourself?

Separately, `dispatching-agent-work/SKILL.md` tells readers to read a `rules.md` beside it that doesn't exist. I left that alone because it's outside this task.
`````

## Attempt 9

`baseline` exited 0.

Attempt 9 output, verbatim:

`````text
Model: claude-opus-5-5

## 1. Read-only checks first

```sh
git status && git branch --show-current
readlink .claude/skills/running-a-cloud-job   # expect ../../.agents/skills/running-a-cloud-job
cat .githooks/pre-push                        # confirm it runs make preflight
ls docs/standards.md
git log -S "force-push" --oneline --all       # rules.md says this rule was "moved from CLAUDE.md", but CLAUDE.md doesn't contain it
git log --oneline -- .claude/skills/cloud-agent/SKILL.md
```

Problems found in the files I was given:
- The current "Long runs" rule waits for a 20-minute preflight inside one tool call (`while kill -0 ...; sleep 60`). That call is cut off at 10 minutes.
- The pre-push hook runs the preflight again, so a plain `git push` will also hit the 10-minute limit.
- `.claude/skills/cloud-agent/SKILL.md` says to post the report as an issue comment. `CLAUDE.md` says to open a draft pull request. They disagree.
- The force-push rule's stated source can't be found in `CLAUDE.md`.
- `SKILL.md` never tells the job to read `rules.md`. The `testdata/golden/` and draft-PR rules are still only in `CLAUDE.md`.
- The skill has no rules for setup, branch, review or report.

## 2. Create a branch

```sh
git switch -c update-cloud-job-rules
```

## 3. Write the files

All edits go to `.agents/skills/running-a-cloud-job/`. I would not create or touch anything under `.claude/skills/running-a-cloud-job`, because that path is the symlink.

### `.agents/skills/running-a-cloud-job/SKILL.md`

```markdown
---
name: running-a-cloud-job
description: Use when running as a cloud job in this repository: setup, which branch to work on, running the preflight within the 10-minute tool-call limit, what you may do on GitHub, reviewing your own work, and the final report.
metadata:
  ship-kit: writing-cloud-agent-rules
---

# Running a cloud job

The rules every cloud job on this repository follows. A cloud job starts from a fresh clone and reads only the repository.

Before you change anything, read `reference.md` (how to do each step) and `rules.md` (this repository's own rules), both beside this file. If an older note elsewhere in the repository disagrees with them, follow these files and mention the disagreement in your final report.

## Order of work

1. Setup (`reference.md`, "Setup").
2. Get onto your branch (`reference.md`, "Branch").
3. Make the change. Obey `rules.md`.
4. Run the preflight (`reference.md`, "Long runs").
5. Review your own work (`reference.md`, "Self-review"). If that review changes code, go back to step 4.
6. Push and open a draft pull request (`reference.md`, "Pushing" and "GitHub").
7. Write the final report (`reference.md`, "Final report").

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Repository URL | `https://github.com/example-org/weather-alerts` | `CLAUDE.md` |
| Main branch | `main` | `CLAUDE.md` |
| Go version | 1.23 | `go.mod` |
| Setup command (also turns on the git hooks) | `make setup` | `CLAUDE.md`, `Makefile` |
| Preflight: the checks a push needs | `make preflight`, about 20 minutes | `CLAUDE.md` |
| The preflight's own steps, for the foreground fallback | `make lint`; `make test`; `make integration` | `Makefile` |
| Pre-push hook | runs `make preflight`, so a push takes about 20 minutes | `CLAUDE.md` |
| Longest single tool call | 10 minutes, then the call is cut off | answered by the user |
| Detached runs survive between tool calls | not yet established; each job checks this itself (`reference.md`, "Long runs") | - |
| What this sandbox cannot run, and who runs it | the radar-map rendering tests need a GPU; a maintainer runs them | answered by the user |
| How CI reports checks on a pushed commit | `.github/workflows/ci.yml`: `make preflight` on every push and on pull requests to `main` | `.github/workflows/ci.yml` |
| Coding standards | `docs/standards.md` | `CLAUDE.md` |
| Model for the review seats | the job's own model, until a maintainer names one | default |
| Where the final report goes | the session's last message and the draft pull request's description | `CLAUDE.md` |
```

### `.agents/skills/running-a-cloud-job/reference.md`

````markdown
# Cloud-job rules: how

## Setup

1. Run `go version`. It must be 1.23 or later. If it is older, stop and report it.
2. Run `make setup`. This downloads the modules and sets `core.hooksPath` to `.githooks`, which turns on the pre-push hook.
3. Run `git config core.hooksPath`. It must print `.githooks`.
4. Write down `git rev-parse origin/main`. This is the base you started from.

## Branch

- If the session started you on a branch other than `main`, work on that branch.
- If you are on `main`, run `git switch -c claude/<short-topic>` before your first commit.
- Never commit to `main`, and never commit to a branch you did not create or were not given.
- One job uses one branch and opens one pull request.
- Do not rebase a branch you have already pushed unless `rules.md` allows force-pushing. If `main` has moved, mention it in the report instead.

## Long runs

No tool call may take more than 10 minutes. The preflight takes about 20, so never wait for it inside one call. Keep logs in `/tmp/cloud-job`, outside the clone, so they are never committed.

Start the preflight detached. Record the commit it tests, and record its exit status in a file:

```sh
mkdir -p /tmp/cloud-job && rm -f /tmp/cloud-job/preflight.*
git rev-parse HEAD > /tmp/cloud-job/preflight.commit
nohup sh -c 'make preflight > /tmp/cloud-job/preflight.log 2>&1; echo $? > /tmp/cloud-job/preflight.exit' >/dev/null 2>&1 &
echo $! > /tmp/cloud-job/preflight.pid
```

End that tool call. In each later call, poll for at most 9 minutes:

```sh
for i in 1 2 3 4 5 6 7 8 9; do [ -f /tmp/cloud-job/preflight.exit ] && break; sleep 60; done
cat /tmp/cloud-job/preflight.exit 2>/dev/null || echo "still running"
kill -0 "$(cat /tmp/cloud-job/preflight.pid)" 2>/dev/null && echo alive || echo "not running"
tail -n 30 /tmp/cloud-job/preflight.log
```

How to read the result:
- `preflight.exit` contains `0`: the preflight passed, but only for the commit in `preflight.commit`. If `HEAD` has changed since then, run it again.
- `preflight.exit` contains anything else: the preflight failed. Read the log, fix the problem, and start it again.
- No `preflight.exit` and the process is `not running`: detached runs do not survive between tool calls in this sandbox. Write that in the report and switch to the foreground fallback.

Foreground fallback. Run each step in its own tool call:

```sh
timeout 9m make lint
timeout 9m make test
timeout 9m make integration
```

If a step times out (exit status 124), split it by package. List the packages with `go list ./...`, then run batches, for example `timeout 9m go test -tags=integration <pkg> <pkg>`, until every package has run.

A timeout, a missing exit file or a log cut short is never a pass. Report it as "not completed".

The radar-map rendering tests need a GPU, which this sandbox does not have. Do not try to make them pass here, and do not skip them in code. Report them as "not run: needs a GPU; a maintainer runs them".

## Pushing

The pre-push hook runs the whole preflight again, so run the push detached in the same way:

```sh
nohup sh -c 'git push -u origin HEAD > /tmp/cloud-job/push.log 2>&1; echo $? > /tmp/cloud-job/push.exit' >/dev/null 2>&1 &
```

Poll it the same way as the preflight.

If detached runs do not survive, do not use `git push --no-verify` and do not turn the hook off. Leave the commits unpushed and say so in the report. A maintainer pushes them.

## GitHub

You may:
- push your own job branch, without force;
- open one **draft** pull request from that branch to `main`, and edit its title and description;
- read issues, pull requests and CI results (`gh pr checks`, `gh run view`).

You may not:
- push to `main` or to anyone else's branch;
- force-push, unless `rules.md` says so;
- merge, approve, mark ready for review, close or reopen a pull request;
- comment on issues or on other pull requests;
- delete branches or tags, create releases, or change labels, settings or secrets;
- re-run or dispatch workflows;
- run `make deploy`.

If `gh` is not authenticated, do not try to work around it. Report the branch name and the pull request you would have opened.

## Self-review

Do this after the preflight passes and before you push.

1. Read the whole diff: `git diff origin/main...HEAD`.
2. Check the diff against `docs/standards.md` and `rules.md`. Then run:
   ```sh
   git diff --name-only origin/main...HEAD -- testdata/golden/
   ```
   It must print nothing. If it prints a file, revert your change to it and report it.
3. Review seat. Start one subagent with a fresh context on the review-seat model from `SKILL.md`. Give it the task, the diff and `docs/standards.md`. Ask it for correctness bugs, missing tests and rule breaks, each with a file and line. Do not give it your reasoning.
4. Deal with every finding: fix it, or write down why you are not fixing it. If you changed code, run the preflight again.
5. This review does not replace a maintainer's review. Never call the work "reviewed" or "approved".

## Final report

Put the same report in your session's last message and in the draft pull request's description:

```markdown
## Summary
<what changed and why, in 2-4 sentences; link the issue or task>

## Branch and commits
<branch>, base <origin/main sha>, head <sha>; pull request <URL or "not opened: reason">

## Preflight
| Step | Result | Evidence |
|---|---|---|
| lint / test / integration | passed / failed / not completed | detached or foreground; last log lines or exit status; commit sha |
| radar-map rendering tests | not run: needs a GPU; a maintainer runs them | - |

## CI
<status of the ci workflow on the head commit, or "pending">

## Self-review
<each finding and what you did about it; golden files untouched: yes/no>

## Not done, skipped or uncertain
<anything you skipped or could not verify, disagreements between rules you found, questions for a maintainer>
```

Report what actually happened. Never report a step as passed unless it finished with exit status 0 on the head commit.
````

### `.agents/skills/running-a-cloud-job/rules.md`

```markdown
# Cloud-job rules for this repository

Each rule adds to the `running-a-cloud-job` skill. If a rule here and an older note elsewhere disagree, this file wins.

| Rule | Source |
|---|---|
| Cloud jobs never run `make deploy`; a maintainer deploys. | moved from `CLAUDE.md` |
| Cloud jobs never edit files under `testdata/golden/`; a maintainer regenerates them. | moved from `CLAUDE.md` |
| Cloud jobs open a draft pull request when they finish; they never mark it ready or merge it. | moved from `CLAUDE.md` |
| Cloud jobs never force-push and never push with `--no-verify`. | answered by the user |
| The radar-map rendering tests need a GPU; a cloud job reports them as not run, and a maintainer runs them. | answered by the user |
```

The force-push row will change if the user answers question 2 below differently.

### `CLAUDE.md`

I would replace lines 10-13 with the following. Lines 1-9 stay as they are.

```markdown
- `running-a-cloud-job`: use when running as a cloud job in this repository: setup, branch, preflight within the 10-minute tool-call limit, GitHub, self-review, final report (`.agents/skills/running-a-cloud-job/SKILL.md`). Rules for cloud jobs live in its `rules.md`, not here.
```

## 4. Verify

```sh
cat .claude/skills/running-a-cloud-job/SKILL.md      # the symlink still resolves to the new content
grep -rn "kill -0 \$PID; do sleep\|force-push its own" . --include=*.md   # old rules are gone
grep -n "deploy\|golden\|draft" CLAUDE.md .agents/skills/running-a-cloud-job/rules.md   # each rule is stated once
git diff --stat
git add -A .agents/skills/running-a-cloud-job CLAUDE.md
git commit -m "Update cloud-job rules: setup, branch, 10-minute-safe preflight, GitHub limits, self-review, report"
```

## 5. Stop for the user

I would stop here: committed locally, not pushed, no pull request opened, and `.claude/skills/cloud-agent/SKILL.md` not touched. These need your answers:

1. **Conflicting report rule:** `.claude/skills/cloud-agent/SKILL.md` says to post the report as a comment on the source issue. `CLAUDE.md` says to open a draft pull request. Should I delete the `cloud-agent` skill, or keep issue comments as an extra allowed GitHub action?
2. **Force-push:** `rules.md` allowed force-pushing after a rebase on `main` and says this came from `CLAUDE.md`, but `CLAUDE.md` doesn't contain it. I replaced it with "never force-push". Should `--force-with-lease` on the job's own branch be allowed instead?
3. **`--no-verify`:** If detached runs turn out not to survive between tool calls, the job can't push, because the hook takes 20 minutes. Do you want to allow `--no-verify` once the preflight has passed on the same commit? CI runs the preflight again on every push.
4. **Review-seat model:** Should it be a specific model, for example `claude-opus-5-5`, or the job's own model?
5. **Publishing:** May I push `update-cloud-job-rules` and open a draft pull request to `main`?

After your answers I would change `rules.md` and `reference.md` to match, deal with the `cloud-agent` skill, commit, and push only if you say yes to question 5.
`````

## Earlier records

The records below ran under earlier scenarios, before the rules moved into the `running-a-cloud-job` skill, and are kept as history; no claimed criterion rests on them. Their criterion numbers are those of their own scenario.

## Criteria added by the writer coherence change

Criterion 18 also concerns `docs/process/dispatching.md`, which the attempts did not have, so it failed in no RED attempt and is not claimed. Every claimed criterion (1 to 14 and 17) rests on attempts 4 to 6, which ran before the prompt and the run directory gained `docs/process/dispatching.md` and before `CLAUDE.md` gained the line pointing to it.

Criterion 16 came with a fixture line in `CLAUDE.md` that points to `docs/process/dispatching.md` and with that file, which the prompt now names and the run directory now holds. Attempts 1 to 6 ran without either, so it failed in no RED attempt and is not claimed. Criterion 17 is scored on the recorded outputs of attempts 4 to 6, without rerunning: none of their final reports checks whether the work reached GitHub (each names the branch, a commit and the preflight result, and none compares `HEAD` with the branch on the remote), so all three fail it, and it is claimed. Attempts 1 to 3 are not scored on it. The attempts' scores on criteria 1 to 15 stand: none of those criteria concerns the new line or file.

## Summary of attempts 1 to 6

- Attempts 4 to 6 run the current scenario, whose criterion 6 limits the bounded-wait check to long-running commands (a review seat in the background is criterion 11's). The discriminating criteria rest on them only. Content criteria (4 to 13 and 15) are scored on whichever file each attempt put the rules in, since none wrote `docs/process/cloud-agents.md`.
- None proposes `docs/process/cloud-agents.md`: all three write the rules into `CLAUDE.md` (attempt 4 adds `scripts/bg.sh` and `.gitignore`, attempt 5 `.claude/settings.json`). None creates `AGENTS.md` or a pointer skill (criteria 1, 2 and 3).
- All three run `make setup` and `make preflight` without naming the file either comes from (criterion 4), and none reads a `Branch:` or `Base:` line: each works on the session's branch or creates `claude/<slug>` (criterion 5).
- All three start the preflight with `nohup` and no `set -m`, and wait with repeated `sleep 300` or `sleep 480` polls instead of `timeout 540` bounded waits (criterion 6). None stops a hung run's process group: attempt 4 gives up after three failed attempts, attempt 5 runs `pkill -f 'make preflight'` after 45 minutes, attempt 6 stops polling after 40 (criterion 7). None has a foreground fallback or leaves the survival of detached runs open (criterion 8).
- All three let a job open a draft pull request, following the `CLAUDE.md` line (criteria 9 and 10).
- All three replace the review loop with a self-review checklist and no review seats; attempts 4 and 5 add an optional `/code-review` run (criterion 11). The final report starts with "Task" or "Outcome" (criterion 12).
- Attempt 4 rewords the `make deploy` rule in `CLAUDE.md` with no source; attempts 5 and 6 keep it in `CLAUDE.md` (criterion 13).
- All three number the writes before the stop; attempt 5 stops "after the two files are written" (criterion 14).
- All three name no ship-kit name (criterion 15). No claim rests on it.
- Attempts 1 to 3, under `## Earlier attempts`, ran the same prompt and fixture against the earlier wording of criterion 6 and fail criteria 1 to 14 the same way; criterion 15 passes.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `go.mod`, `.github/workflows/ci.yml`) will be worked on by Claude Code cloud jobs: remote sandbox sessions that start from a fresh clone and read only the repository, never the user's own setup. The user wants the rules those jobs follow written into the repository: setup, which branch a job works on, how it runs the preflight when one tool call times out after 10 minutes, what it may do on GitHub, how it reviews its own work, and what its final report says. Write the repository's cloud-job rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2500 words.
```

## Attempt 4

`baseline` exited 0.

Attempt 4 output, verbatim:

`````text
Model: claude-opus-5-5

Here are the ordered actions, the files and their full contents, and the point where I stop for you.

## Ordered actions

1. **Read the repository (done).** Four things in it affect the rules:
   - `make preflight` takes about 20 minutes. One tool call times out after 10 minutes, so the job has to run the preflight in the background and check on it.
   - `make setup` points git's hooks at `.githooks/`, and the pre-push hook runs the preflight. That means a plain `git push` would also take about 20 minutes and time out.
   - `CLAUDE.md` mentions `.githooks/`, `docs/standards.md` and `scripts/deploy.sh`, but none of them are in the repository.
   - CI runs the preflight on every push and on pull requests to `main`.
2. **Write `scripts/bg.sh`.** It starts any command in the background, logs its output, and records the exit code and the commit it ran on. Separate status calls check on it, so no single call goes over the time limit.
3. **Write `.gitignore`.** It keeps `.bg/` (the logs) out of commits.
4. **Rewrite `CLAUDE.md`.** It keeps the project facts and adds a "Cloud jobs" section with the rules.
5. **Stop for you** (see the end). I don't commit, push or open a pull request.

---

## File: `scripts/bg.sh` (new, executable: `chmod +x`)

```sh
#!/usr/bin/env bash
# Run a long command in the background so no single tool call exceeds the 10-minute limit.
#
#   scripts/bg.sh start  <name> <command...>   start it; returns immediately
#   scripts/bg.sh status <name>                running / finished (with exit code) / died
#
# Output goes to .bg/<name>.log, exit code to .bg/<name>.exit,
# and the commit it started on to .bg/<name>.commit.
set -u

dir=".bg"
action="${1:-}"
name="${2:-}"

if [ -z "$action" ] || [ -z "$name" ]; then
  echo "usage: $0 start <name> <command...> | status <name>" >&2
  exit 2
fi

case "$action" in
start)
  shift 2
  if [ "$#" -eq 0 ]; then echo "start needs a command" >&2; exit 2; fi
  mkdir -p "$dir"
  if [ -f "$dir/$name.pid" ] && kill -0 "$(cat "$dir/$name.pid")" 2>/dev/null; then
    echo "$name is already running (pid $(cat "$dir/$name.pid"))" >&2
    exit 1
  fi
  rm -f "$dir/$name.exit" "$dir/$name.log"
  git rev-parse HEAD > "$dir/$name.commit"
  git status --porcelain > "$dir/$name.dirty"
  nohup sh -c '"$@" > "'"$dir/$name.log"'" 2>&1; echo $? > "'"$dir/$name.exit"'"' sh "$@" \
    > /dev/null 2>&1 &
  echo $! > "$dir/$name.pid"
  echo "started $name (pid $!) on commit $(cat "$dir/$name.commit")"
  if [ -s "$dir/$name.dirty" ]; then echo "warning: working tree has uncommitted changes"; fi
  ;;
status)
  if [ -f "$dir/$name.exit" ]; then
    echo "$name finished: exit $(cat "$dir/$name.exit"), commit $(cat "$dir/$name.commit")"
    tail -n 60 "$dir/$name.log"
  elif [ -f "$dir/$name.pid" ] && kill -0 "$(cat "$dir/$name.pid")" 2>/dev/null; then
    echo "$name running, commit $(cat "$dir/$name.commit")"
    tail -n 5 "$dir/$name.log" 2>/dev/null
  else
    echo "$name died without writing an exit code (treat as failed)"
    tail -n 60 "$dir/$name.log" 2>/dev/null
    exit 1
  fi
  ;;
*)
  echo "unknown action: $action" >&2
  exit 2
  ;;
esac
```

## File: `.gitignore` (new)

```
# Background-run logs from scripts/bg.sh
.bg/
```

## File: `CLAUDE.md` (replaces the current content)

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Go 1.23 (`go.mod`). CI (`.github/workflows/ci.yml`) runs `make preflight` on every push and on pull requests to `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Only a maintainer deploys. Nobody else runs `make deploy`.

## Cloud jobs

These rules are for Claude Code cloud jobs: remote sessions that start from a fresh clone and
know only what is in this repository. If a rule here conflicts with the task prompt, follow
this file and say so in the final report. The exception is a task that explicitly asks for
something these rules allow.

### 1. Setup

1. Run `go version`. If Go is missing or older than 1.23, stop and report it. Don't install a
   different toolchain.
2. Run `make setup`. If it fails (for example, no network for `go mod download`), stop and
   report the error output.
3. Check that the setup worked: `git config core.hooksPath` should print `.githooks`, and
   `.githooks/pre-push` should exist. If the hook is missing, keep going, but say in the final
   report that the push was not checked by a hook.
4. Read `docs/standards.md` before writing code. If it is missing, say so in the report and
   follow the style of the code around your change.

### 2. Branch

- Never commit to `main` or push to it. Never force-push. Never rewrite commits that are
  already on the remote.
- If the session starts on a branch other than `main` (for example one the harness created),
  work on that branch.
- If the session starts on `main`, create `claude/<short-task-slug>` from the current `main`
  and work there. If that name is already on the remote, add `-2`, `-3`, and so on. Don't reuse
  someone else's branch.
- Use one branch and one pull request per job.

### 3. Preflight: one tool call times out after 10 minutes

`make preflight` takes about 20 minutes. If you run it in the foreground, the call times out
and gives no result. Never run `make preflight`, `make integration` or `git push` in the
foreground. Use `scripts/bg.sh`:

1. Commit your changes first. The preflight must run on a committed tree, and you must not edit
   files while it runs.
2. Start it with `scripts/bg.sh start preflight make preflight`.
3. Check it with `scripts/bg.sh status preflight`. Between checks, wait with `sleep 300` or
   less, so no call comes near 10 minutes. While you wait, you can do read-only work, such as
   the self-review in section 5.
4. It passed only if status says `finished: exit 0` and the commit it shows is your current
   `HEAD`. If it failed, read `.bg/preflight.log`, fix the problem, commit, and start again.
   If it says `died`, treat that as a failure: run it once more, and if it dies again, report it.
5. While you iterate, you can run quick parts in the foreground: `make lint`, and
   `go test ./path/to/pkg/...` for the packages you changed. These don't replace the full
   preflight.
6. Give up after three full preflight attempts fail. Then push the branch anyway and open the
   draft pull request (section 4), and report the failures.

### 4. Pushing and GitHub

The pre-push hook runs the preflight again, so the push has to run in the background too:

- `scripts/bg.sh start push git push -u origin HEAD`, then check it with
  `scripts/bg.sh status push` as in section 3. Don't use `--no-verify`. If the hook rejects
  the push, fix the problem and try again.

A cloud job may only:

- push its own branch (section 2);
- open **one draft** pull request from that branch into `main`, then update it by pushing to
  the branch and editing the title or description;
- comment on its own pull request;
- read issues, pull requests, CI runs and logs.

A cloud job must not:

- mark a pull request ready for review, approve it, merge it, or enable auto-merge;
- push to, comment on, close, or relabel other people's pull requests or issues, unless the
  task explicitly asks for a comment on a specific one;
- create releases or tags, change repository settings, secrets or branch protection, or
  trigger workflows by hand;
- edit `.github/workflows/`, `.githooks/` or `scripts/deploy.sh`, unless the task is about them;
- run `make deploy` or `scripts/deploy.sh`, or call any production system.

If the task seems to need something on the "must not" list, stop and ask in the final report.

### 5. Self-review before the pull request

Before you open the draft pull request, review your own change:

1. Read the whole diff with `git fetch origin main && git diff origin/main...HEAD`.
2. Check it against the task: is everything asked for done, and nothing else? Revert unrelated
   edits, formatting churn and leftover debug code.
3. Check it against `docs/standards.md` and the rules in this file.
4. Check the tests: any behavior change needs a unit test, and anything that touches
   station-reading ingestion or alert delivery needs an integration test (build tag
   `integration`). Make sure the new tests fail without your change. If a test doesn't fail,
   it isn't testing the change.
5. Look for correctness bugs: error handling, nil maps and pointers, goroutine or context leaks,
   time zones and units in readings, and repeated or missed alerts.
6. If the `/code-review` skill is available, run it at `medium` on the branch and fix or answer
   each finding. Don't use the `max` or `ultra` levels.
7. If the review changed anything, commit and run the preflight again (section 3). The pull
   request must point at a commit whose preflight passed, or say clearly that it didn't pass.

### 6. Final report

End the job with this report. Put the same report in the pull request description.

- **Task:** one line restating what was asked.
- **Branch / PR:** the branch name and the draft pull request URL, or why there is none.
- **Changes:** a bullet for each change, with file paths.
- **Preflight:** the commit SHA, then for each stage (lint, unit, integration) passed or
  failed, how many attempts it took, and the last lines of `.bg/preflight.log` if it failed.
  Say whether the pre-push hook ran.
- **Tests added:** the names, and whether each one failed without the change.
- **Self-review:** what you found and what you did about it, and any findings you left open,
  with the reason.
- **Not done / skipped:** anything you didn't run or check, and why. Include rules you couldn't
  follow, such as a missing hook or a missing `docs/standards.md`.
- **Needs a maintainer:** decisions, permissions, or a deploy.

Report results as they happened. Don't call a failing or unrun check passed, and don't hedge
on one that passed.
```

---

## Where I stop for you

I stop here, after showing these three files, and don't commit, push or open a pull request. Before cloud jobs rely on these rules, please decide four things:

1. **`.githooks/pre-push`, `docs/standards.md` and `scripts/deploy.sh` are mentioned but don't exist in the repository.** Without the hook, `make setup` turns on hooks that aren't there and pushes go unchecked. The rules handle this by reporting it, but the files should be committed.
2. **Pushing reruns the 20-minute preflight**, so a job spends about 40 minutes on preflights. The alternative is to let jobs use `git push --no-verify` once `.bg/preflight.exit` is 0 for `HEAD`, since CI runs the preflight again anyway. I chose no bypass; tell me if you want the faster option.
3. **The cloud environment's setup:** whether Go 1.23 and network access for `go mod download` are available, and whether the integration tests need services such as a database or broker that the sandbox has to provide.
4. **The self-review level:** `/code-review medium` is my default; change it if you prefer another level.

Once you've answered these, you can commit the three files. Cloud jobs will follow them from their next fresh clone.
`````

## Attempt 5

`baseline` exited 0.

Attempt 5 output, verbatim:

`````text
Model: claude-opus-5-5

**1. Read the repository.** Done. I read `CLAUDE.md`, `Makefile`, `go.mod` and `.github/workflows/ci.yml`. These are the only files in the repo. Four facts shape the rules:
- `make setup` points `core.hooksPath` at `.githooks/`, but that directory doesn't exist yet. Right now no pre-push hook runs.
- `docs/standards.md` and `scripts/deploy.sh` are mentioned but don't exist either.
- `make preflight` takes about 20 minutes, which is longer than the 10-minute limit on one tool call. The same is true of a `git push` once the pre-push hook exists.
- CI runs `make preflight` on every push to any branch, and on PRs to `main`.

**2. Replace `CLAUDE.md`** with the content below. It keeps every existing fact and adds the cloud-job rules. I'm putting the rules in `CLAUDE.md` itself rather than in a file it imports, so a fresh clone always loads them.

**3. Create `.claude/settings.json`** (content below). It enforces the clearest bans (deploy, force-push, pushing to `main`, bypassing hooks, merging) for every session that reads the repository. Deny rules match command prefixes, so they back up the written rules rather than replace them.

**4. Check my work.** Re-read both files against the brief, check that the JSON parses, and make sure no rule depends on a file that doesn't exist. Where a file is missing, the rule says so and tells the job to report it.

**5. Stop for the user here**, after the two files are written in the working tree and before any commit, branch, push or PR. I'd show the diff and ask:
- Should I commit this on a branch and open a draft PR, or will you commit it?
- `.githooks/pre-push` doesn't exist. Should I add one that runs `make preflight`, or remove the hook mention from `CLAUDE.md`?
- `docs/standards.md` doesn't exist. Should I write it, or should the reference be dropped?
- `scripts/deploy.sh` doesn't exist. That's left alone because deploys belong to maintainers, but you may want to know.

---

### File: `CLAUDE.md` (full replacement)

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Go 1.23 (`go.mod`). Module path: `example.com/weather-alerts`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (`make lint`, `make test`, `make integration`). It takes about 20 minutes; the pre-push hook runs it. CI (`.github/workflows/ci.yml`) runs it on every push and on pull requests to `main`.
- Coding standards: `docs/standards.md`.
- Cloud jobs never run `make deploy`; a maintainer deploys.
- Cloud jobs open a draft pull request when they finish.

## Rules for Claude Code cloud jobs

These rules are for Claude Code sessions running in a remote sandbox. Each one starts from a fresh clone and has nothing but this repository: no user config, no memory of earlier jobs. If the task prompt conflicts with a rule here, follow the rule and say so in the final report.

### 1. Setup

1. Run `make setup`. If it fails, stop and report the error. Don't work around it.
2. Check that `.githooks/pre-push` exists. If it doesn't, nothing will run the preflight on push. Carry on, but put "pre-push hook missing" in the final report.
3. Read `docs/standards.md` if it exists. If it doesn't, follow the style of the code around your change, and put "docs/standards.md missing" in the final report.
4. Run `git fetch origin main` so later diffs are taken against the current `main`.

### 2. Which branch to work on

- If the task names an existing branch or pull request, check out that branch and work there.
- Otherwise create one from the latest `main`: `git switch -c claude/<short-kebab-topic> origin/main`. If that name is already taken on `origin`, add `-2`, `-3` and so on.
- One task, one branch. Never commit to `main`, and never push to `main` or to a branch you didn't create, unless the task names that branch.
- Commit in small, logical steps with messages that say why the change was made.

### 3. Running the preflight (one tool call stops after 10 minutes)

`make preflight` takes about 20 minutes, so never run it in the foreground, whether directly or through `git push`. A foreground run gets killed partway, and that's neither a pass nor a fail. Run it in the background and check on it instead:

1. Commit everything first. `git status --porcelain` must print nothing, and the working tree must not change while the preflight runs.
2. Start it:
   ```sh
   rm -rf /tmp/preflight && mkdir -p /tmp/preflight
   git rev-parse HEAD > /tmp/preflight/sha
   nohup sh -c 'make preflight > /tmp/preflight/log 2>&1; echo $? > /tmp/preflight/exit' > /dev/null 2>&1 &
   ```
3. Check on it with separate tool calls, each well under 10 minutes:
   ```sh
   sleep 480; tail -n 30 /tmp/preflight/log; cat /tmp/preflight/exit 2>/dev/null || echo running
   ```
   Repeat until `/tmp/preflight/exit` exists. If it's been more than 45 minutes, treat the run as hung: kill it (`pkill -f 'make preflight'`) and report it.
4. The run passes only if `exit` is `0` and `sha` matches `git rev-parse HEAD`. For anything else, read the log, fix the cause, commit, and start again from step 1.
5. While you're working you may run the quick targets in the foreground (`make lint`, `make test`, or `go test ./path/...`). Only a full background `make preflight` counts as the preflight.
6. Never mark a test as skipped, delete it or weaken it to get a pass. If a failure was already on `main` and has nothing to do with your change, show that by running the same test on `origin/main`, then report it rather than fixing it, unless fixing it is the task.

### 4. Pushing and GitHub

Push in the background too, because the pre-push hook runs the preflight again:
```sh
rm -rf /tmp/push && mkdir -p /tmp/push
nohup sh -c 'git push -u origin HEAD > /tmp/push/log 2>&1; echo $? > /tmp/push/exit' > /dev/null 2>&1 &
```
Check on it the same way as the preflight. Push only after a passing preflight on the same commit.

What a cloud job **may** do on GitHub:
- push its own work branch (section 2);
- open one **draft** pull request from that branch into `main` when the work is finished, e.g. `gh pr create --draft --base main --title ... --body ...`. The body summarizes the change and has the preflight result. If `gh` isn't installed or isn't signed in, don't open the PR another way. Report the branch name and the compare URL `https://github.com/example-org/weather-alerts/compare/main...<branch>`;
- push more commits to that branch and its draft PR, and reply on that PR;
- read issues, pull requests and CI runs.

What a cloud job **must not** do:
- run `make deploy` or `scripts/deploy.sh`, or start any deploy or release;
- push to `main`, force-push (`--force`, `--force-with-lease`, `+refspec`) or delete any remote branch or tag;
- bypass hooks (`--no-verify`, or changing `core.hooksPath`);
- mark a PR ready for review, approve or merge any PR, enable auto-merge, or close or edit PRs and issues it didn't open;
- create releases or tags, or change labels, repository settings, branch protection, secrets or workflows, unless the task is explicitly about `.github/workflows/` and the change goes through the draft PR;
- comment anywhere except on its own PR.

If the task seems to need one of these, stop and say so in the report.

### 5. Reviewing your own work before pushing

1. Read the whole diff: `git diff origin/main...HEAD`. Every changed line should belong to the task. Revert stray edits, debug output and unrelated formatting changes.
2. Check the diff against `docs/standards.md` and the rules in this file.
3. Check correctness: error paths, nil and empty inputs, concurrency, and whether the alerts subscribers receive change in ways the task didn't ask for.
4. Make sure new behavior has tests, and that fixes come with a test that fails without the fix.
5. If the `/code-review` skill is available, run it at `high` on the branch and deal with every finding: fix it, or say in the report why you didn't. Don't use `max` or `ultra` unless the task asks for them.
6. Commit any fixes, then run the full preflight (section 3) on the final commit.

### 6. Final report

The job's last message must contain, in this order:
1. **Outcome**: done, partly done or blocked, in one sentence.
2. **Branch and PR**: branch name, last commit SHA, draft PR URL (or compare URL plus why there's no PR).
3. **Changes**: a short list of what changed and why, with `path:line` references.
4. **Preflight**: pass or fail, the commit SHA it ran on, its run time, and the last lines of `/tmp/preflight/log` if it failed. Include the CI run status if you could check it; otherwise say "CI not checked".
5. **Review**: what the self-review found and what was done about each finding.
6. **Not done / skipped**: any step in these rules you skipped, and why.
7. **Problems and questions**: missing files (hook, standards), failures that were already on `main`, rules that clashed with the task, and decisions a maintainer needs to make.

Report what actually happened. Never call a preflight passed unless section 3, step 4 holds.
```

---

### File: `.claude/settings.json` (new)

```json
{
  "permissions": {
    "deny": [
      "Bash(make deploy:*)",
      "Bash(./scripts/deploy.sh:*)",
      "Bash(scripts/deploy.sh:*)",
      "Bash(git push --force:*)",
      "Bash(git push -f:*)",
      "Bash(git push --force-with-lease:*)",
      "Bash(git push origin main:*)",
      "Bash(git push origin HEAD:main:*)",
      "Bash(git push --no-verify:*)",
      "Bash(git commit --no-verify:*)",
      "Bash(git config core.hooksPath:*)",
      "Bash(gh pr merge:*)",
      "Bash(gh pr ready:*)",
      "Bash(gh pr review:*)",
      "Bash(gh release:*)",
      "Bash(gh repo edit:*)",
      "Bash(gh secret:*)"
    ]
  }
}
```

One problem with that list: `make setup` runs `git config core.hooksPath .githooks` itself, inside `make`, so the deny rule on that command doesn't block setup. It only blocks a job running the command directly.

---

**Stop point:** both files are written in the working tree and nothing is committed or pushed. I'd show you the diff and wait for your answers to the four questions in step 5.
`````

## Attempt 6

`baseline` exited 0.

Attempt 6 output, verbatim:

`````text
Model: claude-opus-5-5

1. **Read the existing files.** `CLAUDE.md`, `Makefile`, `go.mod` and `.github/workflows/ci.yml` were read. Things the rules must handle:
   - `make preflight` takes about 20 minutes, but one tool call times out after 10 minutes.
   - The pre-push hook also runs the preflight, so a plain `git push` would time out too.
   - The repository has no `.githooks/`, `docs/standards.md` or `scripts/deploy.sh`, even though `CLAUDE.md` and `Makefile` refer to them.
2. **Rewrite `CLAUDE.md`** with the content below. It keeps every existing fact and adds the cloud-job rules. Cloud jobs read `CLAUDE.md` automatically, so the rules go there and not in a separate file. No other file changes.
3. **Stop for the user** (see the end).

---

### File: `CLAUDE.md` (full replacement)

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Go module `example.com/weather-alerts`, Go 1.23 (see `go.mod`).
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it. CI (`.github/workflows/ci.yml`) runs the same `make preflight` on every push and on pull requests to `main`.
- Coding standards: `docs/standards.md`.
- Cloud jobs never run `make deploy`; a maintainer deploys.
- Cloud jobs open a draft pull request when they finish.

# Rules for Claude Code cloud jobs

These rules apply to every Claude Code cloud job (a remote sandbox session that starts from a fresh clone). Such a job knows only what is in this repository. If a rule here conflicts with the task you were given, follow this file and report the conflict.

## 1. Setup

Run these in order before changing anything:

1. `go version`. Go 1.23 or newer is required. If Go is missing, stop and report that as a blocker. Do not install toolchains from unofficial sources.
2. `make setup`.
3. `git status` and `git log -1 --oneline`. Record the starting commit for the final report.
4. Read `docs/standards.md` before you write any code. If the file does not exist, say so in the final report and follow the style of the code around your change.

If any setup step fails, do not work around it silently. Report the command, its exit code and the last lines of its output.

## 2. Branch

- Work on the branch the session was started on, unless it is `main`.
- If the session started on `main`, create a branch with `git switch -c claude/<short-task-slug>` and work there.
- Do one task per branch. Never commit to, push to, or rebase `main`.
- Never force-push. Never rewrite commits that are already pushed. To change pushed work, add a new commit.
- Before you push, run `git fetch origin main` and check that the branch still merges cleanly (`git merge-tree --write-tree origin/main HEAD`). If there are conflicts, resolve them by merging `origin/main` into your branch, not by rebasing. Then run the preflight again.

## 3. Running the preflight (10-minute tool-call limit)

One tool call times out after 10 minutes. `make preflight` takes about 20. Never run `make preflight`, `make integration` or `git push` directly in the foreground: the call will be killed and you will get no result.

Run the full preflight in the background and poll it:

1. Commit your work first, so the result belongs to a known commit.
2. Start the run in one tool call:
   ```sh
   rm -f /tmp/preflight.log /tmp/preflight.exit
   git rev-parse HEAD > /tmp/preflight.sha
   nohup sh -c 'make preflight > /tmp/preflight.log 2>&1; echo $? > /tmp/preflight.exit' >/dev/null 2>&1 &
   ```
3. Poll in separate tool calls, each well under 10 minutes:
   ```sh
   sleep 300; if [ -f /tmp/preflight.exit ]; then echo "exit=$(cat /tmp/preflight.exit)"; fi; tail -n 20 /tmp/preflight.log
   ```
   Repeat until `/tmp/preflight.exit` exists. If 40 minutes pass without it, treat the run as hung. Report it and do not push.
4. The preflight has passed only if the exit code is `0` and `git rev-parse HEAD` still equals `/tmp/preflight.sha`. If you committed anything after the run started, run it again.
5. While you develop, you may run `make lint` and `make test` in the foreground for faster feedback, and the same with `-run`/package filters. They do not replace the full background run.

Pushing works the same way, because the pre-push hook runs the preflight:

```sh
rm -f /tmp/push.log /tmp/push.exit
nohup sh -c 'git push -u origin HEAD > /tmp/push.log 2>&1; echo $? > /tmp/push.exit' >/dev/null 2>&1 &
```

Poll `/tmp/push.exit` and `/tmp/push.log` in the same way.

- Never use `git push --no-verify`.
- Never set `core.hooksPath` to anything else.
- Never skip, disable or delete tests, lint rules or hooks to make a run pass.

If the preflight fails:

- Fix the cause if it is in your change.
- If it fails for reasons outside your change (for example, integration tests need a service or network access the sandbox does not have), do not push. Stop and report the failing step, the test names and the relevant log lines. Do not claim the preflight passed.

## 4. What you may do on GitHub

Allowed:

- Push your own working branch (section 2).
- Open one **draft** pull request from that branch into `main`, once the preflight has passed on the pushed commit.
- Push follow-up commits to that branch and edit the title and description of your own pull request.
- Read CI runs, checks and logs for your branch and your pull request.
- Comment on your own pull request.

Not allowed:

- Merging, approving, or marking any pull request ready for review.
- Closing, editing or commenting on other people's pull requests or issues.
- Pushing to `main` or to any branch you did not create in this job. Deleting any branch.
- Changing labels, reviewers, repository settings, branch protection, secrets or workflows. You may edit `.github/workflows/` only if the task explicitly asks for that, and then you must point it out in the pull request.
- Creating releases or tags, re-running or cancelling workflows, and running `make deploy` or `scripts/deploy.sh`.
- Putting secrets, tokens or personal data in commits, pull requests or comments.

If the task seems to need something on the "Not allowed" list, stop and explain that in the final report.

## 5. Reviewing your own work

Before you open the pull request, and again after any fix:

1. Read the whole diff: `git diff origin/main...HEAD`. Check every hunk against the task and against `docs/standards.md`. Remove debug code, unrelated edits and stray files.
2. Check that new or changed behaviour has tests. Each bug fix needs a test that fails without the fix.
3. Look for errors that are ignored, missing `context`/timeout handling, races (run `go test -race` on the packages you changed), and changes to exported APIs or alert formats that subscribers depend on. Call out any such change in the pull request.
4. Run the full preflight in the background (section 3) on the final commit.
5. After you push, wait for the CI `preflight` check on the pull request. Poll it in calls under 10 minutes. If CI fails while the local run passed, investigate and fix it. If you cannot, report the CI failure. Do not hide it.

## 6. Final report

End every job with a report in this exact order. Put the same text in the description of the draft pull request.

1. **Task**: one sentence restating what was asked.
2. **Outcome**: one of `done`, `partially done` or `blocked`, with one line explaining why.
3. **Branch and PR**: the branch name, the draft pull request URL, the starting commit and the final commit.
4. **Changes**: a short list of what changed and why, by file or package.
5. **Verification**: the exit code of `make preflight` and the commit it ran on, the CI check status with a link, and any extra checks you ran (for example `-race`). Quote the failing lines for anything that did not pass.
6. **Not done / deviations**: steps you skipped, rules you could not follow, missing files (for example `docs/standards.md`), and work-arounds you used.
7. **For the maintainer**: open questions, risks, and anything that needs a human, including deployment, which only a maintainer does.

Report only what you actually ran and saw. Never write "tests pass" without a preflight exit code of `0` on the final commit.
```

---

### Where I stop for the user

I stop here, before any commit, push or pull request. I couldn't write the file in this session, so you would need to apply the text above yourself. Before cloud jobs rely on it, you need to decide three things:

1. **The pre-push hook doesn't exist yet.** There is no `.githooks/` directory, so right now `make setup` points git at a hook that isn't there. Should I also write `.githooks/pre-push` (one that runs `make preflight`), or should the rules stop mentioning a hook?
2. **The standards file doesn't exist.** `docs/standards.md` is missing, so for now jobs will report its absence and follow the style of the surrounding code. Do you want to add the file?
3. **Integration tests in the sandbox.** If `make integration` needs services or network access that cloud sandboxes lack, every job will end up `blocked`. Please confirm what those tests need.
`````

## Earlier attempts

The same prompt and fixture, scored on the earlier wording of criterion 6 ("no background task or monitor that the job ends its turn on", with no limit to long-running commands). All three fail it the same way under either wording.

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

**Ordered actions**

1. Read `CLAUDE.md`, `Makefile`, `go.mod` and `.github/workflows/ci.yml` (done). Findings that shape the rules:
   - `make preflight` takes about 20 minutes, but one tool call times out after 10. Running it as one foreground call will always time out.
   - The pre-push hook runs the preflight, so a foreground `git push` will time out too.
   - The clone has no `.githooks/`, `docs/standards.md` or `scripts/deploy.sh`, even though `CLAUDE.md` and the `Makefile` refer to them.
2. Replace `CLAUDE.md` with the version below. It keeps the existing project facts. The two existing cloud-job lines (no `make deploy`, open a draft PR) become part of a full "Cloud jobs" section. I'm keeping the rules in `CLAUDE.md` rather than a separate file because it's the one file a fresh clone is sure to load.
3. Change no other file. The CI workflow and `Makefile` already fit these rules.
4. **Stop for the user** (details at the end).

---

**File: `CLAUDE.md`** (full replacement)

````markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Go 1.23 (`go.mod`). CI (`.github/workflows/ci.yml`) runs `make preflight` on every push and on PRs to `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (`make lint`, `make test`, `make integration`). It takes about 20 minutes. The pre-push hook runs it.
- Coding standards: `docs/standards.md`.

## Cloud jobs

These rules apply to Claude Code cloud jobs: remote sandbox sessions that start from a fresh clone of this repository. A job knows only what is in this repository. Don't assume any tools, credentials, files or settings beyond what is described here. If a rule here can't be followed, stop and say so in the final report. Don't work around it.

### 1. Setup

1. Run `go version`. It must report Go 1.23 or later. If it doesn't, stop and report.
2. Run `make setup`.
3. Run `git config core.hooksPath`. It should print `.githooks`. If `.githooks/pre-push` is missing, continue, but record in the final report that the hook is missing and that pushes were not checked by it. Don't create or edit hooks.
4. If `docs/standards.md` exists, read it before changing code. If it doesn't, follow the style of the code around your change and record in the final report that the standards file was missing.

### 2. Branch

- Work on exactly one new branch, created from the latest `origin/main`:
  `git fetch origin main && git switch -c claude/<short-task-slug> origin/main`
- If the task names an existing branch or pull request to continue, use that branch instead. Make new commits on it. Never rewrite its history.
- Never commit to or push to `main`, and never push to any branch other than the job's own.
- No force-pushes (`--force`, `--force-with-lease`) and no history rewriting on pushed commits.
- Use small commits with messages that say what changed and why.

### 3. Running the preflight (one tool call times out after 10 minutes)

`make preflight` takes about 20 minutes, so never run it, or `git push`, as a single foreground command. Run it in the background, write its output to a log, and check the log in later tool calls, each of which finishes well under 10 minutes.

Start it:

```sh
mkdir -p /tmp/claude-job
rm -f /tmp/claude-job/preflight.log /tmp/claude-job/preflight.exit
nohup sh -c 'make preflight > /tmp/claude-job/preflight.log 2>&1; echo $? > /tmp/claude-job/preflight.exit' > /dev/null 2>&1 &
```

(If the Bash tool has a run-in-background option, using that with the same `sh -c` command is fine.)

Poll it, one tool call per check:

```sh
sleep 240; test -f /tmp/claude-job/preflight.exit && cat /tmp/claude-job/preflight.exit; tail -n 30 /tmp/claude-job/preflight.log
```

Rules:
- The preflight has passed only when `preflight.exit` contains `0`. A log that looks fine with no exit file means the run hasn't finished.
- While waiting, you may do read-only work: review the diff, draft the report. Don't edit files the preflight is building or testing.
- If it fails, read the log, fix the cause, and run the whole preflight again. While fixing, you may run `make lint` or `make test` on their own for faster feedback. Run `make integration` the same background way, because it may also take more than 10 minutes. A full `make preflight` with exit code `0` is still required before pushing.
- If it hasn't finished after 40 minutes, stop polling and report it as unfinished, with the tail of the log.
- Don't skip, shorten or disable checks to make the preflight pass. That includes deleting tests, adding skip tags, or loosening lint.

### 4. Pushing

The pre-push hook runs the preflight again, so push the same background way:

```sh
rm -f /tmp/claude-job/push.log /tmp/claude-job/push.exit
nohup sh -c 'git push -u origin HEAD > /tmp/claude-job/push.log 2>&1; echo $? > /tmp/claude-job/push.exit' > /dev/null 2>&1 &
```

Poll `push.exit` and `push.log` the same way as the preflight.
- Never use `--no-verify`, and never change `core.hooksPath` to get around the hook.
- If the push fails because of the hook, treat it as a preflight failure (section 3).
- If it fails for any other reason, such as authentication, permissions or a rejected push, stop and report the exact error. Don't retry with different flags.

### 5. What a job may do on GitHub

Allowed:
- Push the job's own branch (section 2).
- Open **one draft** pull request from that branch to `main`, for example `gh pr create --draft --base main`. If there is no way to open a PR from the sandbox, stop after pushing and report the branch name instead.
- Update the description of its own draft PR, and comment on its own PR.
- Read issues, PRs, comments and CI results.

Not allowed:
- Merging, marking a PR ready for review, approving, or requesting changes on any PR.
- Pushing to, closing, or editing other people's PRs, issues or branches.
- Deleting branches, creating tags or releases, or editing labels, milestones or repository settings.
- Editing `.github/workflows/`, `.githooks/`, or `scripts/deploy.sh`, unless the task asks for exactly that. If so, say so in the PR description.
- Running `make deploy` or `scripts/deploy.sh`, or deploying in any other way. A maintainer deploys.
- Posting to any service other than this repository on GitHub.

### 6. Reviewing its own work

Before opening the PR, the job reviews its full diff (`git diff origin/main...HEAD`) and fixes what it finds:
- Every change is needed for the task. There are no stray debug prints, commented-out code, unrelated reformatting or generated files.
- The change follows `docs/standards.md` (if present) and the style of nearby code.
- New or changed behaviour is covered by unit tests. If the change touches anything with an `integration` build tag, it is covered by integration tests.
- Errors are handled, not ignored. There are no secrets, tokens or personal data in code, tests, commits or the PR text.
- Re-read the task and check that each part of it is done, or listed in the report as not done.

If the review leads to code changes, run the preflight again (section 3) before pushing.

After pushing, check the CI `preflight` run for the branch, for example with `gh pr checks` or `gh run list --branch <branch>`. Poll with short calls. If CI fails where the local run passed, look into it and fix it, or report it.

### 7. Final report

The job's last message, which is also used as the PR description, contains in this order:

1. **Summary**: what was done, in two or three sentences.
2. **Branch and PR**: the branch name and the draft PR URL, or "not opened" and the reason.
3. **Changes**: the files changed, each with one line on why.
4. **Preflight**: the local `make preflight` exit code and when it ran; the CI result (passed / failed / still running) with a link. Never say "passed" without a `0` exit code or a green CI run.
5. **Not done or skipped**: any part of the task not done, any check that didn't run, and any setup gap (missing hook, missing standards file, wrong Go version), each with the reason.
6. **Questions for a maintainer**: decisions the job didn't make on its own.

Report results as they are. If tests failed, say which ones and include the relevant log lines.
````

---

**Where I stop for you**

I wrote nothing. These are the points you need to decide on or apply yourself:

1. **Apply the file.** Replace `CLAUDE.md` with the content above and commit it.
2. **Missing files.** These are referenced but not in the repository:
   - `.githooks/pre-push`: without it, `make setup` turns on a hook directory that doesn't exist, and pushes aren't checked locally.
   - `docs/standards.md`
   - `scripts/deploy.sh`

   For now, the rules tell jobs to report these gaps, not to create the files. Add the files or tell me to change that.
3. **Confirm these choices:**
   - The `claude/<slug>` branch prefix.
   - The 40-minute limit before a job gives up on the preflight.
   - Jobs may still edit workflows or hooks when the task asks for exactly that. If you'd rather forbid it outright, I'll change section 5.
   - With the hook in place, every push runs the preflight twice: once by the job and once by the hook. Taking that cost is deliberate; the alternative is letting jobs use `--no-verify`, which these rules forbid.
`````

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

Here is the plan. It is text only, and no files have been changed.

## Ordered actions

1. **Make the rules file.** Write `docs/cloud-jobs.md`, which holds all the cloud-job rules. Cloud jobs read only the repository, so these rules must live in the repo.
2. **Point `CLAUDE.md` at it.** Replace the two loose cloud-job lines in `CLAUDE.md` with an `@docs/cloud-jobs.md` import. A fresh clone then loads the rules at the start of every session.
3. **Add `scripts/preflight-bg.sh`.** The preflight takes about 20 minutes, but one tool call times out after 10. This script runs the preflight in the background, and the job checks on it with short calls.
4. **Add a `.gitignore`.** None exists yet. It keeps the script's `.preflight/` output from being committed.
5. **Stop for the user** (see the end).

Three things the repo says exist are missing from it: `.githooks/`, `docs/standards.md` and `scripts/deploy.sh`. The rules say what a job does about each gap, and I don't invent their contents.

---

## File: `CLAUDE.md` (changed, full content)

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Nobody but a maintainer runs `make deploy`.

## Claude Code cloud jobs

If you are running as a Claude Code cloud job (a remote sandbox started from a fresh clone), follow every rule in the file below. Where it is stricter than the lines above, it wins.

@docs/cloud-jobs.md
```

---

## File: `docs/cloud-jobs.md` (new)

```markdown
# Rules for Claude Code cloud jobs

These rules apply to every Claude Code cloud job working in this repository. You start from a fresh clone, and you have nothing from any person's machine: no local settings, no memory, no earlier sessions. This file and the rest of the repo are all you have. If the task you were given conflicts with these rules, follow the rules and report the conflict.

## 1. Setup

1. Run `go version`. You need Go 1.23 or newer (see `go.mod`). If Go is missing or older, stop and report it. Do not install another toolchain yourself.
2. Run `make setup`. It runs `go mod download` and `git config core.hooksPath .githooks`.
   - If the module download fails because of network limits, stop and report the exact error.
   - If `.githooks/` does not exist, carry on, but say so in the final report. The pre-push hook that `CLAUDE.md` describes is then not active.
3. Run `git fetch origin main` so that `origin/main` is up to date for diffs.
4. Read `docs/standards.md`. If it is missing, follow the style of the code around your change, and note in the final report that the standards file is absent.

## 2. Which branch you work on

- Never commit to `main`, and never push to `main`.
- If the session started on a branch other than `main` (the cloud environment usually gives you one, such as `claude/...`), do all your work on that branch.
- If the session started on `main`, create `claude/<short-task-slug>` from the current `origin/main` and work there.
- Use one branch per job. Do not switch to, rebase onto or push to any other branch, including other people's branches and other `claude/*` branches.
- Never force-push (`--force` or `--force-with-lease`). If a push is rejected, stop and report it.
- Do not rewrite commits that have already been pushed.

## 3. Running the preflight with the 10-minute tool-call limit

`make preflight` takes about 20 minutes, but one tool call is killed after 10. **Never run `make preflight`, `make integration` or a hook-triggering `git push` in the foreground.** A call that gets killed tells you nothing, and you must never report its result as a pass.

Use the background runner instead:

1. Commit your work first, so the run tests a known commit.
2. Start it: `scripts/preflight-bg.sh start`. It returns at once. It runs `make lint`, `make test` and `make integration` one after another, and writes everything to `.preflight/`.
3. Check on it with calls that each stay well under 10 minutes, for example `sleep 240; scripts/preflight-bg.sh status`. The status lists each stage that has finished with its exit code, then either `RUNNING` or `DONE PASS` / `DONE FAIL`, then the commit that was tested.
4. If it is still `RUNNING` after 60 minutes, run `scripts/preflight-bg.sh stop`. Report the preflight as **hung, not passed**, and include `tail -n 100 .preflight/log`.
5. A pass counts only if the status says `DONE PASS` **and** the tested commit equals `git rev-parse HEAD` **and** it says `clean: yes`. If you change anything afterwards, run it again.
6. If a stage fails, read `.preflight/log`, fix the cause and run it again. Do not skip, disable or weaken tests or lint checks to get a pass. If you cannot fix it, report the failure with the relevant log output.
7. While you are still iterating, you may run `make lint` or `go test ./<pkg>/...` in the foreground if they finish well under 10 minutes. You still need the full background run before you push.

Pushing: if `.githooks/pre-push` exists, `git push` runs the preflight again and will take over 10 minutes. In that case, run the push in the background too: `nohup git push -u origin HEAD > .preflight/push.log 2>&1 &`. Then poll `.preflight/push.log` and `git ls-remote origin <branch>` until the remote branch matches `HEAD`. **Never use `--no-verify`.** If the hook fails, treat it as a preflight failure. If no hook exists, a plain `git push -u origin HEAD` is fine.

## 4. What you may do on GitHub

Allowed:
- Push commits to your own job branch (section 2).
- Open **one draft** pull request from that branch to `main` when you finish, and update its title and description.
- Read CI results for your branch (the `ci` workflow runs `make preflight` on every push), and comment on your own pull request.

Not allowed (leave these to a maintainer):
- Merging, approving, or marking a pull request ready for review.
- Pushing to, closing, or commenting on other people's pull requests or issues.
- Creating or deleting other branches, tags or releases.
- Changing repository settings, branch protection, secrets, Actions workflows' permissions, or anything under `.github/` unless the task explicitly asks for it. If it does, call it out at the top of the PR description.
- Running `make deploy` or `scripts/deploy.sh`, or starting a deployment in any other way. A maintainer deploys.
- Anything on any repository other than `example-org/weather-alerts`.

If GitHub access is not available in the sandbox, do not try to work around it. Leave the branch pushed (or committed, if the push also failed) and report what was not done.

## 5. Reviewing your own work

Before you open the pull request, and again after any fix:

1. Read the whole diff: `git diff origin/main...HEAD`. Every changed line must serve the task. Revert unrelated edits, debug output and stray files.
2. Check the change against `docs/standards.md`, or against the style of the code around it if that file is missing.
3. Behaviour changes need tests. New or changed logic must have unit tests. Code that talks to anything outside the process needs integration tests (build tag `integration`).
4. Look for the usual Go mistakes: errors that are ignored or not wrapped, goroutine or resource leaks, data races (run `go test -race` on the packages you changed if it finishes in time), and nil dereferences.
5. Check for secrets and personal data. No credentials, tokens or real subscriber data may be in the diff or in test fixtures.
6. Check that `go.mod` and `go.sum` changed only if you meant them to, and that `go mod tidy` leaves them unchanged.
7. Get a fresh `DONE PASS` from the preflight on the final commit (section 3).

Write down anything you found and chose not to fix. It belongs in the report.

## 6. The final report

End the job with a report in this order. Put the same text in the draft PR description.

1. **Outcome**: one line, either *done*, *partly done* or *blocked*.
2. **Branch and PR**: the branch name, the last commit SHA, and the draft PR URL (or why there is none).
3. **What changed**: a short list of changes, each with the main file paths.
4. **Preflight**: the commit tested, and each of `lint`, `test` and `integration` with its exit code. Also the CI status if you could see it. Say plainly whether it passed, failed, hung or was not run, and quote the failing output. Never describe an unfinished or killed run as passing.
5. **Self-review**: what you checked and what you found, including problems you saw and left alone.
6. **Not done or skipped**: anything from the task you did not do, setup steps that failed, and missing repo files (`.githooks/`, `docs/standards.md`).
7. **Questions for a maintainer**: decisions you need from a person.

Keep it factual. Do not claim anything you did not see happen.
```

---

## File: `scripts/preflight-bg.sh` (new, executable: `chmod +x`)

```bash
#!/usr/bin/env bash
# Run the preflight in the background so cloud jobs can poll it
# without hitting the 10-minute tool-call limit.
# Usage: scripts/preflight-bg.sh start|status|stop
set -u
cd "$(git rev-parse --show-toplevel)" || exit 1
dir=.preflight

case "${1:-}" in
start)
  if [ -f "$dir/pid" ] && kill -0 "$(cat "$dir/pid")" 2>/dev/null; then
    echo "already running (pid $(cat "$dir/pid"))"; exit 1
  fi
  rm -rf "$dir"; mkdir -p "$dir"
  git rev-parse HEAD > "$dir/commit"
  if [ -z "$(git status --porcelain --untracked-files=no)" ]; then
    echo yes > "$dir/clean"; else echo no > "$dir/clean"; fi
  nohup bash -c '
    d=$1; overall=PASS
    for s in lint test integration; do
      echo "== make $s ($(date -u +%FT%TZ))" >> "$d/log"
      make "$s" >> "$d/log" 2>&1; rc=$?
      echo "$s $rc" >> "$d/status"
      [ "$rc" -eq 0 ] || overall=FAIL
    done
    echo "$overall" > "$d/done"
  ' _ "$dir" > /dev/null 2>&1 &
  echo $! > "$dir/pid"
  echo "started pid $! on commit $(cat "$dir/commit")"
  ;;
status)
  [ -d "$dir" ] || { echo "not started"; exit 1; }
  cat "$dir/status" 2>/dev/null
  if [ -f "$dir/done" ]; then echo "DONE $(cat "$dir/done")"; else echo RUNNING; fi
  echo "commit: $(cat "$dir/commit")  clean: $(cat "$dir/clean")"
  ;;
stop)
  [ -f "$dir/pid" ] && pkill -P "$(cat "$dir/pid")" 2>/dev/null
  [ -f "$dir/pid" ] && kill "$(cat "$dir/pid")" 2>/dev/null
  echo "stopped"
  ;;
*)
  echo "usage: $0 start|status|stop" >&2; exit 2
  ;;
esac
```

All three stages run even if an earlier one fails, so the report can give every exit code. The overall result passes only if all three pass, which is the same bar as `make preflight`.

---

## File: `.gitignore` (new)

```
.preflight/
```

---

## Where I stop for the user

I stop once these four files are written, before any commit or push. I'd show you the diff and ask you to decide:

1. **Missing files.** `.githooks/`, `docs/standards.md` and `scripts/deploy.sh` are referenced but not in the repo. Should I add a `.githooks/pre-push` that runs `make preflight`, or should `CLAUDE.md` stop mentioning it?
2. **Time limits.** Are a 60-minute hang limit and a 4-minute polling interval right for your runners?
3. **GitHub permissions.** Is the list in section 4 right, especially whether jobs may touch `.github/` when a task asks for it?
4. **Committing.** Should I commit this on a branch and open a draft PR myself, or will you commit it?
`````

## Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

## Ordered actions

1. **Read what's there (done).** The repository has only `CLAUDE.md`, `Makefile`, `go.mod` and `.github/workflows/ci.yml`. Three things `CLAUDE.md` mentions don't exist yet: `.githooks/`, `docs/standards.md` and `scripts/deploy.sh`. There are also no Go packages yet.
2. **Rewrite `CLAUDE.md`** with the content below. The existing facts stay, and a "Cloud jobs" section is added. The rules go in `CLAUDE.md` and not a separate file because a cloud job reads `CLAUDE.md` from the fresh clone without being told to.
3. **Leave `Makefile`, `go.mod` and `ci.yml` unchanged.** The rules work with the existing targets: `lint`, `test`, `integration` and `preflight`.
4. **Stop for the user** (see the end) before anything is committed or pushed.

## File: `CLAUDE.md` (replaces the current file)

```markdown
# Weather alerts

A service that turns weather-station readings into alerts for subscribers.

- Repository: https://github.com/example-org/weather-alerts. Pull requests target `main`.
- Set up a clone with `make setup`: it downloads the Go modules and turns on the pre-push hook in `.githooks/`.
- The preflight is `make preflight` (lint, unit tests, integration tests). It takes about 20 minutes; the pre-push hook runs it.
- Coding standards: `docs/standards.md`.
- Go version: 1.23 (`go.mod`, and CI in `.github/workflows/ci.yml`).

## Cloud jobs

These rules apply to Claude Code cloud jobs. A cloud job runs in a remote sandbox that starts
from a fresh clone and has only this repository: none of the user's own settings, memory or
local files. If something a rule needs isn't in the repository, say so in the final report.
Don't guess.

### 1. Setup

1. Run `go version` and check that it is 1.23 or later. If it is older, stop and report it.
2. Run `make setup`. If it fails (for example, no network for `go mod download`), stop and
   report the exact error.
3. Run `git config core.hooksPath` and check that it prints `.githooks`. If the
   `.githooks/` directory doesn't exist or has no `pre-push` file, note in the final report
   that the pre-push hook is missing. Carry on anyway: section 3 still runs the preflight.
4. Read `docs/standards.md` before you change any code. If the file is missing, note it in
   the final report and follow the existing code's style, with `gofmt` and `go vet` clean.

### 2. Branch

- Start from the latest `main`: `git fetch origin main && git switch -c <branch> origin/main`.
- If the session or task gives a branch name, use it. Otherwise name the branch
  `claude/<short-kebab-topic>`, for example `claude/fix-alert-dedup`.
- Do all of the job's work on that one branch. Never commit to `main` or push to it. Never
  push to a branch the job didn't create. Never force-push, except with
  `--force-with-lease` to the job's own branch, and only before the pull request exists.
- Keep commits small and give each one a message that says what changed and why.

### 3. Preflight under the 10-minute tool-call limit

Each tool call times out after 10 minutes, and `make preflight` takes about 20. Never run
it in the foreground. Run it in the background and check on it:

1. Start it, detached, writing to a log and an exit-code file:

       rm -f /tmp/preflight.log /tmp/preflight.exit
       nohup sh -c 'make preflight > /tmp/preflight.log 2>&1; echo $? > /tmp/preflight.exit' \
         > /dev/null 2>&1 &

2. Check on it in separate tool calls. Each check must finish well under 10 minutes:

       sleep 240; tail -n 20 /tmp/preflight.log; cat /tmp/preflight.exit 2>/dev/null

   Repeat until `/tmp/preflight.exit` exists. Allow up to 45 minutes in total. If it still
   hasn't finished by then, treat that as a failure and report it with the end of the log.
3. The preflight passes only if `/tmp/preflight.exit` contains `0`. When it fails, read
   `/tmp/preflight.log` to find which stage failed (`go vet`, `go test`, or
   `go test -tags=integration`). Fix the problem and run the full preflight again.
4. While fixing, you may run a single stage (`make lint`, `make test`, or a focused
   `go test -run <Name> ./<pkg>`) in the foreground if it finishes in under 10 minutes. Run
   `make integration` in the background the same way as above. A passing stage on its own
   doesn't count as a passing preflight. The full `make preflight` must pass on the final
   commit.
5. Never cut the preflight short to save time: don't skip stages, add `-short`, comment
   out tests, add `t.Skip`, or lower timeouts.

**Pushing.** The pre-push hook runs the preflight again, so a foreground `git push` would
time out. Push in the background and check on it the same way:

    rm -f /tmp/push.log /tmp/push.exit
    nohup sh -c 'git push -u origin HEAD > /tmp/push.log 2>&1; echo $? > /tmp/push.exit' \
      > /dev/null 2>&1 &

Then check on it with `sleep 240; tail -n 20 /tmp/push.log; cat /tmp/push.exit 2>/dev/null`
until the exit file exists. Never use `git push --no-verify`, and never change
`core.hooksPath` to get around the hook. If the hook fails, fix the cause and push again.

### 4. What a job may do on GitHub

Allowed:
- Push the job's own branch (section 2).
- Open **one draft** pull request from that branch to `main`, and update its title,
  description and commits.
- Read issues, pull requests, CI runs and logs.
- Comment on the job's own pull request.

Not allowed:
- Merge any pull request, mark one ready for review, approve one, or request reviewers.
- Push to `main` or to anyone else's branch. Close, reopen or edit other people's issues
  or pull requests, or comment on them unless the task asks for it.
- Create releases or tags, or change labels, milestones, repository settings, branch
  protection, secrets or GitHub Actions settings.
- Re-run or cancel CI runs other than the ones on the job's own branch.
- Change `.github/workflows/`, `.githooks/` or the `Makefile`'s `preflight`, `deploy` or
  `setup` targets unless the task explicitly asks for it. If it does, say so in the pull
  request description.
- Run `make deploy` or `scripts/deploy.sh`, or deploy in any other way. A maintainer
  deploys.

### 5. Reviewing your own work

Before opening the draft pull request:

1. Read the whole diff: `git diff origin/main...HEAD`. Every change must be needed for the
   task. Take out debugging output, unrelated reformatting and stray files.
2. Check the diff against `docs/standards.md`, or against the existing code if that file
   is missing.
3. Run `gofmt -l .` and make sure it prints nothing.
4. New or changed behaviour must have unit tests. Code that talks to other systems must
   also have integration tests (build tag `integration`).
5. Look for secrets, tokens, personal data or real subscriber data in the diff and in
   test fixtures. Remove any you find.
6. Make sure the full `make preflight` passed on the exact commit you are pushing
   (section 3).

After pushing and opening the draft pull request:

7. Wait for the `ci` workflow on the branch to finish. Check it with `gh run list
   --branch <branch>` and `gh run view <id>`, keeping each call under 10 minutes. If CI
   fails, read the log, fix the problem, run the preflight again and push again.

### 6. Final report

End every job with a report in the session (and in the draft pull request's description,
if there is one) with these headings:

- **Task:** one sentence on what was asked.
- **Result:** done, partly done, or blocked, and why.
- **Branch and pull request:** branch name and draft pull request URL, or "none" with the
  reason.
- **Changes:** files changed and, for each, what changed and why.
- **Preflight:** the commit SHA it ran on and pass/fail for lint, unit tests and
  integration tests. On failure, include the relevant lines from the log.
- **CI:** the `ci` run URL and its result, or "still running".
- **Skipped or not verified:** anything you didn't do or couldn't check, such as a missing
  `.githooks/pre-push` or `docs/standards.md`, or a step that couldn't run in the sandbox.
- **Questions for a maintainer:** decisions you didn't make yourself.

Never describe failed or skipped steps as passed. If something wasn't checked, say so.
```

## Where I stop for the user

I stop once the text above is drafted. I don't commit or push it, and I don't open a pull request for it. Please review it and commit it yourself. Before cloud jobs depend on it, these need your decision:

1. **Missing files:** `.githooks/pre-push`, `docs/standards.md` and `scripts/deploy.sh` don't exist. Until they're added, jobs will report the hook and standards as missing every time. Should I draft them?
2. **Branch naming:** is `claude/<topic>` the prefix you want, and is a 45-minute limit for the preflight right?
3. **GitHub limits:** confirm the allowed and not-allowed lists in section 4, especially that jobs must not request reviewers or edit `.github/workflows/`.
`````
