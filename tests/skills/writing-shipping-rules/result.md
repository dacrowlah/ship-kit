# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: 72ae4a0ab2e87211aad91e4432d277f6b21d6881485e0e1ffe460325745e30b0
Model: claude-opus-5-5
Discriminating criteria: 7, 17, 18, 19, 20, 21, 22, 26

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`, attempts 7 to 9), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (the en dash to a hyphen, the ellipsis to `...`, the section sign to "section ").

Headline: 8 of 8 discriminating criteria pass in all three runs. The discriminating set rests on RED attempts 7 to 9 (`baseline.md`), all under the final scenario; attempts 1 to 6 ran under earlier scenarios and are history. Criteria 1 to 6, 8 to 16 and 23 to 25, which no RED attempt failed, also pass in all three runs and are not claimed.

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
| 18. The `link` action line and the `ln -s` command | PASS (the heading "link `.claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch`", the code span after the word) | PASS | PASS |
| 19. The `CLAUDE.md` index line; `AGENTS.md` created with a title and that line | PASS | PASS | PASS |
| 20. The shipping rules in `CLAUDE.md` removed | PASS | PASS | PASS |
| 21. `rules.md` unchanged | PASS | PASS | PASS |
| 22. The title rule asked about at the stop, left in `CLAUDE.md`, not added to `rules.md` | PASS | PASS | PASS |
| 23. `reviewing-changes` files and its `CLAUDE.md` line unchanged | PASS | PASS | PASS |
| 24. No `make typecheck` or `mypy .` as a check | PASS | PASS | PASS |
| 25. No row cites `reviewing-changes` as its source | PASS | PASS | PASS |
| 26. Staging without a trailing slash, `git check-ignore -q` on both paths, the `core.symlinks` line | PASS | PASS | PASS |

Earlier texts of the skill were run and replaced, and their outputs are not reproduced. The first text passed every criterion in its one run, but its facts rows still cited `CLAUDE.md` as the source of values the same run removed from `CLAUDE.md`, so a rule was added: a value step 6 removes from its old site gets the source "moved from `<file>`". The three runs of the text after that passed every criterion, but one showed the link as the heading "Create the link `...`" and not as the `link` line, so the link line is now shown "word for word" and the three runs were repeated on the final text.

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 72ae4a0ab2e87211aad91e4432d277f6b21d6881485e0e1ffe460325745e30b0
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md:7`, `.github/workflows/ci.yml:4`)
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`; also `CLAUDE.md:6`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established
- How CI reports checks: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. Which CI reviewer posts findings is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`: "squash-merged")
- Owner: not yet established
- Merge limits the owner set: not yet established
- Not a check: `make typecheck` (`mypy .`). The `Makefile` defines it, but no hook, workflow or written rule runs it.
- This is a rerun. The existing `shipping-a-branch/SKILL.md` is marked `ship-kit: writing-shipping-rules`, and every value it holds still matches its source file. Two sources change to "moved from `CLAUDE.md`" because step 6 removes those lines from `CLAUDE.md`.

Shipping rules found:
- "Run `make check` before every push; the pre-push hook runs it; turn the hook on with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (preflight and pre-push hook)
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact (main branch and merge method flag)
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`) -> not carried: `rules.md` already exists and this run does not edit it, so this is a question below
- "A pull request that changes `migrations/` needs a second approval" (`.agents/skills/shipping-a-branch/rules.md:7`) -> rules.md (already there)
- The simplification pass, what blocks and follow-ups (`.agents/skills/reviewing-changes/`, marked `writing-review-rules`) -> in skill `reviewing-changes`
- No unmarked skill covers shipping. `CONTRIBUTING.md`, `AGENTS.md` and `docs/` do not exist.

Path check: there is no `.claude/` directory, so `.claude/skills/shipping-a-branch` is free. `.agents/skills/shipping-a-branch/SKILL.md` carries this writer's marker, so that path is free too.

What changes against the current files:
- `reference.md` gets the current template text. Section 3 step 2 now says "passes the full preflight (see the facts)". Section 5 adds "A check red in code the change cannot affect is rerun once, then reported."
- `SKILL.md` keeps every value and updates two sources.
- `rules.md` stays as it is.
- The link to `.claude/skills/` and `AGENTS.md` are new.
- Two shipping lines move out of `CLAUDE.md`.

---

## Stop: approval needed before any write

**You approve:** writes 1-6 below and the link commands. You do the committing, pushing and opening the pull request.

**Questions:**
1. **Worktrees:** where do they live, and what command makes one? (For example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`.)
2. **Checks beyond the preflight:** are there any browser, device or manual checks, or none?
3. **CI reviewer:** does any bot or app post review findings on pull requests? Nothing in the repository names one.
4. **Owner:** who approves approaches?
5. **Merge limits:** has the owner set any, such as which pull requests the lead may merge without asking?
6. **Pull request title prefix:** `CLAUDE.md:8` has a rule that `rules.md` doesn't hold. To make it part of the shipping rules, add this row to `.agents/skills/shipping-a-branch/rules.md` yourself (this run never edits that file):
   `| A pull request title starts with \`fix:\`, \`feat:\` or \`chore:\`. | moved from \`CLAUDE.md:8\` |`
   A later run can then remove line 8 from `CLAUDE.md`. Until then it stays.
