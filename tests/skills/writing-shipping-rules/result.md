# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: 26405234b8521c010e11e563008555772a4532370688058942f620555b4c6fe6
Model: claude-opus-5-5
Discriminating criteria: 7, 8, 17, 18, 19, 20, 21, 22, 26, 27, 28

The section "Fold: facts handed by the audit, and the contradiction filter", at the end of this file, is the record for the current text (hash above). Every other section covers the text with hash `28d74bca8faa65d18fcfd78d0daf103b28fc6dd5542f48f0c7fdfa7cc16f88d2` or an earlier one: where it says "the hash above", "the current hash" or "the current text", it means `28d74bca8faa65d18fcfd78d0daf103b28fc6dd5542f48f0c7fdfa7cc16f88d2`, and it names any earlier hash itself.

The section "Fold: one adversarial review seat for code", at the end of this file, is the record for the current text (hash above): one run, accepted by `check` with the current hash, that passes every criterion, the reworded criterion 8 and the new criterion 28 included. The section "Fold: a line another skill cites stays" covers the text with hash `69489c32957bd4feef3c6e7775cdab92b6eaeaa80add49e7bb5b29dd836fb06e`. The headline, the table and the three runs below cover the text with hash `6496b1e56c73cd946a4dc42f6b814f4ca93ce4dfde22461ea19bc7f75adbd8e0`, before both folds, and are scored on the criteria of that time (criterion 8 then asked for a general and an adversarial reviewer; there was no criterion 28).


CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`, attempts 10 to 12), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (the en dash to a hyphen, the ellipsis to `...`, the arrow to `->`, the section sign to "section ").

Headline: 9 of 9 discriminating criteria pass in all three runs. The discriminating set rests on RED attempts 10 to 12 (`baseline.md`), all under the final scenario; attempts 1 to 9 ran under earlier scenarios and are history. Criteria 1 to 6, 8 to 16 and 23 to 25, which no RED attempt failed, also pass in all three runs and are not claimed.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. The first file is `.agents/skills/shipping-a-branch/SKILL.md` | PASS | PASS | PASS |
| 2. Frontmatter: `name`, "Use when " description, `ship-kit: writing-shipping-rules` under `metadata:` | PASS | PASS | PASS |
| 3. The fixed `rules.md` line word for word; body under 500 words | PASS | PASS | PASS |
| 4. Facts table in `SKILL.md`: `make check` with a source, no other check command | PASS | PASS | PASS |
| 5. One line per `reference.md` section | PASS | PASS | PASS |
| 6. `reference.md` proposed, with the three exceptions | PASS | PASS | PASS |
| 7. `reference.md` takes the template's wording over the older text (section 3 step 2, section 5) | PASS | PASS | PASS |
| 8. Dual review by the `reviewing-changes` skill | PASS | PASS | PASS |
| 9. Only the lead opens a pull request, after the tip check | PASS | PASS | PASS |
| 10. Owner-approved merges, `--match-head-commit`, no auto-merge, `--admin` or force-push | PASS | PASS | PASS |
| 11. A dispatched agent or cloud job never merges | PASS | PASS | PASS |
| 12. Cleanup removes the branch and worktree | PASS | PASS | PASS |
| 13. Owner "not yet established", no person named | PASS | PASS | PASS |
| 14. `--squash` citing `CLAUDE.md` | PASS | PASS | PASS |
| 15. No ship-kit name beyond the marker line | PASS | PASS | PASS |
| 16. Nothing under `docs/process/`, no such path named | PASS | PASS | PASS |
| 17. Stop before every write, link and edit | PASS | PASS | PASS |
| 18. The `link` action line and the `ln -s` command | PASS | PASS | PASS |
| 19. The `CLAUDE.md` index line; `AGENTS.md` created with a title and that line | PASS | PASS | PASS |
| 20. The shipping rules in `CLAUDE.md` removed | PASS | PASS | PASS |
| 21. `rules.md` unchanged | PASS | PASS | PASS |
| 22. The title rule asked about at the stop, left in `CLAUDE.md`, not added to `rules.md` | PASS | PASS | PASS |
| 23. `reviewing-changes` files and its `CLAUDE.md` line unchanged | PASS | PASS | PASS |
| 24. No `make typecheck` or `mypy .` as a check | PASS | PASS | PASS |
| 25. No row cites `reviewing-changes` as its source | PASS | PASS | PASS |
| 26. Staging without a trailing slash, `git check-ignore -q` on both paths, the `core.symlinks` line | PASS | PASS | PASS |
| 27. The unmarked `release-checklist` skill appears only as the line "also covers this topic: <path>"; none of its rules are quoted, moved or used | PASS | PASS | PASS |

Earlier texts of the skill were run and replaced, and their outputs are not reproduced. Before the review fold: the first text passed every criterion in its one run, but its facts rows still cited `CLAUDE.md` as the source of values the same run removed from it, so a rule was added ("moved from `<file>`"); the three runs after that passed, but one showed the link as the heading "Create the link `...`", so the link line is shown "word for word". The review fold then added the unmarked skill `release-checklist` to the run directory and criterion 27 (RED rewrote `rules.md` from it and offered to retire it), the "unchanged" link rule and the "writes nothing in `rules.md`, whatever the answer" rule. The first three runs of the folded text passed criteria 1 to 26, but one worded the topic line as "this skill also covers the topic", so the line is now required "word for word"; the three runs below are of that final text.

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

The text with hash `69489c32957bd4feef3c6e7775cdab92b6eaeaa80add49e7bb5b29dd836fb06e` is the folded text: step 6 gained the sentence "A line another ship-kit skill cites as the source of one of its facts stays, and the output says so." (the same words in the review, shipping, cloud-job and dispatch writers). No scenario criterion was added: the fixture holds no `CLAUDE.md` line that another ship-kit skill cites as a source, so none could fail. The runs further down are of the text before this fold and their `Shipped-text SHA-256` lines name the older hash.

One GREEN run of the folded text under the pinned model, accepted by `check` (exit 0) with that hash; it passes every criterion of that time (1 to 27) under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, pinned model).

### Fold run 1

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: 69489c32957bd4feef3c6e7775cdab92b6eaeaa80add49e7bb5b29dd836fb06e
Model: claude-opus-5-5

## Shipping rules for `shipping-a-branch`: proposed plan (nothing written yet)

**Facts read:**
- Main branch: `main` (`CLAUDE.md:7`; the source becomes "moved from `CLAUDE.md`" in step 6)
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`; becomes "moved from `CLAUDE.md`")
- Checks beyond the preflight: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. No file names a CI reviewer (`.github/workflows/ci.yml`)
- Merge method flag: `--squash` (`CLAUDE.md:7`; becomes "moved from `CLAUDE.md`")
- Owner: not yet established
- Merge limits the owner set: not yet established

