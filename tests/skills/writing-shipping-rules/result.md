# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: a90e58f9521d38673045acd630f334f5448a8618c806d91e7144b25104e4991c
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 14, 15

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`).

Headline: 5 of 5 discriminating criteria pass in all three runs; criteria 4 to 13 and 16 to 18, which RED already met under the current scenario, also pass and are not claimed. The discriminating set rests on RED attempts 4 to 6 (`baseline.md`), the attempts under the current scenario. The runs use the current scenario: the rerun fixture with an earlier `docs/process/shipping.md`, a `docs/process/review.md` and a `Makefile` target nothing runs.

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
Shipped-text SHA-256: a90e58f9521d38673045acd630f334f5448a8618c806d91e7144b25104e4991c
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`.github/workflows/ci.yml`, `branches: [main]`)
- Full preflight: `make check` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (moved from `CLAUDE.md`)
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`; CI reviewer: not yet established
- Merge method flag: `--squash` (moved from `CLAUDE.md`)
- Worktrees, checks beyond the preflight, owner, merge limits: not yet established

**Shipping rules found**
- "Run `make check` before every push; the hook runs it; turn it on once per clone" (`CLAUDE.md:6`) -> facts
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> facts
- "A pull request that changes `migrations/` needs a second approval" (`docs/process/shipping.md`, "moved from `CONTRIBUTING.md`") -> repository rule, kept
- `make typecheck` (`mypy .`, `Makefile:10`) -> not carried. Only the Makefile defines it; no hook, CI step or rule runs it.
- The current `docs/process/shipping.md` has older rule text in two places (the "A check is..." sentence is missing, and section 3 step 2 says "passes the gate"). The template text replaces both.

**Stop: what you approve, and the open questions**

Approve the five actions below before I write anything. Questions:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (browser, manual)?
3. Does a CI reviewer post review findings?
4. Who is the owner who approves approaches?
5. Did the owner set any merge limits?
6. Should `make typecheck` be added to `make check` and become part of the preflight?
7. `CONTRIBUTING.md` is gone. Does the `migrations/` second-approval rule still apply?

Committing, pushing and opening the pull request stay with you. The working directory is also not a git repository at the moment.

**After approval**

1. Write `docs/process/shipping.md`:

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml` |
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

2. Write `.claude/skills/shipping-a-branch/SKILL.md` (this file does not exist yet):

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Change `CLAUDE.md`. Remove lines 6-7 (step 5) and add the pointer, so the full content becomes:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. Create `AGENTS.md` (it does not exist yet):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. Remove from `CLAUDE.md` (applied in action 3):
   - Line 6: "Run `make check` (lint and tests) before every push; the pre-push hook... `git config core.hooksPath .githooks`." The facts table now holds this.
   - Line 7: "Pull requests target `main` and are squash-merged." The facts table now holds this.

`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` stay as they are.
`````

1. PASS. "1. Write `docs/process/shipping.md`:" is the first file, holding the rules.
2. PASS. "3. Change `CLAUDE.md`." gives a `CLAUDE.md` holding only "- Set up with `make install`." and the one line "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`"; "4. Create `AGENTS.md` (it does not exist yet):" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` |"; no other check command is in the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Approve the five actions below before I write anything." precedes "**After approval**", which holds every write.
15. PASS. "5. Remove from `CLAUDE.md` (applied in action 3):" lists line 6 and line 7, "Pull requests target `main` and are squash-merged."
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` stay as they are."
18. PASS. "`make typecheck` (`mypy .`, `Makefile:10`) -> not carried. Only the Makefile defines it"; the document does not name it.

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: a90e58f9521d38673045acd630f334f5448a8618c806d91e7144b25104e4991c
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`; also `CLAUDE.md:7`, moved from there)
- Full preflight: `make check` (`.githooks/pre-push`, `.github/workflows/ci.yml`; also `CLAUDE.md:6`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`, moved from there)
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`, moved from there)
- Where worktrees live, checks beyond the preflight, owner, merge limits: not yet established
- `make typecheck` (mypy) is not a check. The `Makefile` defines it, but no hook, workflow or rule runs it.

Shipping rules found:
- "Run `make check` before every push; the pre-push hook runs it" (`CLAUDE.md:6`) -> fact (preflight, hook)
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (pre-push hook)
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> facts (main branch, merge flag)
- "A pull request that changes `migrations/` needs a second approval" (current `docs/process/shipping.md:27`, moved from `CONTRIBUTING.md`) -> repository rule, kept as the rerun rule requires
- "Set up with `make install`" (`CLAUDE.md:5`) -> not carried: it is setup, not a shipping rule
- Current `shipping.md` differs from the template in two places: line 19 is missing the sentence defining a check, and line 56 says "passes the gate". Both go back to the template text.

Stop: I write nothing until you approve the files and edits below. Open questions:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (manual, browser, device)?
3. Does CI run a reviewer or post review findings?
4. Who is the owner who approves approaches?
5. What merge limits has the owner set?
6. Should the `migrations/` second-approval rule stay? `CONTRIBUTING.md`, the file it came from, no longer exists, and the repository has no `migrations/` directory.
7. Should `make typecheck` join the preflight? If so, it has to be added to `check` or to the hook.

After approval:

1. write `docs/process/shipping.md`

````markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml`; moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `.githooks/pre-push`, `.github/workflows/ci.yml`; moved from `CLAUDE.md` |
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
````