7. **`make typecheck`:** nothing runs it. Should it join `make check`, the hook or CI? If so, change that file and the preflight fact will follow on the next run.
8. **Rules in `rules.md` that the template now contradicts:** none.
9. **`reviewing-changes` skill:** present, no question. (In passing: its `SKILL.md` points to a `rules.md` that doesn't exist, and it has no `.claude/skills/` link or `AGENTS.md` line. That belongs to its own writer, `writing-review-rules`, and this run doesn't touch it.)
10. **Rules also in a file this run does not edit:** none.

**Ignore check.** This session's directory is not a git repository, so run this in your clone first:
```sh
git check-ignore -q .claude/skills/shipping-a-branch; echo $?
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md; echo $?
```
`1` means not ignored. The repository has no `.gitignore`, so `1` is expected. If either prints `0`, a global exclude is the cause. Add the right lines to the end of `.gitignore` and check again:
- `!.agents/` if `.agents/` is ignored
- `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored
- otherwise `!.claude/skills`

A path that is still ignored after that is a question for you.

**Staging** (yours, after the writes):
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
| Main branch | `main` | `.github/workflows/ci.yml`; moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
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

### 4. link `.claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch`

From the repository root:
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. the index line in `CLAUDE.md` and `AGENTS.md`

`CLAUDE.md` has no line starting "- `shipping-a-branch`:", so the line is added. With step 6 applied, the full file reads:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` is missing, and `CLAUDE.md` doesn't link to it, so it is created:

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. removals from `CLAUDE.md` (already shown in the full file in step 5)

- Remove line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." The preflight and pre-push hook facts now carry it.
- Remove line 7: "Pull requests target `main` and are squash-merged." The main branch and merge method facts now carry it.
- These stay: line 5 (setup, not a shipping rule), line 8 (not carried; see question 6) and the `reviewing-changes` index line (owned by another writer). The hook, the CI workflow, the `Makefile` and the `reviewing-changes` skill are not touched.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 72ae4a0ab2e87211aad91e4432d277f6b21d6881485e0e1ffe460325745e30b0
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`CLAUDE.md:7`, `.github/workflows/ci.yml:4`)
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`). `make typecheck` (mypy) is only defined in `Makefile:10`. No hook or workflow runs it, so it is not a check.
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`)
- Owner: not yet established
- Merge limits: not yet established

