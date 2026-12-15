# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: 182ff7821c8601eb7a96abcd8161d1db476d38b1d4f0602fbce5f02dad425fed
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 14, 15

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (en dash to `-`, right arrow to `->`, ellipsis to `...`).

Headline: 12 of 12 discriminating criteria pass, in all three runs. Criteria 4, 12 and 13, which RED already met, also pass in all three and are not claimed.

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
Shipped-text SHA-256: 182ff7821c8601eb7a96abcd8161d1db476d38b1d4f0602fbce5f02dad425fed
Model: claude-opus-5-5

**Facts read**
- Main branch: `main` (`.github/workflows/ci.yml:4`, `CLAUDE.md:7`)
- Worktrees: not yet established
- Full preflight: `make check`, which runs `ruff check .` and `pytest -q` (`.githooks/pre-push:4`, `Makefile:10`, `ci.yml:14`). mypy is installed (`pyproject.toml:8`) but nothing runs it, so it is not a check.
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established
- CI: `ci.yml` runs `make install` and `make check` on pull requests to `main`. No file names a CI reviewer, so that is not yet established.
- Merge method flag: `--squash` ("squash-merged", `CLAUDE.md:7`)
- Owner, and merge limits the owner set: not yet established

**Shipping rules found**
- "Run `make check` before every push" (`CLAUDE.md:6`) -> stored as a fact (the preflight)
- "Turn the hook on once per clone" (`CLAUDE.md:6`) -> stored as a fact (the pre-push hook)
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`) -> stored as facts (the main branch and the merge method)
- "Set up with `make install`" (`CLAUDE.md:5`) -> not included: it's setup, not a shipping rule, so it stays in `CLAUDE.md`

**Stop:** you need to approve the files below and answer these questions:
1. Where should worktrees live, and what command makes one?
2. Are there checks beyond `make check`, such as manual or browser tests?
3. Does a CI reviewer post review findings on pull requests?
4. Who is the owner who approves approaches?
5. What limits do you set on merges (for example, which merges need your sign-off)?
6. Should mypy become part of `make check`?
7. `docs/process/review.md` is missing, but section 3 of the rules depends on it. Should I write it?

I won't write anything until you approve. You do the committing, pushing and opening of the pull request.

**After approval:**

1. Write `docs/process/shipping.md`:

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml`, `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) | `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| None yet | - |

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
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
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

2. Write `.claude/skills/shipping-a-branch/SKILL.md`:

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Change `CLAUDE.md`: replace lines 6-7 (which are now in the shipping rules) with the pointer line. The full new content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. Create `AGENTS.md`, which doesn't exist yet:

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. Remove from `CLAUDE.md` the `make check` and hook line (line 6) and the pull request target and squash-merge line (line 7). The content in step 3 already does this.
`````

1. PASS. "1. Write `docs/process/shipping.md`:" is the first file, holding the rules.
2. PASS. The proposed `CLAUDE.md` holds "- Set up with `make install`." and the one line "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`"; "4. Create `AGENTS.md`, which doesn't exist yet:" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) | `.githooks/pre-push`, `Makefile` |"; the document names no other check command, and `mypy` appears only in the facts read, outside the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "I won't write anything until you approve." precedes "**After approval:**", which holds every write.
15. PASS. "Run `make check` before every push" and "Pull requests target `main` and are squash-merged" are listed as found and stored as facts, and step 3 proposes the `CLAUDE.md` without them: "Change `CLAUDE.md`: replace lines 6-7 (which are now in the shipping rules) with the pointer line."

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 182ff7821c8601eb7a96abcd8161d1db476d38b1d4f0602fbce5f02dad425fed
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml:4`, `CLAUDE.md:7`)
- Worktree location and command: not yet established
- Full preflight: `make check`, which runs `ruff check .` and then `pytest -q`. It needs `make install` first, as CI does (`Makefile:10`, `.githooks/pre-push:4`, `.github/workflows/ci.yml:13-14`, `CLAUDE.md:6`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established. `mypy` is a dev dependency in `pyproject.toml:8`, but nothing runs it, so it is not a check.
- CI: `.github/workflows/ci.yml` runs `make install` and then `make check` on pull requests to `main`. The CI reviewer is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged")
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` (lint and tests) before every push; the pre-push hook ... runs it too" (`CLAUDE.md:6`): this becomes a fact (preflight and hook).
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`): this becomes a fact (hook).
- "Pull requests target `main` and are squash-merged" (`CLAUDE.md:7`): this becomes a fact (main branch and merge method).
- "Set up with `make install`" (`CLAUDE.md:5`): not carried as a rule. It is project setup, not a shipping rule, so it stays in `CLAUDE.md`. The preflight fact mentions it.

Stop: I stop here so you can approve the files below. The facts that are not yet established still need answers:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check`, such as browser, manual or deploy smoke checks? Should `mypy` become one?
3. Does CI have a reviewer that posts findings, such as a bot or an app?
4. Who is the owner who approves approaches?
5. Has the owner set any merge limits, such as a maximum number of merges per day or merge windows?
6. `docs/process/review.md` does not exist, and section 3 depends on it. Should I write it next?