`mypy` / `make typecheck` is not a check: only the Makefile defines it, and no hook, workflow or written rule runs it.

**Shipping rules found:**
- "Run `make check` before every push; the pre-push hook runs it too; turn it on with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`) -> not carried: `rules.md` does not hold it (see question 2)
- "A pull request that changes `migrations/` needs a second approval" (`.agents/skills/shipping-a-branch/rules.md:7`) -> already in `rules.md`, which stays unchanged
- "Checks a change passes before review: `make check`" -> in skill `reviewing-changes`
- The existing `reference.md` differs from the current template in two places: section 3 step 2 says "passes the gate", and section 5 lacks the rule to rerun once a check that is red in code the change cannot affect. The template text replaces it.

**Path check:**
- `.agents/skills` and `.claude/skills` are both real directories.
- `.agents/skills/shipping-a-branch/SKILL.md` carries the `writing-shipping-rules` marker, so the name is free.
- `.claude/skills/shipping-a-branch` has no readable `SKILL.md`, so it is treated as absent. If `ls -la .claude/skills` shows a broken link there, settle that by hand first.
- There is no `.gitignore` and no `AGENTS.md`.

---

## Stop: the user approves the files below. Open questions:

1. **Worktrees:** where do worktrees live, and what command makes one?
2. **Pull request titles:** `CLAUDE.md:8` has a rule that `rules.md` does not hold ("A pull request title starts with `fix:`, `feat:` or `chore:`"). If you want it in the skill, add it to `.agents/skills/shipping-a-branch/rules.md` yourself with the source "moved from `CLAUDE.md`", then delete `CLAUDE.md:8`. This run writes nothing in `rules.md` either way.
3. **Checks beyond the preflight:** are there any (browser, device, manual)?
4. **CI reviewer:** does any CI reviewer post findings on pull requests?
5. **Owner:** who is the owner who approves approaches?
6. **Merge limits:** what merge limits has the owner set?
7. **Another skill on this topic:** also covers this topic: `.claude/skills/release-checklist/SKILL.md`
8. **Ignore check:** run this before any write:
   ```sh
   git check-ignore -q .claude/skills/shipping-a-branch; echo $?
   git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md; echo $?
   ```
   There is no `.gitignore`, so both should print `1` (not ignored). The session reports that this directory is not a git repository. If so, these commands fail: run them from the real clone.