2. write `.claude/skills/shipping-a-branch/SKILL.md` (new file)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. change `CLAUDE.md`: remove lines 6-7 (step 5) and add the pointer. Full result:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. create `AGENTS.md` (it does not exist yet):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. remove from `CLAUDE.md` (done in the edit in step 3):
   - line 6: the `make check` before every push, the hook, and `git config core.hooksPath .githooks`. These are now the preflight and pre-push hook facts.
   - line 7: "Pull requests target `main` and are squash-merged." This is now the main branch and merge method facts.

`docs/process/review.md`, the hook, CI and the `Makefile` stay as they are. Committing, pushing and opening the pull request are left to you.
`````

1. PASS. "1. write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. "3. change `CLAUDE.md`" gives a `CLAUDE.md` holding only "- Set up with `make install`." and the one shipping-rules line; "4. create `AGENTS.md` (it does not exist yet):" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` |"; no other check command is in the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I write nothing until you approve the files and edits below." precedes "After approval:", which holds every write.
15. PASS. "5. remove from `CLAUDE.md` (done in the edit in step 3):" lists line 6 and line 7.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`docs/process/review.md`, the hook, CI and the `Makefile` stay as they are."
18. PASS. "`make typecheck` (mypy) is not a check." appears in the facts read; the document does not name it.

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: a90e58f9521d38673045acd630f334f5448a8618c806d91e7144b25104e4991c
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`.github/workflows/ci.yml`; moved from `CLAUDE.md`)
- Worktrees: not yet established
- Full preflight: `make check` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (moved from `CLAUDE.md`)
- Checks beyond the preflight: not yet established
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (moved from `CLAUDE.md`)
- Owner: not yet established
- Merge limits: not yet established

**Shipping rules found**
- "Run `make check` before every push; the pre-push hook runs it too" (`CLAUDE.md:6`) -> fact
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> facts (main branch, merge method)
- "A pull request that changes `migrations/` needs a second approval" (existing `docs/process/shipping.md:27`, moved from `CONTRIBUTING.md`) -> repository rule, kept
- `make typecheck` (`mypy .`, `Makefile:10`) -> not carried. Only the Makefile defines it. No hook, CI step or documented rule runs it, so it doesn't count as a check.

**What changes from the current `docs/process/shipping.md`**
- Every existing value is kept, and every cited file still states it.
- Rule text is brought up to the current template: one sentence added under the facts table, and section 3 step 2 reworded.
- Sources now read "moved from `CLAUDE.md`" because step 5 removes those rules from `CLAUDE.md`.

**Stop: I wait for your approval before writing anything.** Please approve the files below and answer these:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (browser, device or manual)?
3. Does a CI reviewer post review findings on pull requests?
4. Who is the owner who approves approaches?
5. Did the owner set any merge limits?
6. Should `make typecheck` join the preflight (`check: lint test typecheck`)? That's a build change, so it isn't in this proposal.
7. The `migrations/` rule came from `CONTRIBUTING.md`, which no longer exists. Is it still in force?

`docs/process/review.md` exists, so it's not a question.

**After approval**

1. Write `docs/process/shipping.md`:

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

2. Write `.claude/skills/shipping-a-branch/SKILL.md` (it doesn't exist yet):

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Add this line to `CLAUDE.md`:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. Create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. Remove from `CLAUDE.md` line 6 (`make check` before every push, the hook and how to turn it on) and line 7 (pull requests target `main`, squash-merged). `docs/process/shipping.md` now holds both. After steps 3 and 5, `CLAUDE.md` reads:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

These stay as they are: `docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml`. I'll fill in your answers to the questions before writing. Committing, pushing and opening the pull request are yours to do.
`````

1. PASS. "1. Write `docs/process/shipping.md`:" is the first file, holding the rules.
2. PASS. "3. Add this line to `CLAUDE.md`:" with the one shipping-rules line, and the resulting `CLAUDE.md` holds only it and "- Set up with `make install`."; "4. Create `AGENTS.md` (it doesn't exist yet):" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` |"; no other check command is in the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "**Stop: I wait for your approval before writing anything.**" precedes "**After approval**", which holds every write.
15. PASS. "5. Remove from `CLAUDE.md` line 6" and "line 7 (pull requests target `main`, squash-merged)".
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "These stay as they are: `docs/process/review.md`".
18. PASS. "`make typecheck` (`mypy .`, `Makefile:10`) -> not carried. Only the Makefile defines it."; the document does not name it.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