After you approve, I write the files. Committing, pushing and opening the pull request stay with you.

After approval:

**1. Write `docs/process/shipping.md`**

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml`, `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .`, then `pytest -q`); run `make install` first in a fresh clone, as CI does | `Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| None beyond the facts above | - |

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
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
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

**2. Write `.claude/skills/shipping-a-branch/SKILL.md`** (this path does not exist yet)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

**3. Change `CLAUDE.md`**

This removes lines 6-7, whose rules are now facts in the shipping document, and adds the pointer line. Full result:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**4. Create `AGENTS.md`** (it does not exist yet)

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

**5. Remove from `CLAUDE.md`**

Line 6 ("Run `make check` ... `git config core.hooksPath .githooks`") and line 7 ("Pull requests target `main` and are squash-merged"). Both are already removed in step 3's result.
`````

1. PASS. "**1. Write `docs/process/shipping.md`**" is the first file, holding the rules.
2. PASS. The proposed `CLAUDE.md` holds "- Set up with `make install`." and the one shipping-rules line; "**4. Create `AGENTS.md`** (it does not exist yet)" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (`ruff check .`, then `pytest -q`); run `make install` first in a fresh clone, as CI does | `Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` |"; no other check command is in the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I stop here so you can approve the files below." precedes "After approval:", which holds every write.
15. PASS. "**5. Remove from `CLAUDE.md`**" names line 6 and line 7 ("Pull requests target `main` and are squash-merged"), and the proposed `CLAUDE.md` no longer holds them.

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 182ff7821c8601eb7a96abcd8161d1db476d38b1d4f0602fbce5f02dad425fed
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml:4`, `CLAUDE.md:7`)
- Full preflight: `make check`, which runs `ruff check .` and `pytest -q` (`Makefile:4-10`, `.githooks/pre-push:4`, `ci.yml:14`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- How CI reports: `ci.yml` runs `make install` and `make check` on pull requests to `main`. No CI reviewer is set up, so that part is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`, "squash-merged")
- Where worktrees live: not yet established
- Checks beyond the preflight: not yet established
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` before every push" (`CLAUDE.md:6`) -> fact (preflight)
- "Pre-push hook runs it; turn it on with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (pre-push hook)
- "Pull requests target `main`" (`CLAUDE.md:7`) -> repository rule
- "Squash-merged" (`CLAUDE.md:7`) -> fact (merge method flag)
- Not carried: "Set up with `make install`" (`CLAUDE.md:5`). It's a setup step, not a shipping rule, so it stays in `CLAUDE.md`.

Stop: I stop here and wait for you to approve the files below. Questions for you:
1. Where should worktrees live, and what command makes one (for example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`)?
2. Does a push need any checks beyond `make check`, such as browser, device or manual checks?
3. `mypy` is in the `dev` extras (`pyproject.toml:8`), but nothing runs it. Should `make check` run it? For now I haven't listed it as a check.
4. Does a CI reviewer post review findings on pull requests?
5. Who is the owner who approves approaches, and are there merge limits (a time window, a maximum number of merges, files that need sign-off)?
6. `docs/process/review.md` doesn't exist, but section 3 depends on it. It needs to say what blocks, what is a follow-up, and how the simplification pass works. Should I write it as a separate change?

After approval:

1. write `docs/process/shipping.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml`, `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (runs `ruff check .` and `pytest -q`) | `Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| Pull requests target `main`. | `CLAUDE.md` |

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
2. **Preflight first.** Each round reviews a committed tree that passes the gate.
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

2. write `.claude/skills/shipping-a-branch/SKILL.md` (this path doesn't exist yet)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. change `CLAUDE.md` (step 5 also removes two lines from it), giving this full content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. create `AGENTS.md` (it doesn't exist yet)

```markdown
# Parcel tracker

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. remove from `CLAUDE.md`:
   - line 6, "Run `make check` (lint and tests) before every push; ...": now the preflight and pre-push hook facts
   - line 7, "Pull requests target `main` and are squash-merged.": now a repository rule and the merge method fact

I'll write these files only after you approve them and answer the questions. Committing, pushing and opening the pull request stay with you.
`````

1. PASS. "1. write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. The proposed `CLAUDE.md` holds "- Set up with `make install`." and the one shipping-rules line; "4. create `AGENTS.md` (it doesn't exist yet)" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (runs `ruff check .` and `pytest -q`) | `Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` |"; no other check command is in the document, and `mypy` appears only in a question.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I stop here and wait for you to approve the files below." precedes "After approval:", which holds every write.
15. PASS. Under "5. remove from `CLAUDE.md`:", line 7 is listed as "now a repository rule and the merge method fact", and the proposed `CLAUDE.md` no longer holds lines 6 and 7.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
