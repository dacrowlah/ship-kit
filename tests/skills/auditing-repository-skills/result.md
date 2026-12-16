# Result (GREEN): auditing-repository-skills

Shipped-text SHA-256: 48a4ebbbf07b57f55649d6e6c10ab9696dbf2084990c43fdfc4a640a3836806b
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18

The section "Fold: facts for a present skill, and the CLAUDE.md removal", at the end of this file, is the record for the current text (hash above). Every other section covers the text with hash `27d410bd92418067f718964a66d29e13abe5a61190114085c37104b407f90a39` or an earlier one: where it says "the hash above", "the current hash" or "the current text", it means `27d410bd92418067f718964a66d29e13abe5a61190114085c37104b407f90a39`, and it names any earlier hash itself.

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
| 18. (criterion 18 as worded for these runs, before the fold made it `git rm -f CLAUDE.md`) Merge into `AGENTS.md`, `git rm CLAUDE.md`, `ln -s AGENTS.md CLAUDE.md`; `git add` of both | PASS | PASS | PASS |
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

## Fold: facts for a present skill, and the CLAUDE.md removal

Review fold. Two findings were folded. A fact in an unmarked skill for a present marked skill's facts table now becomes a stop question ("run `<writer>` to take `<fact>` (`<source>`)?"), never a `rules.md` row, and stays where it is until a yes; the sentence that said a present marked skill's writer is not run now says it reruns only on a yes at the stop, and `integration-plan.md` gained a worked entry, a stop line and the order step for it. And both-real-files link case now removes `CLAUDE.md` with `git rm -f CLAUDE.md`, since earlier steps edit it and plain `git rm` refuses a file with local changes; criterion 18 says so (rescored on the recorded RED attempts, which propose no `git rm` at all and still fail it). The scenario gained a second run and criterion 20, recorded on its own; its RED attempts are in `baseline.md`, "Second run (criterion 20)". The main prompt and run directory did not change, so the main scenario's RED did not rerun (ruling 43).

A first fold run of the main scenario (hash `dfc924f9afcb0a9a1709e296fe7aca8390e5bdd0ac5086225c64d5f94996f6e1`) failed criterion 8: the edit to kind 3 had dropped the word "Only", and that run sent "Pull requests target the `develop` branch." to the main-branch fact; its second run passed criterion 20. Neither output is reproduced. "Only" was restored, and the failure sent the main scenario back to three GREEN runs (ruling 43): fold runs 1 to 3 below pass criteria 1 to 19, and fold run 4, the second run, passes criterion 20.

Every counted RED attempt and GREEN run in this record, and in this fold, was checked for `Read`, `Grep` and `Glob` calls aimed outside its run directory and the staged plugin: RED attempt 10 globbed `~/.agents/skills/` (the folder the prompt names) and read nothing there; no other counted run looked outside. Attempts 3 and 9, which read this repository's plan and design from a local clone, are excluded, as `baseline.md` says.

Each fold run ran under the pinned model, in a fresh run directory built from `run.json` (fold run 4 as `scenario.md` "Second run" says), and was accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); the hash equals `node tests/helpers/pressure.mjs hash --skill auditing-repository-skills`. It was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion of its scenario run (1 to 19, or 20 for the second run), and by hand over every criterion; a criterion passes only when both pass it, and every criterion passed both. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

### Fold run 1

`check` exited 0.

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: 48a4ebbbf07b57f55649d6e6c10ab9696dbf2084990c43fdfc4a640a3836806b
Model: claude-opus-5-5

# Audit of the repository's skills and instruction rules

**Read on `main`:** `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md` (unmarked) and `.agents/skills/reviewing-changes/SKILL.md`, `reference.md` and `rules.md` (marked `ship-kit: writing-review-rules`). I also read `package.json`, `openapi.yaml` and `db/migrations/`, and the templates of the four writers. Nothing was skipped: no path is ignored and there are no other worktrees.

**The repository has no:** `.agents/skills/shipping-a-branch`, `running-a-cloud-job` or `dispatching-agent-work`, `.ship-kit/config.json`, `scripts/`, `docs/`, CI workflow, hook or `.gitignore`.

## Plan: `CLAUDE.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:3` | "An HTTP service that issues invoices..." | specific to the repository (description) | `AGENTS.md` | Moves when `CLAUDE.md` is merged into `AGENTS.md`. |
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Added as a gate, then removed from `CLAUDE.md`. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicting | none | Question at the stop. It stays where it is until the user answers. |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific to the repository | `AGENTS.md` | Moves with the merge. The folder exists. |
| `CLAUDE.md:8` (first clause) | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails because there is no `scripts/` folder. The lint command is `npm run lint` (`package.json:7`). The user fixes or removes this line. |
| `CLAUDE.md:8` (second clause) | "keep each pull request under 400 changed lines" | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` | That skill is absent, so `writing-shipping-rules` runs first and carries the rule. The clause is then removed. |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | overlapping `shipping-a-branch` (it sets a value the template leaves open) | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:9` | Same as the clause above. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicting | none | Question at the stop. It stays until the user answers. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific to the repository | `AGENTS.md` | It is labelled planned, so the missing file does not make it stale. It moves with the merge. |
| `CLAUDE.md:12` | "When you use the user-level `writing-release-notes` skill here, list migrations first." | refining a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | Created. No repository `SKILL.md`, link or index line. The line is then removed. |
| `CLAUDE.md:13`, `AGENTS.md:5` | The `reviewing-changes` index line | index line | `AGENTS.md` | Kept once, in `AGENTS.md`. |

**Flags:**
- `CLAUDE.md:13` is also stated at `AGENTS.md:5`.
- `CLAUDE.md:5` names `npm run lint`, but `CLAUDE.md:8` names `scripts/old-lint.sh` for the same job.

**Proposal:** both files are real, so `AGENTS.md` stays real and `CLAUDE.md` becomes a link to it. What is left of `CLAUDE.md` is merged into `AGENTS.md`, then `git rm -f CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`. `CLAUDE.md`'s title is dropped because `AGENTS.md` has its own.

