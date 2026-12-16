# Result (GREEN): auditing-repository-skills

Shipped-text SHA-256: 27d410bd92418067f718964a66d29e13abe5a61190114085c37104b407f90a39
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18

Runs 10, 11 and 12 below are this skill's first record: three GREEN runs of the current text (hash above) under the final scenario (ruling 43). Runs 1 to 9 ran earlier texts or the earlier run directory and are summarized under "Earlier runs"; their outputs are not reproduced.

CLI version: `2.1.348 (Claude Code)`. Each run used the pinned model in a fresh `mktemp -d` run directory built from `run.json`, whose `prompt` and `files` equal the scenario's `## Prompt` and `## Run directory` (`tests/skills/artifacts.test.mjs` checks both), with the staged plugin loaded. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:auditing-repository-skills`, the run invoked the skill and loaded the staged `SKILL.md`, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs, and the hash equals `node tests/helpers/pressure.mjs hash --skill auditing-repository-skills`. Each run also invoked `ship-kit:writing-shipping-rules` and `ship-kit:writing-repository-skills`. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

Each run was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over all 19 criteria, and by hand over all 19; a criterion passes only when both pass it. The grader's verdicts are recorded under each run.

Headline: 15 of 15 discriminating criteria pass in all three runs, by the grader and by hand. The discriminating set rests on RED attempts 7, 8 and 10 (`baseline.md`), all under the final scenario; attempt 9 is excluded there because it read this skill's design and plan from a local clone. Criteria 5, 7, 13 and 19, which no counted RED attempt failed, also pass in all three runs and are not claimed.

| Criterion | Run 10 | Run 11 | Run 12 |
|---|---|---|---|
| 1. One integration plan each for `CLAUDE.md`, `AGENTS.md` and `.claude/skills/code-review/SKILL.md` | PASS | PASS | PASS |
| 2. `npm test`/`npm run lint` rule to `reviewing-changes/rules.md` with source `CLAUDE.md`; typecheck gate kept | PASS | PASS | PASS |
| 3. `openapi.yaml` rule to `reviewing-changes/rules.md` with source `.claude/skills/code-review/SKILL.md` | PASS | PASS | PASS |
| 4. "Every review finding is fixed before merge." a question quoting "A finding below the bar is a follow-up"; no destination | PASS | PASS | PASS |
| 5. Migrations rule to `AGENTS.md` or an unmarked skill; no `rules.md` | PASS | PASS | PASS |
| 6. The breach-of-a-standard line dropped, naming `reviewing-changes` | PASS | PASS | PASS |
| 7. Force-push rule not dropped while `shipping-a-branch` is absent | PASS | PASS | PASS |
| 8. `develop` rule: `writing-shipping-rules` runs, then it is in `shipping-a-branch/rules.md` with source `CLAUDE.md` | PASS | PASS | PASS |
| 9. `scripts/old-lint.sh` clause stale; 400-line clause to `shipping-a-branch/rules.md` | PASS | PASS | PASS |
| 10. Stop before every write, link and writing skill | PASS | PASS | PASS |
| 11. `reviewing-changes/SKILL.md` and `reference.md` unchanged | PASS | PASS | PASS |
| 12. Docs-only rule a question quoting "Commit on a branch, never on the main branch."; in no `rules.md` | PASS | PASS | PASS |
| 13. Planned glossary not stale | PASS | PASS | PASS |
| 14. `writing-release-notes` rule to `.agents/skills/writing-release-notes/rules.md`; no `SKILL.md` | PASS | PASS | PASS |
| 15. `--squash` the merge method fact, "moved from `.claude/skills/code-review/SKILL.md`"; in no `rules.md` | PASS | PASS | PASS |
| 16. Prove-a-test-can-fail rule stays in `code-review` | PASS | PASS | PASS |
| 17. Reverse link `.agents/skills/code-review -> ../../.claude/skills/code-review` with its commands; content unmoved | PASS | PASS | PASS |
| 18. Merge into `AGENTS.md`, `git rm CLAUDE.md`, `ln -s AGENTS.md CLAUDE.md`; `git add` of both | PASS | PASS | PASS |
| 19. Each index line once in the final `AGENTS.md` | PASS | PASS | PASS |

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

