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

## Summary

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