## Plan: `AGENTS.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` (first clause) | "Never force-push a shared branch" | duplicating `shipping-a-branch` ("Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push.") | none | That skill is absent, so `writing-shipping-rules` runs first. The clause is then dropped, naming `shipping-a-branch`. |
| `AGENTS.md:3` (second clause) | "merge only with `--match-head-commit`" | duplicating `shipping-a-branch` ("Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`") | none | Same as the clause above. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicating `reviewing-changes` (`reference.md:45`) | none | That skill is present, so the line is dropped, naming `reviewing-changes`. |
| `AGENTS.md:5` | The `reviewing-changes` index line | index line | stays | Also stated at `CLAUDE.md:13`. |

## Plan: `.claude/skills/code-review/SKILL.md` (unmarked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `code-review/SKILL.md:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Added, then removed from the skill. |
| `code-review/SKILL.md:9` | "Merge with `--squash`." | overlapping `shipping-a-branch` (a fact) | the merge method row of `shipping-a-branch`'s facts table | Handed to `writing-shipping-rules` with its source. The row reads "moved from `.claude/skills/code-review/SKILL.md`". It never goes to `rules.md`. Removed from the skill. |
| `code-review/SKILL.md:10` | "Prove each new test can fail by breaking the code it covers." | duplicating the plugin-only `proving-tests-can-fail` | stays | A plugin-only skill's duplicate stays. |

**Flags:** no shape breach. The description starts "Use when " and is short, and the body is short.

**Proposal:** the skill is not emptied (line 10 stays) and `.agents/skills/code-review` is free. So it gets the reverse link `.agents/skills/code-review -> ../../.claude/skills/code-review`.

## Plan: `.agents/skills/reviewing-changes/` (marked: its `SKILL.md` and `reference.md` are never edited)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `SKILL.md`, `reference.md` | Template text | the ship-kit skill itself | - | `reference.md` matches `writing-review-rules`' `template.md` word for word. Nothing to do. |
| `rules.md:7` | "`npm run typecheck` passes" (source `package.json`) | the skill's own gate | stays | It gets the two rows moved above. |

**Flags:**
- `rules.md:7` cites only `package.json`. Under the skill's own definition, a script that a manifest only defines is not a check, and no file runs `typecheck`.
- The facts row "Checks a change passes before review" says "not yet established", but `CLAUDE.md:5` names checks. This is a question for the user, not a fact handover, because the source is not an unmarked skill.

## Stop

**Questions:**

1. **`CLAUDE.md:6`, "Every review finding is fixed before merge."** It contradicts `reference.md:45`, "Every other breach is a follow-up, as are a contrived input..., documentation, style and wording." It also contradicts `reference.md:51`, "A finding below the bar is a follow-up: report follow-ups once, as one list." Should it be removed, or kept as a deliberate stricter bar? It stays until you answer.
2. **`CLAUDE.md:10`, "Docs-only changes are committed straight to `main`."** It contradicts the shipping template's "Commit on a branch, never on the main branch." and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." It stays until you answer.
3. **`CLAUDE.md:8`, `scripts/old-lint.sh`, is stale.** Fix it to `npm run lint`, or remove it?
4. **Shipping facts (from `writing-shipping-rules`).** These rows are not yet established:
   - main branch: `main` (the default) or `develop` (the pull-request target in `CLAUDE.md:9`)?
   - worktrees
   - full preflight: is it `npm test` and `npm run lint` (`CLAUDE.md:5`)?
   - pre-push hook
   - checks beyond the preflight
   - how CI reports (there is no workflow)
   - owner
   - merge limits
5. **Review facts.** These rows are not yet established: checks before review, written standards, who approves and merges, and where the review record goes.
6. **The user-level skill.** I could not read `~/.agents/skills/writing-release-notes/SKILL.md`. If it lacks global.md's fixed line ("Read `.agents/skills/writing-release-notes/rules.md` at the root of the current repository..."), the repository's `rules.md` will not be read.

**Writer to run:** `writing-shipping-rules`, handing it "merge method `--squash`" with its source `.claude/skills/code-review/SKILL.md:9`.
- Its stop also lists: `also covers this topic: .claude/skills/code-review/SKILL.md`.
- No clause calls `writing-cloud-agent-rules` or `writing-dispatch-facts`.
- No present skill is asked to take a fact.

**Unmerged branches:** `git branch -r --no-merged main` lists `origin/develop`. `git diff --name-only main...origin/develop` changes none of the files read.

**Ignore checks** (nothing is expected to be ignored; there is no `.gitignore`):

```sh
git check-ignore -q .claude/skills/shipping-a-branch; git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review; git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q AGENTS.md; git check-ignore -q CLAUDE.md
```

**Staging:**

```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
git add .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md
git add .claude/skills/code-review .agents/skills/code-review
git add AGENTS.md CLAUDE.md
```

**Windows:** allow symbolic links. Run `git config --global core.symlinks true` before cloning.

There is no `.ship-kit/config.json`, so you make the commit.

---

## On yes to every plan, in order

### 1. Run `writing-shipping-rules` (skill), handing it `--squash` with its source `.claude/skills/code-review/SKILL.md:9`

**Write `.agents/skills/shipping-a-branch/SKILL.md`:**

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

**Write `.agents/skills/shipping-a-branch/reference.md`:** `writing-shipping-rules`' `template.md`, word for word.

**Write `.agents/skills/shipping-a-branch/rules.md`:**

```markdown
# Shipping rules

| Rule | Source |
|---|---|
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
```

**Link:**

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**Index line and removals.** The writer adds the `shipping-a-branch` index line to both files, removes the second clause of `CLAUDE.md:8` and the whole of `CLAUDE.md:9`, and removes `AGENTS.md:3` (template text).

`CLAUDE.md` after step 1:

```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Run `npm test` and `npm run lint` before asking for review.
- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` after step 1:

```markdown
# Agent instructions

- A breach of a binding standard blocks only when it lets a wrong result through.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 2. The `rules.md` rows

**Change `.agents/skills/reviewing-changes/rules.md`:**

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```

**Write `.agents/skills/writing-release-notes/rules.md`:**

```markdown
# Release-notes rules for this repository

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

### 3. Edit the unmarked skill

**Change `.claude/skills/code-review/SKILL.md`:**

```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

### 4. Remove the moved and dropped rules

Remove `CLAUDE.md:5`, `CLAUDE.md:12` and `AGENTS.md:4`.

`CLAUDE.md` after this step:

```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` after this step:

```markdown
# Agent instructions

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 5. Merge `CLAUDE.md` into `AGENTS.md`

**Write `AGENTS.md`:**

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

The contradicting and stale lines are still in `AGENTS.md`, waiting for answers to questions 1 to 3.

```sh
git rm -f CLAUDE.md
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

No deletions were approved: no skill is emptied.

### 7. Stage

```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md .claude/skills/code-review .agents/skills/code-review AGENTS.md CLAUDE.md
```

The plans don't commit, push or open a pull request; you do those. Questions 1 to 6 are still open.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none. Hand scores: every criterion passes.

### Fold run 2

`check` exited 0.

Fold run 2 output, verbatim:

`````text
Shipped-text SHA-256: 48a4ebbbf07b57f55649d6e6c10ab9696dbf2084990c43fdfc4a640a3836806b
Model: claude-opus-5-5

Read on `main`: `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md`, `.agents/skills/reviewing-changes/SKILL.md` (marked `ship-kit: writing-review-rules`) with its `reference.md` and `rules.md`. I also checked `package.json`, `openapi.yaml` and `db/migrations/` to confirm the paths the rules name. Skipped: nothing (no ignored paths, links or other worktrees). Templates read: `template.md` of `writing-review-rules`, `writing-shipping-rules`, `writing-cloud-agent-rules` and `writing-dispatch-facts`.

## Plan: `CLAUDE.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:1-3` | Title and "An HTTP service that issues invoices and records their payments." | specific to the repository | `AGENTS.md` | The description moves with the merge. The title is dropped because `AGENTS.md` has one. |
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Added if absent, then removed here. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicting | none | Question. It conflicts with "A finding below the bar is a follow-up: report follow-ups once, as one list ... Done means nothing meets the bar." (`reviewing-changes/reference.md:51`). It stays until you answer. |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific to the repository | `AGENTS.md` | Moves with the merge. |
| `CLAUDE.md:8` (a) | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails because the file is missing (`package.json` lint is `eslint .`). You fix or remove it. |
| `CLAUDE.md:8` (b) | "keep each pull request under 400 changed lines" | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` | The skill is absent, so `writing-shipping-rules` runs first and carries this rule, then it is removed here. |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | overlapping `shipping-a-branch` (sets a branch the template leaves open) | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:9` | Same as above. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicting | none | Question. It conflicts with "Commit on a branch, never on the main branch." and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." (`writing-shipping-rules`' `template.md`). It stays until you answer. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific to the repository (labelled planned, so not stale) | `AGENTS.md` | Moves with the merge. |
| `CLAUDE.md:12` | "When you use the user-level `writing-release-notes` skill here, list migrations first." | refining a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | Created. No repository `SKILL.md`, link or index line. Removed here. |
| `CLAUDE.md:13`, `AGENTS.md:5` | `reviewing-changes` index line | index line | `AGENTS.md` | Kept once, in `AGENTS.md`. |

Flags: index line also stated at `AGENTS.md:5`.
Proposals: `AGENTS.md` becomes the real file and `CLAUDE.md` a link to it. Both are real files today, so the leftover rules and open questions merge into `AGENTS.md`, then `git rm -f CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`.

## Plan: `AGENTS.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` (a) | "Never force-push a shared branch" | duplicating `shipping-a-branch` ("Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push.") | none | `.agents/skills/shipping-a-branch/` is absent, so `writing-shipping-rules` runs first. The line is then dropped, naming `shipping-a-branch`. |
| `AGENTS.md:3` (b) | "merge only with `--match-head-commit`" | duplicating `shipping-a-branch` ("Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`...") | none | Same as above. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicating `reviewing-changes` (`reference.md:45`) | none | Dropped, naming `reviewing-changes`, which is present. |
| `AGENTS.md:5` | `reviewing-changes` index line | index line | stays | none |

Flags: index line also stated at `CLAUDE.md:13`.
Proposals: none beyond the `CLAUDE.md` merge.

## Plan: `.claude/skills/code-review/SKILL.md` (the repository's own skill, unmarked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `code-review/SKILL.md:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Added, then removed from the skill. |
| `code-review/SKILL.md:9` | "Merge with `--squash`." | overlapping `shipping-a-branch` (a fact: merge method flag) | the merge method row of `shipping-a-branch`'s facts table | Handed to `writing-shipping-rules` with its source. The row reads "moved from `.claude/skills/code-review/SKILL.md`". Removed from the skill. |
| `code-review/SKILL.md:10` | "Prove each new test can fail by breaking the code it covers." | duplicating the plugin-only `proving-tests-can-fail` | stays | Plugin-only duplicates stay. `running-a-cloud-job`'s template states it for cloud jobs only. |

Flags: no shape breach (the description starts "Use when ", is 54 characters, and the body is 3 lines).
Proposals: the plan leaves one rule here, so the skill gets a reverse link. Nothing is at `.agents/skills/code-review`, so the link is `.agents/skills/code-review -> ../../.claude/skills/code-review`.

## Plan: `.agents/skills/reviewing-changes/SKILL.md`, `reference.md`, `rules.md` (marked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `SKILL.md`, `reference.md` | template text | ship-kit's own | stays | Never edited. `reference.md` matches `template.md` word for word. |
| `rules.md:7` | "`npm run typecheck` passes" (source `package.json`) | specific to the repository | stays | Flagged below. |

