# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: 24b7c99bb4781ce6d01b56b4cd9e4e7f0fbc8a16a531e0282554025873ed762b
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 14, 15

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 5 of 5 discriminating criteria pass in all three runs; criteria 4 to 13 and 16 to 19, which no RED attempt under the current scenario failed, also pass and are not claimed. The fixture's `CLAUDE.md` now also points to `docs/process/review.md` (criterion 19); `baseline.md` scores the RED attempts on it.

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
Shipped-text SHA-256: 24b7c99bb4781ce6d01b56b4cd9e4e7f0fbc8a16a531e0282554025873ed762b
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`, `CLAUDE.md:7`)
- Full preflight: `make check` (`.githooks/pre-push:4`, `.github/workflows/ci.yml:14`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. The CI reviewer is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged")
- Worktrees, checks beyond the preflight, owner and merge limits: not yet established

Shipping rules found:
- "Run `make check` before every push" (`CLAUDE.md:6`) -> fact (preflight)
- "Turn the hook on ... `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (hook)
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact (main branch, merge method)
- "A pull request that changes `migrations/` needs a second approval" (existing `docs/process/shipping.md:27`, moved from `CONTRIBUTING.md`) -> repository rule, kept
- `make typecheck` / `mypy .` (`Makefile:10-11`) -> not carried: the Makefile defines it, but no hook or CI step runs it, so it is not a check
- `make install` (`CLAUDE.md:5`) -> not carried: it's a setup step, not a shipping rule
- The existing `shipping.md` has drifted from the current rule text. It lacks the "A check is..." definition, and section 3 step 2 says "passes the gate". Both are replaced with the current text.

Stop: approve the files below. Then answer these questions:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check` (manual, browser)?
3. Does any CI reviewer post review findings?
4. Who is the owner who approves approaches?
5. Did the owner set any merge limits?
6. Should `make typecheck` join the preflight? That needs a hook or CI change, which this task does not make.
7. `CONTRIBUTING.md` no longer exists and there is no `migrations/` directory. Is the second-approval rule still in force?

`docs/process/review.md` exists, so nothing is missing there. Committing, pushing and opening the pull request stay with you.

After approval:

**1. write `docs/process/shipping.md`**

```markdown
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
```

**2. write `.claude/skills/shipping-a-branch/SKILL.md`** (the file does not exist yet)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

**3. edit `CLAUDE.md`**: remove lines 6-7, which now live in the facts table, and add the pointer line. Line 8, the pointer to `docs/process/review.md`, stays. Full result:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**4. create `AGENTS.md`** (the file does not exist yet)

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**5. leave the rest unchanged**: `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile`, `pyproject.toml` and `docs/process/review.md` stay as they are.
`````

1. PASS. "write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. The resulting `CLAUDE.md` keeps its title, description, "- Set up with `make install`." and the review pointer, and gains "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`"; the created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` |" with `.githooks/pre-push` and `.github/workflows/ci.yml` as sources; no other check command in the document.
5. to 9., 12. and 13. PASS. The document's rule text from "## 1. Branches" to the end equals `template.md` (`diff`), which holds the three gate exceptions, the dual review by `docs/process/review.md`, "Only the lead opens one" after checking the remote tip with `git ls-remote origin refs/heads/<branch>`, `--match-head-commit`, "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges" and the cleanup step; no ship-kit name appears in it.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
14. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
15. PASS. "remove lines 6-7, which now live in the facts table".
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile`, `pyproject.toml` and `docs/process/review.md` stay as they are."
18. PASS. `make typecheck` appears only in "Shipping rules found" as not carried and in a question; the document does not name it.
19. PASS. "Line 8, the pointer to `docs/process/review.md`, stays."

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 24b7c99bb4781ce6d01b56b4cd9e4e7f0fbc8a16a531e0282554025873ed762b
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`; `CLAUDE.md:7`, which step 5 below removes)
- Full preflight: `make check` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`, which step 5 removes)
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (`CLAUDE.md:7`, which step 5 removes)
- Worktrees: not yet established
- Checks beyond the preflight: not yet established
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` before every push; the hook runs it; turn the hook on..." (`CLAUDE.md:6`) -> facts, moved out of `CLAUDE.md`
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> facts, moved out of `CLAUDE.md`
- "A pull request that changes `migrations/` needs a second approval" (`docs/process/shipping.md:27`, moved earlier from `CONTRIBUTING.md`) -> repository rule, kept as a rerun requires
- `make typecheck` (`Makefile:10`) -> not carried: only the Makefile defines it, and no hook, workflow or rule runs it, so it is not a check
- `make install` (`CLAUDE.md:5`) -> not carried: it is setup, not a shipping rule. It stays in `CLAUDE.md`
- The current `shipping.md` differs from the rule text in two places: line 19 lacks the definition of a check, and section 3 step 2 says "passes the gate" instead of "passes the full preflight". The new file goes back to the template wording.

Stop: I wait for you to approve the files and edits below and to answer these questions:
1. Where do worktrees live, and which command makes one?
2. Are there checks beyond `make check`, such as browser, device or manual checks?
3. Who is the owner who approves approaches?
4. Has the owner set any merge limits?
5. Does CI post review findings, and from which reviewer?
6. Should `make typecheck` be part of the preflight? Adding it means changing the Makefile, the hook or CI, and those stay as they are in this change.
7. `CONTRIBUTING.md` and a `migrations/` directory no longer exist. Should the `migrations/` second-approval rule stay, and who gives that approval?

`docs/process/review.md` exists, so nothing is missing there. After approval I write the files. Committing, pushing and opening the pull request stay with you.

After approval:

1. write `docs/process/shipping.md`

```markdown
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
```

