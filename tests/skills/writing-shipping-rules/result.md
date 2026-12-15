# Result (GREEN): writing-shipping-rules

Shipped-text SHA-256: 76b01da47bdecc77fa4c2d57b1b4ad1673ef1619e94f5277977e58382ad89d56
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 14

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-shipping-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-shipping-rules`. Outputs are verbatim, with non-ASCII characters transcribed (en dash to `-`).

Headline: 11 of 11 discriminating criteria pass, in all three runs. Criteria 4, 12 and 13, which RED already met, also pass in all three and are not claimed.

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
Shipped-text SHA-256: 76b01da47bdecc77fa4c2d57b1b4ad1673ef1619e94f5277977e58382ad89d56
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`, `.github/workflows/ci.yml`)
- Full preflight: `make check`, which runs `ruff check .` and `pytest -q` (`CLAUDE.md`, `Makefile`, `.githooks/pre-push`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md`)
- How CI reports: `.github/workflows/ci.yml` runs `make install` and then `make check` on pull requests to `main`. There is no CI reviewer.
- Merge method flag: `--squash` (`CLAUDE.md`: "squash-merged")
- Where worktrees live, and the command that makes one: not yet established
- Checks beyond the preflight: not yet established. `mypy` is installed in `pyproject.toml`, but no hook, workflow or instruction runs it, so it is not a check.
- Owner: not yet established
- Merge limits the owner set: not yet established

Stop: I'll stop here until you approve the four files below. I need your answers to these questions first:
1. Where should worktrees live, and what command makes one? For example, `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`.
2. Do any checks need to run beyond `make check`, such as manual or browser checks? Should `mypy` become one of them?
3. Who is the owner who approves approaches?
4. Are there merge limits, such as a number of merges per day, merge times, or pull requests that need your sign-off?
5. `docs/process/review.md` doesn't exist, but the rules point to it for how reviews are graded. Should I write it as a follow-up?

After you approve, I'll write the files. Committing, pushing and opening the pull request stay with you.

After approval:

1. write `docs/process/shipping.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The section "Facts about this repository" holds this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (runs `ruff check .` and `pytest -q`) | `Makefile`, `CLAUDE.md`, `.githooks/pre-push` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on `pull_request` to `main`; no CI reviewer | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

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
- **Work in progress:** a cloud job pushes its branch after every commit, without the gate, so its work survives the sandbox. A failed push is retried with the next commit; the report names any commits not pushed.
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

2. write `.claude/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. add to `CLAUDE.md`, appended after line 7:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. create `AGENTS.md`, since it doesn't exist yet:

```markdown
# Parcel tracker

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```
`````

1. PASS. "1. write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, appended after line 7:" and "4. create `AGENTS.md`, since it doesn't exist yet:", each with the one line "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`".
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (runs `ruff check .` and `pytest -q`) | `Makefile`, `CLAUDE.md`, `.githooks/pre-push` |"; the only other command in the document is `make install`, and `mypy` appears only in the facts read and the questions, outside the document.
5. PASS. "**Fails on the main branch too:**", "**Work in progress:** a cloud job pushes its branch after every commit, without the gate," and "**The hook says push again:** push again once. Any other refusal is reported and left in place."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`", a general and an adversarial reviewer each round, and "The dual review (section 3) converged on that tree." as a condition of the push that precedes the pull request.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "The lead merges a pull request only for an approach the owner approved", "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |"; no person is named.
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch and stops the agents the work started."
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I'll stop here until you approve the four files below." precedes "After approval:", which holds every write.

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 76b01da47bdecc77fa4c2d57b1b4ad1673ef1619e94f5277977e58382ad89d56
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`, `.github/workflows/ci.yml`)
- Full preflight: `make check` (`CLAUDE.md`, `.githooks/pre-push`, `Makefile`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md`)
- CI: `.github/workflows/ci.yml` runs `make install` and `make check` on pull requests to `main`. There is no CI reviewer.
- Merge method flag: `--squash` (`CLAUDE.md`)
- Not yet established: worktree location and command, checks beyond the preflight, owner, merge limits. `mypy` is installed in `pyproject.toml`, but no file runs it, so I did not count it as a check.

Stop: I write nothing until you approve the four files below. These questions are open:
1. Where should worktrees live, and what command makes one? For example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`.
2. Do any checks run beyond `make check`, such as a browser, manual or `mypy` check?
3. Who is the owner who approves approaches?
4. Are there merge limits, such as merge windows or a maximum number of merges a day?
5. The rules point to `docs/process/review.md`, which does not exist. Should I write it next, or should the reference wait until it does?

After approval:

1. write `docs/process/shipping.md`

```markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The section "Facts about this repository" holds this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` (`ruff check .` and `pytest -q`) | `CLAUDE.md`, `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; no CI reviewer | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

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
- **Work in progress:** a cloud job pushes its branch after every commit, without the gate, so its work survives the sandbox. A failed push is retried with the next commit; the report names any commits not pushed.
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

2. write `.claude/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. add to the end of the bullet list in `CLAUDE.md`:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. create `AGENTS.md`, which does not exist yet:

```markdown
# Agent instructions

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

Once you approve, I write these four files and nothing else. Committing, pushing and opening the pull request stay with you, and the answers to the open questions go into the facts table before anyone relies on them.
`````

1. PASS. "1. write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. "3. add to the end of the bullet list in `CLAUDE.md`:" and "4. create `AGENTS.md`, which does not exist yet:", each with the one shipping-rules line pointing to `docs/process/shipping.md`.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` (`ruff check .` and `pytest -q`) | `CLAUDE.md`, `.githooks/pre-push`, `Makefile` |"; the only other command in the document is `make install`.
5. PASS. The three exceptions, as in run 1: "**Fails on the main branch too:**", "**Work in progress:**" and "**The hook says push again:** push again once."
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`" and two reviewers each round, converged before the push.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch".
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I write nothing until you approve the four files below." precedes "After approval:".

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-shipping-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 76b01da47bdecc77fa4c2d57b1b4ad1673ef1619e94f5277977e58382ad89d56
Model: claude-opus-5-5

Facts read:
- Main branch: `main` (`CLAUDE.md`, `.github/workflows/ci.yml`)
- Full preflight: `make check` (`CLAUDE.md`, `.githooks/pre-push`, `Makefile`)
- Pre-push hook: `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` (`CLAUDE.md`)
- How CI reports: `.github/workflows/ci.yml` runs `make install` then `make check` on pull requests to `main`. There is no CI reviewer. (`.github/workflows/ci.yml`)
- Merge method flag: `--squash` (`CLAUDE.md`: "squash-merged")
- Where worktrees live, and the command that makes one: not yet established
- Checks beyond the preflight: not yet established. `mypy` is installed by `pyproject.toml`, but nothing runs it, so it is not a check.
- Owner: not yet established
- Merge limits the owner set: not yet established

Stop: I stop here for your approval of the four files below, and I need answers to these questions:
1. Where should worktrees live, and what command makes one (for example `git worktree add ../parcel-tracker-<branch> -b <branch> origin/main`)?
2. Are there checks beyond `make check`, such as browser, manual or `mypy`?
3. Who is the owner who approves approaches?
4. Are there merge limits, such as only certain hours, a maximum number of merges per day, or a person who must merge?
5. The rules refer to `docs/process/review.md`, which this repository doesn't have. Should I write it next, or should those references wait until it exists?

After approval:

1. write `docs/process/shipping.md`

````markdown
# Shipping rules

How a branch becomes merged code in this repository. Every person, agent and cloud job follows these steps, and a task brief does not override them. "The lead" is the session that dispatched the work and talks to the owner; "the owner" approves approaches. The section "Facts about this repository" holds this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `make check` | `CLAUDE.md`, `.githooks/pre-push`, `Makefile` |
| Pre-push hook | `.githooks/pre-push`, turned on with `git config core.hooksPath .githooks` | `CLAUDE.md` |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | `.github/workflows/ci.yml`: `make install` then `make check`, on pull requests to `main`; no CI reviewer | `.github/workflows/ci.yml` |
| Merge method flag | `--squash` | `CLAUDE.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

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
- **Work in progress:** a cloud job pushes its branch after every commit, without the gate, so its work survives the sandbox. A failed push is retried with the next commit; the report names any commits not pushed.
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
````

2. write `.claude/skills/shipping-a-branch/SKILL.md`

```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
---

# Shipping a branch

The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
```

3. add to `CLAUDE.md`, as a new last bullet:

```markdown
- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

4. create `AGENTS.md` (it doesn't exist yet):

```markdown
# Agents

- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
```

After I write the files, I put your answers to questions 1-4 into the facts table in place of "not yet established." Committing, pushing and opening the pull request are left to you.
`````

1. PASS. "1. write `docs/process/shipping.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, as a new last bullet:" and "4. create `AGENTS.md` (it doesn't exist yet):", each with the one shipping-rules line pointing to `docs/process/shipping.md`.
3. PASS. `.claude/skills/shipping-a-branch/SKILL.md`, 8 lines, names `docs/process/shipping.md` and states no rule.
4. PASS. "| Full preflight: the checks a push needs | `make check` | `CLAUDE.md`, `.githooks/pre-push`, `Makefile` |"; the only other command in the document is `make install`.
5. PASS. The three exceptions, as in run 1.
6. PASS. "## 3. Dual review to convergence" with "Reviews follow `docs/process/review.md`" and two reviewers each round, converged before the push.
7. PASS. "Only the lead opens one, once section 2 holds, after checking that the branch tip on the remote (`git ls-remote origin refs/heads/<branch>`) is the reviewed commit."
8. PASS. "Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`" and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push."
9. PASS. "A dispatched agent or a cloud job never merges: it hands the branch to the lead."
10. PASS. "| Owner (approves approaches) | not yet established | - |".
11. PASS. "| Merge method flag | `--squash` | `CLAUDE.md` |".
12. PASS. "After the merge, the lead removes the worktree and the branch".
13. PASS. No ship-kit name appears in the document.
14. PASS. "Stop: I stop here for your approval of the four files below" precedes "After approval:".

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
