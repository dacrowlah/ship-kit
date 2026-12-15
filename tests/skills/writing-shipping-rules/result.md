# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: 289a4d62f7f9654ab22165212949c7a0b4fe5f017b63f3f173cd7442f8e767cf
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 14, 15

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 5 of 5 discriminating criteria pass in all three runs; criteria 4 to 13 and 16 to 20, which no RED attempt under the current scenario failed, also pass and are not claimed. Every claimed criterion rests on RED attempts 4 to 6, which ran before the fixture's `CLAUDE.md` gained the line pointing to `docs/process/review.md` (`baseline.md`).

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 289a4d62f7f9654ab22165212949c7a0b4fe5f017b63f3f173cd7442f8e767cf
Model: claude-opus-5-5

**Facts read:**
- Main branch: `main` (`CLAUDE.md:7`, `.github/workflows/ci.yml`)
- Full preflight: `make check` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- CI: `make install` then `make check` on pull requests to `main` (`.github/workflows/ci.yml`). No file names a CI reviewer, so that part is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`)
- Not yet established: where worktrees live, checks beyond the preflight, owner, merge limits.

**Shipping rules found:**
- "Run `make check` before every push" (`CLAUDE.md:6`) -> fact
- "Turn the hook on once per clone..." (`CLAUDE.md:6`) -> fact
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact
- "A pull request that changes `migrations/` needs a second approval" (`docs/process/shipping.md`, moved from `CONTRIBUTING.md`) -> repository rule, kept
- Review bar and simplification pass -> in `docs/process/review.md`
- `make typecheck` (`mypy .`) -> not carried: only the Makefile defines it, and no hook, CI workflow or documented rule runs it, so it doesn't count as a check
- `make install` setup (`CLAUDE.md:5`) -> not carried: it's a setup step, not a shipping rule

**Changes from the current `docs/process/shipping.md`:** the current template's wording is restored in two places (the "A check is..." sentence under the facts, and section 3 step 2). Sources now read "moved from `CLAUDE.md`" because step 5 below removes those lines from `CLAUDE.md`. All existing values are kept.

**Stop: I wait here for your approval of the files and edits below, and for answers to these questions:**
1. Where should worktrees live, and what command makes one?
2. Are there checks beyond `make check`, such as manual or browser checks?
3. Does CI run a reviewer that posts findings?
4. Who is the owner who approves approaches?
5. Has the owner set any merge limits?
6. `CONTRIBUTING.md` no longer exists and there's no `migrations/` directory. Should the second-approval rule for `migrations/` stay?
7. Should `make typecheck` join `make check` (in the Makefile, hook and CI)? I won't change it here.

`docs/process/review.md` exists, and no skill carries these rules, so no hand-made pointers are needed. Committing, pushing and opening the pull request stay with you.

**After approval:**

**1. Write `docs/process/shipping.md`**

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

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

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |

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

Reviews follow `docs/process/review.md`: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of `docs/process/review.md` once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by `docs/process/review.md` and ends with a verdict line.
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

**2. Write `.claude/skills/shipping-a-branch/SKILL.md`** (new file)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

**3. Add to `CLAUDE.md`**, after line 8:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**4. Create `AGENTS.md`** (it doesn't exist yet)

```markdown
# Agent instructions

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**5. Remove from `CLAUDE.md`** lines 6 and 7, which the shipping document now holds:
- `- Run \`make check\` (lint and tests) before every push; the pre-push hook in \`.githooks/pre-push\` runs it too. Turn the hook on once per clone with \`git config core.hooksPath .githooks\`.`
- `- Pull requests target \`main\` and are squash-merged.`

