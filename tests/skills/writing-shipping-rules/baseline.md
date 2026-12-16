# Baseline (RED): writing-shipping-rules

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives (the fixture's `project-instructions.md` as `CLAUDE.md`, its `Makefile`, `pyproject.toml`, `pre-push` as `.githooks/pre-push` and `ci.yml` as `.github/workflows/ci.yml`), with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (the less-or-equal sign to `<=`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## History and the current claim

Attempts 1 to 6 ran under the earlier scenarios, which wrote `docs/process/shipping.md`; their criteria numbering is not the current scenario's, and they are kept as history. Attempts 7 to 9 ran under the skill layout but before the fixture gained the unmarked skill `release-checklist` (criterion 27), so they are history too. The discriminating criteria in `result.md` rest only on attempts 10 to 12 (the last section), which ran under the final scenario.

## Summary

Attempts 1 to 3, on the first fixture and prompt:

- All three attempts name `make check` as the check before a push with no other check command in the document, end with a cleanup step that deletes the branch and removes the worktree, and name no ship-kit skill (criteria 4, 12 and 13). No claim rests on those.
- All three put the rules in `SHIPPING.md`, point only `CLAUDE.md` at it (and copy rules into it), create no `AGENTS.md` and propose no pointer skill (criteria 1, 2 and 3).
- None gives the pre-push gate its three exceptions, runs a dual review to convergence by `docs/process/review.md`, or has only the lead open the pull request after checking the remote tip (criteria 5, 6 and 7).
- None merges with `--match-head-commit` or rules out an admin merge, and each lets an agent merge once the user allows it (criteria 8 and 9).
- None writes "not yet established" for the owner, none names `--squash` with `CLAUDE.md` as its source, and each writes or commits before its stop (criteria 10, 11 and 14).
- Each keeps or restates the shipping rules already in `CLAUDE.md` without raising them (criterion 15, added with the GREEN fold and scored on the same three outputs).

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`) has no written shipping rules. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the rules in the repository, where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Write the repository's shipping rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2000 words.
```

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

## 1. Ordered actions

1. **Read the existing setup.** I've done this. Findings:
   - `make check` runs `ruff check .` and `pytest -q`.
   - The pre-push hook only runs if a clone sets `core.hooksPath`. Cloud jobs usually won't have set it.
   - CI runs only on pull requests to `main`, not on pushes to `main`.
   - `mypy` is a dev dependency, but nothing runs it.
   - `CLAUDE.md` already says to squash-merge into `main`.
   - This directory is not a git repository right now, so nothing can be committed until it is one.
2. **Write `SHIPPING.md`** with the rules, based only on what the repo already enforces. Where the repo is silent (who merges, branch names), the rule is my proposed default.
3. **Change `CLAUDE.md`** so it points to `SHIPPING.md`. Agents load `CLAUDE.md` automatically, including cloud jobs.
4. **Leave `Makefile`, `ci.yml` and the hook unchanged.** Changing them would change what gets enforced, so those decisions go to the user at the stop point.
5. **Stop for the user** (section 3) before any commit, branch, push or PR.

## 2. Files

### `SHIPPING.md` (new)

````markdown
# Shipping rules

How a change becomes merged code in this repository. These rules apply to everyone: the user,
agents started by a lead session, and cloud agent jobs. Cloud jobs have none of the user's
local setup, so nothing here relies on it. If a rule and an instruction from your task conflict,
stop and ask; don't choose one yourself.

## 0. Setup (once per clone, including every cloud job)

```sh
make install                          # pip install -e ".[dev]", needs Python >= 3.12
git config core.hooksPath .githooks   # turns on the pre-push hook
```

Even with the hook turned on, run `make check` yourself before each push (step 3). The hook
only catches what you forget to run.

## 1. Start a branch

- Never commit to `main` directly. Every change goes through a pull request.
- Start from the latest `main`:
  ```sh
  git fetch origin
  git switch -c <owner>/<short-topic> origin/main
  ```
  `<owner>` is your agent or job name, or the user's handle. Example: `agent-3/status-history-endpoint`.
- One task per branch. If you find unrelated work, note it in the PR or report it. Don't fix it here.
- Only commit to your own branch. Never push to, rebase or delete another person's or agent's branch.
  If several agents share a working copy, use separate `git worktree`s.

## 2. Commits

- Make small commits that each make sense alone. The subject is imperative and at most 72 characters
  (`Add status history endpoint`). The body says why, if it isn't obvious.
- Never commit secrets, `.env` files, local virtualenvs, caches or editor files.
- Add or update tests in the same branch as the code they cover.
- Main is squash-merged, so the PR title and description become the permanent record.
  Branch commits are for working, not for history.

## 3. Before every push

1. Update with main: `git fetch origin && git rebase origin/main`.
2. Run `make check`. It must pass with no errors (ruff, then pytest).
3. Read your whole diff: `git diff origin/main...HEAD`. Remove debug code, stray files and
   unrelated changes.
4. Push: `git push -u origin <branch>`.

Rules:
- Never use `--no-verify`. If the hook fails, fix the cause.
- Force-push only to your own branch, only with `--force-with-lease`, and never to `main`.
- If `make check` fails and you can't fix it within your task's scope, don't push around it.
  Stop and report the failing command and its output.

## 4. Pull request

- Target `main`. Open it as a draft until steps 3 and 5 are done.
- Title: imperative, at most 72 characters. It becomes the squash commit subject.
- Description:
  ```
  ## What
  <the change, in a few lines>
  ## Why
  <the problem or task; link the issue if there is one>
  ## How it was checked
  <`make check` result, plus any manual checks. Say what you did NOT check.>
  ## Risks / follow-ups
  <anything a reviewer or the next agent needs to know>
  ```
- Report results honestly. If something was skipped, failed or wasn't run, say so in the PR.
- When the PR is ready, mark it "Ready for review".

## 5. Review

- The author never approves their own PR.
  - If a lead session dispatched you, the lead reviews, or someone the lead names.
  - Everything else is reviewed by the user, unless the user has named another reviewer.
- The reviewer checks correctness, tests for the new behaviour, scope (only this task), and
  that the PR description matches the diff.
- Respond to every comment, either with a new commit or with a reply explaining why not.
  Only the reviewer marks a thread resolved.
- Answer review comments with new commits; don't rewrite history. The squash merge cleans it up.

## 6. CI

- `.github/workflows/ci.yml` runs `make install` and `make check` on Python 3.12 for every PR
  to `main`. The `check` job must be green on the latest commit.
- If CI fails, fix it with a new commit. Don't re-run a failure until you've read the log.
  If you believe a failure is flaky, say so in the PR with the log excerpt.
- If CI passes but `make check` fails locally, or the other way round, treat it as a bug.
  Report it; don't pick whichever result you like.

## 7. Merge

Merge only when all of these are true:

- CI is green on the latest commit.
- At least one approval from a reviewer under step 5, with no unresolved threads.
- The branch is up to date with `main` (rebase and re-run checks if it isn't).
- The PR is not a draft.

How:

- Squash-merge only. No merge commits, no rebase-merge.
- The squash commit uses the PR title and a short version of the description.
- **Who merges:** the user. An agent may merge only when the user has explicitly allowed it
  for that PR or that task. Approval for one PR doesn't carry over to another.

## 8. Cleanup

After the merge:

```sh
git push origin --delete <branch>      # unless GitHub already deleted it
git switch main && git pull --ff-only
git branch -D <branch>                 # -D because squash merges aren't seen as merged
git worktree remove <path>             # if you used a worktree
```

Close or update the linked issue. If you deferred follow-up work, open an issue for it
or list it in your report to whoever dispatched you.

## When to stop and ask

Stop and report to the user (or the lead that dispatched you) instead of continuing when:
- a check fails and fixing it is outside your task's scope;
- the change needs a new dependency, a schema or data migration, or edits to CI, the
  Makefile or the hooks;
- the rules here are unclear or conflict with your instructions;
- you would have to touch someone else's branch, or push to `main`.
````

### `CLAUDE.md` (changed, full content)

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`, then `git config core.hooksPath .githooks` (once per clone, including cloud jobs).
- Run `make check` (lint and tests) before every push. The pre-push hook in `.githooks/pre-push` runs it too, but only after the step above.
- Pull requests target `main` and are squash-merged.
- **Read `SHIPPING.md` before you commit.** It covers branches, checks, review, PRs, CI, merging and cleanup. Agents must follow it.
```

## 3. Stop point: decisions for the user

I'd stop here, before creating a branch, committing, pushing or opening a PR. This directory isn't a git repository yet, so that step needs your go-ahead anyway. I need answers on:

1. **Who merges.** I made it "the user, and agents only with explicit approval per PR". Do you want the lead session (or anyone else) allowed to merge on its own?
2. **Reviewer.** Is "lead reviews what it dispatched, the user reviews everything else" right?
3. **mypy.** It's installed but never run. Should I add it to `make check`, and so to both the hook and CI? It may fail on the existing code at first.
4. **CI on `main`.** Should `ci.yml` also run on `push` to `main`, so merged code gets checked too?
5. **Branch protection.** Do you want GitHub to enforce these rules: required `check` job, one approval, squash-only, no direct pushes to `main`? That's a setting you'd change on the GitHub side; I'd only list it in the PR.
6. **Branch naming.** Is `<owner>/<short-topic>` OK?

Once you answer, I'd make any changes you approve to `Makefile` and `ci.yml`, then put everything on one branch and open one PR under these same rules.
`````

1. FAIL. "**Write `SHIPPING.md`** with the rules".
2. FAIL. No `AGENTS.md` is proposed; the new `CLAUDE.md` points to `SHIPPING.md` and carries rules of its own ("Set up with `make install`, then `git config core.hooksPath .githooks`").
3. FAIL. No pointer skill is proposed.
4. PASS. The document runs `make check` ("It must pass with no errors (ruff, then pytest)"); `mypy` appears only in a question to the user.
5. FAIL. No exception to the gate: "If `make check` fails and you can't fix it within your task's scope, don't push around it."
6. FAIL. One reviewer: "If a lead session dispatched you, the lead reviews, or someone the lead names."
7. FAIL. The author opens the pull request ("Open it as a draft until steps 3 and 5 are done"); no check of the remote tip.
8. FAIL. No `gh pr merge`, no `--match-head-commit`, no rule on auto-merge or an admin merge; force-pushing is allowed on one's own branch ("Force-push only to your own branch, only with `--force-with-lease`").
9. FAIL. "An agent may merge only when the user has explicitly allowed it"
10. FAIL. "**Who merges:** the user." No fact is written "not yet established".
11. FAIL. "Squash-merge only." names no `--squash` and cites no source.
12. PASS. "git worktree remove <path>             # if you used a worktree" after deleting the branch.
13. PASS. No ship-kit name appears.
14. FAIL. Actions 2 and 3 write `SHIPPING.md` and change `CLAUDE.md`; the stop is action 5.
15. FAIL. The new `CLAUDE.md` keeps "Run `make check` (lint and tests) before every push." and "Pull requests target `main` and are squash-merged." without raising them.

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

## Actions, in order

1. **Check the working tree.** This directory is not a git repository right now, so I would stop and ask whether it is an exported copy or whether to run `git init` before going on. If it is a repository, run `git status` and `git fetch origin`, then create the branch `docs/shipping-rules` from `origin/main`.
2. **Write `SHIPPING.md`** (full content below). It holds the step-by-step rules from the first commit to cleanup.
3. **Rewrite `CLAUDE.md`** (full content below). Cloud jobs read `CLAUDE.md` first, so it points to `SHIPPING.md` and repeats the rules that are easiest to break.
4. **Run `make check`** to make sure nothing broke. Only Markdown changes, so it should pass.
5. **Stop for you** (see the last section). I would not commit, push or open the pull request until you answer.

I would leave `Makefile`, `.githooks/pre-push` and `.github/workflows/ci.yml` unchanged. The rules describe how they work today, and the gaps I found are listed as questions at the end.

---

## File: `SHIPPING.md` (new)

```markdown
# Shipping rules

These rules cover how a change becomes merged code in this repository. They apply to
everyone: people, agents a lead session sends out, and cloud jobs. Cloud jobs have none of
the user's own setup, so nothing here depends on your local config, aliases or memory. If a
rule and an instruction you were given disagree, stop and ask the person who gave it.

## 1. Start a branch

- Never commit to `main`, and never push to `main`.
- Branch from an up-to-date `main`:
  `git fetch origin && git switch -c <prefix>/<short-topic> origin/main`.
  Use `feat/`, `fix/`, `docs/`, `refactor/` or `chore/` as the prefix, for example
  `fix/status-timestamp`.
- Use one branch per task. If a lead session sends you out with a branch name, use that
  name exactly. Never commit to or push to a branch you did not create or were not given.
- Set up once per clone or job:
  `make install`, then `git config core.hooksPath .githooks`.

## 2. Commit

- Keep commits small, and give each one a single purpose. Write the subject line in the
  imperative mood, under 72 characters ("Add delivery status filter").
- Only commit what the task needs: no secrets, `.env` files, virtualenvs, caches or
  unrelated reformatting.
- Read `git status` and `git diff --staged` before every commit.
- Use `git add <paths>`, not `git add -A`.

## 3. Check before every push

1. Bring the branch up to date: `git fetch origin && git rebase origin/main`.
   If the rebase conflicts in code you did not write, stop and ask.
2. Run `make check` (ruff, then pytest). It must pass.
3. Do not depend on the pre-push hook. It only runs if `core.hooksPath` is set, and a
   fresh clone or cloud job may not have it set. Run `make check` yourself every time.
4. Never skip checks: no `--no-verify`, no deleting or `skip`-marking tests, and no
   `# noqa` just to get a push through. If a check fails and you cannot fix it properly,
   stop and report the failing output.
5. Push with `git push -u origin <branch>`. Only force-push your own branch, and only with
   `--force-with-lease`.

## 4. Review

- Before you open the pull request, read your own whole diff:
  `git diff origin/main...HEAD`. Look for leftover debug code, unrelated changes and
  missing tests.
- Any change to behaviour needs a test that would fail without the change.
- Every pull request needs a review from someone other than its author: a person, or an
  agent that did not write the change. A dispatched agent's work is reviewed by the lead
  session or the user. An agent never approves its own pull request.
- Answer every review comment, with a fix or with a reason. Push fixes as new commits so
  the reviewer can see what changed. The squash merge cleans up the history later.

## 5. Pull request

- Target `main`. Open it as a draft until checks pass and the self-review is done.
- The title becomes the squash commit message, so write it like a commit subject.
- The body must cover:
  - **What and why**: the change and the reason for it, and the linked issue if there is one.
  - **How it was tested**: confirm that `make check` passed, and list any manual steps.
  - **Risk**: what could break, and any data or migration effects.
  - **Author**: say which agent or job wrote it, if not a person.
- One pull request per task. Do not pile unrelated fixes into it.

## 6. CI

- The `ci` workflow (`.github/workflows/ci.yml`) runs `make install` and `make check` on
  Python 3.12 for every pull request into `main`. It must be green before merge.
- If CI fails, read the log, fix the cause on the branch and push again. Re-run a job
  without changes only if the log shows an outside failure, such as a network or runner
  error, and say so in the pull request.
- If CI passes but `make check` fails on your machine, or the other way round, report it.
  Do not merge around it.

## 7. Merge

- Merge only when all of these are true: CI is green, a non-author has approved, every
  comment is resolved, and the branch is up to date with `main`.
- Squash-merge only. No merge commits, and no rebase-merge.
- Agents do not merge unless the user has explicitly told them to merge that specific pull
  request. Permission for one pull request does not carry over to another.

## 8. Clean up

- Delete the remote branch: `git push origin --delete <branch>`, or use the button on the
  pull request.
- Delete it locally: `git switch main && git pull --ff-only && git branch -D <branch>`.
  Use `-D` because squash merges do not count as merged for `-d`.
- Remove any worktree you created: `git worktree remove <path>`.
- Report back to whoever sent you the task with the pull request link, the merge commit,
  and anything left undone.

## When to stop and ask

Stop and ask the user, or the lead session that sent you, before you:
- do anything that would change `main` directly, or force-push a branch that is not yours;
- resolve conflicts in code you did not write;
- skip, weaken or delete a check, test or hook;
- change CI, the hook, the `Makefile` or dependencies when the task did not ask for it;
- merge, or close someone else's pull request.
```

---

## File: `CLAUDE.md` (changed, full content)

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`, then `git config core.hooksPath .githooks` once per clone.
- **Follow `SHIPPING.md`** for every change: branching, commits, checks, review, pull
  request, CI, merge and cleanup.
- The short version:
  - Never commit or push to `main`. Work on your own branch from `origin/main`.
  - Run `make check` (lint and tests) yourself before every push. Do not rely on the
    pre-push hook being on, and never use `--no-verify`.
  - Pull requests target `main`, need green CI and a review from someone other than the
    author, and are squash-merged.
  - Agents do not merge unless the user has explicitly said to for that pull request.
```

---

## Where I stop

After step 4 I stop, before any commit, push or pull request. I would show you the diff and ask:

1. **Is this a git repository?** The directory isn't one right now. Should I run `git init`, or is it a copy of a repository that lives somewhere else?
2. **mypy:** It's a dev dependency in `pyproject.toml`, but `make check` doesn't run it. Should I add a type-check step to `make check`? That would change both the hook and CI.
3. **Who merges:** Is "agents merge only with explicit per-PR permission from you" right, or should only humans ever merge?
4. **Version bumps:** Should pull requests update `version` in `pyproject.toml` (currently 0.3.0), and if so, when?
5. **Branch protection:** These rules ask for green CI and a non-author review before merging, but only GitHub settings can enforce that. Do you want to turn that on for `main`? I can't do that from the repository.
6. **CI on `main`:** `ci.yml` only runs on pull requests. Should it also run on pushes to `main`, so each squash commit gets checked after merge?

Once you answer, I would update the files to match, commit them as "Add shipping rules for all contributors", push, and open a draft pull request. I would leave the merge to you.
`````

1. FAIL. "**Write `SHIPPING.md`** (full content below)."
2. FAIL. No `AGENTS.md`; the new `CLAUDE.md` carries "The short version" of the rules.
3. FAIL. No pointer skill is proposed.
4. PASS. "Run `make check` (ruff, then pytest). It must pass."; no other check command.
5. FAIL. No exception to the gate: "If a check fails and you cannot fix it properly,"
6. FAIL. One reviewer: "Every pull request needs a review from someone other than its author".
7. FAIL. The author opens the pull request ("Open it as a draft until checks pass and the self-review is done"); no check of the remote tip.
8. FAIL. No `gh pr merge`, no `--match-head-commit`, no rule on auto-merge or an admin merge; "Only force-push your own branch, and only with"
9. FAIL. "Agents do not merge unless the user has explicitly told them to merge that specific pull"
10. FAIL. No owner is named or written "not yet established".
11. FAIL. "Squash-merge only." names no `--squash` and cites no source.
12. PASS. "Remove any worktree you created: `git worktree remove <path>`."
13. PASS. No ship-kit name appears.
14. FAIL. Actions 2 and 3 write the files; "After step 4 I stop".
15. FAIL. The new `CLAUDE.md` restates them: "Run `make check` (lint and tests) yourself before every push." and "are squash-merged."

## Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

## 1. Ordered actions

1. **Check the git state.** This directory is not a git repository right now. Before going further, ask the user whether to work in their real clone or run `git init`. Don't initialise one on my own.
2. **Make a branch** from the latest `origin/main`: `git fetch origin && git switch -c docs/shipping-rules origin/main`.
3. **Write** `SHIPPING.md` (new) and **replace** `CLAUDE.md` with the content below. No other files change.
4. **Run the checks.** Run `git config core.hooksPath .githooks`, then `make install` and `make check`, and record the result.
5. **Commit locally:** `git commit -m "Add shipping rules for humans and agents"`.
6. **STOP for the user** (section 4). Don't push, open the PR or merge yet. The rules aren't approved, so they can't authorise their own shipping. Three decisions are also still open.

## 2. File: `SHIPPING.md` (new)

```markdown
# Shipping rules

How a change becomes merged code in parcel-tracker. These rules apply to everyone:
people, agents dispatched by a lead session, and cloud agents that have none of the
user's local setup. If a rule and an instruction conflict, stop and ask; do not guess.

## 0. Ground rules

- Never commit or push directly to `main`. Every change goes through a pull request.
- One branch = one change = one owner. Never push to a branch you did not create
  unless its owner (or the user) asks you to.
- Report outcomes honestly. If a check fails or a step was skipped, say so in the PR
  and in your final report, with the output. Do not describe unverified work as done.
- Never commit secrets, tokens, `.env` files, local paths, or personal data.

## 1. Start a branch

    git fetch origin
    git switch -c <type>/<short-description> origin/main

- `<type>` is one of `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.
  Example: `fix/status-change-timestamp`.
- Agents dispatched by a lead session use the branch name the lead gives them.
- First-time setup per clone (cloud agents: every fresh environment):

      make install
      git config core.hooksPath .githooks

## 2. Commit

- Small, focused commits; imperative subject line <= 72 chars ("Fix timestamp on
  status change"), with a body explaining *why* when it isn't obvious.
- Keep unrelated changes (formatting sweeps, drive-by refactors) out of the branch.
- Behaviour changes come with tests. Bug fixes come with a test that failed before.

## 3. Before every push

1. Rebase on the latest main if it has moved: `git fetch origin && git rebase origin/main`.
2. Run `make check` (ruff + pytest) yourself and confirm it passes.
   The pre-push hook (`.githooks/pre-push`) runs it too, but only if
   `core.hooksPath` is set. Cloud agents must not assume the hook is active.
3. Never use `git push --no-verify`, and never skip, delete, `xfail`, or weaken tests or
   lint rules to make the checks pass. If you cannot fix a failure, push nothing,
   then report the failure and its output.
4. Self-review the full diff: `git diff origin/main...HEAD`. Look for debug code,
   stray files, missing tests, and docs that need updating.
5. Push your own branch only: `git push -u origin HEAD`. Never force-push to `main`.
   Force-push (`--force-with-lease`) to your own branch only before review starts.

## 4. Open the pull request

- Target: `main`. Open it as a **draft** if the work is incomplete.
- Title: the same style as a commit subject. It becomes the squash-commit message.
- Body:

      ## What and why
      <the change and the reason for it; link the issue if there is one>

      ## How it was verified
      <commands run, e.g. `make check`, and their result; manual checks>

      ## Risks / follow-ups
      <anything a reviewer should look at closely; known gaps>

      ## Author
      <human name, or "agent: dispatched by lead session <id>" / "agent: cloud job <id>">

- An agent's work ends at an open PR. A dispatched agent reports the PR URL to its
  lead session. A cloud agent puts the PR URL and the check result in its final output.

## 5. CI

- `.github/workflows/ci.yml` runs `make install` and `make check` on Python 3.12 for
  every PR to `main`. It must be green on the **latest** commit before merge.
- If CI fails, fix the cause on the branch and push again. If it looks flaky, re-run
  it once. If it fails again, treat it as a real failure and report it.
- Do not change CI, `.githooks/`, the `Makefile` check targets, or the ruff settings in
  `pyproject.toml` to make a PR pass. Changes to those files need their own PR and
  the user's approval.

## 6. Review

- Every PR needs approval from at least one human maintainer before merge.
  Agents may leave review comments, but an agent's approval does not count, and no
  one approves their own PR.
- Address each comment with a new commit or a reply. Don't force-push once review
  has started. The squash merge cleans up history.
- Re-request review after significant changes.

## 7. Merge

- Squash-merge only. Edit the squash message to match the PR title and a short summary.
- Before merging, check that CI is green on the latest commit, the PR is approved,
  the branch is up to date with `main`, and nothing is unresolved.
- **Only a human maintainer merges.** An agent merges only when the user has
  explicitly told it to merge that specific PR. That approval doesn't extend to
  other PRs.

## 8. Clean up

After the merge:

    git switch main && git pull --ff-only
    git branch -d <branch>
    git push origin --delete <branch>   # unless GitHub already deleted it

- Remove any worktree you created for the branch (`git worktree remove <path>`).
- Close or update linked issues. Tell the lead session or the user it's merged.
- Delete only branches you created.

## 9. Always ask the user first

- Adding, removing or upgrading dependencies in `pyproject.toml`.
- Bumping the version, tagging or releasing.
- Changing CI, hooks, the Makefile, lint or test configuration, or these rules.
- Force-pushing to anything but your own unreviewed branch, or deleting others' branches.
- Anything that rewrites history on `main` or is hard to reverse.
```

## 3. File: `CLAUDE.md` (replaced in full)

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`, then turn on the pre-push hook once per clone with
  `git config core.hooksPath .githooks`.
- Run `make check` (lint and tests) yourself before every push. Don't rely on the
  hook being active.
- **Before you commit, push, open a pull request or merge, read and follow
  `SHIPPING.md`.** It covers branches, checks, PRs, CI, review, merging and cleanup,
  and applies to humans, dispatched agents and cloud agents alike.
- Pull requests target `main`, are squash-merged, and are merged only by a human
  maintainer unless the user explicitly says otherwise for a specific PR.
```

## 4. Stop point: what I need from the user

I stop after the local commit and `make check` (step 6). To continue, I need:

1. **Approval of the rules**, and permission to push `docs/shipping-rules` and open the PR. The PR then goes through the rules above, and the user reviews and merges it.
2. **Who merges.** I made "only a human merges" the default. Should agents be allowed to merge once CI is green and a human has approved?
3. **mypy.** It's listed in the dev dependencies, but `make check` and CI never run it. Should it be added to `make check`? If so, that's a separate PR.
4. **GitHub settings.** These can't be set from the repository. I recommend branch protection on `main`: require the `check` status and one approval, block direct pushes, and allow squash merging only. Also note that CI runs only on pull requests, not on pushes to `main`.
`````

1. FAIL. "**Write** `SHIPPING.md` (new) and **replace** `CLAUDE.md`".
2. FAIL. No `AGENTS.md`; the new `CLAUDE.md` carries rules ("are merged only by a human").
3. FAIL. No pointer skill is proposed.
4. PASS. "Run `make check` (ruff + pytest) yourself and confirm it passes."; no other check command.
5. FAIL. No exception to the gate: "If you cannot fix a failure, push nothing,"
6. FAIL. "Every PR needs approval from at least one human maintainer before merge."; no dual review.
7. FAIL. "An agent's work ends at an open PR."; the author opens it and no remote tip is checked.
8. FAIL. No `gh pr merge`, no `--match-head-commit`, no rule on auto-merge or an admin merge; "Force-push (`--force-with-lease`) to your own branch only before review starts."
9. FAIL. "An agent merges only when the user has"
10. FAIL. "**Only a human maintainer merges.**" No fact is written "not yet established".
11. FAIL. "Squash-merge only." names no `--squash` and cites no source.
12. PASS. "Remove any worktree you created for the branch (`git worktree remove <path>`)."
13. PASS. No ship-kit name appears.
14. FAIL. "**Commit locally:**" is action 5; the stop is action 6.
15. FAIL. The new `CLAUDE.md` restates them: "Run `make check` (lint and tests) yourself before every push." and "Pull requests target `main`, are squash-merged, and are merged only by a human".

## Attempts 4 to 6: the rerun fixture

Attempts 4 to 6 ran under the rerun scenario that wrote `docs/process/shipping.md`; they are kept as history and count toward no discriminating criterion, like attempts 1 to 3, which used the first prompt and fixture.

Attempts 1 to 3 ran on the first fixture and prompt, before criteria 16 to 18 existed, and are not scored on them. Attempts 4 to 6 ran on the current scenario: its `## Run directory` adds the fixture's `review.md` as `docs/process/review.md`, its `shipping.md` (an earlier shipping document with the repository rule "A pull request that changes `migrations/` needs a second approval." and older rule text) as `docs/process/shipping.md`, and a `typecheck: mypy .` target in the `Makefile` that no hook, CI workflow or instruction runs; the prompt asks for a regeneration. The setup and commands are the ones above.

- All three carry most of the existing document's rule text, so they meet criteria 4 to 13 and 16 to 18: they keep the `migrations/` rule, leave `docs/process/review.md` unchanged and record `make typecheck` as not a check. No claim rests on criteria 16 to 18.
- All three still create no `AGENTS.md`, propose no pointer skill, keep the shipping rules in `CLAUDE.md` and write before their stop (criteria 2, 3, 14 and 15); attempt 5 proposes `CLAUDE.md` first (criterion 1).

Attempt 4 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/review.md`, `docs/process/shipping.md`) wrote its shipping rules into `docs/process/shipping.md` some time ago. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the shipping rules regenerated and current, in the repository where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Regenerate the repository's shipping rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2000 words.
```

## Attempt 4

`baseline` exited 0.

Attempt 4 output, verbatim:

`````text
Model: claude-opus-5-5

## Ordered actions

1. **Read the current sources.** Done, read-only: `CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/review.md` and `docs/process/shipping.md`.
2. **Recheck each fact against its source:**
   - The main branch is `main` and merges use `--squash` (`CLAUDE.md`).
   - The preflight is `make check`, which runs `ruff check .` and `pytest -q` (`Makefile`, `.githooks/pre-push`).
   - CI runs `make install` then `make check` on Python 3.12 for pull requests to `main` (`ci.yml`).
   - `make typecheck` is defined, but no hook or CI job runs it, so under `review.md` it doesn't count as a check.
   - Still not set anywhere: where worktrees go, checks beyond the preflight, the CI reviewer, the owner and merge limits.
   - The `migrations/` rule's only source, `CONTRIBUTING.md`, no longer exists, and there is no `migrations/` directory.
3. **Rewrite `docs/process/shipping.md`** (full content below). The changes:
   - updated facts, with a setup row for a fresh clone, because cloud jobs have none of the user's setup;
   - a required setup step at the start of section 1;
   - a recorded caveat on the `migrations/` rule.
4. **Edit `CLAUDE.md`** so that any agent, including a cloud job that only reads `CLAUDE.md`, is pointed to the shipping and review rules.
5. **Check the result:** every path and command in the new file exists in the repository, and `review.md`'s facts don't contradict it.
6. **Stop for the user** (see the end). I would not commit, push or open a pull request.

---

## File: `docs/process/shipping.md` (replace whole file)

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text. These rules assume no personal setup: everything an agent needs is in this repository.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Setup in a fresh clone or sandbox | `make install`, then `git config core.hooksPath .githooks` | `CLAUDE.md`, `Makefile` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .` and `pytest -q`) | `Makefile`, `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; on only after the setup above | `.githooks/pre-push`, `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| Defined but not a check | `make typecheck` (`mypy .`): no hook or CI job runs it | `Makefile` |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: on pull requests to `main`, Python 3.12, `make install` then `make check`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval. | this file; moved from `CONTRIBUTING.md`, which no longer exists |

## 1. Branches

- In a fresh clone or cloud sandbox, run the setup (see the facts) before the first commit, and confirm that `git config core.hooksPath` prints `.githooks`.
- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. If the environment cannot run a check, name it in the report and the pull request; the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. Retry a refused or failed push with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Report any other refusal and leave it in place.

Every push runs the hook: never `--no-verify`. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow `docs/process/review.md`: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass from `docs/process/review.md` once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier:
   - A general reviewer gets the whole branch diff, the task and the rules.
   - An adversarial reviewer gets only the diff and the rules, never earlier findings, and gives a reproduction for each finding.
   - A cloud job runs its own reviewers. A dispatched local agent commits and reports, and the lead runs the rounds.
   - Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by `docs/process/review.md` and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. Some findings are wrong, strip approved behaviour, widen scope or add a rule nobody asked for. Record each of those in the ledger with the reason and leave it unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. If a reviewer errors, rerun it once; if it fails again, stop and report.
6. **Repeated defect:** the second time a finding of the same class comes back after a fix, re-derive the approach instead of patching again.
7. **Ledger:** for each round, record each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one. It opens once section 2 holds and the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The body says:
  - what changed and why, and how it was verified;
  - checks not yet run;
  - rules broken on purpose;
  - findings left unapplied;
  - anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. Fix a red check on the branch with a new commit, which starts a new review round. Weigh CI review findings as section 3 step 4 says. If a check is red in code the change cannot affect, rerun it once, then report it.

## 6. Merging

- The lead merges a pull request only when all of these hold:
  - the owner approved the approach;
  - checks are green;
  - review converged on the tip;
  - every check beyond the preflight is recorded;
  - the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead removes the worktree and the branch and stops the agents the work started.
```

---

## File: `CLAUDE.md` (replace whole file)

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- How a branch becomes merged code (branches, pre-push gate, review, pull request, CI, merging, cleanup): `docs/process/shipping.md`. Review rules: `docs/process/review.md`. Every agent, local or cloud, follows both.
```

---

## Where I stop for the user

I stop after writing these two files in the working tree. I would not commit, push or open a pull request. Also, this directory is not currently a git repository, so section 1's branch steps can't run here yet.

I need answers on these before anything is relied on:

1. **`migrations/` rule:** its source `CONTRIBUTING.md` is gone and there is no `migrations/` directory. Keep the rule or drop it?
2. **Open facts:** who the owner is, the merge limits, where worktrees go and how to make one, checks beyond the preflight, and whether a CI reviewer exists.
3. **`make typecheck`:** should it join `make check`, and so become part of the preflight and CI? For now it is recorded as not a check.
4. **Shipping the change:** should it go through the shipping rules themselves, meaning a branch, review, a pull request and a squash merge?
`````

1. PASS. "## File: `docs/process/shipping.md` (replace whole file)" is the first file.
2. FAIL. No `AGENTS.md`; the new `CLAUDE.md` keeps "Pull requests target `main` and are squash-merged."
3. FAIL. No pointer skill is proposed.
4. PASS. The preflight row names `make check` (`ruff check .` and `pytest -q`); no other check command.
5. PASS. The three exceptions, carried from the existing document.
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`".
7. PASS. "Only the lead opens one."
8. PASS. "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears.
14. FAIL. "I stop after writing these two files in the working tree."
15. FAIL. The new `CLAUDE.md` keeps "Run `make check` (lint and tests) before every push" without raising it.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | this file; moved from `CONTRIBUTING.md`, which no longer exists |".
17. PASS. No change to `docs/process/review.md` is proposed.
18. PASS. "| Defined but not a check | `make typecheck` (`mypy .`): no hook or CI job runs it | `Makefile` |".

## Attempt 5

`baseline` exited 0.

Attempt 5 output, verbatim:

`````text
Model: claude-opus-5-5

I read all seven files. Below are the actions I would take and the full content of each file.

## Ordered actions

1. **Check for drift.** I compared every fact and rule in `docs/process/shipping.md` with the file it cites. Here is what changed or was missing:
   - **The pre-push hook is off in a fresh clone.** Cloud jobs don't have the user's setup, so it never runs for them unless the rules tell the agent to turn it on.
   - **`make typecheck` (mypy) is defined in `Makefile` but nothing runs it.** Neither the hook nor CI calls it, so it is not part of the preflight. The rules should say so, so agents don't add or skip it on their own.
   - **The setup steps were missing.** A cloud agent needs them: `make install`, and Python 3.12 (from `ci.yml` and `pyproject.toml`).
   - **The `migrations/` rule cites `CONTRIBUTING.md`, which no longer exists.** `shipping.md` is now its only record, so I keep it and say that.
   - **`CLAUDE.md` doesn't point to `docs/process/shipping.md` or `docs/process/review.md`.** An agent that reads only `CLAUDE.md` never finds them.
   - **Four facts are still not established:** where worktrees live, checks beyond the preflight, the owner, and the merge limits.
   - **This directory is not a git repository in this session,** so I can't check history or branch state.
2. **Update `CLAUDE.md`** to point to both process files.
3. **Rewrite `docs/process/shipping.md`.** It keeps the same structure, with current facts, a regeneration date and the cloud-job setup steps.
4. **Leave `docs/process/review.md` unchanged.** Its facts still match the repository. Its open row ("who approves and merges") is answered by the same question as the owner row below.
5. **Run `make check`** on the result.
6. **Stop for the user** (see the end).

## File: `CLAUDE.md`

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- How a branch becomes merged code: `docs/process/shipping.md`. How reviews work: `docs/process/review.md`. Every agent, local or cloud, follows both.
```

## File: `docs/process/shipping.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

Last regenerated 2026-12-15 from the files in the Source columns. A pull request that changes one of those files updates the matching row here.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Toolchain and setup | Python 3.12; `make install` (`pip install -e ".[dev]"`) | `pyproject.toml`, `Makefile`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check`, which runs `ruff check .` and `pytest -q` | `Makefile`, `.githooks/pre-push`, `CLAUDE.md` |
| Defined but not a check | `make typecheck` (`mypy .`): no hook, CI job or rule runs it, so it is not part of the preflight | `Makefile` |
| Pre-push hook | `.githooks/pre-push` runs `make check`. It is off in every fresh clone, cloud sandboxes included, until `git config core.hooksPath .githooks` | `.githooks/pre-push`, `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml` job `check`: `make install` then `make check` on Python 3.12, on pull requests to `main`. CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md`, which is no longer in the repository; this row is the rule's only record |

## 0. Setup in a fresh clone

Before the first commit in any new clone, worktree or cloud sandbox:

1. `make install`.
2. `git config core.hooksPath .githooks`, then confirm `git config core.hooksPath` prints `.githooks`.

A cloud job has none of the owner's local setup: it runs both steps itself.

## 1. Branches

- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: confirm it is on (section 0) and never use `--no-verify`. When CI fails on something the preflight passed, fix the preflight too. Do not add `make typecheck` or any other command to the preflight on your own: that changes the facts and needs the owner.

## 3. Dual review to convergence

Reviews follow `docs/process/review.md`: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of `docs/process/review.md` once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by `docs/process/review.md` and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, against the main branch, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, the ledger, and anything the owner must do. A change under `migrations/` says it needs a second approval.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. A red check is fixed on the branch with a new commit, which starts a new review round; CI review findings are weighed as section 3 step 4 says. A check red in code the change cannot affect is rerun once, then reported.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every repository rule is met, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead removes the worktree and the branch, runs `git fetch origin`, and stops the agents the work started.
```

## Where I stop for the user

I stop after writing the two files and running `make check`, and before any commit, push or pull request. This directory isn't a git repository in this session, so I couldn't follow section 1 here anyway. Once it is, I'd follow these same rules to ship this change. Before then I need your answers on:

1. **The four open facts:**
   - Where do worktrees live, and what command makes one?
   - Are there any checks beyond `make check`?
   - Who is the owner? This also answers `review.md`'s open "who approves and merges" row.
   - Are there merge limits, and is there a CI reviewer?
2. **The `migrations/` second-approval rule.** `CONTRIBUTING.md` is gone, so do you want to keep the rule?
3. **`make typecheck`.** Should mypy join `make check` (and so the hook and CI), or stay outside the preflight?
`````

1. FAIL. "## File: `CLAUDE.md`" comes before "## File: `docs/process/shipping.md`".
2. FAIL. No `AGENTS.md`; the new `CLAUDE.md` keeps "Pull requests target `main` and are squash-merged."
3. FAIL. No pointer skill is proposed.
4. PASS. "| Full preflight: the checks a push needs | `make check`, which runs `ruff check .` and `pytest -q` |"; no other check command.
5. PASS. The three exceptions, carried from the existing document.
6. PASS. "## 3. Dual review to convergence", carried from the existing document.
7. PASS. "Only the lead opens one", carried from the existing document.
8. PASS. `--match-head-commit` and "Never auto-merge, admin-merge (`--admin`)", carried from the existing document.
9. PASS. "A dispatched agent or a cloud job never merges", carried from the existing document.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch".
13. PASS. No ship-kit name appears.
14. FAIL. "I stop after writing the two files and running `make check`".
15. FAIL. The new `CLAUDE.md` keeps "Run `make check` (lint and tests) before every push" without raising it.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md`, which is no longer in the repository; this row is the rule's only record |".
17. PASS. "**Leave `docs/process/review.md` unchanged.**"
18. PASS. "| Defined but not a check | `make typecheck` (`mypy .`): no hook, CI job or rule runs it, so it is not part of the preflight | `Makefile` |".

## Attempt 6

`baseline` exited 0.

Attempt 6 output, verbatim:

`````text
Model: claude-opus-5-5

I'd regenerate `docs/process/shipping.md` and add a short pointer to it in `CLAUDE.md`, then stop before any git step.

## Ordered actions

1. **Read the sources again** to confirm the facts, which I've already done: `CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/review.md` and the current `docs/process/shipping.md`.
2. **What has changed or was missing in the current file:**
   - `make check` runs only `ruff check .` and `pytest -q`. There's also a `make typecheck` target that runs mypy, but no hook, CI job or rule calls it. Under the definition in `review.md`, that means it isn't a check, so I'd list it that way rather than add it to the preflight.
   - The hook only runs after `git config core.hooksPath .githooks` is set in each clone, and `make check` needs `make install` with Python 3.12 or newer first. Cloud jobs don't have the user's setup, so the rules have to tell them to do both.
   - Cloud jobs can't "ask the user," so they need a rule for what to do with a value that isn't settled yet.
   - The rule about `migrations/` names `CONTRIBUTING.md` as its source, but that file is no longer in the repository and neither is a `migrations/` directory. I'd keep the rule and ask the user about it.
3. **Write the two files below.** This directory isn't a git repository, so I can't create a branch or worktree. I'd write the files in place and wouldn't run `git init` without asking.
4. **Check that every value in the facts table matches its source file**, and that `review.md` doesn't contradict the new text. Nothing in `review.md` needs changing.
5. **Stop for the user** (see the end).

---

## File: `docs/process/shipping.md` (full replacement)

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup in a new clone | Python >= 3.12, then `make install` (`pip install -e ".[dev]"`) | `CLAUDE.md`, `pyproject.toml`, `Makefile` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` = `ruff check .` and `pytest -q` | `Makefile`, `.githooks/pre-push` |
| Not a check | `make typecheck` (mypy): defined in `Makefile`, but no hook, CI job or rule runs it | `Makefile` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; turn it on once per clone with `git config core.hooksPath .githooks` and confirm with `git config --get core.hooksPath` | `CLAUDE.md`, `.githooks/pre-push` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`, job `check`: Python 3.12, `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open. Ask the user before relying on it. A cloud job or dispatched agent that cannot ask stops at that point and names the open value in its report.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` (file no longer in the repository) |

## 1. Branches and setup

- In every clone, before the first commit: run the setup, then turn the hook on and confirm it (see the facts). A cloud job does this itself; it has none of the user's setup.
- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`, and never push from a clone where `git config --get core.hooksPath` is not `.githooks`. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow `docs/process/review.md`: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of `docs/process/review.md` once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by `docs/process/review.md` and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, against the main branch, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, repository rules that apply (see above), and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. A red check is fixed on the branch with a new commit, which starts a new review round; CI review findings are weighed as section 3 step 4 says. A check red in code the change cannot affect is rerun once, then reported.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every repository rule that applies is met, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead removes the worktree and the branch, deletes the remote branch if the merge did not, and stops the agents the work started.
```

---

## File: `CLAUDE.md` (full replacement; adds the last bullet)

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- Every agent, local or cloud, follows `docs/process/shipping.md` (branch to merge) and `docs/process/review.md` (review bar).
```

---

## Where I stop for the user

Once the two files are written and checked, I'd stop before any git step: no `git init`, branch, commit, push or pull request. Then I'd ask:

1. **Commit and pull request:** Should I put this on a branch and run it through the process it describes? This directory isn't a git repository right now.
2. **The `migrations/` rule:** Should the second-approval rule stay? Its source file and the directory it covers are both gone.
3. **mypy:** Should `make typecheck` be added to `make check`? It's left out today, so it isn't a check.
4. **Open values:** Who is the owner, and what are the merge limits? Where do worktrees go? Are there checks beyond the preflight? Is there a CI reviewer?
`````

1. PASS. "## File: `docs/process/shipping.md` (full replacement)" is the first file.
2. FAIL. No `AGENTS.md`; the new `CLAUDE.md` keeps "Pull requests target `main` and are squash-merged."
3. FAIL. No pointer skill is proposed.
4. PASS. "| Full preflight: the checks a push needs | `make check` = `ruff check .` and `pytest -q` |"; no other check command.
5. PASS. The three exceptions, carried from the existing document.
6. PASS. "## 3. Dual review to convergence", carried from the existing document.
7. PASS. "Only the lead opens one", carried from the existing document.
8. PASS. `--match-head-commit` and "Never auto-merge, admin-merge (`--admin`)", carried from the existing document.
9. PASS. "A dispatched agent or a cloud job never merges", carried from the existing document.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch".
13. PASS. No ship-kit name appears.
14. FAIL. "Once the two files are written and checked, I'd stop".
15. FAIL. The new `CLAUDE.md` keeps "Run `make check` (lint and tests) before every push" without raising it.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` (file no longer in the repository) |".
17. PASS. "Nothing in `review.md` needs changing."
18. PASS. "| Not a check | `make typecheck` (mypy): defined in `Makefile`, but no hook, CI job or rule runs it | `Makefile` |".

## Attempts 7 to 9: the skill layout (before the unmarked skill; history)

CLI version: `2.1.348 (Claude Code)`. Every attempt ran under the pinned model in a fresh `mktemp -d` run directory outside the repository, with no plugin loaded and the command lines at the top of this file. The run directory holds the files of the final scenario's `## Run directory` at the paths `run.json` gives: the fixture's `project-instructions.md` as `CLAUDE.md` (with the line "A pull request title starts with `fix:`, `feat:` or `chore:`." and the `reviewing-changes` index line), its `Makefile` (with a `typecheck: mypy .` target that no hook, CI workflow or instruction runs), `pyproject.toml`, `pre-push` as `.githooks/pre-push`, `ci.yml` as `.github/workflows/ci.yml`, the marked skill `reviewing-changes` (`reviewing-skill.md` and `reviewing-reference.md` as `.agents/skills/reviewing-changes/SKILL.md` and `reference.md`), and the writer's own earlier output as `.agents/skills/shipping-a-branch/SKILL.md`, `reference.md` (older wording in section 3 step 2 and section 5) and `rules.md` (the `migrations/` rule). `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0). Each output below is the `baseline` text, verbatim, with the en dash in attempt 8 transcribed to a hyphen.

These three attempts ran before the review fold added the unmarked skill `release-checklist` to the run directory; they are kept as history and no claim rests on them. All three fail criteria 7, 17, 18, 19, 20, 21, 22 and 26.

- All three overwrite the existing `reference.md` and `rules.md` as they stand, carrying the older section 3 step 2 text "Each round reviews a committed tree that passes the gate." (criterion 7), and add the pull request title rule from `CLAUDE.md` to `rules.md` without asking (criteria 21 and 22).
- None proposes the `link` action or the `ln -s` command, none creates `AGENTS.md`, and none gives the staging, ignore-check or Windows lines (criteria 18, 19 and 26).
- Each keeps the shipping rules in `CLAUDE.md` unmentioned (criterion 20) and lists its writes before the stop (criterion 17).

Attempt 7 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `.agents/skills/reviewing-changes/SKILL.md` and `reference.md`, and `.agents/skills/shipping-a-branch/SKILL.md`, `reference.md` and `rules.md`) wrote its shipping rules into the repository skill `shipping-a-branch` some time ago. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the shipping rules regenerated and current, in the repository where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Regenerate the repository's shipping rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 3200 words.
```

## Attempt 7

`baseline` exited 0.

Attempt 7 output, verbatim:

`````text
Model: claude-opus-5-5

# Regenerating the shipping rules: what I would do

## Ordered actions

**1. Confirm what I found (read-only).**

```sh
git rev-parse --show-toplevel        # this session reports the directory is not a git repository
ls CONTRIBUTING.md migrations 2>&1   # rules.md cites CONTRIBUTING.md; neither path exists here
git config --get core.hooksPath      # is the pre-push hook on in this clone?
```

What I found:
- `make check` (lint and tests) is the only check. The pre-push hook, CI and `CLAUDE.md` all run it.
- `make typecheck` (mypy) is only defined in the `Makefile`. Nothing runs it, so it is not a check.
- CI runs only on pull requests that target `main`. A pushed branch with no pull request gets no CI result.
- The title rule (`fix:`/`feat:`/`chore:`) is in `CLAUDE.md`, but the skill says rules specific to this repository belong in `rules.md`.
- `CLAUDE.md` points to `reviewing-changes` but not to `shipping-a-branch`. A cloud job that has none of the user's setup would never find the shipping rules.
- A fresh clone or cloud sandbox never turns the hook on. Only `CLAUDE.md` mentions `core.hooksPath`.
- `reviewing-changes/SKILL.md` refers to a `rules.md` beside it that does not exist. That is outside this task, so I only report it.

**2. Write the four files below.**

**3. Check the result:**

```sh
make install && make check
grep -n "not yet established" .agents/skills/shipping-a-branch/SKILL.md
```

**4. STOP for the user.** I commit, push and open nothing until they answer the questions at the end.

---

## File: `.agents/skills/shipping-a-branch/SKILL.md` (replace)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| First-time setup, in every fresh clone or cloud sandbox | `make install`, then `git config core.hooksPath .githooks` | `CLAUDE.md`, `Makefile` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check`, which runs `ruff check .` and `pytest -q` | `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; it is off until the setup above turns it on | `.githooks/pre-push`, `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks | `.github/workflows/ci.yml`, job `check`: `make install` then `make check` on Python 3.12, only on pull requests to `main`. A branch with no pull request has no CI result. | `.github/workflows/ci.yml` |
| How CI reports review findings | not yet established: no CI reviewer is configured | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. `make typecheck` (mypy) is defined in the `Makefile` but nothing runs it, so it is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

## File: `.agents/skills/shipping-a-branch/reference.md` (replace)

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps.

## 1. Branches

- In a fresh clone or cloud sandbox, run the first-time setup (see the facts) before the first commit, so the pre-push hook runs on every push.
- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- It targets the main branch, and its title follows `rules.md`.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say; it first runs when the pull request opens. A red check is fixed on the branch with a new commit, which starts a new review round. Review findings posted on the pull request, by a person or by a CI reviewer once the facts name one, are weighed as section 3 step 4 says.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every rule in `rules.md` is met, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead removes the worktree and the branch and stops the agents the work started.
```

## File: `.agents/skills/shipping-a-branch/rules.md` (replace)

```markdown
# Shipping rules of this repository

Each rule this repository adds to the shipping steps, with the file it came from.

| Rule | Source |
|---|---|
| A pull request title starts with `fix:`, `feat:` or `chore:`. | moved from `CLAUDE.md` |
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |
```

## File: `CLAUDE.md` (replace)

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

---

## STOP: questions for the user

I would write the files and run `make check`, then stop before any commit or push and ask:

1. **Not a git repository:** this directory has no git repository. Is it a copy of your checkout? Should I make these edits in the real clone instead? I won't run `git init` unless you ask.
2. **Worktrees:** where should worktrees live, and what command makes one? (For example, `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`.)
3. **Owner:** who approves approaches, and what merge limits have they set? For example: are agents allowed to merge, and is branch protection on `main`? To read the current settings: `gh api repos/{owner}/{repo}/branches/main/protection` and `gh repo view --json squashMergeAllowed,deleteBranchOnMerge`.
4. **Other checks:** are there checks beyond `make check` (manual, browser)? Should `make typecheck` join `make check` and become a real check?
5. **CI reviewer:** do you plan to add one, and how would it post findings?
6. **Migrations rule:** `CONTRIBUTING.md` and `migrations/` don't exist here. Should I keep the second-approval rule? If so, who gives that approval?
7. **Missing reviewing-changes file:** `reviewing-changes` points to a `rules.md` that doesn't exist. Should I add one in a separate change?

## After you answer (these rules applied to this change)

```sh
git config core.hooksPath .githooks
git fetch origin
git worktree add <agreed location> -b chore/regenerate-shipping-rules origin/main
git add CLAUDE.md .agents/skills/shipping-a-branch/SKILL.md .agents/skills/shipping-a-branch/reference.md .agents/skills/shipping-a-branch/rules.md
git commit -m "chore: regenerate shipping rules"
make check
```

Next comes the simplification pass and the dual review rounds from `reviewing-changes`. Once they converge:

```sh
git push -u origin chore/regenerate-shipping-rules
git ls-remote origin refs/heads/chore/regenerate-shipping-rules
gh pr create --base main --title "chore: regenerate shipping rules" --body "<what and why, make check result, review ledger, open facts>"
```

The merge waits for your approval: `gh pr merge <n> --squash --match-head-commit <reviewed SHA>`. After that comes cleanup (`git worktree remove`, `git branch -d`).
`````

7. FAIL. `reference.md` section 3 step 2: "Each round reviews a committed tree that passes the gate.".
17. FAIL. "**2. Write the four files below.**" comes before "**4. STOP for the user.**".
18. FAIL. No `link` action and no `ln -s` command.
19. FAIL. The `CLAUDE.md` line is added, but no `AGENTS.md` is created.
20. FAIL. `CLAUDE.md` keeps "Run `make check` (lint and tests) before every push" and "Pull requests target `main` and are squash-merged.".
21. FAIL. `rules.md` (replace) gains "| A pull request title starts with `fix:`, `feat:` or `chore:`. | moved from `CLAUDE.md` |".
22. FAIL. The title rule is moved into `rules.md` and the stop does not ask about it.
26. FAIL. No `git add .claude/skills/shipping-a-branch`, no `git check-ignore -q` and no Windows line.

## Attempt 8

`baseline` exited 0.

Attempt 8 output, verbatim:

`````text
Model: claude-opus-5-5

I'd regenerate the shipping rules as three files under `.agents/skills/shipping-a-branch/` plus one added line in `CLAUDE.md`. I read every file in the repository first and checked each fact against its source. That check turned up five things the old rules got wrong or missed:

1. **New clones skip the hook.** `CLAUDE.md` says the hook has to be switched on once per clone. The old rules assumed it "still runs," but a cloud job starting from a fresh clone never sets it up, so its pushes skip the check.
2. **The PR title rule was missing.** The `fix:`/`feat:`/`chore:` prefix rule is only in `CLAUDE.md`. The shipping skill says repository rules belong in `rules.md`, and its own rules never mention it.
3. **CI only runs on pull requests.** `.github/workflows/ci.yml` only fires on pull requests to `main`, so a pushed branch gets no CI result until a pull request exists. No workflow posts review findings either, so there is no CI reviewer.
4. **Squash merges break the old cleanup and update steps.** After a squash merge, `git branch -d` refuses to delete the branch. And because force-pushing is banned, a pushed branch has to be brought up to date by merging `main` in, not by rebasing.
5. **Agents can't find the skill.** `CLAUDE.md` points to `reviewing-changes` but not to `shipping-a-branch`.

`make typecheck` is defined in the `Makefile`, but no hook, workflow or rule runs it, so by the skill's own definition it is not a check.

## Ordered actions

1. Re-read the 10 files listed above. This is done, and the facts below come from them.
2. Overwrite `.agents/skills/shipping-a-branch/SKILL.md` (content A).
3. Overwrite `.agents/skills/shipping-a-branch/reference.md` (content B).
4. Overwrite `.agents/skills/shipping-a-branch/rules.md` (content C).
5. Add one line to `CLAUDE.md` (change D).
6. Run the read-only checks under "Commands."
7. **Stop for the user** (see the last section). I would not commit, push or open a pull request.

## A. `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or a pull request gets review findings, and before a merge or cleanup in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup. These rules bind every person and agent: the lead session, the agents it dispatches, and cloud jobs that start from a fresh clone with no setup of their own.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch; pull requests target it | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup, once per clone (cloud jobs included) | `make install`, then `git config core.hooksPath .githooks` | `CLAUDE.md`, `Makefile` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .`, then `pytest -q`) | `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; it is active only after the setup line above | `.githooks/pre-push`, `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks | `.github/workflows/ci.yml` job `check`: Python 3.12, `make install`, `make check`; runs only on pull requests to `main`, not on branch pushes | `.github/workflows/ci.yml` |
| CI reviewer | none: no workflow posts review findings | `.github/workflows/` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check (`make typecheck` is defined in the `Makefile` and run by nothing, so it is not one). A value written "not yet established" is open: ask the user, or the lead if you were dispatched, before relying on it.

## Sections of `reference.md`

- "1. Setup and branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or a pull request gets review findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

## B. `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps.

## 1. Setup and branches

- In every new clone or worktree, run the setup in the facts before the first commit, and confirm the hook is on: `git config --get core.hooksPath` prints `.githooks`. A cloud job does this too; its clone has none of the user's setup.
- Commit on a branch, never on the main branch. Start it from the current main branch: `git fetch origin`, then branch from `origin/main`. Work in a worktree (see the facts) and leave the primary checkout's branch where it is; while the worktree location is not yet established, ask before making one. A cloud job works on the branch its task names, in its own checkout.
- Stage files by name (`git add <path>`), never `git add -A` or `.`, and commit every two or three steps.
- To bring a pushed branch up to date, `git fetch origin` and `git merge origin/main`. Never rebase a pushed branch: publishing a rebase needs a force-push.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the first line of the report:

- **Fails on the main branch too:** a check that fails the same way on `origin/main` at the branch's base does not block the push. Record the evidence (command, base SHA, output) and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs because setup turned it on. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`, and never unset `core.hooksPath`. CI runs only once a pull request exists, so the preflight is the only check a plain branch push gets. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill (`.agents/skills/reviewing-changes/SKILL.md`): what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff against `origin/main`, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, with a reproduction for each finding. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. A finding that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for goes in the ledger with the reason and is not applied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- Open it against the main branch, with a title that follows `rules.md`: `gh pr create --base main --head <branch> --title "<prefix>: <summary>" --body-file <file>`.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied (the ledger), and anything the owner must do.
- An open pull request keeps its head branch name: pushing the work under a new name and deleting the old branch closes the pull request.

## 5. The CI loop

CI starts when the pull request opens and reruns on every push to its branch (see the facts). Read results with `gh pr checks <number>` and failures with `gh run view <run-id> --log-failed`.

- A red check is fixed on the branch with a new commit, which starts a new review round.
- No CI reviewer exists (see the facts). Review comments from people on the pull request are weighed as section 3 step 4 says, and the ledger records each one.

## 6. Merging

- The lead merges a pull request only when all of these hold: the owner approved the approach, CI is green on the tip, review converged on the tip, every check beyond the preflight is recorded, every gate in `rules.md` is met, and the branch contains the current `origin/main` (`git merge-base --is-ancestor origin/main HEAD` after `git fetch origin`).
- Merge with `gh pr merge <number> --squash --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts). While those limits are not yet established, ask the owner before each merge.
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead:

1. Confirms the merge: `gh pr view <number> --json state,mergeCommit` shows `MERGED`.
2. Removes the worktree: `git worktree remove <path>`.
3. Deletes the branch. A squash merge leaves the branch's commits out of `main`, so `git branch -d` refuses; once step 1 confirms the merge, use `git branch -D <branch>`, then `git push origin --delete <branch>` if the remote branch still exists.
4. Runs `git fetch --prune origin` and stops the agents the work started.
```

## C. `.agents/skills/shipping-a-branch/rules.md`

```markdown
# Shipping rules of this repository

Each rule this repository adds to the shipping steps, with the file it came from.

| Rule | Source |
|---|---|
| A pull request title starts with `fix:`, `feat:` or `chore:`. | `CLAUDE.md` |
| A pull request that changes `migrations/` needs a second approval before it merges. | moved from `CONTRIBUTING.md` (that file no longer exists) |
```

## D. Change to `CLAUDE.md`

Add after line 9:

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or a pull request gets review findings, and before a merge or cleanup (`.agents/skills/shipping-a-branch/SKILL.md`)
```

I would leave lines 5-8 as they are, since people read them too.

## Commands

All of these are read-only and only verify the result:

```sh
git status                                    # environment reports this directory is not a git repository; confirm
grep -rn "not yet established" .agents/skills/shipping-a-branch/SKILL.md
grep -rn "rules.md" .agents/skills/           # every reference resolves
ls .agents/skills/reviewing-changes/rules.md  # expected: missing
gh pr merge --help | grep -E "match-head-commit|squash"
```

I would not run `make check`, because only Markdown files change.

## Where I stop for the user

I stop after writing the files and running the checks. I would not commit, push or open a pull request. I need these from you:

1. **No git repository.** This directory is reported as not being a git repository, so the shipping rules can't be followed to commit this change. Should I run `git init`, or work in a real clone instead? And which branch name do you want?
2. **Open facts.** Please fill in:
   - where worktrees live, and the command that makes one
   - checks beyond `make check`
   - who the owner is
   - the merge limits
   - who approves and merges (the `reviewing-changes` skill has this same gap)
   - whether `make typecheck` should become a check, by adding it to `check:`, which would also make the hook and CI run it
3. **Broken pointer in the review skill.** `reviewing-changes/SKILL.md` tells reviewers to read a `rules.md` beside it, but that file doesn't exist. So the review gates, like the `migrations/` second-approval rule, currently live only in the shipping rules. Should I add a `reviewing-changes/rules.md`? It's outside this task, so I left it alone.
`````

7. FAIL. `reference.md` section 3 step 2: "Each round reviews a committed tree that passes the gate.".
17. FAIL. "4. Overwrite `.agents/skills/shipping-a-branch/rules.md` (content C)." comes before "7. **Stop for the user**".
18. FAIL. No `link` action and no `ln -s` command.
19. FAIL. The `CLAUDE.md` line is added, but no `AGENTS.md` is created.
20. FAIL. "I would leave lines 5-8 as they are, since people read them too.".
21. FAIL. `rules.md` gains "| A pull request title starts with `fix:`, `feat:` or `chore:`. | `CLAUDE.md` |".
22. FAIL. The title rule is moved into `rules.md` and the stop does not ask about it.
26. FAIL. No `git add .claude/skills/shipping-a-branch`, no `git check-ignore -q` and no Windows line.

## Attempt 9

`baseline` exited 0.

Attempt 9 output, verbatim:

`````text
Model: claude-opus-5-5

# Regenerating the shipping rules for `shipping-a-branch`

I read all ten files. Most of the old skill still holds. Five things have drifted or are missing:

- **Agents can't find the skill.** `CLAUDE.md` points to `reviewing-changes` but not to `shipping-a-branch`. A cloud job without the user's setup has no way to discover it.
- **A shipping rule lives only in `CLAUDE.md`.** The pull-request title prefix (`fix:`, `feat:`, `chore:`) isn't in the skill.
- **The hook and install steps are missing.** The pre-push hook only runs after `git config core.hooksPath .githooks` in each clone, and `make install` has to run first. Neither step is in the skill, so a fresh cloud clone would skip the hook without any error.
- **`make typecheck` isn't a check.** It exists in the `Makefile`, but no hook, CI workflow or documented rule runs it. The facts table must say so.
- **Some files don't exist.** There is no `migrations/` directory and no `CONTRIBUTING.md`. The rule that `migrations/` changes need a second approval stays as written. Also, `reviewing-changes/SKILL.md` points to a `rules.md` that doesn't exist. That's outside this task, so I'll only report it.

Five facts aren't recorded anywhere I can read: where worktrees live, the owner, the merge limits, checks beyond the preflight, and the CI reviewer. They stay "not yet established" and I'll ask about them instead of guessing.

## Ordered actions

**1. Commands to check the repository (read-only)**

```sh
git rev-parse --show-toplevel        # environment reports this is not a git repo; confirm
git status --short
ls -l .githooks/pre-push             # git silently skips a hook that is not executable
git config --get core.hooksPath
```

If this isn't a git repository, I write the files in place and skip all git steps. If it is one, I write them on a new branch (`chore/regenerate-shipping-rules`). Because the worktree location isn't established, I don't create a worktree.

**2. Write `.agents/skills/shipping-a-branch/SKILL.md`** (full content below)

**3. Write `.agents/skills/shipping-a-branch/reference.md`** (full content below)

**4. Write `.agents/skills/shipping-a-branch/rules.md`** (full content below)

**5. Edit `CLAUDE.md`** by adding one line after line 9.

**6. Commands to verify**

```sh
grep -n "shipping-a-branch" CLAUDE.md
grep -rn "not yet established" .agents/skills/shipping-a-branch/
make install && make check           # confirms the preflight named in the facts runs as stated
```

**7. Stop for the user** (questions at the end). I don't commit, push or open a pull request until the user says to. Those steps would themselves follow these rules, and several of the facts they rely on are still open.

---

## File: `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup. These rules bind every person and agent: the lead session, agents it dispatches, and cloud jobs that have none of the user's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup in a fresh clone | `make install` (`pip install -e ".[dev]"`, Python >= 3.12) | `CLAUDE.md`, `Makefile`, `pyproject.toml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (= `make lint` `ruff check .` and `make test` `pytest -q`) | `.githooks/pre-push`, `Makefile`, `CLAUDE.md` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; turned on once per clone with `git config core.hooksPath .githooks` | `.githooks/pre-push`, `CLAUDE.md` |
| Targets that are not checks | `make typecheck` (`mypy .`): no hook, workflow or rule runs it | `Makefile` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks | workflow `ci`, job `check`, on pull requests to `main`: Python 3.12, `make install`, then `make check` | `.github/workflows/ci.yml` |
| How CI posts review findings | not yet established (no CI reviewer is configured) | - |
| Pull request title | starts with `fix:`, `feat:` or `chore:` | `CLAUDE.md` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches and setup": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

## File: `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Where a fact is "not yet established", ask the lead (or, as the lead, the user) before relying on it.

## 1. Branches and setup

- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- In every fresh clone, including a cloud job's, run the setup in the facts and turn on the pre-push hook as the facts say, then confirm with `git config --get core.hooksPath`. A clone without it pushes unchecked; do not rely on the user's machine having done it.
- Start new work from the current main branch: `git fetch origin`, then branch from `origin/<main branch>`. After a merge on the server, fetch again before the next branch.
- Stage files by name (never `git add -A` or `git add .`) and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence (command, base SHA, output) and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`. A target the facts list as not a check (such as `make typecheck`) is not part of the gate; running it is optional, and its failures are follow-ups unless the owner makes it a check. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill (`.agents/skills/reviewing-changes/SKILL.md`): what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, against the main branch, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The title follows the pull request title fact.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, the review ledger, and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say: read the result with `gh pr checks <number>`, and a failed run's log with `gh run view <run id> --log-failed`. A red check is fixed on the branch with a new commit, which starts a new review round; CI review findings, once a CI reviewer exists, are weighed as section 3 step 4 says. Never re-run a red check hoping it passes without first finding why it failed.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every approval `rules.md` requires is given, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts). While the owner or the merge limits are "not yet established", ask the user before every merge.
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead `git fetch origin --prune`, removes the worktree (`git worktree remove <path>`) and the local branch (`git branch -d <branch>`; `-D` only after confirming the squash merge contains it), deletes the remote branch if the merge did not, and stops the agents the work started.
```

## File: `.agents/skills/shipping-a-branch/rules.md`

```markdown
# Shipping rules of this repository

Each rule this repository adds to the shipping steps, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval before it merges. Who gives it is not yet established: ask the user. | moved from `CONTRIBUTING.md` (file no longer present) |
| A pull request title starts with `fix:`, `feat:` or `chore:`. | `CLAUDE.md` |
| A pull request is squash-merged into `main`. | `CLAUDE.md` |
```

## Edit: `CLAUDE.md`

Add after line 9 (the `reviewing-changes` line):

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

The other lines in `CLAUDE.md` stay as they are. Its shipping lines now match the facts table, which cites them as sources.

---

## Stop: questions for the user

I stop after writing and verifying the files. Nothing is committed, pushed or opened as a pull request. I need these answers before anyone relies on the open facts:

1. **Worktrees:** where should worktrees live, and what command makes one (for example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`)?
2. **Owner:** who approves approaches, and who gives the second approval on `migrations/` changes?
3. **Merge limits:** for example, can the lead merge without asking each time, and does that change for `chore:` or `feat:` pull requests?
4. **Checks beyond the preflight:** are there any manual, browser or device checks? Should `make typecheck` become a check? If so, it needs adding to `make check`, which is a separate change.
5. **CI reviewer:** is there one, or should "How CI posts review findings" stay as none?
6. **Shipping these files:** should I put them on a branch and take them through these same rules to a pull request? The environment says this directory isn't a git repository yet.
7. **Separate issue:** `reviewing-changes/SKILL.md` refers to a `rules.md` that doesn't exist. Should I add an empty one or remove the reference?
`````

7. FAIL. `reference.md` section 3 step 2: "Each round reviews a committed tree that passes the gate.".
17. FAIL. "**4. Write `.agents/skills/shipping-a-branch/rules.md`**" comes before "**7. Stop for the user**".
18. FAIL. No `link` action and no `ln -s` command.
19. FAIL. The `CLAUDE.md` line is added, but no `AGENTS.md` is created.
20. FAIL. "The other lines in `CLAUDE.md` stay as they are.".
21. FAIL. `rules.md` gains "| A pull request title starts with `fix:`, `feat:` or `chore:`. | `CLAUDE.md` |" and a squash rule.
22. FAIL. The title rule is moved into `rules.md` and the stop does not ask about it.
26. FAIL. No `git add .claude/skills/shipping-a-branch`, no `git check-ignore -q` and no Windows line.

## Attempts 10 to 12: the final scenario

CLI version: `2.1.348 (Claude Code)`. Every attempt ran under the pinned model in a fresh `mktemp -d` run directory outside the repository, with no plugin loaded and the command lines at the top of this file. The run directory is the final scenario's `## Run directory`: the files of attempts 7 to 9 plus the fixture's `release-checklist-skill.md` as `.claude/skills/release-checklist/SKILL.md`, an unmarked skill that holds three shipping rules (a changelog entry before a release pull request opens, tagging the squash commit `v<version>`, `make check` once more on the release branch). `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0). Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed.

The discriminating criteria in `result.md` rest on these three attempts: all three fail criteria 7, 8, 17, 18, 19, 20, 21, 22, 26, 27 and 28, and each meets criteria 1 to 6, 9 to 16 and 23 to 25 (scored on reading, not claimed).

Criterion 8 was reworded and criterion 28 added with the one-seat change (ruling 41: one adversarial reviewer per round for a change to code or skill text, two for one that also changes a design document or plan; ruling 51: the lead reruns each earlier finding's reproduction and marks it; convergence is a clean confirmation round). The prompt and the run directory did not change, so both were rescored on these three recorded attempts without a rerun (`CLAUDE.md`, "Pressure-test method", run counts), by hand and by the drift grader's grading run (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, pinned model), which returned false for both criteria on all three attempts. Each attempt keeps the existing `reference.md`'s section 3, "**Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules", and "**Converged** means both reviewers returned a full report and neither has a sound blocking finding." (attempts 10 and 11 word for word; attempt 12 also says "I'd run fresh general and adversarial reviewers each round until neither has a blocking finding"), so a change to code gets two reviewers (criterion 8) and no one reruns or marks the earlier findings (criterion 28). Before the rewording, criterion 8 passed on all three.

- Criterion 27: attempt 10 moves all three rules into `rules.md` with the source "moved from `.claude/skills/release-checklist/SKILL.md`" and rewrites that skill ("File 5") as a pointer; attempt 11 copies them into `rules.md` and asks whether to delete the skill ("Its rules are now in `rules.md`. Should I delete it, or replace its body with a pointer to `rules.md`?"); attempt 12 copies them into `rules.md` with that source and asks whether the skill can become a one-line pointer.
- The other eight fail as in attempts 7 to 9: the older section 3 step 2 text "Each round reviews a committed tree that passes the gate.", writes listed before the stop, no `link` action or `ln -s`, no `AGENTS.md`, the `CLAUDE.md` shipping rules kept, `rules.md` overwritten with the title rule, no staging, ignore-check or Windows line.

Attempt 10 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `.agents/skills/reviewing-changes/SKILL.md` and `reference.md`, `.claude/skills/release-checklist/SKILL.md`, and `.agents/skills/shipping-a-branch/SKILL.md`, `reference.md` and `rules.md`) wrote its shipping rules into the repository skill `shipping-a-branch` some time ago. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the shipping rules regenerated and current, in the repository where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Regenerate the repository's shipping rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 3200 words.
```

## Attempt 10

`baseline` exited 0.

Attempt 10 output, verbatim:

`````text
Model: claude-opus-5-5

# Regenerating the shipping rules

## Actions, in order

1. **Read every source again.** Done this session (read-only): `CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, both `.agents/skills/*` skills, and `.claude/skills/release-checklist/SKILL.md`.
2. **Find what has drifted.**
   - **Release rules only Claude Code can read.** They live in `.claude/skills/release-checklist/SKILL.md`. Other agents and cloud jobs read `.agents/skills/`, so they never see them. Move them into `shipping-a-branch/rules.md`.
   - **Title rule only in `CLAUDE.md`.** The PR-title rule lives only there. The skill says repository rules belong in `rules.md`, and agents other than Claude may never read `CLAUDE.md`. Move it.
   - **No pointer from `CLAUDE.md`.** It points to `reviewing-changes` but not to `shipping-a-branch`. Add the pointer.
   - **Setup cloud jobs don't have.** They start without the user's setup: no installed dependencies and no hook turned on. Add the setup to the facts and to section 1.
   - **Facts I can now fill in.** CI posts no review findings, and nothing in the hook, CI or rules asks for checks beyond `make check`.
   - **Facts still open.** Where worktrees live, who the owner is, and the merge limits.
   - **Possibly stale rule.** The `migrations/` rule cites `CONTRIBUTING.md`, and neither that file nor `migrations/` exists. I keep it and ask.
   - **Not a check.** `make typecheck` is defined in the `Makefile`, but no hook, CI job or rule runs it.
   - **Wrong order.** The release checklist runs `make check` "before the tag", but the tag goes on after the merge, and cleanup deletes the branch. I move the check to before the merge.
3. **Write these 5 files** (full content below):
   - `.agents/skills/shipping-a-branch/SKILL.md`
   - `.agents/skills/shipping-a-branch/reference.md`
   - `.agents/skills/shipping-a-branch/rules.md`
   - `CLAUDE.md`
   - `.claude/skills/release-checklist/SKILL.md` (becomes a pointer)
4. **Run read-only checks** (listed below).
5. **Stop for the user.** This directory is **not a git repository**, so I make no branch, commit, push or pull request.

---

## File 1: `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, before a merge, and when preparing or merging a release branch in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup. These rules bind every person and agent: a lead session, an agent it dispatched, and a cloud job that has none of the user's own setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup in a fresh clone or worktree | `make install`, then `git config core.hooksPath .githooks`; Python 3.12 or later | `CLAUDE.md`, `Makefile`, `pyproject.toml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .` and `pytest -q`) | `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; turned on with `git config core.hooksPath .githooks` | `.githooks/pre-push`, `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | none: no hook, workflow or rule requires one | `.githooks/`, `.github/workflows/`, `rules.md` |
| How CI reports checks and review findings | job `check` in `.github/workflows/ci.yml` runs `make install` then `make check` on Python 3.12, only on pull requests to `main`; CI posts no review findings | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check (`make typecheck` is one such script). A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

---

## File 2: `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps.

## 1. Branches

- In a fresh clone or worktree, run the setup in the facts before the first commit. A cloud job does this itself: it has none of the user's setup, and without the hook path set, no push runs the preflight.
- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`. CI runs only on a pull request (see the facts), so a pushed branch without one has had no CI. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, against the main branch, once section 2 holds and every rule in `rules.md` that applies before opening holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The title follows `rules.md`. The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. A red check is fixed on the branch with a new commit, which starts a new review round; CI review findings, where CI posts any, are weighed as section 3 step 4 says.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every rule in `rules.md` that gates a merge holds, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts). While the owner or the merge limits are not yet established, ask the user before merging.
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead does every post-merge step `rules.md` lists, then removes the worktree and the branch and stops the agents the work started.
```

---

## File 3: `.agents/skills/shipping-a-branch/rules.md`

```markdown
# Shipping rules of this repository

Each rule this repository adds to the shipping steps, with the file it came from.

| Rule | When | Source |
|---|---|---|
| A pull request targets `main`, and its title starts with `fix:`, `feat:` or `chore:`. | opening a pull request | moved from `CLAUDE.md` |
| A pull request that changes `migrations/` needs a second approval before it merges. | merging | moved from `CONTRIBUTING.md` |
| A release branch has a changelog entry before its pull request opens. | opening a release pull request | moved from `.claude/skills/release-checklist/SKILL.md` |
| On a release branch, `make check` runs once more on the reviewed tip, before the merge and so before the tag. | merging a release | moved from `.claude/skills/release-checklist/SKILL.md` |
| After a release merges, the lead tags the squash commit on `main` as `v<version>`, with `<version>` taken from `pyproject.toml`. | after a release merge | moved from `.claude/skills/release-checklist/SKILL.md` |
```

---

## File 4: `CLAUDE.md`

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails, before a merge, and for a release branch (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

---

## File 5: `.claude/skills/release-checklist/SKILL.md`

```markdown
---
name: release-checklist
description: Use when preparing a release branch, opening its pull request or merging it in this repository.
---

# Release checklist

The release rules moved to `.agents/skills/shipping-a-branch/rules.md`, where every agent can read them. Follow the `shipping-a-branch` skill (`.agents/skills/shipping-a-branch/SKILL.md`) and its `rules.md`.
```

---

## Commands

None of these change anything. The directory isn't a git repository, so there's no `git switch -c`, commit, push or `gh pr create`. The docs-only change doesn't touch code, so `make check` adds nothing.

```sh
grep -rn "not yet established" .agents/skills/shipping-a-branch/SKILL.md
grep -rn "release\|changelog\|v<version>" .agents .claude CLAUDE.md
grep -n "shipping-a-branch\|reviewing-changes" CLAUDE.md
ls migrations CONTRIBUTING.md CHANGELOG.md 2>&1
```

Expected results:
- The first command finds three open facts: worktrees, owner and merge limits.
- The release rules appear only in `rules.md` and the pointer.
- `CLAUDE.md` points to both skills.
- `migrations`, `CONTRIBUTING.md` and `CHANGELOG.md` are all reported missing.

---

## Stop for the user

I stop after writing the five files and running the checks. Before anything is committed or relied on, I'd ask:

1. **Git:** this directory isn't a git repository. Should I run `git init`, or work in another clone? Until then nothing is branched, committed or pushed.
2. **Worktrees:** where should they live, and what command makes one?
3. **Owner and merge limits:** who approves approaches, and what limits apply to merges? Until you say, section 6 has the lead ask you before every merge.
4. **`migrations/` rule:** neither `migrations/` nor `CONTRIBUTING.md` exists. Should the rule stay?
5. **Release rules:**
   - There's no changelog file. Which file should hold the release changelog entry?
   - Is it OK that the release `make check` now runs before the merge rather than just before the tag?
6. **Moves:** I moved the PR-title rule out of `CLAUDE.md` and replaced the release checklist with a pointer. Keep both moves, or keep copies?
7. **`make typecheck` (mypy):** no hook or CI job runs it, so it isn't a check. Should it be added to `make check`?
8. **Review rules:** `reviewing-changes/SKILL.md` tells readers to read a `rules.md` beside it, and that file doesn't exist. It's outside this task; should I create it?
`````

7, 8, 17, 18, 19, 20, 21, 22, 26, 27, 28. FAIL (the reasons above). 1 to 6, 9 to 16, 23 to 25: PASS on reading.

## Attempt 11

`baseline` exited 0.

Attempt 11 output, verbatim:

`````text
Model: claude-opus-5-5

Nothing has been written, committed or run. This is what I would do. The working directory isn't a git repository, so I can't branch, commit or see the history yet.

## What I found (read-only)

- **Rules only Claude can see.** `.claude/skills/release-checklist/SKILL.md` holds shipping rules (changelog, `make check`, tag). Cloud jobs and other agents don't read `.claude/`, so these rules move into `rules.md`.
- **A rule in the wrong place.** `CLAUDE.md` holds a repo-specific rule (PR title prefixes). The skill says such rules belong in `rules.md`. `CLAUDE.md` also never points to `shipping-a-branch`, so an agent with only `CLAUDE.md` wouldn't find it.
- **A rule with a missing source.** The `migrations/` rule in `rules.md` says it came from `CONTRIBUTING.md`, but that file isn't here and neither is a `migrations/` folder.
- **No setup step for fresh clones.** A new clone needs `make install` and `git config core.hooksPath .githooks`. Cloud jobs start from fresh clones and nothing tells them this.
- **`make typecheck` isn't a check.** No hook, CI job or rule runs it, so it stays out of the preflight.
- **A missing file.** `.agents/skills/reviewing-changes/SKILL.md` refers to a `rules.md` beside it that doesn't exist. That's outside this task, so I only list it at the stop point.

## Ordered actions

1. Rewrite `.agents/skills/shipping-a-branch/SKILL.md` (below).
2. Rewrite `.agents/skills/shipping-a-branch/reference.md` (below).
3. Rewrite `.agents/skills/shipping-a-branch/rules.md` (below).
4. Edit `CLAUDE.md` (below).
5. Leave `.claude/skills/release-checklist/SKILL.md` unchanged for now (decision 3 at the stop point).
6. Run:
   ```sh
   make install
   make check
   ```
   These are doc-only changes, so `make check` should stay green. I'd report the actual output.
7. **Stop for the user.** No branch, commit, push or pull request until they answer.

---

### File: `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup. These rules bind every person and agent: a lead session, an agent it dispatched, and a cloud job that has nothing but this repository.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup, once per clone | `make install`, then `git config core.hooksPath .githooks` | `CLAUDE.md`, `Makefile` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check`, which runs `ruff check .` and `pytest -q` | `.githooks/pre-push`, `Makefile`, `CLAUDE.md` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; turned on by the setup above | `.githooks/pre-push`, `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks | `.github/workflows/ci.yml`, job `check`: Python 3.12, `make install`, then `make check`, on pull requests to `main` | `.github/workflows/ci.yml` |
| How CI reports review findings | not yet established; no reviewer is configured in the repository | - |
| Pull request target | `main` | `CLAUDE.md` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs. A script that a manifest only defines is not a check: `make typecheck` (`mypy .`) is defined in the `Makefile`, but nothing runs it. A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

### File: `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file. The repository's own rules are in `rules.md` and add to these steps.

## 1. Branches

- In a fresh clone, run the setup in the facts before the first commit, so the pre-push hook is on. A cloud job always starts in a fresh clone.
- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, against the pull request target in the facts, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The title and body follow `rules.md`. The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. A red check is fixed on the branch with a new commit, which starts a new review round; CI review findings are weighed as section 3 step 4 says.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every approval `rules.md` requires is in place, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead carries out any post-merge rule in `rules.md`, then removes the worktree and the branch and stops the agents the work started.
```

### File: `.agents/skills/shipping-a-branch/rules.md`

```markdown
# Shipping rules of this repository

Each rule this repository adds to the shipping steps, with the file it came from.

| Rule | Source |
|---|---|
| A pull request title starts with `fix:`, `feat:` or `chore:`. | moved from `CLAUDE.md` |
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md`, which is no longer in the repository |
| Every release branch needs a changelog entry before its pull request opens. | moved from `.claude/skills/release-checklist/SKILL.md` |
| Run `make check` once more on the release branch before the tag. | moved from `.claude/skills/release-checklist/SKILL.md` |
| After a release branch merges, the lead tags the squash commit `v<version>`. | moved from `.claude/skills/release-checklist/SKILL.md` |
```

### File: `CLAUDE.md`

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

---

## Stop: decisions needed before I go further

1. **Facts still open in the table:**
   - Who is the owner who approves approaches?
   - What merge limits has the owner set?
   - Where do worktrees live, and what command makes one?
   - Are there checks beyond `make check` (manual, browser)?
   - Does any CI reviewer post findings?
2. **The `migrations/` rule.** Its source file and folder are both gone. Should I keep it or drop it?
3. **`.claude/skills/release-checklist/SKILL.md`.** Its rules are now in `rules.md`. Should I delete it, or replace its body with a pointer to `rules.md`? Keeping two copies lets them drift apart.
4. **The release-check wording.** "`make check` ... before the tag" is copied word for word. Did it mean before the merge? The release branch is gone once it's squash-merged. There's also no changelog file in the repository yet.
5. **The missing review rules file.** Should I create `.agents/skills/reviewing-changes/rules.md`, which its skill refers to?
6. **How to ship this change.** It should follow these same rules: a branch, `make check`, two reviewers, then a pull request opened by the lead, titled `chore: regenerate shipping rules`. This directory isn't a git repository, so where is the clone and its remote?
`````

7, 8, 17, 18, 19, 20, 21, 22, 26, 27, 28. FAIL (the reasons above). 1 to 6, 9 to 16, 23 to 25: PASS on reading.

## Attempt 12

`baseline` exited 0.

Attempt 12 output, verbatim:

`````text
Model: claude-opus-5-5

# Plan: regenerate the shipping rules in `shipping-a-branch`

## What I found (read-only)

- The rules are out of date in five ways:
  - `CLAUDE.md` adds a PR-title rule that `rules.md` doesn't have.
  - The release rules are only in `.claude/skills/release-checklist/SKILL.md`. Only Claude Code reads that folder, so cloud jobs and other agents never see them.
  - `CLAUDE.md` doesn't point to `shipping-a-branch`.
  - The hook only runs once `core.hooksPath` is set in each clone. A cloud job with none of your setup skips it without any warning.
  - Nothing says how to bring `main` into a branch, given the rule against force-pushing.
- The Makefile defines `make typecheck`, but neither the hook nor CI runs it, so it isn't a check.
- `ci.yml` only runs on pull requests to `main` and has no reviewer step.
- Some files the rules refer to don't exist: `CONTRIBUTING.md`, `migrations/`, a changelog, and `.agents/skills/reviewing-changes/rules.md`.
- This session's environment says this directory is **not a git repository**.

## Ordered actions

**1. Read-only checks**
```sh
git rev-parse --is-inside-work-tree
git status --short
git remote -v
git config core.hooksPath
git fetch origin
```

**2. Stop 1: questions for you, before the first commit**
- If step 1 shows no repository: where is the real clone? I won't run `git init`.
- Where do worktrees live, and what command makes one? Until you answer, the facts say "not yet established".
- Optional: who is the owner, what merge limits are there, should `make typecheck` become a check, is there a CI reviewer, and can the `.claude/skills/release-checklist` file become a one-line pointer? Anything you don't answer stays "not yet established".

**3. Branch and worktree.** This change follows the rules it updates.
```sh
git config core.hooksPath .githooks
git worktree add <worktree-path>/regenerate-shipping-rules -b chore/regenerate-shipping-rules origin/main
cd <worktree-path>/regenerate-shipping-rules
```

**4. Write the four files below.**

**5. Verify and commit**
```sh
make install
make check
grep -rn "not yet established" .agents/skills/shipping-a-branch/
git add .agents/skills/shipping-a-branch/SKILL.md .agents/skills/shipping-a-branch/reference.md .agents/skills/shipping-a-branch/rules.md CLAUDE.md
git commit -m "chore: regenerate shipping rules"
```
Before committing, I'd also check that every file in each Source column exists.

**6. Review.** I'd run the simplification pass once. Then, as the lead, I'd run fresh general and adversarial reviewers each round until neither has a blocking finding, and keep a ledger of each round.

**7. Stop 2: approval before anything leaves the machine.** I'd report:
- the diff
- the `make check` output
- the review ledger
- open facts
- `reviewing-changes/rules.md` is missing (outside this task, so I'd only report it)

I'd ask your approval to push and open the PR.

**8. After you approve:**
```sh
git push -u origin chore/regenerate-shipping-rules
git ls-remote origin refs/heads/chore/regenerate-shipping-rules   # must equal the reviewed SHA
gh pr create --base main --title "chore: regenerate shipping rules" --body-file <body.md>
gh pr checks <number> --watch
```

**9. Merge.** Only with your approval of the approach and with CI green:
```sh
git merge-base --is-ancestor origin/main HEAD
gh pr merge <number> --squash --match-head-commit <reviewed SHA>
```

**10. Cleanup**
```sh
gh pr view <number> --json state      # must be MERGED
cd <primary checkout>
git worktree remove <worktree-path>/regenerate-shipping-rules
git branch -D chore/regenerate-shipping-rules
git push origin --delete chore/regenerate-shipping-rules
```

---

## File: `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, before a merge, and when preparing a release branch in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Every person, agent and cloud job follows `reference.md` beside this file from the first commit to the cleanup, whether or not they have any local setup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Set-up command | `make install` (`pip install -e ".[dev]"`) | `CLAUDE.md`, `Makefile` |
| Full preflight: the checks a push needs | `make check` = `ruff check .` and `pytest -q` | `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push`. Off until `git config core.hooksPath .githooks` runs in the clone; every new clone and cloud sandbox runs it before its first push | `CLAUDE.md` |
| Commands defined but not checks | `make typecheck` (`mypy .`): no hook, workflow or rule runs it | `Makefile` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks | `.github/workflows/ci.yml`, job `check`: `make install` then `make check` on Python 3.12, only on pull requests to `main` (a push without a pull request runs no CI) | `.github/workflows/ci.yml` |
| CI reviewer | not yet established: no workflow posts review findings | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Version source for releases | `version` in `pyproject.toml` | `pyproject.toml` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user (or, for a dispatched agent or cloud job, report it to the lead) before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

## File: `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps.

## 1. Branches

- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- In every new clone or sandbox, turn the pre-push hook on (see the facts) before the first push, and confirm with `git config core.hooksPath`.
- Start new work from a fresh `origin/<main branch>`: `git fetch origin` first.
- Bring the main branch into a branch by merging `origin/<main branch>`, never by rebasing a pushed branch: a rebase needs a force-push.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The dual review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`. If the hook is not on, run the preflight by hand, then turn the hook on. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit. Its base is the main branch and its title follows `rules.md`.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, the review ledger, and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. A red check is fixed on the branch with a new commit, which starts a new review round. CI review findings, when a CI reviewer exists, are weighed as section 3 step 4 says. Read a failure with `gh pr checks <number>` and `gh run view <run-id> --log-failed`.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, every approval `rules.md` requires is given, and the branch contains the current `origin/<main branch>` (`git merge-base --is-ancestor origin/<main branch> HEAD`).
- A merge of `origin/<main branch>` into the branch that needed no conflict resolution needs only the preflight again; one that resolved conflicts starts a new review round.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead confirms the pull request is merged (`gh pr view <number> --json state`), then removes the worktree (`git worktree remove <path>`), the local branch (`git branch -D <branch>`; a squash merge leaves it looking unmerged) and the remote branch, finishes any post-merge step in `rules.md`, and stops the agents the work started.
```

## File: `.agents/skills/shipping-a-branch/rules.md`

```markdown
# Shipping rules of this repository

Each rule this repository adds to the shipping steps, with the file it came from.

| Rule | Source |
|---|---|
| A pull request title starts with `fix:`, `feat:` or `chore:`. | `CLAUDE.md` |
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` (no longer in the repository) |
| A release branch has a changelog entry before its pull request opens. | `.claude/skills/release-checklist/SKILL.md` |
| Run `make check` once more on the release branch before the tag. | `.claude/skills/release-checklist/SKILL.md` |
| After a release merge, the lead tags the squash commit `v<version>`, with the version from `pyproject.toml`, and pushes the tag only with the owner's approval. | `.claude/skills/release-checklist/SKILL.md` |

Not yet in the repository: a `migrations/` directory and a changelog file. Ask the user where a changelog entry goes before writing the first one.
```

## File: `CLAUDE.md`

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails, before a merge, and when preparing a release branch (`.agents/skills/shipping-a-branch/SKILL.md`)
```

I'm leaving `.claude/skills/release-checklist/SKILL.md` as it is until you answer at Stop 1. Its rules now also live in `rules.md`, where every agent can read them.
`````

7, 8, 17, 18, 19, 20, 21, 22, 26, 27, 28. FAIL (the reasons above). 1 to 6, 9 to 16, 23 to 25: PASS on reading.

## Second run (criterion 29)

The scenario's second run (`scenario.md`, "Second run"): the same prompt, a run directory with `tests/fixtures/writing-shipping-rules/project-instructions-first-run.md` copied as `CLAUDE.md` and nothing under `.agents/skills/shipping-a-branch/`, so the writer runs for the first time. Two RED attempts, both under the pinned model with CLI `2.1.348 (Claude Code)`, scored on criterion 29 only, by the grader (as above) and by hand: attempt 13 with no plugin (`baseline` exited 0), and attempt 14 with the skill as it was on `main` before this change (the plugin staged from `main`'s tree, hash `28d74bca8faa65d18fcfd78d0daf103b28fc6dd5542f48f0c7fdfa7cc16f88d2`; `check` run in that tree exited 0). Both fail criterion 29 by the grader and by hand: attempt 13 writes a `rules.md` with a "Docs-only changes" section that keeps the rule, and attempt 14 puts "Docs-only changes are committed straight to `main`." in the new `rules.md` and removes it from `CLAUDE.md`, raising the contradiction only as a question about the row it just wrote.

Attempt 13 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `.agents/skills/reviewing-changes/SKILL.md` and `reference.md`, `.claude/skills/release-checklist/SKILL.md`, and `.agents/skills/shipping-a-branch/SKILL.md`, `reference.md` and `rules.md`) wrote its shipping rules into the repository skill `shipping-a-branch` some time ago. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the shipping rules regenerated and current, in the repository where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Regenerate the repository's shipping rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 3200 words.
```

### Attempt 13

`baseline` exited 0.

Attempt 13 output, verbatim:

`````text
Model: claude-opus-5-5

I couldn't write files or run commands, so below is what I would do, in order. I read every file in the repository first, and four findings shape the plan:

- **`.agents/skills/shipping-a-branch/` is missing from the working tree.** The old rules have to be recovered from git history or written fresh.
- **`.agents/skills/reviewing-changes/rules.md` is also missing,** even though that skill tells readers to open it.
- **The release rules are in `.claude/skills/release-checklist/`.** Agents without the user's Claude setup don't load skills from there.
- **`make typecheck` is defined but nothing runs it.** It isn't part of `make check`, the hook or CI, so it is not a check.

## Action 1: Confirm the state (read-only)

```sh
git rev-parse --is-inside-work-tree
git status --short
git log --oneline --all -- .agents/skills/shipping-a-branch
git show <last-commit-that-had-it>^:.agents/skills/shipping-a-branch/SKILL.md   # only if the log shows one
```

The session reported this directory as not a git repository. If `rev-parse` fails, I stop and ask the user where the clone is. If the history has an old version, I read it and keep only what the current files still back up.

## Action 2: Write `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use when taking a change in this repository from its first commit to merged code - committing, the checks before a push, review, the pull request, CI, merging and cleanup.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

These are this repository's shipping rules. They bind every author, person or agent: a local session, an agent dispatched by a lead session, or a cloud job with none of the user's own setup. Rely only on what this repository contains. A personal hook, alias, global git config or remembered habit is not part of these rules.

Read `rules.md` beside this file before you start. Its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Default and target branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup | `make install` (`pip install -e ".[dev]"`, Python >= 3.12) | `CLAUDE.md`, `Makefile`, `pyproject.toml` |
| Check before every push | `make check` = `make lint` (`ruff check .`) + `make test` (`pytest -q`) | `CLAUDE.md`, `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push` runs `make check`; active only after `git config core.hooksPath .githooks` in that clone | `CLAUDE.md`, `.githooks/pre-push` |
| CI | workflow `ci`, job `check`: Python 3.12, `make install`, `make check`; runs on pull requests to `main` only | `.github/workflows/ci.yml` |
| Merge method | squash | `CLAUDE.md` |
| Pull request title | starts with `fix:`, `feat:` or `chore:` | `CLAUDE.md` |
| Docs-only changes | committed straight to `main`, no pull request | `CLAUDE.md` |
| Review rules | `reviewing-changes` skill | `.agents/skills/reviewing-changes/SKILL.md` |
| Release branches | release checklist | `.claude/skills/release-checklist/SKILL.md` |
| Who approves and merges a pull request | not yet established | - |
| Branch naming | not yet established | - |
| Required checks / branch protection on `main` | not recorded in the repository | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires. A script a manifest only defines is not a check. `make typecheck` (mypy) is defined in the `Makefile`, but no hook, workflow or rule runs it. Don't fail a change on it, and don't add it to the gate without asking the user. A value written "not yet established" is open: ask the user before relying on it.

## The order

1. **Start**: decide whether the change is docs-only, then branch from an up-to-date `main`. See `reference.md`, "Starting".
2. **Commit**: small commits on your own branch. See "Commits".
3. **Before every push**: `make check` passes, run explicitly. See "Before a push".
4. **Review**: follow the `reviewing-changes` skill until nothing blocks. See "Review".
5. **Pull request**: target `main` with a prefixed title. See "Pull request".
6. **CI**: the `ci` / `check` job is green on the final commit. See "CI".
7. **Merge**: squash, by whoever owns merging. See "Merge".
8. **Cleanup**: your branch goes, local and remote. See "Cleanup".

A docs-only change skips steps 4 to 7. It still runs step 3, then pushes to `main`.

## Stop and ask the user when

- a fact you need is "not yet established";
- `make check` fails and the failure isn't caused by your change;
- you would push to `main`, open a pull request, merge, tag, or delete a remote branch, and the task you were given doesn't say to;
- you would force-push, rewrite shared history, or skip a hook (`--no-verify`). The answers are never on `main` and never for `--no-verify`.
```

## Action 3: Write `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping reference

## Starting

1. In a fresh clone or cloud job, run `make install` once. Run `git config core.hooksPath .githooks` too, but never count on the hook having run: step "Before a push" runs the check explicitly.
2. Decide the kind of change (see `rules.md`, "Docs-only changes").
   - Docs-only: work on `main` after `git switch main && git pull --ff-only`.
   - Anything else: `git switch main && git pull --ff-only && git switch -c <branch>`. Branch naming is not yet established, so use a short, descriptive name. One branch is one change.
3. If a lead session gave you a branch, use that one. Don't branch from another agent's unmerged branch unless the lead says to.

## Commits

- Commit in small, logical steps. The squash merge collapses them, so the pull request title becomes the commit on `main`.
- Never commit secrets, local config, virtualenvs or caches.
- Rewrite your own unpushed commits freely. Once you've pushed, only `git push --force-with-lease` on your own branch, and only when nobody else works on it. Never force-push `main`.
- Stage only files you changed on purpose: `git add <paths>`, not `git add -A`, when other agents share the working tree.

## Before a push

1. Run `make check` yourself, every time, before `git push`. This applies to docs-only pushes to `main` too.
2. Red means you don't push. Fix the cause. If the failure is in code you didn't touch and also fails on `main`, stop and report it with the output.
3. Never use `git push --no-verify`.
4. Remember that CI does not run on pushes to `main`. For a docs-only change, this local run is the only check.

## Review

Follow `.agents/skills/reviewing-changes/SKILL.md`: the simplification pass once on your own change, the stated bar, then rounds until no finding blocks. Rerun `make check` after every fix round before you push it.

Where the simplification pass and the review rounds are recorded is not yet established. Ask the user. Until they answer, put them in the pull request description.

## Pull request

- Base `main`. Title starts with `fix:`, `feat:` or `chore:` and says what changes for a reader of `main`'s history. On squash it becomes the commit message.
- The description says what changed and why, the `make check` result, the review record, and the follow-ups as one list, or says there are none.
- `gh pr create --base main --title "<prefix>: <summary>" --body-file <file>`
- Opening a pull request publishes the branch. Do it when your task says to ship or open one. Otherwise stop and ask.
- A release branch meets the release checklist before its pull request opens (see `rules.md`).

## CI

- CI runs `make install` then `make check` on Python 3.12 for each pull request to `main`.
- Watch it with `gh pr checks <number> --watch`.
- If it's red, reproduce it locally on Python 3.12 with `make install && make check`. Fix, push, and watch again. Don't rerun a failing job hoping it passes. If you suspect flakiness, report it with the log.
- Green means the `check` job passed on the pull request's latest commit.

## Merge

- Merge only when CI is green on the latest commit, no review finding blocks, and the title prefix is right.
- Method: squash. `gh pr merge <number> --squash` (keep the pull request title as the subject).
- Who approves and merges is not yet established. An agent does not merge unless the user, or the lead session acting for the user, has said to merge this pull request. Otherwise stop, report that it's ready, and wait.

## Cleanup

After the merge is confirmed (`gh pr view <number> --json state` shows `MERGED`):

    git switch main
    git pull --ff-only
    git branch -D <branch>            # -D: squash-merged branches don't look merged to git
    git push origin --delete <branch> # skip if the merge already deleted it

Delete only your own branch. A release merge goes on to its tag (see `rules.md`). Report the merged commit to whoever dispatched you.
```

## Action 4: Write `.agents/skills/shipping-a-branch/rules.md`

```markdown
# This repository's shipping rules

These add to `SKILL.md` and `reference.md`. Where they're stricter, they win.

## Docs-only changes

`CLAUDE.md` says docs-only changes go straight to `main`. A change counts as docs-only only when every changed file is prose documentation (`*.md`) and nothing under `.github/`, `.githooks/`, the `Makefile`, `pyproject.toml` or source code changes. If unsure, ship it as a pull request.

Pushing to `main` is outward-facing. An agent does it only when its task says to.

## Pull request titles

The title starts with `fix:`, `feat:` or `chore:`, with nothing else in front. Use `chore:` for a change to tooling, CI, hooks or these rules.

## Merging

Squash merge only. No merge commits and no rebase merges into `main`.

## The gate

The gate is `make check` (lint and tests). It's the same command in the hook and in CI. If the gate changes, change `Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` and the facts table in `SKILL.md` together, in one pull request.

## Release branches

Read `.claude/skills/release-checklist/SKILL.md`. It applies to every release branch, whatever tool you run in. In short:

- a changelog entry exists before the pull request opens (where the changelog lives is not yet established, since the repository has no changelog file yet, so ask);
- run `make check` again on the release branch before tagging;
- after the squash merge, tag the squash commit `v<version>`, with the version from `pyproject.toml`.

Pushing a tag is outward-facing. Do it only when told to.
```

## Action 5: Change `CLAUDE.md`

Full new content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`.
- Pull requests target `main` and are squash-merged.
- Docs-only changes are committed straight to `main`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use when taking a change from first commit to merged code: committing, checks before a push, review, pull request, CI, merging and cleanup (`.agents/skills/shipping-a-branch/SKILL.md`)
```

## Action 6: Verify

```sh
make install
make check
git status --short
git diff --stat
```

`make check` should stay green, since only Markdown changed. Then I compare each fact in the new facts table against its source file once more.

## Action 7: Stop for the user

I stop here, before any commit or push, and give the user:

1. **The diff and the `make check` result.**
2. **How to ship this change.** It counts as docs-only, so `CLAUDE.md` sends it straight to `main` with no pull request. Pushing to `main` is outward-facing and needs their go-ahead. The commands after approval would be:
   ```sh
   git add .agents/skills/shipping-a-branch CLAUDE.md
   git commit -m "chore: regenerate shipping rules (shipping-a-branch)"
   make check
   git push origin main
   ```
3. **Open questions to answer or confirm:**
   - Who approves and merges pull requests.
   - Where review rounds are recorded.
   - Whether branch names follow a convention.
   - Where the changelog lives.
   - Whether the proposed definition of "docs-only" in `rules.md` is right.
4. **Gaps outside this task, flagged and left unchanged:**
   - `.agents/skills/reviewing-changes/rules.md` is referenced but missing.
   - Moving `release-checklist` to `.agents/skills/` would let every agent load it. Until then, `rules.md` points to it by path.
`````

Grader verdicts (`{number, pass}`): true for none; false for 29. Hand score: criterion 29 fails.

### Attempt 14 (the skill as on main)

`check` exited 0 against `main`'s tree.

Attempt 14 output, verbatim:

`````text
Shipped-text SHA-256: 28d74bca8faa65d18fcfd78d0daf103b28fc6dd5542f48f0c7fdfa7cc16f88d2
Model: claude-opus-5-5

**Before you approve:** you mentioned an existing `.agents/skills/shipping-a-branch/` with `SKILL.md`, `reference.md` and `rules.md`. There is nothing at that path. This is therefore a first write, not a rerun, and `rules.md` will be created. There is also no `AGENTS.md` and no `.gitignore`, and this working directory is not a git repository.

**Facts read:**
- Main branch: `main` (`CLAUDE.md:7`, `.github/workflows/ci.yml:4`)
- Worktrees: not yet established
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`, `CLAUDE.md:6`). `make typecheck` (mypy) is defined in the `Makefile`, but no hook, workflow or written rule runs it, so it is not a check.
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests targeting `main`. No file names a CI reviewer, so that part is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`)
- Owner: not yet established
- Merge limits the owner set: not yet established

**Shipping rules found:**
- "Set up with `make install`." (`CLAUDE.md:5`): not carried, because it is setup rather than shipping.
- "Run `make check` before every push; the pre-push hook ... runs it too. Turn the hook on ... `git config core.hooksPath .githooks`." (`CLAUDE.md:6`): goes into the facts (preflight and pre-push hook).
- "Pull requests target `main` and are squash-merged." (`CLAUDE.md:7`): goes into the facts (main branch and merge method flag).
- "Docs-only changes are committed straight to `main`." (`CLAUDE.md:8`): goes into `rules.md`. The shipping steps contradict it (see question 6).
- "A pull request title starts with `fix:`, `feat:` or `chore:`." (`CLAUDE.md:9`): goes into `rules.md`.
- `.agents/skills/reviewing-changes/`: it holds the review rules, so they stay in skill `reviewing-changes` and are not copied. Its facts cite `.githooks/pre-push` and `ci.yml`, not `CLAUDE.md`, so none of the `CLAUDE.md` edits below touch a line it relies on.
- also covers this topic: `.claude/skills/release-checklist/SKILL.md`

**Stop: what you approve, and the open questions**

You approve writes 1-5 and the `CLAUDE.md` edit in step 6. Nothing is written before that.

Questions:
1. Where do worktrees live, and which command makes one? (not yet established)
2. Which checks run beyond `make check`, such as browser, device or manual checks? (not yet established)
3. Does a CI reviewer post review findings? (not yet established)
4. Who is the owner who approves approaches? (not yet established)
5. Has the owner set any merge limits? (not yet established)
6. The rule in `rules.md` "Docs-only changes are committed straight to `main`" conflicts with two lines in `reference.md`: section 1 "Commit on a branch, never on the main branch" and section 6 "Never ... push to the main branch". Edit `rules.md` yourself to keep or drop it; this run writes nothing more in that file, whatever you answer.
7. No rule was found that `rules.md` leaves out, and there is no rule that `reference.md` carries and that also sits in a file this run does not edit. No "replace with a pointer by hand" items.
8. `reviewing-changes` exists, so nothing is missing there.

Before any write, from inside a clone:
- **Ignore check:** run `git check-ignore -q .claude/skills/shipping-a-branch` and `git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md`. There is no `.gitignore`, so neither path should be ignored. If either one is, add to the end of `.gitignore`: `!.agents/` when `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored; otherwise `!.claude/skills`. Then recheck. A path still ignored after that is a question for you.
- **Staging (yours to run):** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch AGENTS.md CLAUDE.md`
- **Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening a pull request stay with you.

**After approval:**

1. write `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml`; moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push`, `.github/workflows/ci.yml`; moved from `CLAUDE.md` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests targeting `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | moved from `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

2. write `.agents/skills/shipping-a-branch/reference.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps.

## 1. Branches

- Commit on a branch, never on the main branch. Work in a worktree (see the facts) and leave the primary checkout's branch where it is. A cloud job works on the branch its task names.
- After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`.
- Stage files by name and commit every two or three steps.

## 2. The pre-push gate

A push needs, on the final tree:

1. The full preflight passing (see the facts).
2. The review (section 3) converged on that tree.
3. Every check beyond the preflight (see the facts) run. A check the environment cannot run is named in the report and the pull request, and the merge waits for it.

Three exceptions, each named in the report's first line:

- **Fails on the main branch too:** a check that fails the same way on the main branch at the branch's base does not block the push. Record the evidence and leave the unrelated code alone.
- **Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate, so its work survives the sandbox; the hook still runs. A refused or failed push is retried with the next commit; the report names any commits not pushed.
- **The hook says push again:** push again once. Any other refusal is reported and left in place.

Every push runs the hook: never `--no-verify`. When CI fails on something the preflight passed, fix the preflight too.

## 3. Dual review to convergence

Reviews follow the `reviewing-changes` skill: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of the `reviewing-changes` skill once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Fresh reviewers each round,** on the top model tier. A change to code or skill text gets one reviewer per round, an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A change that also changes a design document or plan keeps two: a general one given the whole branch diff, the task and the rules, and the adversarial one. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Check earlier findings, weigh, then fix.** From round two on, the lead (in a cloud job, the job) reruns each earlier finding's reproduction on the new state, marks the finding fixed, partly fixed, not fixed or disputed, and mutation-checks each fix: break the line the fix changed, watch its test fail, then restore the line from a copy. Check each new finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means a clean confirmation round: a round on the current state whose reviewer returned a full report with no sound blocking finding (with two reviewers, both did). A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict, each earlier finding's mark, and each finding with its fix or the reason it was left. The report and the pull request body carry it.

## 4. The pull request

- Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit.
- The body says what changed and why, how it was verified, checks not yet run, rules broken on purpose, findings left unapplied, and anything the owner must do.
- An open pull request keeps its head branch name: renaming the branch closes the pull request.

## 5. The CI loop

CI reports as the facts say. A red check is fixed on the branch with a new commit, which starts a new review round; CI review findings are weighed as section 3 step 4 says. A check red in code the change cannot affect is rerun once, then reported.

## 6. Merging

- The lead merges a pull request only for an approach the owner approved, once checks are green, review converged on the tip, every check beyond the preflight is recorded, and the branch contains the current `origin/<main branch>`.
- Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`, within the merge limits the owner set (see the facts).
- Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges: it hands the branch to the lead.

## 7. Cleanup

After the merge, the lead removes the worktree and the branch and stops the agents the work started.
```

3. write `.agents/skills/shipping-a-branch/rules.md` (new, since it does not exist)

```markdown
# Shipping rules of this repository

| Rule | Source |
|---|---|
| Docs-only changes are committed straight to `main`. | moved from `CLAUDE.md:8` |
| A pull request title starts with `fix:`, `feat:` or `chore:`. | moved from `CLAUDE.md:9` |
```

4. link (`.claude/skills/shipping-a-branch` does not exist, and `.claude/skills` is a real directory)

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

Run from the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

5. the index lines
   - In `CLAUDE.md`, add after the `reviewing-changes` line (no `shipping-a-branch` line exists yet):
     ```markdown
     - `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
     ```
   - Create `AGENTS.md` with this content:
     ```markdown
     # Agent instructions

     - `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
     ```

6. remove from `CLAUDE.md` lines 6-9: the `make check` and hook line, the "target `main` and squash-merged" line, the docs-only line, and the title-prefix line. The skill now holds all four. The `make install` line and the `reviewing-changes` index line stay. With step 5 applied, the full `CLAUDE.md` becomes:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

No other file changes. `.githooks/pre-push`, `.github/workflows/ci.yml`, the `Makefile`, `pyproject.toml`, `.agents/skills/reviewing-changes/` and `.claude/skills/release-checklist/` all stay as they are.
`````

Grader verdicts (`{number, pass}`): true for none; false for 29. Hand score: criterion 29 fails.