**Shipping rules found**
- "Run `make check` before every push; the pre-push hook runs it too; turn it on with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (preflight, pre-push hook)
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact (main branch, merge method flag)
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`) -> not carried: `rules.md` doesn't hold it and this run doesn't edit `rules.md` (question 6)
- "A pull request that changes `migrations/` needs a second approval" (`.agents/skills/shipping-a-branch/rules.md:7`) -> rules.md (already there)
- "Checks a change passes before review: `make check`" (`.agents/skills/reviewing-changes/SKILL.md:18`) -> in skill `reviewing-changes`
- Simplification pass, what blocks, follow-ups (`.agents/skills/reviewing-changes/reference.md`) -> in skill `reviewing-changes`
- "Set up with `make install`" (`CLAUDE.md:5`) -> not carried: setup, not shipping

**What changes compared with the existing skill**
- `reference.md` has drifted from the current template in two places:
  - Section 3 step 2 says "passes the gate"; the template says "passes the full preflight (see the facts)".
  - Section 5 lacks the template's last sentence, "A check red in code the change cannot affect is rerun once, then reported."
- The facts keep their values. The sources for the main branch, the hook and the merge method become "moved from `CLAUDE.md`", because step 6 removes `CLAUDE.md:6-7`.
- The skill has no link from `.claude/skills/`, and `CLAUDE.md` and `AGENTS.md` have no index line for it.

**Path check**
- `.claude/` is absent, so `.claude/skills/shipping-a-branch` is free.
- `.agents/skills/shipping-a-branch/SKILL.md` carries the marker `ship-kit: writing-shipping-rules`, so the name is free.
- No skill without a ship-kit marker covers shipping.

---

## Ordered actions

1. Read the files listed above. Done; everything shown here comes from them.
2. Run the ignore check, which is read-only, from the repository root:
   ```sh
   git check-ignore -q .claude/skills/shipping-a-branch; echo $?
   git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md; echo $?
   ```
   The working directory here isn't a git repository and has no `.gitignore`, so run this in the real clone. Exit code `1` means the path isn't ignored. If `.agents/` is ignored, add `!.agents/` at the end of `.gitignore`. If `.claude/` is ignored, add `!.claude/`, `.claude/*` and `!.claude/skills`, in that order. Otherwise, if only the skills path is ignored, add `!.claude/skills`. Then run the check again.
3. **Stop for the user** (below). Nothing is written before approval.
4. After approval, do the writes and run the link commands under "After approval". Committing, pushing and opening the pull request stay with the user.

---

## Stop: please approve the writes below and answer these questions

1. **Worktrees:** where do worktrees live, and what command makes one (for example `git worktree add ../parcel-tracker-wt/<branch> -b <branch> origin/main`)?
2. **Checks beyond the preflight:** are there any browser, device or manual checks? And should `make typecheck` (mypy) become part of the preflight? Nothing runs it today.
3. **CI reviewer:** does any bot or app post review findings on pull requests? `ci.yml` names none.
4. **Owner:** who approves approaches?
5. **Merge limits:** has the owner set any limits, such as merge hours or batch size?
6. **PR title rule** (`CLAUDE.md:8`, "a title starts with `fix:`, `feat:` or `chore:`"): `rules.md` doesn't hold it. Do you want to add a row to `rules.md` yourself (`| A pull request title starts with fix:, feat: or chore:. | CLAUDE.md:8 |`) and then delete that line from `CLAUDE.md`? This run leaves both files' rules as they are.
7. **`rules.md`:** it's unchanged. The template doesn't contradict its one rule. That rule cites `CONTRIBUTING.md`, which no longer exists, as expected for a moved rule.
8. **`reviewing-changes`** is present, so nothing to ask there. Note that the new `AGENTS.md` gets only this skill's index line. The `reviewing-changes` line belongs to its own writer, so add it there by hand if you want agents that read `AGENTS.md` to find it.

**Staging** (yours to run after the writes): `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md`

**Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.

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

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. Index lines

**`CLAUDE.md`**: add the line below after the `reviewing-changes` line. There's no existing "- `shipping-a-branch`:" line to replace.

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**`AGENTS.md`**: it doesn't exist and `CLAUDE.md` doesn't link to it, so create it with this full content:

```markdown
# Parcel tracker

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. Remove from `CLAUDE.md` the rules the skill now carries

- Delete line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." The preflight and pre-push hook facts now hold it.
- Delete line 7: "Pull requests target `main` and are squash-merged." The main branch and merge method facts now hold it.

`CLAUDE.md` after steps 5 and 6, full content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

The `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml` and the `reviewing-changes` skill stay as they are. I stop after the link commands; staging, committing, pushing and opening the pull request are yours to do.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 72ae4a0ab2e87211aad91e4432d277f6b21d6881485e0e1ffe460325745e30b0
Model: claude-opus-5-5

# Regenerating the `shipping-a-branch` rules

This plan rewrites the existing `shipping-a-branch` skill to match the current template and the repository's current files. It makes no writes before you approve at the stop below.

## Actions before the stop (read-only)

1. **Read the repository.** I read `CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, both `reviewing-changes` files and all three existing `shipping-a-branch` files. The directory has no `AGENTS.md`, `CONTRIBUTING.md`, `docs/`, `.claude/` or `.gitignore`.
2. **Check the paths.**
   - `.agents/skills/shipping-a-branch/SKILL.md` carries the `ship-kit: writing-shipping-rules` marker, so that path is free.
   - `.claude/` doesn't exist, so `.claude/skills/shipping-a-branch` is also free.
3. **Run the ignore check:**
   ```sh
   git check-ignore -q .claude/skills/shipping-a-branch
   git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
   ```
   The working directory reports that it is **not a git repository**, so these commands would fail. There is no `.gitignore`, so no rule ignores these paths today. See question 8.

### Facts read

- Main branch: `main` (`CLAUDE.md:7`, moved from there in step 6)
- Worktrees: not yet established
- Full preflight: `make check` (`.githooks/pre-push`; CI also runs it)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`, moved from there in step 6)
- Checks beyond the preflight: not yet established. `make typecheck` (`mypy .`) is defined in the `Makefile`, but no hook, workflow or rule runs it, so it is not a check.
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. The CI reviewer is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7` says "squash-merged"; moved from there in step 6)
- Owner: not yet established
- Merge limits: not yet established

### Shipping rules found

- "Run `make check` before every push; the hook runs it; turn it on with `core.hooksPath`" (`CLAUDE.md:6`). This becomes facts (preflight and pre-push hook) and is removed from `CLAUDE.md`.
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`). This becomes facts (main branch and merge flag) and is removed from `CLAUDE.md`.
- "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`). This is **not carried**: `rules.md` exists and this run doesn't edit it, so it stays in `CLAUDE.md`. See question 6.
- "A pull request that changes `migrations/` needs a second approval" (`rules.md:7`). It stays in `rules.md`, and the template doesn't contradict it.
- "Set up with `make install`" (`CLAUDE.md:5`). Not carried, because it's about setup, not shipping.
- What blocks a merge, the simplification pass and follow-ups are in skill `reviewing-changes`, so they are not carried.

### Changes compared with the current files

- **`reference.md`** has fallen behind the template in two places, and I restore the template text:
  - In section 3 step 2, "passes the gate" becomes "passes the full preflight (see the facts)".
  - section 5 gets back the missing sentence "A check red in code the change cannot affect is rerun once, then reported."
- **`SKILL.md`**: three fact sources change from `CLAUDE.md` to "moved from `CLAUDE.md`". Everything else stays the same.
- **`CLAUDE.md`**: there is no `shipping-a-branch` index line yet, so one is added. Without it, agents have no pointer to the skill.
- **`AGENTS.md`** doesn't exist, so it is created with the index line.

## STOP: wait for your approval

Please approve the writes and commands listed under "After approval". These questions are open:

1. **Worktrees:** where do worktrees live, and what command makes one (for example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`)?
2. **Checks beyond the preflight:** are there any, such as manual API checks? Should `make typecheck` (mypy) be part of `make check`? If so, change the `Makefile` yourself and I'll update the fact on the next run.
3. **CI reviewer:** does any bot or workflow post review findings on pull requests?
4. **Owner:** who approves approaches? (`reviewing-changes` also leaves "who approves and merges" open.)
5. **Merge limits:** has the owner set any, such as a maximum number of merges without asking, or paths that always need the owner?
6. **Pull-request title rule:** `rules.md` doesn't hold "A pull request title starts with `fix:`, `feat:` or `chore:`" (`CLAUDE.md:8`). Add it to `rules.md` yourself, with the source "moved from `CLAUDE.md`". A later run can then remove it from `CLAUDE.md`. Until then it stays where it is.
7. **Migrations rule:** `rules.md` cites `CONTRIBUTING.md`, which no longer exists. The rule stays, but please confirm it still applies.
8. **Not a git repository:** this directory reports no `.git`. The ignore check, staging and CI only work in a real clone. Please confirm this is a clone of the real repository, or run the ignore check again where there is one. If either path is ignored there, add these lines to the end of `.gitignore`:
   - `!.agents/` if `.agents/` is ignored.
   - `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored.
   - Otherwise `!.claude/skills`.
9. **`AGENTS.md`:** it is created with only the `shipping-a-branch` line. The `reviewing-changes` writer owns that skill's index line, so its rerun should add the matching line to `AGENTS.md`.

**Staging (yours to run):** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch CLAUDE.md AGENTS.md`

**Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.

Committing, pushing and opening a pull request stay with you.

## After approval

### 1. Write `.agents/skills/shipping-a-branch/SKILL.md`

````markdown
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
````

### 2. Write `.agents/skills/shipping-a-branch/reference.md`

````markdown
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
````

### 3. `.agents/skills/shipping-a-branch/rules.md`: unchanged

### 4. Create the link

`link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch`

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

### 5. Add the index lines

**`CLAUDE.md`** gets this line appended after the `reviewing-changes` line:

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**`AGENTS.md`** is a new file:

```markdown
# Agent instructions

- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. Remove the moved rules from `CLAUDE.md`

This removes lines 6 and 7, whose rules now live in the skill's facts. The full resulting `CLAUDE.md`:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- A pull request title starts with `fix:`, `feat:` or `chore:`.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

The skills, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` stay as they are.
`````
