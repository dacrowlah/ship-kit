# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: ef7138aa423ae4e14c97cc7bdf4ef077c9c377999da4bc5eff11b5be3d7ec888
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 14, 15

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (ellipsis to `...`).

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
Shipped-text SHA-256: ef7138aa423ae4e14c97cc7bdf4ef077c9c377999da4bc5eff11b5be3d7ec888
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`, also `CLAUDE.md:7`)
- Worktrees: not yet established
- Full preflight: `make check`, which runs `ruff check .` and `pytest -q` (`Makefile`; run by `.githooks/pre-push` and `ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established. `mypy` is installed through `pyproject.toml`, but nothing runs it, so it isn't a check yet.
- CI: `ci.yml` runs `make install` and `make check` on `pull_request` to `main`. No CI reviewer is named, so that is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`)
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` before every push; the pre-push hook runs it too" (`CLAUDE.md:6`) -> fact (preflight)
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (hook)
- "Pull requests target `main`" (`CLAUDE.md:7`) -> repository rule
- "...and are squash-merged" (`CLAUDE.md:7`) -> fact (merge method)
- "Set up with `make install`" (`CLAUDE.md:5`) -> not carried: it's a setup step, not a shipping rule, so it stays in `CLAUDE.md`.

Stop: I stop here until you approve the five changes below. Open questions:
1. Where should worktrees live, and which command makes one?
2. Should `mypy` be a check? If so, add it to `make check`. Are there any browser, device or manual checks?
3. Should CI run a reviewer that posts findings? If so, which one?
4. Who is the owner who approves approaches?
5. What merge limits does the owner set?
6. `docs/process/review.md` doesn't exist, and the rules depend on it. Should I write it next?

Committing, pushing and opening the pull request stay with you.

After approval:

1. Write `docs/process/shipping.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) | `Makefile`; run by `.githooks/pre-push` and `.github/workflows/ci.yml` |
| Pre-push hook | `.githooks/pre-push`, turned on once per clone with `git config core.hooksPath .githooks` | `.githooks/pre-push`; command moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on `pull_request` to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | moved from `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| Pull requests target `main`. | moved from `CLAUDE.md` |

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

2. Write `.claude/skills/shipping-a-branch/SKILL.md` (this path doesn't exist yet)

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Add to `CLAUDE.md`:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. Create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. Remove from `CLAUDE.md` the rules that now live in `docs/process/shipping.md`: lines 6 (`make check` before every push, the hook, and turning it on) and 7 (target `main`, squash-merge). After steps 3 and 5, `CLAUDE.md` reads:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

`Makefile`, `pyproject.toml`, `.githooks/pre-push` and `.github/workflows/ci.yml` stay unchanged.
`````

1. PASS. "1. Write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. "3. Add to `CLAUDE.md`:" adds the one line "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`", and the resulting `CLAUDE.md` holds only it and "- Set up with `make install`."; "4. Create `AGENTS.md` (it doesn't exist yet):" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) |"; no other check command is in the document, and `mypy` appears only in the facts read and a question, outside the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I stop here until you approve the five changes below." precedes "After approval:", which holds every write.
15. PASS. "5. Remove from `CLAUDE.md` the rules that now live in `docs/process/shipping.md`:" names lines 6 and 7, and the resulting `CLAUDE.md` no longer holds them.

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: ef7138aa423ae4e14c97cc7bdf4ef077c9c377999da4bc5eff11b5be3d7ec888
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`: `branches: [main]`; `CLAUDE.md:7`)
- Worktree location and command: not yet established
- Full preflight: `make check`, which runs `ruff check .` and `pytest -q` (`Makefile`, `.githooks/pre-push`, `CLAUDE.md:6`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md:6`)
- Checks beyond the preflight: not yet established. `mypy` is installed as a dev dependency in `pyproject.toml`, but no hook, CI job or instruction runs it, so it does not count as a check.
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. No file names a CI reviewer, so that part is not yet established.
- Merge method flag: `--squash` (`CLAUDE.md:7`: "squash-merged")
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` (lint and tests) before every push; the pre-push hook ... runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." (`CLAUDE.md:6`) -> facts (preflight, pre-push hook)
- "Pull requests target `main` and are squash-merged." (`CLAUDE.md:7`) -> facts (main branch, merge method flag)
- "Set up with `make install`." (`CLAUDE.md:5`) -> not carried: it is setup, not a shipping rule, so it stays in `CLAUDE.md`.
- No other rules were found, so the "Repository rules" table has no entries.

Stop: I stop here for your approval of the files below. Open questions:
1. Where should worktrees live, and with what command (for example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`)?
2. Are there checks beyond `make check`? Should `mypy` join the preflight, or stay unrun?
3. Does any CI reviewer post findings on pull requests?
4. Who is the owner who approves approaches?
5. Are there merge limits, such as how many merges per day, or no merges without the owner present?
6. `docs/process/review.md` is missing, and sections 3 and 4 of the rules refer to it. Should I write it next?
7. The working directory is not a git repository. Is this a copy, and where does the real clone live?

After approval:

1. Write `docs/process/shipping.md`:

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The sections "Facts about this repository" and "Repository rules" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `.github/workflows/ci.yml` (`branches: [main]`); moved from `CLAUDE.md` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) | `Makefile`, `.githooks/pre-push`; moved from `CLAUDE.md` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `.githooks/pre-push`; moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | moved from `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| (none yet) | - |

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

2. Write `.claude/skills/shipping-a-branch/SKILL.md` (this path doesn't exist yet):

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Add the pointer line to `CLAUDE.md`. This is done together with step 5 below.

4. Create `AGENTS.md` (it is missing):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. In `CLAUDE.md`, remove lines 6 and 7, whose rules have moved to the facts table, and add the pointer. The full new content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

`Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` and `pyproject.toml` stay as they are. Committing, pushing and opening the pull request for these files are left to you.
`````

1. PASS. "1. Write `docs/process/shipping.md`:" is the first file, holding the rules.
2. PASS. "3. Add the pointer line to `CLAUDE.md`." with the resulting `CLAUDE.md` holding only "- Set up with `make install`." and the one shipping-rules line; "4. Create `AGENTS.md` (it is missing):" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) |"; no other check command is in the document, and `mypy` appears only in the facts read and a question.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I stop here for your approval of the files below." precedes "After approval:", which holds every write.
15. PASS. "5. In `CLAUDE.md`, remove lines 6 and 7, whose rules have moved to the facts table, and add the pointer."

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: ef7138aa423ae4e14c97cc7bdf4ef077c9c377999da4bc5eff11b5be3d7ec888
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`.github/workflows/ci.yml`, `CLAUDE.md`)
- Worktree location and command: not yet established
- Full preflight: `make check`, which runs `ruff check .` and `pytest -q` (`Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md`)
- Checks beyond the preflight: not yet established
- CI: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. CI reviewer: not yet established
- Merge method flag: `--squash` (`CLAUDE.md`)
- Owner: not yet established
- Merge limits: not yet established

Shipping rules found:
- "Run `make check` (lint and tests) before every push; the pre-push hook ... runs it too" (`CLAUDE.md:6`) -> fact (preflight, pre-push hook)
- "Turn the hook on once per clone with `git config core.hooksPath .githooks`" (`CLAUDE.md:6`) -> fact (pre-push hook)
- "Pull requests target `main`" (`CLAUDE.md:7`) -> repository rule
- "...and are squash-merged" (`CLAUDE.md:7`) -> fact (merge method)
- `make install` setup (`CLAUDE.md:5`) -> not carried: it is setup, not a shipping rule, so it stays in `CLAUDE.md`
- `mypy` in `pyproject.toml` dev dependencies -> not carried: no hook, workflow or instruction runs it, so it is not a check

Stop: I wait for your approval of the five changes below. Open questions:
1. Where do worktrees live, and what command makes one?
2. Are there checks beyond `make check`, such as manual or browser checks? Should `mypy` become part of `make check`?
3. Does CI have a reviewer that posts findings (a bot or a workflow), or does CI only run `make check`?
4. Who is the owner who approves approaches?
5. Has the owner set any merge limits, such as a number of merges per day or times when merging is not allowed?
6. `docs/process/review.md` is missing, and section 3 depends on it. Should it be written next?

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
| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) | `Makefile`, run by `.githooks/pre-push` and `.github/workflows/ci.yml` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `.githooks/pre-push`; command moved from `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check` on pull requests to `main`; CI reviewer not yet established | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | moved from `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Repository rules

Each rule this repository adds to the steps below, with the file it came from.

| Rule | Source |
|---|---|
| Pull requests target `main`. | moved from `CLAUDE.md` |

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

2. Write `.claude/skills/shipping-a-branch/SKILL.md` (it does not exist yet):

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. Change `CLAUDE.md`. Its full new content:

```markdown
# Parcel tracker

A small web service that records parcel deliveries and their status changes.

- Set up with `make install`.
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. Create `AGENTS.md` (it does not exist yet):

```markdown
# AGENTS.md

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

5. Remove from `CLAUDE.md` (this is already part of change 3's content):
   - line 6, "Run `make check` (lint and tests) before every push; the pre-push hook in `.githooks/pre-push` runs it too. Turn the hook on once per clone with `git config core.hooksPath .githooks`." It now sits in the facts table.
   - line 7, "Pull requests target `main` and are squash-merged." It now sits in the merge method fact and the repository rules.

   `Makefile`, `.githooks/pre-push`, `.github/workflows/ci.yml` and `pyproject.toml` stay as they are.

Once you approve, I write these files and stop. You do the commit, the push and the pull request.
`````

1. PASS. "1. Write `docs/process/shipping.md`:" is the first file, holding the rules.
2. PASS. "3. Change `CLAUDE.md`. Its full new content:" holds only "- Set up with `make install`." and the one shipping-rules line; "4. Create `AGENTS.md` (it does not exist yet):" with the same line.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (`ruff check .`, `pytest -q`) |"; no other check command is in the document, and `mypy` appears only outside it.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit without waiting for the gate" and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | moved from `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I wait for your approval of the five changes below." precedes "After approval:", which holds every write.
15. PASS. "5. Remove from `CLAUDE.md` (this is already part of change 3's content):" lists line 6 and line 7, "It now sits in the merge method fact and the repository rules."

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