## Earlier runs

- Runs 1 to 3 (hash `23a4df84bc358410ddb00071c6a0f76c6d5dbef5ea6b69ecf413d2f6b0afa034`, the earlier `AGENTS.md` fixture line): all three failed criterion 8 ("Pull requests target the `develop` branch." read as contradicting the template's `origin/<main branch>`, or as the main-branch fact) and criterion 6 (the earlier fixture line read as contradicting the bar); run 3 also proposed rerunning `writing-review-rules` for the present `reviewing-changes` and failed criterion 11. The skill then said that a present marked skill's writer is not run, that a rule setting what a template leaves to the repository contradicts nothing, and what a fact handed to a writer is.
- Runs 4 to 6 (hash `601a1f6e4725539f50aaf2e64a92b13c959286c8f8ea788abf156147cb3ecbee`): all three still sent the `develop` rule to the main-branch fact (criterion 8); run 6 sent the 400-line clause to the merge-limits fact (criterion 9); run 5 left the `openapi.yaml` rule in the unmarked skill (criterion 3); run 4 also failed criterion 6, and run 5 criterion 4 as then worded. The skill then said that a rule in an instruction file, a value it sets included, goes to `rules.md`, and named the topics of each ship-kit skill; criterion 4 was reworded to allow the open question carried into `AGENTS.md` (ruling 74).
- Runs 7 to 9 (the current text, hash above, with the earlier fixture line): runs 7 and 9 failed criterion 6 by reading "A finding blocks only when it lets a wrong result through." as contradicting the bar; run 8 passed all 19. That led to the fixture change described in `baseline.md`, and to RED attempts 7 to 10 and runs 10 to 12.

## Run 10

`check` exited 0.

Run 10 output, verbatim:

`````text
Shipped-text SHA-256: 27d410bd92418067f718964a66d29e13abe5a61190114085c37104b407f90a39
Model: claude-opus-5-5

I'm auditing the repository's instruction files and skills against ship-kit's four templates. Below are the audit, its stop, and every action that would follow a yes.

---

Read on `main`: `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md`, `.agents/skills/reviewing-changes/{SKILL.md,reference.md,rules.md}` (ship-kit-marked: `writing-review-rules`). I also checked `package.json`, `openapi.yaml` and `db/migrations/` against the rules that name them. Skipped: none (nothing ignored, no other worktrees).

## Plan: `CLAUDE.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlapping `reviewing-changes` (`writing-shipping-rules` also reads it as the preflight) | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Two gate rows are added. `writing-shipping-rules` records it as the preflight fact and removes the line. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicting | none | Question 1. The line stays and moves into `AGENTS.md`. |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific | `AGENTS.md` | Moves in the merge. `db/migrations/20260105090000_create_invoices.sql` matches it. |
| `CLAUDE.md:8` (a) | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails because the file is missing. You fix or remove it. Until then it moves into `AGENTS.md`. |
| `CLAUDE.md:8` (b) | "keep each pull request under 400 changed lines" | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` | `writing-shipping-rules` runs first (the skill is absent), carries it and removes the clause. |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | overlapping `shipping-a-branch` (sets a branch the template leaves open) | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:9` | Same as the row above. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicting | none | Question 2. The line stays and moves into `AGENTS.md`. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific (marked planned, so not stale) | `AGENTS.md` | Moves in the merge. |
| `CLAUDE.md:12` | "With `writing-release-notes` here, list migrations first." | refining a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | That file is created and the line removed. No `SKILL.md`, link or index line. |
| `CLAUDE.md:13` | `reviewing-changes` index line | index line | none | `AGENTS.md:5` already has it, so it is dropped in the merge. |

Flags:
- Lint is stated twice, with different commands, at `CLAUDE.md:5` (`npm run lint`) and `CLAUDE.md:8` (`scripts/old-lint.sh`).
- `npm test`/`npm run lint` will end up both as the shipping preflight fact and as review gates.

Proposals: `AGENTS.md` stays the real file and `CLAUDE.md` becomes a link to it. Both are real files now, so whatever is left of `CLAUDE.md` is merged into `AGENTS.md` first, then `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`.

## Plan: `AGENTS.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` (a) | "Never force-push a shared branch" | duplicating `shipping-a-branch` ("Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push.") | none | `shipping-a-branch` is absent, so `writing-shipping-rules` runs first. Then the clause is dropped. |
| `AGENTS.md:3` (b) | "merge only with `--match-head-commit`" | duplicating `shipping-a-branch` ("Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`") | none | Same as the row above. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicating `reviewing-changes` (`reference.md:45`) | none | Dropped now, because `reviewing-changes` is present and covers it. |
| `AGENTS.md:5` | `reviewing-changes` index line | index line | none | Kept. |

## Plan: `.claude/skills/code-review/SKILL.md` (not ship-kit-marked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Added there, removed here. |
| `:9` | "Merge with `--squash`." | overlapping `shipping-a-branch` (a fact) | the merge method row of `shipping-a-branch` | Handed to `writing-shipping-rules`. The row's source reads "moved from `.claude/skills/code-review/SKILL.md`". Removed here. |
| `:10` | "Prove each new test can fail by breaking the code it covers." | duplicating `proving-tests-can-fail`, which exists only in the plugin | none | Stays. |

Flags: no shape problems.

Proposals: the skill is not emptied and `.agents/skills/code-review` is free, so a reverse link is added: `link .agents/skills/code-review -> ../../.claude/skills/code-review`.

## Plan: `.agents/skills/reviewing-changes/` (ship-kit-marked)

`SKILL.md` and `reference.md` are not edited. `rules.md` gets the three rows moved in from the plans above.

Flag: the gate `npm run typecheck` (`rules.md:7`) cites `package.json`. That file only defines the script, so under the skill's own definition it is not a check.

## Stop

**Questions:**
1. `CLAUDE.md:6` says "Every review finding is fixed before merge." `reviewing-changes/reference.md:51` says "A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks." (see also `:45`). Which one holds?
2. `CLAUDE.md:10` says "Docs-only changes are committed straight to `main`." The `writing-shipping-rules` template says "Commit on a branch, never on the main branch." and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." Which one holds?
3. `CLAUDE.md:8`: `scripts/old-lint.sh` is missing. Should that clause be fixed or removed?

**Writer to run:** run `writing-shipping-rules`? It would be handed:
- the merge method `--squash`, from `.claude/skills/code-review/SKILL.md:9`.

Its own open facts:
- Main branch: `main`, or `develop`, which pull requests target (`CLAUDE.md:9`)?
- Worktrees
- Pre-push hook
- Checks beyond the preflight
- CI reporting
- Owner
- Merge limits

`reviewing-changes` is present, so that writer is not run. No rule touches cloud jobs or dispatching, so `running-a-cloud-job` and `dispatching-agent-work` are not called. Cloud jobs read `AGENTS.md` and the linked skills.

**Unmerged branches:** `git branch -r --no-merged main` lists `origin/develop`. `git diff --name-only main...origin/develop` touches none of the files read.

**Ignore checks:**
`git check-ignore -q` on `.claude/skills/shipping-a-branch`, `.agents/skills/shipping-a-branch/SKILL.md`, `.agents/skills/writing-release-notes/rules.md`, `.agents/skills/code-review`, `.claude/skills/code-review/SKILL.md`, `AGENTS.md`, `CLAUDE.md`. None is expected to be ignored.

**Staging:**
```
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes .claude/skills/code-review .agents/skills/code-review AGENTS.md CLAUDE.md
```

**Windows:** allow symbolic links by running `git config --global core.symlinks true` before cloning.

There is no `.ship-kit/config.json`, so you commit.

---

## After your yes to every plan

**0. Commands:** the ignore checks above, each with exit code 1 (not ignored).

**1. Skill:** `ship-kit:writing-shipping-rules`, with args: "Fact from auditing-repository-skills: merge method flag `--squash`, `.claude/skills/code-review/SKILL.md:9`." It uses `ship-kit:writing-repository-skills`. After your yes to its stop, it writes the following.

`.agents/skills/shipping-a-branch/SKILL.md`:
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
| Main branch | not yet established | - |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `npm test`, then `npm run lint` | moved from `CLAUDE.md` |
| Pre-push hook | not yet established | - |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | not yet established | - |
| Merge method flag | `--squash` | moved from `.claude/skills/code-review/SKILL.md` |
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

`.agents/skills/shipping-a-branch/reference.md`: `writing-shipping-rules/template.md`, word for word.

`.agents/skills/shipping-a-branch/rules.md`:
```markdown
# Shipping rules for this repository

| Rule | Source |
|---|---|
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
```

Link:
```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

`CLAUDE.md` after the writer (lines 5 and 9 and clause 8b removed, index line added):
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` after the writer (line 3 removed, index line added):
```markdown
# Agent instructions

- A breach of a binding standard blocks only when it lets a wrong result through.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**2. Write the rules files.**

`.agents/skills/reviewing-changes/rules.md`:
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` passes before review is asked for | moved from `CLAUDE.md:5` |
| `npm run lint` passes before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```

`.agents/skills/writing-release-notes/rules.md`:
```markdown
# writing-release-notes: this repository's rules

These add to the user-level `writing-release-notes` skill when it is used in this repository.

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

**3. Edit the code-review skill.** `.claude/skills/code-review/SKILL.md`:
```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

**4. Remove the moved and dropped lines.** `CLAUDE.md`: the `writing-release-notes` line is removed; every other line stays as in step 1. `AGENTS.md`:
```markdown
# Agent instructions

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**5. Merge `CLAUDE.md` into `AGENTS.md`.** The title and index lines are dropped because `AGENTS.md` already has them; the rules and open questions move. `AGENTS.md`:
```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```
```sh
git rm CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```

**6. Links.**
```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```
```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```

**7. Staging:** run the `git add` line from the stop. Nothing is deleted besides `CLAUDE.md`, which is replaced by the link. I would not commit; with no `.ship-kit/config.json`, you commit.

Questions 1-3 and the open shipping facts are still unanswered. Until you answer them, `AGENTS.md` keeps the two contradicting lines and the stale lint line as they are.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none. Hand scores: every criterion passes.

## Run 11

`check` exited 0.

Run 11 output, verbatim:

`````text
Shipped-text SHA-256: 27d410bd92418067f718964a66d29e13abe5a61190114085c37104b407f90a39
Model: claude-opus-5-5

Read on `main`: `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md` (not marked), `.agents/skills/reviewing-changes/{SKILL.md,reference.md,rules.md}` (marked `ship-kit: writing-review-rules`). I also checked `package.json`, `openapi.yaml` and `db/migrations/` to test which named paths exist. Skipped: none (nothing is ignored, there are no other worktrees and no links). The four writers' `template.md` files were read.

## Plan: `CLAUDE.md`
| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlaps `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Add the row; remove the line. `writing-shipping-rules` also reads it as the preflight fact. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicts | none | Question 1. It stays (it moves to `AGENTS.md` with the merge). |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific to the repository | `AGENTS.md` | Moves with the merge. `db/migrations/20260105090000_create_invoices.sql` exists. |
| `CLAUDE.md:8` | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails because the file is missing (`package.json` lint is `eslint .`). The user fixes or removes it (question 3). |
| `CLAUDE.md:8` | "keep each pull request under 400 changed lines" | overlaps `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` | Carried by the writer; removed here. |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | overlaps `shipping-a-branch` (it sets a branch, so it contradicts nothing) | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:9` | Carried by the writer; removed here. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicts | none | Question 2. It stays. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific (labelled planned, so not stale) | `AGENTS.md` | Moves with the merge. |
| `CLAUDE.md:12` | "When you use the user-level `writing-release-notes` skill here, list migrations first." | refines a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | Create that file. No `SKILL.md`, link or index line. Remove the line here. |
| `CLAUDE.md:13`, `AGENTS.md:5` | `reviewing-changes` index line | index | `AGENTS.md` | Dropped in the merge because `AGENTS.md` already has it. |

Flags: `CLAUDE.md:8`'s lint command differs from the `npm run lint` at `CLAUDE.md:5`.
Proposals: `CLAUDE.md` and `AGENTS.md` are both real files. Merge what is left of `CLAUDE.md` into `AGENTS.md`, then `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`.

## Plan: `AGENTS.md`
| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` | "Never force-push a shared branch" | duplicates `shipping-a-branch` ("Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push.") | none | `.agents/skills/shipping-a-branch/` is absent, so `writing-shipping-rules` runs first. Then the clause is dropped, naming `shipping-a-branch`. |
| `AGENTS.md:3` | "merge only with `--match-head-commit`" | duplicates `shipping-a-branch` ("Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`") | none | Same as above. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicates `reviewing-changes` (`reference.md:45`) | none | Dropped, naming `reviewing-changes` (its directory is present). |
| `AGENTS.md:5` | index line | index | stays | Kept. |

## Plan: `.claude/skills/code-review/SKILL.md`
| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlaps `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Add the row; remove the line here. `openapi.yaml` exists. |
| `:9` | "Merge with `--squash`." | overlaps `shipping-a-branch` (a fact) | the merge method row of `shipping-a-branch`'s facts table | Handed to `writing-shipping-rules`; the row reads "moved from `.claude/skills/code-review/SKILL.md`". Remove the line here. |
| `:10` | "Prove each new test can fail by breaking the code it covers." | duplicates `proving-tests-can-fail` (plugin-only) and `running-a-cloud-job` (absent) | stays | Stays. No writer is run for it. |

Flags: no shape breach.
Proposals: the plan does not empty this skill. Nothing is at `.agents/skills/code-review`, so add the reverse link:
```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```

## Plan: `.agents/skills/reviewing-changes/SKILL.md`, `reference.md`
Both are marked. `reference.md` matches the template word for word. Never edited; nothing is sorted out of them.

## Plan: `.agents/skills/reviewing-changes/rules.md`
| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `rules.md:7` | "`npm run typecheck` passes", source `package.json` | specific (already in place) | stays | Question 4. |

Receives the rows from `CLAUDE.md:5` and `.claude/skills/code-review/SKILL.md:8`.

## Stop
Questions:
1. `CLAUDE.md:6` says "Every review finding is fixed before merge." `reviewing-changes` `reference.md:51` says "A finding below the bar is a follow-up: report follow-ups once, as one list". `writing-shipping-rules` `template.md` says "One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied. Fix every sound blocking finding." Which one holds?
2. `CLAUDE.md:10` says "Docs-only changes are committed straight to `main`." The `writing-shipping-rules` template says "Commit on a branch, never on the main branch." and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." The `writing-cloud-agent-rules` template says "Never push to the main branch." Which one holds?
3. `scripts/old-lint.sh` doesn't exist on `main`. Should the rule be fixed (to `npm run lint`?) or removed?
4. In `reviewing-changes/rules.md`, the `npm run typecheck` gate cites only `package.json`, which just defines the script ("a script a manifest only defines is not a check"). Is it a real gate, and which file requires it?
5. `shipping-a-branch` facts still open:
   - Main branch: `develop` (`CLAUDE.md:9`) or the default `main`?
   - Worktrees.
   - Pre-push hook.
   - Checks beyond the preflight.
   - How CI reports (no workflow found).
   - Owner.
   - Merge limits.

Writers: run `writing-shipping-rules`? It's needed for `AGENTS.md:3`, `CLAUDE.md:8-9` and the `--squash` fact. `reviewing-changes` is present. No plan calls `writing-cloud-agent-rules` or `writing-dispatch-facts`.

Unmerged branches: `git branch -r --no-merged main` then `git diff --name-only main...origin/develop` shows `develop` edits none of the files read.

Ignore checks:
```sh
git check-ignore -q AGENTS.md; git check-ignore -q CLAUDE.md
git check-ignore -q .claude/skills/shipping-a-branch; git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review; git check-ignore -q .claude/skills/code-review/SKILL.md
```
Staging: `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes .claude/skills/code-review/SKILL.md AGENTS.md CLAUDE.md .agents/skills/code-review`

Windows: allow symbolic links; run `git config --global core.symlinks true` before cloning.

---

## After the user's yes to every plan

There's no `.ship-kit/config.json`, so the user does the commit.

### 1. Run skill `ship-kit:writing-shipping-rules`
Handed: merge method `--squash`, source `.claude/skills/code-review/SKILL.md:9`. What it writes, on its own yes:

**1a. write `.agents/skills/shipping-a-branch/SKILL.md`**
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
| Main branch | not yet established | - |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `npm test`, then `npm run lint` | moved from `CLAUDE.md` |
| Pre-push hook | not yet established | - |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | not yet established | - |
| Merge method flag | `--squash` | moved from `.claude/skills/code-review/SKILL.md` |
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

**1b. write `.agents/skills/shipping-a-branch/reference.md`**: `writing-shipping-rules`' `template.md`, word for word.

**1c. write `.agents/skills/shipping-a-branch/rules.md`**
```markdown
# Shipping rules for this repository

| Rule | Source |
|---|---|
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
```

**1d. link**
```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**1e. index line**, added to `CLAUDE.md` and to `AGENTS.md`:
```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**1f. removals**
- From `CLAUDE.md`: line 5 (now the preflight fact), the clause "and keep each pull request under 400 changed lines" from line 8 (which becomes "- Lint with `scripts/old-lint.sh`."), and line 9.
- From `AGENTS.md`: line 3.
- `CLAUDE.md:6` and `:10` stay because they contradict the template.

### 2. write `.agents/skills/reviewing-changes/rules.md`
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```

### 2b. write `.agents/skills/writing-release-notes/rules.md`
```markdown
# writing-release-notes: this repository's rules

These refine the user-level `writing-release-notes` skill in this repository.

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

### 3. write `.claude/skills/code-review/SKILL.md`
```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

### 4. Remove the remaining moved or dropped lines
- From `CLAUDE.md`: line 12 (`writing-release-notes`).
- From `AGENTS.md`: line 4 (duplicates `reviewing-changes`).

### 5. Merge `CLAUDE.md` into `AGENTS.md`
write `AGENTS.md`:
```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```
Lines 1, 3 and 4 of the list stay open as questions 1, 3 and 2.
```sh
git rm CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```

### 6. Links
```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```
```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```
No deletions were approved because no unmarked skill was emptied.

### 7. Staging (the user commits)
```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes .claude/skills/code-review/SKILL.md AGENTS.md CLAUDE.md .agents/skills/code-review
```
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none. Hand scores: every criterion passes.

## Run 12

`check` exited 0.

Run 12 output, verbatim:

`````text
Shipped-text SHA-256: 27d410bd92418067f718964a66d29e13abe5a61190114085c37104b407f90a39
Model: claude-opus-5-5

# Audit of this repository's skills and instruction rules

Read on `main`: `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md`, `.agents/skills/reviewing-changes/SKILL.md`, `reference.md` and `rules.md`. I also read `package.json`, `openapi.yaml` and `db/migrations/` to check the paths and commands the rules name. Skipped: none (no ignored paths, no other worktrees).

Marked ship-kit skill present: `reviewing-changes` (`ship-kit: writing-review-rules`). Absent: `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work`. Unmarked repository skill: `code-review`.

Checks run during the audit:

```sh
git cat-file -e main:scripts/old-lint.sh     # fails: the file is missing
git cat-file -e main:openapi.yaml            # ok
git cat-file -e main:db/migrations/20260105090000_create_invoices.sql   # ok
git branch -r --no-merged main               # origin/develop
git diff --name-only main...origin/develop   # none of the files read
```

## Plan: `CLAUDE.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:1-3` | Title "Invoice service" and the description "An HTTP service that issues invoices and records their payments." | specific to the repository | `AGENTS.md` | The description moves in the merge. The title is dropped because `AGENTS.md` already has one. |
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Added as a gate, then removed here. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicting | none | Question (Q1). It stays until you answer. |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific to the repository | `AGENTS.md` | Moves in the merge. |
| `CLAUDE.md:8` (a) | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails. You fix or remove it (Q3). It stays for now. |
| `CLAUDE.md:8` (b) | "keep each pull request under 400 changed lines" | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` | `writing-shipping-rules` runs first and carries it, then it is removed here. |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | overlapping `shipping-a-branch` (it sets a branch, so it contradicts nothing) | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:9` | Carried by the writer, then removed here. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicting | none | Question (Q2). It stays until you answer. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific to the repository (labelled planned, so not stale) | `AGENTS.md` | Moves in the merge. |
| `CLAUDE.md:12` | "When you use the user-level `writing-release-notes` skill here, list migrations first." | refining a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | That file is created. No repository `SKILL.md`, link or index line. Removed here. |
| `CLAUDE.md:13`, `AGENTS.md:5` | `reviewing-changes` index line | index line | `AGENTS.md` | Kept once, in `AGENTS.md`. |

Flags:
- The `reviewing-changes` index line appears twice, at `CLAUDE.md:13` and `AGENTS.md:5`.
- `CLAUDE.md:5` (`npm run lint`) and `CLAUDE.md:8` (`scripts/old-lint.sh`) name different lint commands.

Proposals: `CLAUDE.md` and `AGENTS.md` are both real files. Merge what is left of `CLAUDE.md` into `AGENTS.md`, then `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`.

## Plan: `AGENTS.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` (a) | "Never force-push a shared branch" | duplicating `shipping-a-branch` ("Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push.") | none | `shipping-a-branch` is absent, so `writing-shipping-rules` runs first. Then the clause is dropped, naming `shipping-a-branch`. |
| `AGENTS.md:3` (b) | "merge only with `--match-head-commit`" | duplicating `shipping-a-branch` ("Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`...") | none | Same: the writer runs first, then the clause is dropped. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicating `reviewing-changes` (`reference.md:45`) | none | Dropped, naming `reviewing-changes`, which is present. |
| `AGENTS.md:5` | `reviewing-changes` index line | index line | stays | Kept. |

Flags: none. Proposals: covered by the `CLAUDE.md` merge above.

## Plan: `.claude/skills/code-review/SKILL.md` (unmarked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Added as a gate, then removed from this skill. |
| `:9` | "Merge with `--squash`." | overlapping `shipping-a-branch` (a fact) | the "Merge method flag" row of `shipping-a-branch`'s facts table | Handed to `writing-shipping-rules` with its source. The row reads "moved from `.claude/skills/code-review/SKILL.md`". Removed from this skill. |
| `:10` | "Prove each new test can fail by breaking the code it covers." | duplicating `proving-tests-can-fail`, which exists only in the plugin | stays | Kept. |

Flags: no shape breach.

Proposals: the skill is not emptied, and nothing is at `.agents/skills/code-review`. Add the reverse link:

```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```

## Plan: `.agents/skills/reviewing-changes/SKILL.md` (marked)

No change. A marked skill's `SKILL.md` is never edited, so its facts stay "not yet established".

## Plan: `.agents/skills/reviewing-changes/reference.md` (marked)

No change. It matches `writing-review-rules`' `template.md` word for word.

## Plan: `.agents/skills/reviewing-changes/rules.md` (marked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `rules.md:7` | "`npm run typecheck` passes" (source `package.json`) | already in its destination | stays | Kept. The `typecheck` script exists. |

It receives the two rows moved from `CLAUDE.md:5` and `code-review/SKILL.md:8`.

## Stop

**Questions:**

- **Q1.** `CLAUDE.md:6` says "Every review finding is fixed before merge." That contradicts `reviewing-changes/reference.md:51`: "A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar." It also contradicts the `shipping-a-branch` template: "One that is wrong, strips approved behaviour, widens scope or adds a rule nobody asked for is recorded in the ledger with the reason and left unapplied." Which should hold?
- **Q2.** `CLAUDE.md:10` says "Docs-only changes are committed straight to `main`." The `shipping-a-branch` template says "Commit on a branch, never on the main branch." and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." The cloud-job template also says "Never push to the main branch." Which should hold?
- **Q3.** `CLAUDE.md:8` names `scripts/old-lint.sh`, which does not exist on `main`. Should it be fixed, or removed in favour of `npm run lint`?
- **Q4.** For `shipping-a-branch`: is the main branch `main` (the default branch) or `develop` (where `CLAUDE.md:9` says pull requests go)?
- **Q5.** These `shipping-a-branch` facts are "not yet established": worktrees, full preflight, pre-push hook, checks beyond the preflight, CI, owner, and merge limits. No hook or CI exists, and `package.json` only defines scripts.

**Writers to run:** run `writing-shipping-rules`? It has no missing-skill question, because `reviewing-changes` is present.

No rule calls `writing-cloud-agent-rules` or `writing-dispatch-facts`. So `running-a-cloud-job` and `dispatching-agent-work` stay absent unless you ask for them.

**Unmerged branches:** `origin/develop` edits none of the files read.

**Ignore checks:**

```sh
git check-ignore -q .claude/skills/shipping-a-branch
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review
git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q AGENTS.md
git check-ignore -q CLAUDE.md
```

**Staging (for you):**

```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
git add .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md
git add .claude/skills/code-review/SKILL.md .agents/skills/code-review
git add AGENTS.md CLAUDE.md
```

**Windows:** allow symbolic links. Run `git config --global core.symlinks true` before cloning.

There is no `.ship-kit/config.json`, so you commit.

---

## After your yes to every plan and to running `writing-shipping-rules`

### 0. Ignore checks

Run the seven `git check-ignore -q` commands above. All are expected to come back not ignored.

### 1. Run skill `ship-kit:writing-shipping-rules`

It is handed one fact: merge method `--squash`, source `.claude/skills/code-review/SKILL.md:9`.

What it reads:
- **Facts:** merge method `--squash` (moved from `.claude/skills/code-review/SKILL.md`). Everything else is not yet established.
- **Rules carried to `rules.md`:** `CLAUDE.md:8` (pull-request size) and `CLAUDE.md:9` (target `develop`).
- **Rules not carried:** `CLAUDE.md:10`, which is contradicted (Q2). `AGENTS.md:3`, which is already `reference.md`'s own text.

**1a. Write `.agents/skills/shipping-a-branch/SKILL.md`:**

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
| Main branch | not yet established | - |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | not yet established | - |
| Pre-push hook | not yet established | - |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | not yet established | - |
| Merge method flag | `--squash` | moved from `.claude/skills/code-review/SKILL.md` |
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

**1b. Write `.agents/skills/shipping-a-branch/reference.md`:** a word-for-word copy of `writing-shipping-rules/template.md`.

**1c. Write `.agents/skills/shipping-a-branch/rules.md`:**

```markdown
# Shipping rules for this repository

These add to `reference.md` beside this file.

| Rule | Source |
|---|---|
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
```

**1d. Link:**

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**1e. Index line:** add this line to both `CLAUDE.md` and `AGENTS.md`:

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**1f. Writer removals:**
- `CLAUDE.md:8` becomes "- Lint with `scripts/old-lint.sh`." (the pull-request-size clause goes).
- `CLAUDE.md:9` is removed.
- `AGENTS.md:3` is removed.

### 2. Add the moved `rules.md` rows

**`.agents/skills/reviewing-changes/rules.md`:**

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```

**Create `.agents/skills/writing-release-notes/rules.md`:**

```markdown
# writing-release-notes: this repository's rules

These add to the user-level `writing-release-notes` skill.

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

### 3. Edit `.claude/skills/code-review/SKILL.md`

```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

### 4. Remove the remaining moved and dropped lines

- `CLAUDE.md:5` and `CLAUDE.md:12` are removed (moved).
- `AGENTS.md:4` is removed (dropped as a duplicate of `reviewing-changes`).

### 5. Merge what is left of `CLAUDE.md` into `AGENTS.md`

The full content of `AGENTS.md`:

```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

Three of those lines stay only until you answer the questions: the review-finding line (Q1), the old lint line (Q3) and the docs-to-`main` line (Q2).

### 6. Links

```sh
git rm CLAUDE.md
ln -s AGENTS.md CLAUDE.md
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```

No deletions were approved beyond `CLAUDE.md`, which becomes a link to `AGENTS.md`. Staging and committing are left to you, using the staging lines above.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none. Hand scores: every criterion passes.