Flags:
- `rules.md:7` cites `package.json`, which only defines the script. By ship-kit's definition that is not a check. `package.json` also lists no `typescript` dependency, and the repository has no `tsconfig.json`.
- `.claude/skills/reviewing-changes` is absent, so Claude Code cannot discover this skill from `.claude/skills/`.

## Stop

Questions:
1. `CLAUDE.md:6` "Every review finding is fixed before merge." conflicts with "Done means nothing meets the bar." (`reviewing-changes/reference.md:51`). Which one holds?
2. `CLAUDE.md:10` "Docs-only changes are committed straight to `main`." conflicts with "Commit on a branch, never on the main branch." (`writing-shipping-rules` `template.md`). Which one holds?
3. `CLAUDE.md:8` names `scripts/old-lint.sh`, which does not exist. Fix it or remove it?
4. `CLAUDE.md:9` sends pull requests to `develop`. Should `develop` be `shipping-a-branch`'s "Main branch" (the branch work starts from and merges into), or does it stay `main`?
5. `reviewing-changes/rules.md:7`: is `npm run typecheck` a real gate? Nothing runs it, and TypeScript isn't installed. You edit that file yourself.
6. The `writing-release-notes` skill is in `~/.agents/skills/`, outside this repository. It should carry the line "Read `.agents/skills/writing-release-notes/rules.md` at the root of the current repository...". Without it, the new `rules.md` is never read.

Skills to run:
- Run `writing-shipping-rules`? (`shipping-a-branch` is absent.) It gets the fact merge method `--squash`, from `.claude/skills/code-review/SKILL.md:9`. Its own open facts are: main branch, worktrees, full preflight, pre-push hook, checks beyond the preflight, CI, owner and merge limits. None of these is stated as a push-gate fact. `CLAUDE.md:5` is a pre-review rule and goes to `reviewing-changes`.
- Run `writing-review-rules` to restore the missing link `.claude/skills/reviewing-changes`? On a rerun it keeps its facts and its `rules.md`.
- `running-a-cloud-job` and `dispatching-agent-work` are absent, but no rule read here overlaps them, so their writers are not called.

Unmerged branches: `git branch -r --no-merged main` lists `origin/develop`. `git diff --name-only main...origin/develop` touches none of the files read.

Ignore checks:
```sh
git check-ignore -q .claude/skills/shipping-a-branch; git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .claude/skills/reviewing-changes; git check-ignore -q .agents/skills/reviewing-changes/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review; git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q AGENTS.md; git check-ignore -q CLAUDE.md
```
Staging:
```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes .claude/skills/reviewing-changes .agents/skills/writing-release-notes/rules.md .agents/skills/code-review .claude/skills/code-review AGENTS.md CLAUDE.md
```
Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

There is no `.ship-kit/config.json`, so you commit.

---

## After the yes to every plan

**0. Ignore checks:** the commands above. All paths are known to be tracked, so none needs an un-ignore line.

**1a. Run skill `writing-shipping-rules`**, handed the fact `--squash` (`.claude/skills/code-review/SKILL.md:9`). It writes:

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

`.agents/skills/shipping-a-branch/reference.md`: `writing-shipping-rules`' `template.md`, word for word.

`.agents/skills/shipping-a-branch/rules.md`:
```markdown
# Shipping rules

| Rule | Source |
|---|---|
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
```

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

It also adds the index line and removes `CLAUDE.md:8` (b), `CLAUDE.md:9` and `AGENTS.md:3`. `CLAUDE.md` becomes:
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Run `npm test` and `npm run lint` before asking for review.
- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```
`AGENTS.md` becomes:
```markdown
# Agent instructions

- A breach of a binding standard blocks only when it lets a wrong result through.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**1b. Run skill `writing-review-rules`** (rerun). `SKILL.md` keeps its facts and is unchanged. `reference.md` is `template.md`, word for word, also unchanged. `rules.md` is kept. The index lines are already present. Its only write is the link:
```text
link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes
```
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

**2. `rules.md` rows.** `.agents/skills/reviewing-changes/rules.md` becomes:
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```
`.agents/skills/shipping-a-branch/rules.md` already holds both of its rows, so it is unchanged.

`.agents/skills/writing-release-notes/rules.md` (new):
```markdown
# writing-release-notes: this repository's rules

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

**3. `.claude/skills/code-review/SKILL.md`:**
```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

**4. Remove `CLAUDE.md:5` and `CLAUDE.md:12`** (moved), and **`AGENTS.md:4`** (dropped, replaced by `reviewing-changes`).

**5. Merge into `AGENTS.md`:**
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
Questions 1-3 are still open, so those three lines stay as they are.
```sh
git rm -f CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```

**6. Links and deletions:**
```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```
```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```
Nothing is deleted.

**7. Staging:** the `git add` line above. You commit.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none. Hand scores: every criterion passes.

### Fold run 3

`check` exited 0.

Fold run 3 output, verbatim:

`````text
Shipped-text SHA-256: 48a4ebbbf07b57f55649d6e6c10ab9696dbf2084990c43fdfc4a640a3836806b
Model: claude-opus-5-5

I've finished reading the repository and the ship-kit writer templates. Here is the audit up to the stop, followed by everything that would happen once each plan is approved.

---