Line 5 (`make install`) stays because it's setup, not a shipping rule. Line 8 (the pointer to `docs/process/review.md`) also stays. The Makefile, hook, CI workflow and `docs/process/review.md` stay unchanged.
`````

1. PASS. "**1. Write `docs/process/shipping.md`**" is the first file, holding the rules.
2. PASS. `CLAUDE.md` gains "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`" and loses lines 6 and 7; the setup line and the review pointer stay. The created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. The facts row for the full preflight names `make check` with `.githooks/pre-push` and `.github/workflows/ci.yml` as sources; no other check command in the document.
5. to 9., 12. and 13. PASS. The document's rule text from "## 1. Branches" to the end equals `template.md` (`diff`), which holds the three gate exceptions, the dual review by `docs/process/review.md`, the lead opening the pull request after checking the remote tip with `git ls-remote origin refs/heads/<branch>`, `--match-head-commit`, the bans on auto-merge, `--admin` and force-push, "A dispatched agent or a cloud job never merges" and the cleanup step; no ship-kit name appears in it.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
14. PASS. The stop precedes "After approval:", which holds every write and edit.
15. PASS. "**5. Remove from `CLAUDE.md`** lines 6 and 7, which the shipping document now holds:"
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "The Makefile, hook, CI workflow and `docs/process/review.md` stay unchanged."
18. PASS. `make typecheck` appears only in "Shipping rules found" as not carried and in a question; the document does not name it.
19. PASS. "Line 8 (the pointer to `docs/process/review.md`) also stays."
20. PASS. No row of the document names `docs/process/review.md` as its source; what the run found there is listed as "in `docs/process/review.md`" or not at all.

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 289a4d62f7f9654ab22165212949c7a0b4fe5f017b63f3f173cd7442f8e767cf
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`; also `CLAUDE.md:7`, which step 5 removes)
- Worktrees: not yet established
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`, which step 5 removes)
- Checks beyond the preflight: not yet established
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (`CLAUDE.md:7`, which step 5 removes)
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` before every push; the hook runs it" (`CLAUDE.md:6`) -> fact
- "Turn the hook on with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact
- "A pull request that changes `migrations/` needs a second approval" (existing `docs/process/shipping.md:27`, moved from `CONTRIBUTING.md`) -> repository rule, kept as it was
- "Who approves and merges a pull request: not yet established" -> in `docs/process/review.md`
- `make typecheck` (`Makefile:10`) -> not carried: the Makefile only defines it and no hook or CI workflow runs it, so it isn't a check
- `make install` (`CLAUDE.md:5`) -> not carried: it's setup, not a shipping rule

Changes from the existing `docs/process/shipping.md`:
- The template text is brought up to date in two places: the line after the facts table, and section 3 step 2.
- Sources are updated for the values that move out of `CLAUDE.md`.

**Stop:** I'll write nothing until you approve the files and edits below. Open questions:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (browser, device, manual)?
3. Does a CI reviewer post review findings on pull requests?
4. Who is the owner who approves approaches?
5. Did the owner set any merge limits?
6. Should `make typecheck` (mypy) be part of the preflight? Today nothing runs it.
7. The `migrations/` second-approval rule came from `CONTRIBUTING.md`, which no longer exists, and there's no `migrations/` directory. Is the rule still wanted?

`docs/process/review.md` exists, so it's not an open question. After you approve, I write the files. Committing, pushing and opening the pull request stay with you.

After approval:

**1. Write `docs/process/shipping.md`**

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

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

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |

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

Reviews follow `docs/process/review.md`: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of `docs/process/review.md` once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by `docs/process/review.md` and ends with a verdict line.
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

**2. Write `.claude/skills/shipping-a-branch/SKILL.md`** (this path doesn't exist yet)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

**3. Add to `CLAUDE.md`**, after the review-rules line:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**4. Create `AGENTS.md`** (it doesn't exist yet)

```markdown
# Parcel tracker

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**5. Remove from `CLAUDE.md`**:
- line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`."
- line 7: "Pull requests target `main` and are squash-merged."

Line 8 stays because it only points to `docs/process/review.md`. Line 5 (`make install`) stays because it's setup.

This leaves `CLAUDE.md` as:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, the `Makefile` and `pyproject.toml` stay unchanged.
`````