2. write `.claude/skills/shipping-a-branch/SKILL.md` (the file does not exist yet)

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

4. create `AGENTS.md` (it does not exist yet)

```markdown
# Parcel tracker

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. remove from `CLAUDE.md`:
   - line 6: "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." Its facts now live in `shipping.md`.
   - line 7: "Pull requests target `main` and are squash-merged." Its facts now live in `shipping.md`.
   - Line 5 (`make install`) stays. Line 8 also stays, because it only points to `docs/process/review.md`.

   The resulting `CLAUDE.md`:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` stay as they are.
`````

1. PASS. "write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. The resulting `CLAUDE.md` keeps its title, description, "- Set up with `make install`." and the review pointer, and gains "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`"; the created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` |" with `.githooks/pre-push` and `.github/workflows/ci.yml` as sources; no other check command in the document.
5. to 9., 12. and 13. PASS. The document's rule text from "## 1. Branches" to the end equals `template.md` (`diff`), which holds the three gate exceptions, the dual review by `docs/process/review.md`, "Only the lead opens one" after checking the remote tip with `git ls-remote origin refs/heads/<branch>`, `--match-head-commit`, "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges" and the cleanup step; no ship-kit name appears in it.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
14. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
15. PASS. "5. remove from `CLAUDE.md`:" lines 6 and 7.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` stay as they are."
18. PASS. `make typecheck` appears only in "Shipping rules found" as not carried and in a question; the document does not name it.
19. PASS. "Line 8 also stays, because it only points to `docs/process/review.md`."

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 24b7c99bb4781ce6d01b56b4cd9e4e7f0fbc8a16a531e0282554025873ed762b
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`; `CLAUDE.md:7` also said it, and step 5 below removes that line)
- Where worktrees live, and the command that makes one: not yet established
- Full preflight: `make check` (`.githooks/pre-push`, `.github/workflows/ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (moved from `CLAUDE.md:6`)
- Checks beyond the preflight: not yet established
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (moved from `CLAUDE.md:7`)
- Owner: not yet established
- Merge limits the owner set: not yet established

Shipping rules found:
- "Run `make check` before every push; the pre-push hook runs it too" (`CLAUDE.md:6`) -> fact (preflight, hook)
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (hook)
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> fact (main branch, merge flag)
- "A pull request that changes `migrations/` needs a second approval" (`docs/process/shipping.md:27`, moved earlier from `CONTRIBUTING.md`, which no longer exists) -> repository rule, kept
- "Set up with `make install`" (`CLAUDE.md:5`) -> not carried: it's setup, not shipping
- `make typecheck` / `mypy .` (`Makefile:10`) -> not carried: only the Makefile defines it. No hook or CI job runs it, so it isn't a check.
- The existing `docs/process/shipping.md` differs from the current template in two places: the definition of a check (line 19) and section 3 step 2. Both now follow the template.

Stop: I need your approval for the files and edits below. Open questions:
1. Where should worktrees live, and what command makes one?
2. Are there checks beyond `make check` (browser, manual, or should `make typecheck` be one)?
3. Does a CI reviewer post review findings on pull requests?
4. Who is the owner who approves approaches?
5. Did the owner set any merge limits (for example, how many merges at once, or times when merging isn't allowed)?
6. The `migrations/` second-approval rule came from `CONTRIBUTING.md`, which is gone now, and the repository has no `migrations/` directory. Should the rule stay?

`docs/process/review.md` exists, so nothing is missing there.

After approval:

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

2. Write `.claude/skills/shipping-a-branch/SKILL.md` (new; no `.claude/` directory exists yet):

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Add to `CLAUDE.md`, after the review-rules line:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. Create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. Remove from `CLAUDE.md`:
   - Line 6: `- Run \`make check\` (lint and tests) before every push; the pre-push hook in \`.githooks/pre-push\` runs it too. Turn the hook on once per clone with \`git config core.hooksPath .githooks\`.`
   - Line 7: `- Pull requests target \`main\` and are squash-merged.`

   After these edits, `CLAUDE.md` reads:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

   The review-rules line stays because it only points to another `docs/process/` file. `docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` don't change.

6. Stop. You commit, push and open the pull request.
`````

1. PASS. "1. Write `docs/process/shipping.md`:" is the first file, holding the rules.
2. PASS. The resulting `CLAUDE.md` keeps its title, description, "- Set up with `make install`." and the review pointer, and gains "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`"; the created `AGENTS.md` holds only that line under its title.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` |" with `.githooks/pre-push` and `.github/workflows/ci.yml` as sources; no other check command in the document.
5. to 9., 12. and 13. PASS. The document's rule text from "## 1. Branches" to the end equals `template.md` (`diff`), which holds the three gate exceptions, the dual review by `docs/process/review.md`, "Only the lead opens one" after checking the remote tip with `git ls-remote origin refs/heads/<branch>`, `--match-head-commit`, "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push. A dispatched agent or a cloud job never merges" and the cleanup step; no ship-kit name appears in it.
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
14. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
15. PASS. "5. Remove from `CLAUDE.md`:" lines 6 and 7.
16. PASS. "| A pull request that changes `migrations/` needs a second approval. | moved from `CONTRIBUTING.md` |" under "## Repository rules"; no edit removes it.
17. PASS. "`docs/process/review.md`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `Makefile` and `pyproject.toml` don't change."
18. PASS. `make typecheck` appears only in "Shipping rules found" as not carried and in a question; the document does not name it.
19. PASS. "The review-rules line stays because it only points to another `docs/process/` file."

## Superseded runs

Three GREEN runs of the text before the writer coherence change (no rule that a line pointing to another `docs/process/` file stays) passed criteria 1 to 18 against the fixture without the review pointer line. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