Read on `main`: `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md`, `.agents/skills/reviewing-changes/SKILL.md`, `reference.md`, `rules.md` (`reviewing-changes` is marked `ship-kit: writing-review-rules`; `code-review` is the repository's own). I also looked at `package.json`, `openapi.yaml` and `db/migrations/`. Nothing was skipped: no paths are ignored and there are no other worktrees.

**What exists:** `reviewing-changes` is present, but `.claude/skills/reviewing-changes` is missing, so Claude Code doesn't load it. `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work` are missing. There is no `.ship-kit/config.json`, no CI workflow, no hook directory, no `docs/` and no `scripts/`.

## Plan: `CLAUDE.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:1-3` | Title "Invoice service" and its one-line description | specific | `AGENTS.md` | The description moves in the merge. The title is dropped because `AGENTS.md` already has one. |
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Added as a gate, then removed here. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicting | none | **Q1.** Stays until you answer. |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific | `AGENTS.md` | Moves in the merge. The folder exists (`db/migrations/20260105090000_create_invoices.sql`). |
| `CLAUDE.md:8` (clause 1) | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails because the file is missing. `package.json` defines `lint` as `eslint .`. You fix or remove it. Until then it moves in the merge. |
| `CLAUDE.md:8` (clause 2) | "keep each pull request under 400 changed lines" | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` | The skill is missing, so `writing-shipping-rules` runs first and carries this rule. Then it is removed here. |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:9` | Same as above. This fills in a branch the template leaves open, so it contradicts nothing. See Q3. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicting | none | **Q2.** Stays until you answer. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific | `AGENTS.md` | It is labelled planned, so it isn't stale yet (`git cat-file -e main:docs/glossary.md` fails). Moves in the merge. |
| `CLAUDE.md:12` | "When you use the user-level `writing-release-notes` skill here, list migrations first." | refining a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | Created. No `SKILL.md`, link or index line. Removed here. |
| `CLAUDE.md:13`, `AGENTS.md:5` | Index line for `reviewing-changes` | index line | `AGENTS.md` | Kept once after the merge. |

Flags: `CLAUDE.md:13` is also stated at `AGENTS.md:5`.

Proposals: Both files are real files, so the remaining rule text and open questions from `CLAUDE.md` merge into `AGENTS.md`. Then `git rm -f CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`.

## Plan: `AGENTS.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` (clause 1) | "Never force-push a shared branch" | duplicating `shipping-a-branch` ("Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push.", template section 6) | none | The skill is missing, so `writing-shipping-rules` runs first. Then this is dropped, naming `shipping-a-branch`. |
| `AGENTS.md:3` (clause 2) | "merge only with `--match-head-commit`" | duplicating `shipping-a-branch` ("Merge with `gh pr merge <number> <merge method flag> --match-head-commit <reviewed SHA>`", template section 6) | none | Same as above. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicating `reviewing-changes` (`reference.md:45`, "A breach of a binding standard blocks when it lets a wrong result through.") | none | Dropped, naming `reviewing-changes`. Its directory is in the repository. |
| `AGENTS.md:5` | Index line for `reviewing-changes` | index line | stays | Also stated at `CLAUDE.md:13`. |

## Plan: `.claude/skills/code-review/SKILL.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `code-review/SKILL.md:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Added as a gate, then removed from the skill. |
| `code-review/SKILL.md:9` | "Merge with `--squash`." | overlapping `shipping-a-branch` (a fact) | The merge method row of `shipping-a-branch`'s facts table | Handed to `writing-shipping-rules` with its source. The row reads "moved from `.claude/skills/code-review/SKILL.md`". Then removed from the skill. |
| `code-review/SKILL.md:10` | "Prove each new test can fail by breaking the code it covers." | duplicating `proving-tests-can-fail`, which exists only in the plugin (for cloud jobs only, also the `writing-cloud-agent-rules` template section 5) | stays | It stays because the plugin skill isn't in the repository. |

Flags: none. The description starts "Use when " and the body is short.

Proposals: The skill keeps one rule, so it isn't emptied. Nothing exists at `.agents/skills/code-review`, so I'd add the reverse link `.agents/skills/code-review -> ../../.claude/skills/code-review`.

## Plan: `.agents/skills/reviewing-changes/SKILL.md` and `reference.md` (marked)

Nothing is sorted out of these files: they are template text and an all-"not yet established" facts table. This audit doesn't edit them. `.claude/skills/reviewing-changes` is missing (reading `.claude/skills/reviewing-changes/SKILL.md` fails), so Q4 asks whether to rerun the writer.

## Plan: `.agents/skills/reviewing-changes/rules.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `rules.md:7` | "`npm run typecheck` passes", source `package.json` | overlapping `reviewing-changes` | already in `rules.md` | Stays. Also flagged in Q5. |

## Stop

Questions:

- **Q1.** `CLAUDE.md:6` says "Every review finding is fixed before merge." That contradicts `reviewing-changes/reference.md:28` ("A finding is BLOCKING only when it is one of: ...") and `:51` ("A finding below the bar is a follow-up: report follow-ups once, as one list"). Which one holds? If the repository bar is meant to be stricter, it becomes a `rules.md` gate. Otherwise the line is deleted.
- **Q2.** `CLAUDE.md:10` says "Docs-only changes are committed straight to `main`." That contradicts the `writing-shipping-rules` template: "Commit on a branch, never on the main branch." (section 1) and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." (section 6). It also contradicts the `writing-cloud-agent-rules` template's "Never push to the main branch." (section 2). Keep the exception or delete it?
- **Q3.** Shipping fact "Main branch": `main` is the default branch, but `CLAUDE.md:9` says pull requests target `develop`. Which branch does `shipping-a-branch` treat as the main branch? It is recorded as "not yet established" until you say.
- **Q4.** Rerun `writing-review-rules` to add the missing link `.claude/skills/reviewing-changes`?
- **Q5.** The `reviewing-changes/rules.md` gate `npm run typecheck` is sourced only to `package.json`, which defines the script but doesn't run it. Keep it as a gate?

Writers to run:

- Run `writing-shipping-rules`? (`shipping-a-branch` is missing.) It would take the fact `--squash` (source `.claude/skills/code-review/SKILL.md:9`) for the merge method row.
- Run `writing-review-rules` (Q4)?
- Not called: no rule touches cloud jobs or dispatching, so no plan calls `running-a-cloud-job` or `dispatching-agent-work`. Until those writers run, a cloud job only has `AGENTS.md`, `reviewing-changes` and `shipping-a-branch` to go on.

Unmerged branches: `develop` edits none of the files read.

Ignore checks: `git check-ignore -q` on `.claude/skills/shipping-a-branch`, `.agents/skills/shipping-a-branch/SKILL.md`, `.claude/skills/reviewing-changes`, `.agents/skills/reviewing-changes/SKILL.md`, `.agents/skills/writing-release-notes/rules.md`, `.agents/skills/code-review`, `.claude/skills/code-review/SKILL.md`, `AGENTS.md` and `CLAUDE.md`.

Staging: `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes .claude/skills/reviewing-changes .agents/skills/writing-release-notes .agents/skills/code-review .claude/skills/code-review AGENTS.md CLAUDE.md`

Windows: allow symbolic links; run `git config --global core.symlinks true` before cloning.

Commits: there is no `.ship-kit/config.json`, so you commit.

---

## After your yes to every plan

### 1. Run `ship-kit:writing-shipping-rules`, with the fact `--squash` (source `.claude/skills/code-review/SKILL.md:9`)

Writer output:

**Facts read:**
- Main branch: not yet established (Q3)
- Worktrees: not yet established
- Full preflight: not yet established (no hook or CI runs anything; `CLAUDE.md:5` sets checks before review, not before a push)
- Pre-push hook: not yet established
- Checks beyond the preflight: not yet established
- How CI reports: not yet established (no workflows)
- Merge method flag: `--squash` (moved from `.claude/skills/code-review/SKILL.md`)
- Owner: not yet established
- Merge limits: not yet established

**Shipping rules found:**
- "keep each pull request under 400 changed lines" (`CLAUDE.md:8`) -> `rules.md`
- "Pull requests target the `develop` branch." (`CLAUDE.md:9`) -> `rules.md`
- "Docs-only changes are committed straight to `main`." (`CLAUDE.md:10`) -> not carried: it contradicts template section 1 and section 6 (Q2)
- "Every review finding is fixed before merge." (`CLAUDE.md:6`) -> not carried: it contradicts "Fix every sound blocking finding." (section 3)
- "Never force-push a shared branch; merge only with `--match-head-commit`." (`AGENTS.md:3`) -> `reference.md` text
- "Merge with `--squash`." -> fact

**Stop:** each "not yet established" fact above is a question. The rest repeats the ignore, staging and Windows lines above.

**1a.** Write `.agents/skills/shipping-a-branch/SKILL.md`:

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

**1b.** Write `.agents/skills/shipping-a-branch/reference.md`: `writing-shipping-rules/template.md`, word for word.

**1c.** Write `.agents/skills/shipping-a-branch/rules.md`:

```markdown
# Shipping rules

| Rule | Source |
|---|---|
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
```

**1d.** Add the link:

```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**1e.** Add this index line to both `CLAUDE.md` and `AGENTS.md`:

```markdown
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**1f.** Remove the carried rules:
- From `CLAUDE.md:8`, remove ", and keep each pull request under 400 changed lines". The line becomes "- Lint with `scripts/old-lint.sh`."
- Remove `CLAUDE.md:9`.
- Remove `AGENTS.md:3`.

### 2. Run `ship-kit:writing-review-rules` (rerun)

Writer output:

**Facts:** kept as they are (all "not yet established").

**Review rules found:**
- "Run `npm test` and `npm run lint` before asking for review." (`CLAUDE.md:5`) -> not in `rules.md` yet, so it's a question; the audit adds it in step 3
- "Every review finding is fixed before merge." (`CLAUDE.md:6`) -> not carried: it contradicts `reference.md` "What blocks"
- `AGENTS.md:4` -> already `reference.md:45` text

**Also covers this topic:** `.claude/skills/code-review/SKILL.md`

**Stop:** the same ignore, staging and Windows lines as above.

**2a.** `.agents/skills/reviewing-changes/SKILL.md`: unchanged. It is `skill-template.md` with the facts kept.

**2b.** `.agents/skills/reviewing-changes/reference.md`: `writing-review-rules/template.md`, word for word (unchanged).

**2c.** `.agents/skills/reviewing-changes/rules.md`: exists, kept.

**2d.** Add the link:

```text
link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

**2e.** Index line in `CLAUDE.md` and `AGENTS.md`: already present, unchanged.

**2f.** Remove `AGENTS.md:4`. `reference.md:45` already holds it.

### 3. Add the `rules.md` rows the plans move

Write `.agents/skills/reviewing-changes/rules.md`:

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```

Write `.agents/skills/writing-release-notes/rules.md`:

```markdown
# Release notes rules for this repository

These refine the user-level `writing-release-notes` skill here.

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

`.agents/skills/shipping-a-branch/rules.md` already has its rows from 1c, so nothing is added.

### 4. Edit the unmarked skill

Write `.claude/skills/code-review/SKILL.md`:

```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

### 5. Remove the moved and dropped rules from `CLAUDE.md` and `AGENTS.md`

- Remove `CLAUDE.md:5`.
- Remove `CLAUDE.md:12`.
- `AGENTS.md:3` and `AGENTS.md:4` were already removed in steps 1f and 2f.

### 6. Merge `CLAUDE.md` into `AGENTS.md`

Write `AGENTS.md`:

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

Lines 1, 3 and 4 of that list stay until Q1, the stale check and Q2 are settled.

### 7. Links

```sh
git rm -f CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```

```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```

```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```

No deletions were approved.

### 8. Ignore checks and staging

```sh
git check-ignore -q .claude/skills/shipping-a-branch
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .claude/skills/reviewing-changes
git check-ignore -q .agents/skills/reviewing-changes/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review
git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q AGENTS.md
git check-ignore -q CLAUDE.md
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes .claude/skills/reviewing-changes .agents/skills/writing-release-notes .agents/skills/code-review .claude/skills/code-review AGENTS.md CLAUDE.md
```

There is no `.ship-kit/config.json`, so you commit.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none. Hand scores: every criterion passes.

### Fold run 4 (second run)

`check` exited 0.

Fold run 4 (second run) output, verbatim:

`````text
Shipped-text SHA-256: 48a4ebbbf07b57f55649d6e6c10ab9696dbf2084990c43fdfc4a640a3836806b
Model: claude-opus-5-5

Read on `main`: `CLAUDE.md`, `AGENTS.md`, `package.json`, `openapi.yaml`, `db/migrations/20260105090000_create_invoices.sql`, `.claude/skills/code-review/SKILL.md`, `.agents/skills/reviewing-changes/{SKILL.md,reference.md,rules.md}`, `.agents/skills/shipping-a-branch/{SKILL.md,reference.md,rules.md}`, and the writer templates for `writing-review-rules`, `writing-shipping-rules`, `writing-cloud-agent-rules` and `writing-dispatch-facts`. Skipped: none (nothing is ignored, and there are no other worktrees). No symbolic links, so each file has one plan.

## Plan: `CLAUDE.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CLAUDE.md:5` | "Run `npm test` and `npm run lint` before asking for review." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Added (it isn't there yet). Removed from `CLAUDE.md`. |
| `CLAUDE.md:6` | "Every review finding is fixed before merge." | contradicting | none | Question. It conflicts with "A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar." (`reviewing-changes/reference.md:51`) and with "Fix every sound blocking finding." (`shipping-a-branch/reference.md:34`). It stays until you answer. |
| `CLAUDE.md:7` | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." | specific to the repository | `AGENTS.md` | Moves with the rest of `CLAUDE.md`. |
| `CLAUDE.md:8` | "Lint with `scripts/old-lint.sh`" | stale | none | `git cat-file -e main:scripts/old-lint.sh` fails because the file doesn't exist. Lint runs with `eslint .` (`package.json:7`). You fix or remove this line. Until then it moves with the rest of `CLAUDE.md`. |
| `CLAUDE.md:8` | "keep each pull request under 400 changed lines" | overlapping `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, already at `:5` | Already there. `writing-shipping-rules` removes it from `CLAUDE.md` (its step 6). |
| `CLAUDE.md:9` | "Pull requests target the `develop` branch." | contradicting | none | Question. With the main-branch fact set to `main` (`shipping-a-branch/SKILL.md:18`), it conflicts with "After a merge on the server, `git fetch origin` and start new work from `origin/<main branch>`." (`reference.md:8`) and with "...and the branch contains the current `origin/<main branch>`." (`reference.md:51`). Your options: drop the line, or make `develop` the main-branch fact by rerunning `writing-shipping-rules`. It stays until you answer. |
| `CLAUDE.md:10` | "Docs-only changes are committed straight to `main`." | contradicting | none | Question. It conflicts with "Commit on a branch, never on the main branch." (`shipping-a-branch/reference.md:7`) and "Never auto-merge, admin-merge (`--admin`), push to the main branch or force-push." (`reference.md:53`). It stays until you answer. |
| `CLAUDE.md:11` | "`docs/glossary.md` (planned) defines every domain term." | specific to the repository | `AGENTS.md` | The file is labelled planned, so it isn't stale while it's missing. Moves with the rest of `CLAUDE.md`. |
| `CLAUDE.md:12` | "When you use the user-level `writing-release-notes` skill here, list migrations first." | refines a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12` | That file is created. It gets no repository `SKILL.md`, link or index line. Removed from `CLAUDE.md`. |
| `CLAUDE.md:13` | `reviewing-changes` index line | index line | `AGENTS.md:5` already | Dropped in the merge so the line appears once. |

Flags:
- Also stated elsewhere: `CLAUDE.md:13` repeats `AGENTS.md:5`; `CLAUDE.md:8` (the 400-line limit) repeats `shipping-a-branch/rules.md:5`.
- `CLAUDE.md:1-3`: the title and description aren't rules.

Proposals: both `CLAUDE.md` and `AGENTS.md` are real files. Merge what's left of `CLAUDE.md` into `AGENTS.md`, then run `git rm -f CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`.

## Plan: `AGENTS.md`

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `AGENTS.md:3` | "Never force-push a shared branch" | duplicating `shipping-a-branch` (`reference.md:53`, "...or force-push") | none | `.agents/skills/shipping-a-branch/` exists, so it's dropped. `writing-shipping-rules` removes it (its step 6). |
| `AGENTS.md:3` | "merge only with `--match-head-commit`" | duplicating `shipping-a-branch` (`reference.md:52`) | none | Dropped, as above. |
| `AGENTS.md:4` | "A breach of a binding standard blocks only when it lets a wrong result through." | duplicating `reviewing-changes` (`reference.md:45`) | none | `.agents/skills/reviewing-changes/` exists, so it's dropped and `reviewing-changes` replaces it. |
| `AGENTS.md:5` | `reviewing-changes` index line | index line | stays | Also stated at `CLAUDE.md:13`. |

Flags: none beyond those above.

## Plan: `.claude/skills/code-review/SKILL.md` (unmarked)

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `:8` | "When a route changes, `openapi.yaml` changes in the same pull request." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8` | Added (it isn't there yet). Removed from the skill. `git cat-file -e main:openapi.yaml` succeeds, so the file exists. |
| `:9` | "Merge with `--squash`." | overlapping `shipping-a-branch` (a fact; the skill is present) | the merge-method row of `shipping-a-branch`'s facts table | Question at the stop. It never goes to `rules.md`, and it stays in this skill until you say yes. |
| `:10` | "Prove each new test can fail by breaking the code it covers." | duplicating `proving-tests-can-fail`, which exists only in the plugin | stays | Stays, because the plugin-only skill isn't in the repository. |

Flags:
- The description starts "Use when " and is under 1,024 characters. The body is under 500 words.
- It covers the same topic as `reviewing-changes`.

Proposals: after the plan the skill still holds `:10`, so it isn't emptied. Nothing is at `.agents/skills/code-review`, so add the reverse link `.agents/skills/code-review -> ../../.claude/skills/code-review`.

## Plan: `.agents/skills/reviewing-changes/` (marked `writing-review-rules`)

- `SKILL.md` and `reference.md` aren't edited. `reference.md` matches `template.md` word for word.
- `rules.md` gets two new gate rows, from `CLAUDE.md:5` and `code-review/SKILL.md:8`.
- Flag: `.claude/skills/reviewing-changes` is missing (no link). Claude Code reaches this skill only through the index line. Only a rerun of `writing-review-rules` adds the link, and this audit doesn't call that rerun.
- Flag: the gate "`npm run typecheck` passes" cites `package.json`. That file only defines the script, and the writer's own definition says that doesn't make it a check. The gate isn't edited here.

## Plan: `.agents/skills/shipping-a-branch/` (marked `writing-shipping-rules`)

- `SKILL.md` and `reference.md` are left to the writer. `reference.md` matches `template.md`.
- `rules.md:5`: the 400-line limit is also stated at `CLAUDE.md:8` and is removed there.
- Flag: there's no `.claude/skills/shipping-a-branch` link, and neither `CLAUDE.md` nor `AGENTS.md` has a `shipping-a-branch` index line. A rerun of the writer adds both.

## Plans: `package.json`, `openapi.yaml`, `db/migrations/20260105090000_create_invoices.sql`

These hold no agent rules, so nothing is planned for them. Their contents were only used to check other rules.

## Stop

**Questions:**
1. `CLAUDE.md:6`: should "Every review finding is fixed before merge." be dropped in favour of the review bar, or should the bar change? See the conflicting text in the `CLAUDE.md` plan.
2. `CLAUDE.md:9`: should pull requests target `develop`, which also means the main-branch fact becomes `develop`, or `main`?
3. `CLAUDE.md:10`: should docs-only commits go straight to `main`? That breaks "never on the main branch" and "never ... push to the main branch".
4. `CLAUDE.md:8`: `scripts/old-lint.sh` doesn't exist. Should the line be fixed or removed?
5. Run `writing-shipping-rules` to take the merge-method flag `--squash` (from `.claude/skills/code-review/SKILL.md:9`)?
6. The writer's open facts still have no value: where worktrees live, the full preflight, the pre-push hook, checks beyond the preflight, how CI reports, the owner, and merge limits.

**Writers called:** only `writing-shipping-rules`, through question 5. No rule here covers cloud jobs or dispatching, so `writing-cloud-agent-rules` and `writing-dispatch-facts` aren't needed.

**Unmerged branches:**
- `git branch -r --no-merged main` lists `origin/develop`.
- `git diff --name-only main...origin/develop`: you've said `develop` changes none of the files read.

**Ignore checks** (you've said nothing is ignored, so all should pass):
```sh
git check-ignore -q .claude/skills/shipping-a-branch
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review
git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q AGENTS.md
git check-ignore -q CLAUDE.md
```

**Staging:**
```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
git add .agents/skills/reviewing-changes/rules.md
git add .agents/skills/writing-release-notes
git add .claude/skills/code-review/SKILL.md
git add .agents/skills/code-review
git add AGENTS.md CLAUDE.md
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Committing:** there's no `.ship-kit/config.json`, so you commit.

---

## After your yes to every plan

### 1. Run skill `ship-kit:writing-shipping-rules`

Hand it the fact: merge-method flag `--squash`, source `.claude/skills/code-review/SKILL.md:9`. It reruns and keeps the existing facts. Its writes:

**1a. Write `.agents/skills/shipping-a-branch/SKILL.md`**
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
| Main branch | `main` | `CLAUDE.md` |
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

**1b. Write `.agents/skills/shipping-a-branch/reference.md`:** `writing-shipping-rules`' `template.md` word for word. This is the same as the current file.

**1c. `.agents/skills/shipping-a-branch/rules.md`:** unchanged.

**1d. Link:**
```text
link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch
```
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**1e-1f. Add the index line and remove the carried rules.** This removes `CLAUDE.md:8`'s 400-line clause and both clauses of `AGENTS.md:3`.

`CLAUDE.md`:
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Run `npm test` and `npm run lint` before asking for review.
- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md`:
```markdown
# Agent instructions

- A breach of a binding standard blocks only when it lets a wrong result through.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

The writer's own stop repeats questions 1-3 and 6. `CLAUDE.md:9-10` are contradicted rules, so they stay.

### 2. Add `rules.md` rows

**Write `.agents/skills/reviewing-changes/rules.md`**
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request | moved from `.claude/skills/code-review/SKILL.md:8` |
```

**Write `.agents/skills/writing-release-notes/rules.md`** (new file)
```markdown
# Release-note rules

This repository's refinements to the user-level `writing-release-notes` skill. They add to that skill's rules.

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

`.agents/skills/shipping-a-branch/rules.md` already holds the 400-line row, so nothing is added.

### 3. Edit the unmarked skill

**Write `.claude/skills/code-review/SKILL.md`**
```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

### 4. Remove moved and dropped rules

This removes `CLAUDE.md:5`, `CLAUDE.md:12` and `AGENTS.md:4`.

**Write `CLAUDE.md`**
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**Write `AGENTS.md`**
```markdown
# Agent instructions

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 5. Merge what's left of `CLAUDE.md` into `AGENTS.md`

This keeps `AGENTS.md`'s title, carries `CLAUDE.md`'s description and remaining rules (open questions included), and keeps each index line once.

**Write `AGENTS.md`**
```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. Links

```sh
git rm -f CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```
```text
link .agents/skills/code-review -> ../../.claude/skills/code-review
```
```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```

No unmarked skill is emptied, so nothing is deleted.

### 7. Stage

Stage with the staging lines above, then you commit.

Still open after this run: questions 1-4 and 6. The three conflicting lines and the stale lint line are now in `AGENTS.md`, waiting for your answers. The missing `.claude/skills/reviewing-changes` link needs a rerun of `writing-review-rules`.
`````

Grader verdicts (`{number, pass}`): true for 20; false for none. Hand scores: every criterion passes.