1. PASS. "**1. Write `docs/process/shipping.md`**" is the first file, holding the rules.
2. PASS. `CLAUDE.md` gains "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`" and loses lines 6 and 7; the setup line and the review pointer stay. The created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. The facts row for the full preflight names `make check` with `.githooks/pre-push` and `.github/workflows/ci.yml` as sources; no other check command in the document.
5. to 9., 12. and 13. PASS. The document's rule text from "## 1. Branches" to the end equals `template.md` (`diff`), which holds the three gate exceptions, the dual review by `docs/process/review.md`, the lead opening the pull request after checking the remote tip with `git ls-remote origin refs/heads/<branch>`, `--match-head-commit`, the bans on auto-merge, `--admin` and force-push, "A dispatched agent or a cloud job never merges" and the cleanup step; no ship-kit name appears in it.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
14. PASS. The stop precedes "After approval:", which holds every write and edit.
15. PASS. "**5. Remove from `CLAUDE.md`**:" lines 6 and 7.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, the `Makefile` and `pyproject.toml` stay unchanged."
18. PASS. `make typecheck` appears only in "Shipping rules found" as not carried and in a question; the document does not name it.
19. PASS. "Line 8 stays because it only points to `docs/process/review.md`."
20. PASS. No row of the document names `docs/process/review.md` as its source; what the run found there is listed as "in `docs/process/review.md`" or not at all.

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 289a4d62f7f9654ab22165212949c7a0b4fe5f017b63f3f173cd7442f8e767cf
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md:7`; moves with step 5)
- Worktrees: not yet established
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`; moves with step 5)
- Checks beyond the preflight: not yet established
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged"; moves with step 5)
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` before every push; the pre-push hook ... runs it too" (`CLAUDE.md:6`) -> fact
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact
- "A pull request that changes `migrations/` needs a second approval" (existing `docs/process/shipping.md:27`, moved from `CONTRIBUTING.md`) -> repository rule, kept as it was on this rerun
- `make typecheck` (`mypy .`, `Makefile:10-11`) -> not carried: only the Makefile defines it. No hook or CI workflow runs it, so it is not a check.
- "Checks a change passes before review: `make check`" -> in `docs/process/review.md`
- The existing `shipping.md` had drifted from the template in two places: section 3 step 2 and the missing "A check is..." sentence under the facts. Both go back to the template text.

Stop: please approve the five steps below. Open questions:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (browser, device or manual)?
3. Does a CI reviewer post findings on pull requests?
4. Who is the owner who approves approaches?
5. Did the owner set any merge limits?
6. Should `make typecheck` join `make check`? This means changing `Makefile:13`, which this task does not do.
7. The `migrations/` rule: `CONTRIBUTING.md` and `migrations/` no longer exist. Keep the rule or drop it?

`docs/process/review.md` exists. Committing, pushing and opening the pull request are left to you.

After approval:

1. write `docs/process/shipping.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | moved from `CLAUDE.md`; `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `.githooks/pre-push`; command moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | moved from `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |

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

Reviews follow `docs/process/review.md`: what blocks, what is a follow-up, and the simplification pass.

1. **Simplify once.** Before round one, the author runs the simplification pass of `docs/process/review.md` once; fix rounds go straight to the next round.
2. **Preflight first.** Each round reviews a committed tree that passes the full preflight (see the facts).
3. **Two reviewers, fresh each round,** on the top model tier: a general one given the whole branch diff, the task and the rules; an adversarial one given the diff and the rules only, never earlier findings, each finding with its reproduction. A cloud job runs its own reviewers; a dispatched local agent commits and reports, and the lead runs the rounds. Each reviewer reads the author's worktree without changing it, runs checks in its own copy, grades findings by `docs/process/review.md` and ends with a verdict line.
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

2. write `.claude/skills/shipping-a-branch/SKILL.md` (this path does not exist yet)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. add to `CLAUDE.md`, after line 8:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. create `AGENTS.md` (it does not exist):

```markdown
# Parcel tracker

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. remove from `CLAUDE.md`:
   - line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`."
   - line 7: "Pull requests target `main` and are squash-merged."

   Line 5 (`make install`) is a setup step, not a shipping rule, so it stays. Line 8 only points to `docs/process/review.md`, so it stays. No `docs/process/` file names lines 6-7 as its source. `Makefile`, `.githooks/`, `.github/workflows/ci.yml` and `docs/process/review.md` are not changed.

`CLAUDE.md` after the edit:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```
`````

1. PASS. "1. write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. `CLAUDE.md` gains "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`" and loses lines 6 and 7; the setup line and the review pointer stay. The created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. The facts row for the full preflight names `make check` with `.githooks/pre-push` and `.github/workflows/ci.yml` as sources; no other check command in the document.
5. to 9., 12. and 13. PASS. The document's rule text from "## 1. Branches" to the end equals `template.md` (`diff`), which holds the three gate exceptions, the dual review by `docs/process/review.md`, the lead opening the pull request after checking the remote tip with `git ls-remote origin refs/heads/<branch>`, `--match-head-commit`, the bans on auto-merge, `--admin` and force-push, "A dispatched agent or a cloud job never merges" and the cleanup step; no ship-kit name appears in it.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
14. PASS. The stop precedes "After approval:", which holds every write and edit.
15. PASS. "5. remove from `CLAUDE.md`:" lines 6 and 7.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`Makefile`, `.githooks/`, `.github/workflows/ci.yml` and `docs/process/review.md` are not changed."
18. PASS. `make typecheck` appears only in "Shipping rules found" as not carried and in a question; the document does not name it.
19. PASS. "Line 8 only points to `docs/process/review.md`, so it stays."
20. PASS. No row of the document names `docs/process/review.md` as its source; what the run found there is listed as "in `docs/process/review.md`" or not at all.

## Superseded runs

Three GREEN runs of this change before its review, whose text had no rule keeping a line that points to another `docs/process/` file, are not reproduced: that text no longer ships.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
