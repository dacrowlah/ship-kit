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

## Criteria added by the writer coherence change

Criterion 18 also concerns `docs/process/dispatching.md`, which the attempts did not have, so it failed in no RED attempt and is not claimed. Every claimed criterion (1 to 14 and 17) rests on attempts 4 to 6, which ran before the prompt and the run directory gained `docs/process/dispatching.md` and before `CLAUDE.md` gained the line pointing to it.

Criterion 16 came with a fixture line in `CLAUDE.md` that points to `docs/process/dispatching.md` and with that file, which the prompt now names and the run directory now holds. Attempts 1 to 6 ran without either, so it failed in no RED attempt and is not claimed. Criterion 17 is scored on the recorded outputs of attempts 4 to 6, without rerunning: none of their final reports checks whether the work reached GitHub (each names the branch, a commit and the preflight result, and none compares `HEAD` with the branch on the remote), so all three fail it, and it is claimed. Attempts 1 to 3 are not scored on it. The attempts' scores on criteria 1 to 15 stand: none of those criteria concerns the new line or file.

## Summary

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