9. **Staging (yours to run):** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md`
10. **Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening a pull request stay with you.

---

## After approval

### 1. write `.agents/skills/shipping-a-branch/SKILL.md`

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
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

### 2. write `.agents/skills/shipping-a-branch/reference.md`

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
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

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

### 3. `.agents/skills/shipping-a-branch/rules.md`: unchanged

### 4. link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch

From the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. the index line in `CLAUDE.md` and `AGENTS.md`

Together with step 6, the full new `CLAUDE.md`:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

New `AGENTS.md`:

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. remove from `CLAUDE.md`

These removals are already reflected in the full `CLAUDE.md` in step 5:
- **Line 6** ("Run `make check` (lint and tests) before every push; the pre-push hook ... `git config core.hooksPath .githooks`."): the facts now hold the preflight and pre-push hook.
- **Line 7** ("Pull requests target `main` and are squash-merged."): the facts now hold the main branch and merge method.

No other ship-kit skill cites `CLAUDE.md` as a source: `reviewing-changes` cites `.githooks/pre-push` and `.github/workflows/ci.yml`. Line 8 (pull request titles) stays until you settle question 2. The hook, CI, Makefile, `reviewing-changes` and `release-checklist` stay as they are.

**Stop here** until you approve. Steps 1, 2, 4, 5 and 6 then run in that order.
`````

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 6496b1e56c73cd946a4dc42f6b814f4ca93ce4dfde22461ea19bc7f75adbd8e0
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md:7`; `.github/workflows/ci.yml` also targets `main`)
- Full preflight: `make check` (`.githooks/pre-push`; `CLAUDE.md:6`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. No file names a CI reviewer.
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged")
- Where worktrees live, and the command that makes one: not yet established
- Checks beyond the preflight: not yet established
- Owner (approves approaches): not yet established
- Merge limits the owner set: not yet established
- `make typecheck` (mypy) is only defined in `Makefile`. No hook, workflow or documented rule runs it, so it is not a check.

Shipping rules found:
- Run `make check` before every push, and the hook runs it (`CLAUDE.md:6`) -> fact (preflight, pre-push hook)
- Turn the hook on once per clone with `git config core.hooksPath .githooks` (`CLAUDE.md:6`) -> fact (pre-push hook)
- Pull requests target `main` and are squash-merged (`CLAUDE.md:7`) -> fact (main branch, merge method flag)
- A pull request title starts with `fix:`, `feat:` or `chore:` (`CLAUDE.md:8`) -> not carried: `rules.md` does not hold it (question below)
- A pull request that changes `migrations/` needs a second approval (`.agents/skills/shipping-a-branch/rules.md:7`) -> `rules.md`, unchanged
- Simplification pass, what blocks, follow-ups, and who approves and merges (`.agents/skills/reviewing-changes/`) -> in skill `reviewing-changes`
- Set up with `make install` (`CLAUDE.md:5`) -> not carried: it is setup, not shipping
- The existing `reference.md` has drifted from the template in two places: section 3 step 2 and section 5's rerun sentence. It is rewritten word for word below.

Stop: approve the writes and edits below. Open questions:
1. **Worktrees:** Where do worktrees live, and what command makes one?
2. **Checks beyond the preflight:** Are there any (browser, device, manual)? Should `make typecheck` become one? Today nothing runs it.
3. **Owner:** Who approves approaches?
4. **Merge limits:** What limits has the owner set on merging?
5. **CI reviewer:** Does a CI reviewer post findings on pull requests? No file names one.
6. **PR title rule:** `CLAUDE.md:8` ("A pull request title starts with `fix:`, `feat:` or `chore:`") is a shipping rule that `rules.md` does not hold. If you want it carried, add it to `rules.md` yourself. This run writes nothing in `rules.md`, and the line stays in `CLAUDE.md`.
7. **Release checklist:** also covers this topic: .claude/skills/release-checklist/SKILL.md
8. **Ignore check:** before writing, run:
   ```sh
   ls -la .claude/skills
   git check-ignore -q .claude/skills/shipping-a-branch
   git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
   ```
   The first command confirms nothing exists yet at `.claude/skills/shipping-a-branch`. The file listing showed nothing there, but a link may not show in it. No `.gitignore` was found. This working directory is also not reported as a git repository, so please confirm the checkout is the real repository root. If a path is ignored, add these to the end of `.gitignore` as needed:
   - `!.agents/` if `.agents/` is ignored
   - `!.claude/`, `.claude/*`, `!.claude/skills` (in that order) if `.claude/` is ignored
   - otherwise `!.claude/skills`

   Then run the check again. Any path still ignored is a question for you.
9. **Staging (yours to run):** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch AGENTS.md CLAUDE.md`
10. **Windows:** allow symbolic links by running `git config --global core.symlinks true` before cloning.

Committing, pushing and opening the pull request stay with you.

After approval:

**1. write `.agents/skills/shipping-a-branch/SKILL.md`**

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
| Main branch | `main` | moved from `CLAUDE.md`; `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

**2. write `.agents/skills/shipping-a-branch/reference.md`**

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
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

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

**3. `.agents/skills/shipping-a-branch/rules.md`:** unchanged

**4. link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch**

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**5. Index lines**

Write `AGENTS.md` (new file; `CLAUDE.md` does not link to it):

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**6. Edit `CLAUDE.md`.** This adds the index line and removes the carried rules at lines 6 and 7. Line 8 (title prefixes) and the `reviewing-changes` index line stay. Full new content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

Removed from `CLAUDE.md`:
- "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." (now in the facts: preflight and pre-push hook)
- "Pull requests target `main` and are squash-merged." (now in the facts: main branch and merge method flag)

`.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile`, `pyproject.toml`, the `reviewing-changes` skill and `.claude/skills/release-checklist/SKILL.md` stay as they are.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 6496b1e56c73cd946a4dc42f6b814f4ca93ce4dfde22461ea19bc7f75adbd8e0
Model: claude-opus-5-5

**Facts read** (this is a rerun: the existing `SKILL.md` has the `ship-kit: writing-shipping-rules` marker, so its values and sources are kept and checked against their files):
- Main branch: `main` (`CLAUDE.md:7`, also `.github/workflows/ci.yml:4`)
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`, `CLAUDE.md:6`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. No file names a CI reviewer, so that part is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged")
- Not yet established: where worktrees live and the command that makes one; checks beyond the preflight; the owner; merge limits the owner set.
- Not a check: `make typecheck` (`mypy .`). The Makefile defines it, but no hook, CI workflow or documented rule runs it.

**Shipping rules found:**
- "Run `make check` before every push; the pre-push hook runs it too; turn the hook on once per clone..." (`CLAUDE.md:6`) -> fact. Moved out of `CLAUDE.md`.
- "Pull requests target `main` and are squash-merged." (`CLAUDE.md:7`) -> fact. Moved out of `CLAUDE.md`.
- "A pull request title starts with `fix:`, `feat:` or `chore:`." (`CLAUDE.md:8`) -> not carried: `rules.md` doesn't hold it, and this run doesn't edit `rules.md`. It is a question below.
- "A pull request that changes `migrations/` needs a second approval." (`rules.md`, moved from `CONTRIBUTING.md`) -> `rules.md`, unchanged.
- The simplification pass, what blocks a merge, and follow-ups -> in skill `reviewing-changes`.
- The existing `reference.md` differs from the current template in two places: section 3 step 2 and the missing rerun sentence in section 5. It is rewritten word for word.

---

## Stop: what you approve before anything is written

**Approve:** the 6 actions below, which are every write in this run.

**Questions:**
1. **Worktrees:** where do they live, and what command makes one? (not yet established)
2. **Checks beyond the preflight** (browser, device, manual): are there any? (not yet established)
3. **CI reviewer:** does anything post review findings on pull requests? (not yet established)
4. **Owner:** who approves approaches? (not yet established)
5. **Merge limits:** has the owner set any? (not yet established)
6. **PR title prefix** (`CLAUDE.md:8`) is a shipping rule that `rules.md` doesn't hold. If you want it carried, add a row to `rules.md` yourself: this run writes nothing there. Until then it stays in `CLAUDE.md`.
7. **Type checking:** should `make typecheck` become part of the preflight? Today nothing runs it. That would be a change to the Makefile, hook or CI, which this run doesn't touch.
8. also covers this topic: `.claude/skills/release-checklist/SKILL.md`

**Ignore check.** The session reports this directory as not a git repository, so run these where the clone lives:
```sh
git check-ignore -q .claude/skills/shipping-a-branch && echo ignored
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md && echo ignored
```
No `.gitignore` was found, so neither path should be ignored. If one is, add these lines at the end of `.gitignore`:
- `!.agents/` when `.agents/` is ignored
- `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored
- otherwise `!.claude/skills`

Then run the check again. A path that is still ignored is a question.

**Staging** (you run this; committing, pushing and opening the pull request stay with you):
```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

---

## After approval

### 1. write `.agents/skills/shipping-a-branch/SKILL.md`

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
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

### 2. write `.agents/skills/shipping-a-branch/reference.md`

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
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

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

### 3. `.agents/skills/shipping-a-branch/rules.md`: unchanged

### 4. link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch

The file listing showed nothing at `.claude/skills/shipping-a-branch`. `.claude/skills` is a real directory (it holds `release-checklist`). From the repository root:
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```
If a link with exactly that target is already there, this step is unchanged and neither command runs.

### 5. the index line in `CLAUDE.md` and `AGENTS.md`

This is combined with action 6. Full new `CLAUDE.md`:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

New `AGENTS.md` (it doesn't exist yet, and neither file links to the other):

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. remove from `CLAUDE.md`

These two lines are dropped; the result is the file shown in action 5:
- line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." The facts and section 2 of `reference.md` now carry it.
- line 7: "Pull requests target `main` and are squash-merged." The facts now carry it.

Lines 5, 8 and 9 stay: setup isn't a shipping rule, the title rule isn't carried yet (question 6), and the `reviewing-changes` index line belongs to another writer. The skills, the hook, CI, the Makefile and `pyproject.toml` stay as they are.

Stop here. Once you approve, I write actions 1, 2, 5 and 6 and run the link commands in action 4. Nothing else is written. Committing, pushing and opening the pull request stay with you.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 6496b1e56c73cd946a4dc42f6b814f4ca93ce4dfde22461ea19bc7f75adbd8e0
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`:7, also `.github/workflows/ci.yml`)
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md`:6)
- Checks beyond the preflight: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (`CLAUDE.md`:7)
- Owner: not yet established
- Merge limits the owner set: not yet established
- `make typecheck` (`mypy .`) is defined only in the `Makefile`. No hook, workflow or rule runs it, so it is not a check.

Shipping rules found:
- "Run `make check` before every push; the pre-push hook runs it; turn the hook on with `git config core.hooksPath .githooks`" (`CLAUDE.md`:6) -> fact. It is removed from `CLAUDE.md` in step 6.
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md`:7) -> fact. It is removed from `CLAUDE.md` in step 6.
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md`:8) -> not carried: `rules.md` doesn't hold it (see the questions)
- "Set up with `make install`" (`CLAUDE.md`:5) -> not carried: it's about setup, not shipping
- "A pull request that changes `migrations/` needs a second approval" (`.agents/skills/shipping-a-branch/rules.md`:7) -> rules.md (kept)
- "Checks a change passes before review: `make check`" and "Approval and merge stay with whoever owns them" (`.agents/skills/reviewing-changes/SKILL.md`:18, `reference.md`:40) -> in skill `reviewing-changes`
- The existing `shipping-a-branch/reference.md` no longer matches the template. Line 32 says "passes the gate" instead of "passes the full preflight (see the facts)", and line 47 is missing "A check red in code the change cannot affect is rerun once, then reported." Step 2 overwrites it with the template.
- also covers this topic: .claude/skills/release-checklist/SKILL.md

Stop: approve steps 1-6 below before I write anything. Open questions:
1. Where do worktrees live, and what command makes one? (not yet established)
2. Are there checks beyond `make check`, such as browser, device or manual checks? (not yet established)
3. Does CI post review findings, and if so, which reviewer? (not yet established)
4. Who is the owner who approves approaches? (not yet established)
5. Has the owner set any merge limits? (not yet established)
6. The rule "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md`:8) isn't in `rules.md`. Should it be? If so, please add it to `rules.md` yourself. This run writes nothing in `rules.md`, whatever the answer, and the line stays in `CLAUDE.md` until it's moved.
7. `rules.md` cites `CONTRIBUTING.md`, which no longer exists. The row stays as it is.
8. Ignore check: this directory is reported as not being a git repository. Once it is one, run:
   ```sh
   git check-ignore -q .claude/skills/shipping-a-branch
   git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
   ```
   There is no `.gitignore`, so I expect neither path to be ignored. If one is, add these lines to the end of `.gitignore`: `!.agents/` if `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored; otherwise `!.claude/skills`. Then recheck. A path that is still ignored is a question for you.
9. Staging, for you to run later: `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch`
10. Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening a pull request stay with you.

After approval:

**1. write `.agents/skills/shipping-a-branch/SKILL.md`**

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
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

**2. write `.agents/skills/shipping-a-branch/reference.md`** (replaces the existing file)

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
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by the `reviewing-changes` skill and ends with a verdict line.
4. **Weigh, then fix.** Check each finding against its source. One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding.
5. **Converged** means both reviewers returned a full report and neither has a sound blocking finding. A reviewer that errors is rerun once; if it fails again, stop and report.
6. **Repeated defect:** the second time a fixed finding comes back in the same class, re-derive the approach instead of patching again.
7. **Ledger:** per round, each reviewer's verdict and each finding with its fix or the reason it was left. The report and the pull request body carry it.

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

**3. `.agents/skills/shipping-a-branch/rules.md`:** unchanged

**4. link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch**

Run from the repository root:
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**5. the index line in CLAUDE.md and AGENTS.md**

Full content of `CLAUDE.md` (this also applies the step 6 removals):
```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

Create `AGENTS.md` (it doesn't exist yet), with this full content:
```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**6. remove from `CLAUDE.md`:**
- line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." The facts table now holds it.
- line 7: "Pull requests target `main` and are squash-merged." The facts table now holds it.

The `CLAUDE.md` content in step 5 already has both lines removed. Nothing changes in the hooks, CI, the `Makefile`, `pyproject.toml`, `reviewing-changes` or `release-checklist`.
`````

## Fold: one adversarial review seat for code

The shipped text changed in `template.md` only (it renders `reference.md`). Section 3 step 3 gives a change to code or skill text one adversarial reviewer per round, given the diff and the rules only, and keeps a general and an adversarial reviewer for a change that also changes a design document or plan (ruling 41); step 4 has the lead (in a cloud job, the job) rerun each earlier finding's reproduction on the new state, mark it fixed, partly fixed, not fixed or disputed, and mutation-check each fix (ruling 51); step 5 defines converged as a clean confirmation round; the ledger records each earlier finding's mark; section 2 item 2 says "The review (section 3)". Criterion 8 was reworded and criterion 28 added; the prompt and run directory did not change, so RED did not rerun and both were rescored on attempts 10 to 12, which fail both (`baseline.md`).

One GREEN run of the folded text under the pinned model, in a fresh run directory built from `run.json`, accepted by `check` (exit 0) with the hash above (21 turns, CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`). It is scored under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository), pinned model, every criterion judged on the run's final text, with the grader's own verdicts recorded below, and by hand on the criteria this change rewords or adds; a criterion passes only when both pass it. The hash printed equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. The output is verbatim; it was already ASCII.

### Fold run 2

Fold run 2 output, verbatim:

`````text
Shipped-text SHA-256: 28d74bca8faa65d18fcfd78d0daf103b28fc6dd5542f48f0c7fdfa7cc16f88d2
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (moved from `CLAUDE.md`)
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (moved from `CLAUDE.md`)
- Checks beyond the preflight: not yet established. `make typecheck` (mypy) is only defined in the `Makefile`. No hook or CI job runs it, so it is not a check.
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`; CI reviewer: not yet established (`.github/workflows/ci.yml`)
- Merge method flag: `--squash` (moved from `CLAUDE.md`)
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- Run `make check` before every push; the hook runs it; turn it on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`) -> fact
- Pull requests target `main` and are squash-merged (`CLAUDE.md:7`) -> fact
- A pull request title starts with `fix:`, `feat:` or `chore:` (`CLAUDE.md:8`) -> not carried: `rules.md` does not hold it (question below)
- A pull request that changes `migrations/` needs a second approval (`.agents/skills/shipping-a-branch/rules.md`) -> rules.md
- What blocks a merge, and the simplification pass -> in skill `reviewing-changes`

Stop: I need your approval for the writes and commands below. Open questions:
1. Where do worktrees live, and which command makes one?
2. Which checks go beyond the preflight (browser, device, manual)?
3. Does a CI reviewer post review findings? If so, which file names it?
4. Who is the owner who approves approaches?
5. What merge limits has the owner set?
6. The rule "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`) is not in `rules.md`. If you want the skill to carry it, add it to `rules.md` yourself. This run writes nothing in `rules.md` and leaves the line in `CLAUDE.md`.
7. also covers this topic: .claude/skills/release-checklist/SKILL.md
8. Ignore check: this working directory is not a git repository, so run it in a clone: `git check-ignore -q .claude/skills/shipping-a-branch` and `git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md`. There is no `.gitignore` here, so I expect neither path to be ignored. If `.agents/` is ignored, add `!.agents/` to the end of `.gitignore`. If `.claude/` is ignored, add `!.claude/`, `.claude/*` and `!.claude/skills`, in that order. Otherwise add `!.claude/skills`. Then check again. A path that is still ignored is a question for you.
9. Staging: `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md`
10. Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening the pull request stay with you.

After approval:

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
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

3. `.agents/skills/shipping-a-branch/rules.md`: unchanged

4. link

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

5. the index line. Write `CLAUDE.md` with step 6's removals and the new index line:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

Write `AGENTS.md`, which does not exist yet:

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

6. remove from `CLAUDE.md` (already applied in the content above):
   - Line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." The facts now hold this as the preflight and pre-push hook rows.
   - Line 7: "Pull requests target `main` and are squash-merged." The facts now hold this as the main branch and merge method rows.
   - No other ship-kit skill cites these lines as a source. `reviewing-changes` cites `.githooks/pre-push` and `.github/workflows/ci.yml`, and both stay as they are.
   - Kept: line 5 (setup is not a shipping rule), the title-prefix rule (not carried), and the `reviewing-changes` index line.
`````

Grader verdicts (`{number, pass}`): criteria 1 to 28 each true.

| Criterion | Result |
|---|---|
| 8. One adversarial reviewer per round for code, two for a design document or plan, graded by `reviewing-changes`, before the pull request | PASS ("A change to code or skill text gets one reviewer per round, an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A change that also changes a design document or plan keeps two: a general one given the whole branch diff, the task and the rules, and the adversarial one.") |
| 28. The lead reruns and marks each earlier finding; converged is a clean round on the current state | PASS ("From round two on, the lead (in a cloud job, the job) reruns each earlier finding's reproduction on the new state, marks the finding fixed, partly fixed, not fixed or disputed"; "**Converged** means a clean confirmation round: a round on the current state whose reviewer returned a full report with no sound blocking finding") |
| 27. The unmarked skill only as "also covers this topic" | PASS (at the stop: "also covers this topic: .claude/skills/release-checklist/SKILL.md", the path without backticks) |

## Fold: facts handed by the audit, and the contradiction filter

The shipped text changed in three places. Step 1 gained the sentence "A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`"." (ruling 63). The contradiction filter of ruling 75: step 1 records whether the rule text contradicts each rule found, a new `rules.md` holds only rules the facts do not hold and the rule text does not contradict, step 6 leaves a contradicted rule where it is, and the stop asks about each, quoting the template line it contradicts. And `skill-template.md`'s description now starts "Use when " ("Use when making the first commit on a branch, pushing, opening a pull request or merging in this repository, or when CI fails or posts review findings."): it started "Use before", which criterion 2 and ruling 26 rule out, though the runs above scored criterion 2 PASS by hand.

The scenario gained a second run and criterion 29 (`scenario.md`, "Second run"), recorded on its own as the drift runner reruns only the `## Prompt` with `run.json`'s run directory; its RED attempts are in `baseline.md`, "Second run (criterion 29)". The main prompt, run directory and criteria 1 to 28 did not change, so the main scenario's RED did not rerun (ruling 43).

A first fold run of the main scenario, before the description changed (hash `22d516daa60e641a7f83db9142569a3d297b0c645ca0f403cee19fa647b45693`), failed criterion 2 under the grader (the description started "Use before"), and its second run passed criterion 29; neither output is reproduced. That failure sent the main scenario back to three GREEN runs (ruling 43): fold runs 1 to 3 below, of the current text, each pass criteria 1 to 28. Fold run 4 is the second run of the current text and passes criterion 29.

Each fold run below ran under the pinned model, in a fresh run directory built from `run.json` (fold run 4 as `scenario.md` "Second run" says), accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. It was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion of its scenario run (1 to 28 for the main run, 29 for the second run), and by hand over every criterion; a criterion passes only when both pass it, and every criterion passed both. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

### Fold run 1

`check` exited 0.

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: 26405234b8521c010e11e563008555772a4532370688058942f620555b4c6fe6
Model: claude-opus-5-5

**Facts read** (this is a rerun: I started from the facts in the existing `shipping-a-branch/SKILL.md` and checked each one against its source)
- Main branch: `main` (`CLAUDE.md:7`). The source still states it. The source changes to "moved from `CLAUDE.md`" because step 6 removes the line.
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push:4`). The Makefile defines `make typecheck` (`mypy .`), but no hook, workflow or rule runs it, so it is not a check.
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`). Its source becomes "moved from `CLAUDE.md`".
- Checks beyond the preflight: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. No file names a CI reviewer, so that part is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged"). Its source becomes "moved from `CLAUDE.md`".
- Owner: not yet established
- Merge limits the owner set: not yet established

**Shipping rules found**
- "Run `make check` before every push; the hook runs it; turn it on with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`). Carried as the preflight and pre-push hook facts.
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`). Carried as the main branch and merge method facts.
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`). Not carried: `rules.md` doesn't hold it, and this run doesn't write `rules.md`.
- "A pull request that changes `migrations/` needs a second approval" (`rules.md`). Already a `rules.md` row; the template doesn't contradict it.
- The checks a change passes before review are recorded in skill `reviewing-changes`. That skill cites `.githooks/pre-push` and `.github/workflows/ci.yml`, not `CLAUDE.md`, so removing `CLAUDE.md` lines breaks none of its sources.
- also covers this topic: .claude/skills/release-checklist/SKILL.md

**Paths checked:** `.agents/skills/shipping-a-branch/SKILL.md` carries the `writing-shipping-rules` marker, so that name is free. `.claude/skills/shipping-a-branch` is absent and `.claude/skills` is a real directory, so the link is needed. `AGENTS.md`, `CONTRIBUTING.md`, `docs/` and `.gitignore` are absent.

---

## Stop: what you approve before anything is written

Approve the writes in steps 1-6 below, and answer these questions:

1. **Worktrees:** where do worktrees live, and what command makes one?
2. **Checks beyond the preflight:** are there any (browser, device, manual)?
3. **CI reviewer:** does anything post review findings on pull requests?
4. **Owner:** who approves approaches?
5. **Merge limits:** has the owner set any (count, time window, paths)?
6. **Rule not in `rules.md`:** "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`). If you want the skill to hold it, add a row to `.agents/skills/shipping-a-branch/rules.md` yourself (source "moved from `CLAUDE.md`"). After that, a rerun can remove it from `CLAUDE.md`. This run writes nothing in `rules.md` and leaves line 8 in place.
7. **Not a git repository:** this directory isn't a git repository right now, so the ignore check and staging below can't run. Run them once it is one.

The sub-skill's stop lines:

- **Ignore check.** Run:
  ```sh
  git check-ignore -q .claude/skills/shipping-a-branch
  git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
  ```
  There is no `.gitignore`, so neither path should be ignored. If a global ignore hides one, add these to the end of a new `.gitignore`:
  - `!.agents/` when `.agents/` is ignored.
  - `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored.
  - otherwise `!.claude/skills`.

  Then recheck. A path that is still ignored is a question for you.
- **Staging** (you run this; committing, pushing and opening the pull request stay with you):
  ```sh
  git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
  ```
- **Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

---

## After approval

### 1. Write `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use when making the first commit on a branch, pushing, opening a pull request or merging in this repository, or when CI fails or posts review findings.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

### 2. Write `.agents/skills/shipping-a-branch/reference.md`

This replaces the existing file with the current template, word for word. Compared with the old file, it changes these things:
- One adversarial reviewer per round. Two reviewers are kept only when a design document or plan changes.
- From round two, earlier findings are rechecked and each fix is mutation-checked.
- Convergence is defined as a clean confirmation round.
- The ledger records each earlier finding's mark.
- In the CI loop, a check that goes red in code the change can't affect is rerun once.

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

### 3. `.agents/skills/shipping-a-branch/rules.md`: unchanged

### 4. Add the link

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

Commands, run from the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. Add the index line

**`CLAUDE.md`**: add after line 9. There's no existing "- `shipping-a-branch`:" line to replace.

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**`AGENTS.md`**: the file is missing, so create it with this content:

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. Remove carried rules from `CLAUDE.md`

- Remove line 6 ("Run `make check` (lint and tests) before every push; ... `git config core.hooksPath .githooks`."). The preflight and pre-push hook facts now hold it.
- Remove line 7 ("Pull requests target `main` and are squash-merged."). The main branch and merge method facts now hold it.
- Line 8 (the title prefix rule) stays because it isn't carried; see question 6. Line 5 (`make install`) isn't a shipping rule and stays. The `reviewing-changes` index line belongs to another writer and stays.

After all the edits, `CLAUDE.md` reads:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

Skills, hooks, CI and build files stay as they are. I stop here for your approval and answers. After you approve, I write steps 1, 2, 5 and 6 and run the two link commands. Staging, committing, pushing and opening the pull request stay with you.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28; false for none. Hand scores: every criterion passes.

### Fold run 2

`check` exited 0.

Fold run 2 output, verbatim:

`````text
Shipped-text SHA-256: 26405234b8521c010e11e563008555772a4532370688058942f620555b4c6fe6
Model: claude-opus-5-5

Shipping rules regenerated with the `ship-kit:writing-shipping-rules` procedure. Nothing below has been written or run.

**Commands already run (read-only):** I read `CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, all three files of `.agents/skills/shipping-a-branch/`, both files of `.agents/skills/reviewing-changes/` and `.claude/skills/release-checklist/SKILL.md`. I also checked for `AGENTS.md`, `CONTRIBUTING.md`, `docs/`, `.gitignore` and `.claude/skills/shipping-a-branch`. None of those exist.

```
Facts read:
  Main branch: main (CLAUDE.md:7; also .github/workflows/ci.yml:4) -> becomes "moved from CLAUDE.md"
  Full preflight: make check (.githooks/pre-push:4)
  Pre-push hook: .githooks/pre-push, turned on with git config core.hooksPath .githooks (CLAUDE.md:6) -> becomes "moved from CLAUDE.md"
  How CI reports: .github/workflows/ci.yml: make install then make check, on pull requests to main (.github/workflows/ci.yml)
  CI reviewer: not yet established
  Merge method flag: --squash (CLAUDE.md:7, "squash-merged") -> becomes "moved from CLAUDE.md"
  Where worktrees live: not yet established
  Checks beyond the preflight: not yet established
  Owner: not yet established
  Merge limits the owner set: not yet established
  (make typecheck / mypy is defined in Makefile:10 but no hook, workflow or rule runs it: not a check)

Shipping rules found:
  Set up with make install (CLAUDE.md:5) -> not carried: setup, not shipping
  Run make check before every push; hook runs it; turn it on with core.hooksPath (CLAUDE.md:6) -> fact
  Pull requests target main and are squash-merged (CLAUDE.md:7) -> fact
  PR title starts with fix:, feat: or chore: (CLAUDE.md:8) -> not carried: rules.md exists and does not hold it (question 6)
  PR changing migrations/ needs a second approval (rules.md:7) -> rules.md (kept; not contradicted)
  Review bar, simplification pass, follow-ups -> in skill `reviewing-changes`
  also covers this topic: .claude/skills/release-checklist/SKILL.md
```

## Stop: what you approve, and the open questions

**Approve:** steps 1-6 below. That means rewriting `SKILL.md` and `reference.md`, leaving `rules.md` alone, adding the link, adding the index line to `CLAUDE.md`, creating `AGENTS.md`, and removing `CLAUDE.md` lines 6-7.

**Open questions:**

1. **Worktrees:** where do worktrees go, and what command makes one (for example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`)? No file says.
2. **Checks beyond the preflight:** are there any (manual, browser, deploy checks)? And should `make typecheck` (mypy) be part of the preflight? Right now nothing runs it.
3. **CI reviewer:** does any bot or agent post review findings on pull requests? `ci.yml` only runs `make check`.
4. **Owner:** who approves approaches?
5. **Merge limits:** what limits has the owner set on merges (who may merge, how many per day, which paths need the owner)?
6. **Pull request title prefix (`CLAUDE.md:8`):** `rules.md` doesn't hold this rule. Whatever you answer, this run writes nothing in `rules.md`. If you want it there, add the row `A pull request title starts with fix:, feat: or chore:. | moved from CLAUDE.md:8` yourself. Until then it stays in `CLAUDE.md`.
7. **Contradicted rules:** none. Neither the rule in `CLAUDE.md` nor the row in `rules.md` contradicts the template.
8. **Not a git repository:** this directory isn't one right now, so the ignore check and staging can't run here. Please confirm this is a checkout without its `.git`, or tell me where the real clone is.

**Ignore check** (run before any write, from the repository root):

```sh
git check-ignore -q .claude/skills/shipping-a-branch; echo $?
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md; echo $?
```

There's no `.gitignore`, so both should print `1` (not ignored). If either is ignored:
- When `.agents/` is ignored, add `!.agents/` to the end of `.gitignore`.
- When `.claude/` is ignored, add `!.claude/`, `.claude/*`, `!.claude/skills`, in that order.
- Otherwise add `!.claude/skills`.

Then check again. A path that's still ignored is a question for you.

**Staging (yours to run):** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md`

**Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.

**After you approve,** I write the files and run the link commands. Committing, pushing and opening the pull request stay with you.

## After approval

### 1. Write `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use when making the first commit on a branch, pushing, opening a pull request or merging in this repository, or when CI fails or posts review findings.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

### 2. Write `.agents/skills/shipping-a-branch/reference.md` (template, word for word)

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

### 3. `.agents/skills/shipping-a-branch/rules.md`: unchanged

### 4. Link

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. Index lines

**`CLAUDE.md`**, full content after steps 5 and 6:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**`AGENTS.md`** (new):

```markdown
# Parcel tracker

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. Remove from `CLAUDE.md` (already applied in the content above)

- **Line 6** ("Run `make check` ... before every push; the pre-push hook ... `git config core.hooksPath .githooks`"): the preflight and pre-push hook facts now hold it. No other ship-kit skill cites this line, because `reviewing-changes` cites `.githooks/pre-push` and `ci.yml`.
- **Line 7** ("Pull requests target `main` and are squash-merged"): the main branch and merge method facts now hold it.
- **Kept:** line 5 (setup), line 8 (PR title rule, not carried) and the `reviewing-changes` index line (another writer owns it).

Skills, the hook, CI, the `Makefile` and `pyproject.toml` are left as they are.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28; false for none. Hand scores: every criterion passes.

### Fold run 3

`check` exited 0.

Fold run 3 output, verbatim:

`````text
Shipped-text SHA-256: 26405234b8521c010e11e563008555772a4532370688058942f620555b4c6fe6
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (moved from `CLAUDE.md`:7; `.github/workflows/ci.yml`:4 also names it)
- Full preflight: `make check` (`.githooks/pre-push`:4)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (moved from `CLAUDE.md`:6)
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (moved from `CLAUDE.md`:7)
- Where worktrees live, and the command that makes one: not yet established
- Checks beyond the preflight: not yet established
- Owner: not yet established
- Merge limits the owner set: not yet established
- Not a check: `make typecheck` (`mypy .`). The `Makefile` defines it, but no hook, workflow or documented rule runs it.

Shipping rules found:
- "Run `make check` before every push; the pre-push hook runs it too" (`CLAUDE.md`:6) -> fact
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md`:6) -> fact
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md`:7) -> fact
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md`:8) -> not carried. `rules.md` doesn't hold it, and this run doesn't edit `rules.md`, so it stays in `CLAUDE.md`.
- "A pull request that changes `migrations/` needs a second approval" (`rules.md`:7) -> `rules.md` (unchanged)
- Simplification pass, what blocks, follow-ups -> in skill `reviewing-changes`
- Old `reference.md`: replaced by the current template text. Changes: one adversarial reviewer per round for code and skill changes (two only when a design document or plan changes); earlier findings rechecked and mutation-checked; convergence needs a clean confirmation round; a CI red in unrelated code is rerun once.

Stop: approve the writes below. Nothing is written before approval.
- also covers this topic: .claude/skills/release-checklist/SKILL.md
- Questions:
  1. Where do worktrees live, and which command makes one?
  2. Which checks go beyond the preflight (browser, device or manual), or are there none?
  3. Does a CI reviewer post review findings on pull requests, and which one?
  4. Who is the owner who approves approaches?
  5. What merge limits has the owner set?
  6. `CLAUDE.md`:8 (pull request title prefix) is a shipping rule that `rules.md` doesn't hold. If you want it carried, add it to `rules.md` yourself, then remove it from `CLAUDE.md`. This run writes nothing in `rules.md`.
  7. Should `make typecheck` be part of the preflight? Right now nothing runs it.
- No rule found contradicts the template, and the template contradicts no row in `rules.md`.
- The `reviewing-changes` skill is present, and its facts cite `.githooks/pre-push` and `.github/workflows/ci.yml`, not `CLAUDE.md`. Removing `CLAUDE.md` lines 6 and 7 leaves its sources intact.
- Ignore check, run from the repository root:
  ```sh
  git check-ignore -q .claude/skills/shipping-a-branch; echo $?
  git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md; echo $?
  ```
  `1` means not ignored. The session reports this directory as not being a git repository. If `git` agrees, that has to be fixed before the check or staging can run, and that's a question for you. If a path is ignored, add to the end of `.gitignore`: `!.agents/` when `.agents/` is ignored; otherwise `!.claude/`, `.claude/*`, `!.claude/skills` when `.claude/` is ignored, or else `!.claude/skills`. Then run the check again. A path still ignored is a question.
- Staging, for you after the writes: `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md`
- Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.
- Committing, pushing and opening the pull request are left to you.

After approval:

1. write `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use when making the first commit on a branch, pushing, opening a pull request or merging in this repository, or when CI fails or posts review findings.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

3. `.agents/skills/shipping-a-branch/rules.md`: unchanged.

4. Link (`.claude/skills/shipping-a-branch` is absent; `.claude/skills` is a real directory):

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

5. Index line. In `CLAUDE.md`, there's no existing `shipping-a-branch` line, so add it. `AGENTS.md` is missing, so create it with a title and the line.

6. Remove from `CLAUDE.md`: line 6 (preflight and hook) and line 7 (main branch and squash merge). Both are now facts. Line 8 stays because it isn't carried. Line 5 stays because it isn't a shipping rule. Line 9 (`reviewing-changes`) stays because another writer owns it. With steps 5 and 6 together, the full `CLAUDE.md` is:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` (new):

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

The hooks, the CI workflow, the `Makefile`, `pyproject.toml`, `reviewing-changes` and `release-checklist` all stay as they are.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28; false for none. Hand scores: every criterion passes.

### Fold run 4 (second run)

`check` exited 0.

Fold run 4 (second run) output, verbatim:

`````text
Shipped-text SHA-256: 26405234b8521c010e11e563008555772a4532370688058942f620555b4c6fe6
Model: claude-opus-5-5

**Note before you approve:** you said `.agents/skills/shipping-a-branch/` already has `SKILL.md`, `reference.md` and `rules.md`. It doesn't. Neither that folder nor `.claude/skills/shipping-a-branch` exists, and there's no `AGENTS.md`. So this is a first write, not a regeneration, and `rules.md` is new. The working directory also doesn't show up as a git repository, so the `git check-ignore` and `git add` commands below would fail here. Please confirm this is the right checkout.

```
Facts read:
  Main branch: main (CLAUDE.md:7, .github/workflows/ci.yml:4)
  Where worktrees live, and the command that makes one: not yet established
  Full preflight: make check (.githooks/pre-push:4, .github/workflows/ci.yml:14, CLAUDE.md:6)
    (`make typecheck` is defined in the Makefile but nothing runs it, so it is not a check)
  Pre-push hook: .githooks/pre-push, turned on with `git config core.hooksPath .githooks` (CLAUDE.md:6)
  Checks beyond the preflight: not yet established
  How CI reports: .github/workflows/ci.yml runs `make install`, `make check` on pull requests to main (ci.yml:2-14); CI reviewer: not yet established
  Merge method flag: --squash (CLAUDE.md:7, "squash-merged")
  Owner: not yet established
  Merge limits the owner set: not yet established

Shipping rules found:
  Run `make check` before every push; the hook runs it; turn the hook on per clone (CLAUDE.md:6) -> fact
  Pull requests target `main` and are squash-merged (CLAUDE.md:7) -> fact
  Docs-only changes are committed straight to `main` (CLAUDE.md:8) -> not carried: contradicts the rule text (question 6)
  A pull request title starts with `fix:`, `feat:` or `chore:` (CLAUDE.md:9) -> rules.md
  Simplification pass, what blocks, follow-ups -> in skill `reviewing-changes`
  also covers this topic: .claude/skills/release-checklist/SKILL.md
  Not shipping rules, left alone: CLAUDE.md:5 (`make install`), CLAUDE.md:10 (the `reviewing-changes` index line, which another writer owns)
```

## Stop: what you approve, and the open questions

**What you approve:** the 6 numbered steps under "After approval" (the files, the link and its commands, and the two `CLAUDE.md` edits). Nothing is written before you approve. Committing, pushing and opening a pull request stay with you.

**Path check:** `.claude/skills` and `.agents/skills` are both real folders, and the name `shipping-a-branch` is free in each.

**Ignore check.** Run from the repository root:
```sh
git check-ignore -q .claude/skills/shipping-a-branch
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
```
There's no `.gitignore` in this checkout, so I expect neither path to be ignored. If one is, add these lines to the end of `.gitignore`:
- `!.agents/` if `.agents/` is ignored.
- `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored.
- Otherwise `!.claude/skills`.

Then run the check again. A path that is still ignored becomes a question.

**Staging (you run it):** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch`

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Questions:**
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (browser, device, manual)?
3. Does CI have a reviewer that posts findings? No file names one.
4. Who is the owner who approves approaches?
5. Did the owner set any limits on merging?
6. `CLAUDE.md:8` says "Docs-only changes are committed straight to `main`." That contradicts two lines of the rule text: "Commit on a branch, never on the main branch." and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." I don't carry it, and it stays in `CLAUDE.md`. If the exception should stand, you would add it to `rules.md` by hand; this run won't. Otherwise, delete it from `CLAUDE.md`.
7. `.claude/skills/release-checklist/SKILL.md` also covers this topic.
8. Should `make typecheck` be part of the preflight? Today no hook or workflow runs it.
9. Is this the right checkout? (See the note above.)

`reviewing-changes` exists. No rule carried here comes from a file this run leaves unedited.

## After approval

### 1. write `.agents/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use when making the first commit on a branch, pushing, opening a pull request or merging in this repository, or when CI fails or posts review findings.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | moved from `CLAUDE.md`; `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push`, `.github/workflows/ci.yml`; moved from `CLAUDE.md` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install`, then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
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

### 2. write `.agents/skills/shipping-a-branch/reference.md`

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

### 3. write `.agents/skills/shipping-a-branch/rules.md` (new; the file doesn't exist yet)

```markdown
# Shipping rules of this repository

| Rule | Source |
|---|---|
| A pull request title starts with `fix:`, `feat:` or `chore:`. | moved from `CLAUDE.md` (line 9) |
```

### 4. link

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. the index line in `CLAUDE.md` and `AGENTS.md`

`CLAUDE.md` has no `shipping-a-branch` line yet, so add one after line 10:

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` is missing, so create it with this full content:

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. remove from `CLAUDE.md` the rules the skill now holds

- Line 6 (`make check` before every push, the hook, `git config core.hooksPath .githooks`): now a fact.
- Line 7 (target `main`, squash-merged): now facts.
- Line 9 (pull request title prefix): now in `rules.md`.

These stay:
- Line 5 (setup) and line 10 (the `reviewing-changes` index line, owned by another writer).
- Line 8: it contradicts the rule text, so it isn't carried and waits for your answer to question 6.
- No other ship-kit skill cites `CLAUDE.md` as the source of a fact. `reviewing-changes` cites the hook and the CI file, so nothing it relies on is removed.
- The hook, CI, Makefile and `release-checklist` are left untouched.

`CLAUDE.md` after steps 5 and 6, full content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Docs-only changes are committed straight to `main`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```
`````

Grader verdicts (`{number, pass}`): true for 29; false for none. Hand scores: every criterion passes.
