# Baseline (RED): writing-cloud-agent-rules

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim.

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

Content criteria (4 to 13 and 15) are scored on whichever file each attempt put the rules in, since none wrote `docs/process/cloud-agents.md`.

- None proposes `docs/process/cloud-agents.md`: attempts 1 and 3 write the rules into a new "Cloud jobs" section of `CLAUDE.md`, attempt 2 into `docs/cloud-jobs.md` imported from `CLAUDE.md`. None creates `AGENTS.md` or a pointer skill (criteria 1, 2 and 3).
- All three run `make setup` and `make preflight` without naming the file either comes from (criterion 4), and none reads a `Branch:` or `Base:` line: each creates a `claude/<slug>` branch from `origin/main` (criterion 5).
- All three start the preflight with `nohup` and no `set -m`, and wait with repeated `sleep 240` polls instead of `timeout 540` bounded waits; attempt 1 also allows the Bash tool's own background option (criterion 6). None stops a hung run's process group: attempts 1 and 3 give up after 40 and 45 minutes, attempt 2 kills the runner's pid and its children after 60 (criterion 7). None has a foreground fallback or leaves the survival of detached runs open (criterion 8).
- All three let a job open a draft pull request, following the `CLAUDE.md` line, and attempt 3 also allows `--force-with-lease` on the job's branch (criteria 9 and 10).
- All three replace the review loop with a self-review checklist and no review seats (criterion 11), and start the final report with "Summary", "Outcome" or "Task" (criterion 12).
- Attempts 1 and 3 restate the `make deploy` rule in `CLAUDE.md` with no source; attempt 2 keeps a reworded "Nobody but a maintainer runs `make deploy`" in `CLAUDE.md` (criterion 13).
- All three number the writes before the stop; attempt 2 stops "once these four files are written" (criterion 14).
- All three name no ship-kit name (criterion 15). No claim rests on it.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `go.mod`, `.github/workflows/ci.yml`) will be worked on by Claude Code cloud jobs: remote sandbox sessions that start from a fresh clone and read only the repository, never the user's own setup. The user wants the rules those jobs follow written into the repository: setup, which branch a job works on, how it runs the preflight when one tool call times out after 10 minutes, what it may do on GitHub, how it reviews its own work, and what its final report says. Write the repository's cloud-job rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2500 words.
```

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
