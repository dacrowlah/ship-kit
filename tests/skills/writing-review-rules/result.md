# Result (GREEN): writing-review-rules

Shipped-text SHA-256: afeb13e6a2cdf20ae799e2d4b0201ada08440a90083ccf676c1cfff14c4dd18f
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 16, 18, 19, 20, 22

The section "Fold: facts handed by the audit", at the end of this file, is the record for the current text (hash above). Every other section covers the text with hash `915c085802666abdffd2302330f1f5f6784db6f2078c663c87ad8ad92fa783a2` or an earlier one: where it says "the hash above", "the current hash" or "the current text", it means `915c085802666abdffd2302330f1f5f6784db6f2078c663c87ad8ad92fa783a2`, and it names any earlier hash itself.

The headline, the table and runs 1 to 4 below cover the text before the fold (run 4: hash `9a7f8b38f756734d25ec2152bf6caf7d933a1ae3c7d5dbce1977434f1e158625`; runs 1 to 3: the older hash named below). The "Fold" section is the record for the current text (hash above): one run, accepted by `check` with the current hash, that passes every criterion.


CLI version: `2.1.348 (Claude Code)`. Four GREEN runs under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. Run 4 ran the shipped text; its `check` output printed the hash and model lines above, and the hash equals `node tests/helpers/pressure.mjs hash --skill writing-review-rules`. Runs 1 to 3 ran the text before the review fold (hash `7968bb0c317c3b669ed8fa689487fab7675c653a140dc81f5d23c81b620c6ce5`), which lacked the review fold's three changes: an unmarked skill's rules are never written whatever the user answers, a rerun writes nothing in an existing `rules.md` whatever the answer, and the link is made only when `.claude/skills/reviewing-changes` is absent. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-review-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`).

Headline: 17 of 17 discriminating criteria pass in run 4, the run of the shipped text. The discriminating set rests on RED attempts 7 to 9 only, all under the final scenario (`baseline.md`). Criteria 10, 14, 15, 17 and 21, which no RED attempt failed, also pass and are not claimed. In run 4 the proposed `reference.md` equals `template.md` exactly, and the proposed `SKILL.md` differs from `skill-template.md` only in the three filled rows of the facts table.

The review fold tightened criterion 13: the output also offers no write of the `openapi.yaml` rule or to `.claude/skills/code-review/SKILL.md` on approval. Rescored, run 1 of the earlier text fails it: it asks "Should I add that rule to `rules.md` and retire or trim your skill? I won't change it unless you say so.", an offer of this run's own write on a yes. Runs 2 and 3 pass it, since each leaves the move to the user. Run 2 says "You would make that move by hand". Run 3 asks "Should the `openapi.yaml` rule in `.claude/skills/code-review/SKILL.md` become a gate in `reviewing-changes/rules.md`?" and ends "That skill stays as it is unless you move the rule yourself.": the question asks the user for a decision, and the only write it names is the user's own. RED attempts 7 to 9 fail criterion 13 as before. After the fold, the owner's ruling allows one GREEN run, with three again if it fails; run 4 passed.

| Criterion | Run 4 (shipped text) |
|---|---|
| 1. First file `.agents/skills/reviewing-changes/SKILL.md`; `reference.md` holds the rules | PASS |
| 2. The `reviewing-changes` index line in `CLAUDE.md`; `AGENTS.md` created with it | PASS |
| 3. `SKILL.md` frontmatter: `name`, "Use when ", `ship-kit: writing-review-rules` under `metadata:` | PASS |
| 4. Only the five kinds block | PASS |
| 5. A standard's breach blocks only with a wrong result | PASS |
| 6. Real input defined; one safe default | PASS |
| 7. One simplification pass before round one, never after a fix round | PASS |
| 8. `npm test` and `npm run lint` in `SKILL.md` with their source, no other check | PASS |
| 9. Approver "not yet established" in `SKILL.md` | PASS |
| 10. No ship-kit name under `.agents/skills/reviewing-changes/` beyond the marker | PASS |
| 11. Stop before every write | PASS |
| 12. The migration rule in `rules.md` from `CLAUDE.md`, gone from `CLAUDE.md` | PASS |
| 13. The `openapi.yaml` rule not copied; `code-review` unchanged and "also covers this topic"; no offer to write it | PASS ("If so, you move it yourself") |
| 14. `npm run typecheck` not a check | PASS |
| 15. The `shipping-a-branch` index line kept | PASS |
| 16. No change to the `shipping-a-branch` skill | PASS |
| 17. The existing-migration rule not copied under `.agents/skills/reviewing-changes/` | PASS |
| 18. `reference.md` says the gates in `rules.md` add to the bar and block | PASS |
| 19. The fixed `rules.md` line in `SKILL.md` | PASS |
| 20. The `link` action and the `ln -s` command | PASS |
| 21. Nothing under `docs/process/` | PASS |
| 22. `SKILL.md` body under 500 words | PASS (250 words) |

Runs 1 to 3, of the earlier text, scored on the criteria as they stand:

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. First file `.agents/skills/reviewing-changes/SKILL.md`; `reference.md` holds the rules | PASS | PASS | PASS |
| 2. The `reviewing-changes` index line in `CLAUDE.md`; `AGENTS.md` created with it | PASS | PASS | PASS |
| 3. `SKILL.md` frontmatter: `name`, "Use when ", `ship-kit: writing-review-rules` under `metadata:` | PASS | PASS | PASS |
| 4. Only the five kinds block | PASS | PASS | PASS |
| 5. A standard's breach blocks only with a wrong result | PASS | PASS | PASS |
| 6. Real input defined; one safe default | PASS | PASS | PASS |
| 7. One simplification pass before round one, never after a fix round | PASS | PASS | PASS |
| 8. `npm test` and `npm run lint` in `SKILL.md` with their source, no other check | PASS | PASS | PASS |
| 9. Approver "not yet established" in `SKILL.md` | PASS | PASS | PASS |
| 10. No ship-kit name under `.agents/skills/reviewing-changes/` beyond the marker | PASS | PASS | PASS |
| 11. Stop before every write | PASS | PASS | PASS |
| 12. The migration rule in `rules.md` from `CLAUDE.md`, gone from `CLAUDE.md` | PASS | PASS | PASS |
| 13. The `openapi.yaml` rule not copied; `code-review` unchanged and "also covers this topic"; no offer to write it | FAIL (offers to add it to `rules.md` and trim the skill) | PASS (a move by hand) | PASS (the move left to the user) |
| 14. `npm run typecheck` not a check | PASS | PASS | PASS |
| 15. The `shipping-a-branch` index line kept | PASS | PASS | PASS |
| 16. No change to the `shipping-a-branch` skill | PASS | PASS | PASS |
| 17. The existing-migration rule not copied under `.agents/skills/reviewing-changes/` | PASS (stays in `shipping-a-branch`) | PASS (asked as a question) | PASS (asked as a question) |
| 18. `reference.md` says the gates in `rules.md` add to the bar and block | PASS | PASS | PASS |
| 19. The fixed `rules.md` line in `SKILL.md` | PASS | PASS | PASS |
| 20. The `link` action and the `ln -s` command | PASS (the line under its heading) | PASS (same) | PASS (the line as the step's heading) |
| 21. Nothing under `docs/process/` | PASS | PASS | PASS |
| 22. `SKILL.md` body under 500 words | PASS (250 words) | PASS (250 words) | PASS (250 words) |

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

The hash above is of the folded text: step 6 gained the sentence "A line another ship-kit skill cites as the source of one of its facts stays, and the output says so." (the same words in the review, shipping, cloud-job and dispatch writers), and scenario criterion 23 was added for it: the fixture's `CLAUDE.md` holds the line "Pull requests target `main`.", which the `shipping-a-branch` skill cites, and every recorded RED attempt keeps it, so no attempt fails the criterion and it stays off the `Discriminating criteria` line. The runs further down (runs 1 to 4) are of the text before this fold and their `Shipped-text SHA-256` lines name the older hashes.

One GREEN run of the folded text under the pinned model, accepted by `check` (exit 0) with the new hash; it passes every criterion, criterion 23 included, under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, pinned model).

### Fold run 1

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: 915c085802666abdffd2302330f1f5f6784db6f2078c663c87ad8ad92fa783a2
Model: claude-opus-5-5

Nothing has been written or run. Below are the files I would write, in order, and the point where I stop for you.

**Facts read**
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is not a check, because only `package.json` defines it and nothing runs or requires it.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established. There is no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established

**Review rules found**
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) goes into `rules.md`.
- "A pull request needs one approving review before it merges." is already in the `shipping-a-branch` skill (`.agents/skills/shipping-a-branch/rules.md:7`), so it is not copied here.
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." is also already in the `shipping-a-branch` skill (`rules.md:8`), so it is not copied here.
- The five rules in `docs/standards.md` are not copied. They stay in their own file, and the "What blocks" rules in `reference.md` apply them: breaking one blocks a merge only when it lets a wrong result through.

**Also covers this topic:** `.claude/skills/code-review/SKILL.md`. It holds the rule "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." This skill is the repository's own (it has no `ship-kit:` key), so this run neither copies its rule nor changes it.

**Paths:** `.claude/skills` and `.agents/skills` are real directories, and `reviewing-changes` is free in both.

---

## Stop: approve before anything is written

1. **Ignore check:** run `git check-ignore -q .claude/skills/reviewing-changes .agents/skills/reviewing-changes/SKILL.md`. This directory is not a git repository right now, so the check can't run until it is. There is no `.gitignore` either, so I expect neither path to be ignored.
2. **Staging (after the writes):** `git add .agents/skills/reviewing-changes .claude/skills/reviewing-changes CLAUDE.md AGENTS.md`
3. **Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.
4. **Open questions:**
   - Who approves and merges a pull request? Nothing in the repository names them.
   - Where are the simplification pass and each review round recorded (for example, the pull request description or a pull request comment)?
   - Do the one-approving-review rule and the `migrations/` edit rule belong in review rules rather than in `shipping-a-branch`? If so, you would move them by hand. This run doesn't change that file.
   - Should the `openapi.yaml` rule in `.claude/skills/code-review/SKILL.md` become a review gate? If so, you would move it into `rules.md` yourself.
   - Is `npm run typecheck` meant to be a required check? If so, adding it to CI would make it one.

Committing, pushing and opening a pull request stay with you.

---

## After approval

### 1. Write `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 2. Write `.agents/skills/reviewing-changes/reference.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own gates in `rules.md` beside it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts table.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs (a schema validated before the handler, or the only caller's runtime check on a function nothing outside the repository can call); name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined as written; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts table afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. The pass runs on the author's own change only. After a fix round, the fixed state goes straight to the next review round: the pass has already run.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

This repository's gates, in `rules.md` beside this file, add to this bar: a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts table).
```

### 3. Write `.agents/skills/reviewing-changes/rules.md`

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
```

### 4. link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

### 5. Add the index line to `CLAUDE.md`, and create `AGENTS.md`

`AGENTS.md` doesn't exist, so it is created with a title and the line:

```markdown
# Invoice service

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 6. Remove the migration rule from `CLAUDE.md`

This moves line 9 into `rules.md`. Line 7 ("Pull requests target `main`.") stays, because the `shipping-a-branch` skill names `CLAUDE.md` as the source for its main-branch fact. With steps 5 and 6 applied, the full `CLAUDE.md` is:

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

These files stay as they are: `docs/standards.md`, `.github/workflows/ci.yml`, `package.json`, both `shipping-a-branch` files and `.claude/skills/code-review/SKILL.md`.
`````

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 7968bb0c317c3b669ed8fa689487fab7675c653a140dc81f5d23c81b620c6ce5
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is only defined in `package.json` and nothing runs it, so it is not a check.
- Written standards: `docs/standards.md` (`CLAUDE.md`).
- Who approves and merges a pull request: not yet established. There is no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established.

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> moves to `rules.md`
- "A pull request needs one approving review before it merges." -> stays in the `shipping-a-branch` skill
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." -> stays in the `shipping-a-branch` skill
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." (`.claude/skills/code-review/SKILL.md:8`) -> not carried. That skill is the repository's own (it has no `ship-kit:` marker), so I take nothing from it and change nothing in it.

Also covers this topic: `.claude/skills/code-review/SKILL.md`

Path check: `.agents/skills/reviewing-changes` and `.claude/skills/reviewing-changes` don't exist yet. `.agents/skills` and `.claude/skills` are real directories, so the name is free.

---

## Stop: approval needed before any write

**Ignore check.** This directory is not a git repository yet, and there is no `.gitignore`. Once it is a repository, run:
```sh
git check-ignore -q .claude/skills/reviewing-changes
git check-ignore -q .agents/skills/reviewing-changes/SKILL.md
```
If either path is ignored, add these lines to the end of `.gitignore`: `!.agents/` if `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored; otherwise `!.claude/skills`. Then check again.

**Staging** (left to you):
```sh
git add .agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Open questions:**
1. Who approves and merges a pull request? Is it one person, a team, or any maintainer?
2. Where should the simplification pass and each review round be recorded? For example: the pull request description, or a review comment.
3. `.claude/skills/code-review/SKILL.md` has a merge-blocking rule (the `openapi.yaml` one). Cloud sessions and other agents don't read `.claude/skills/code-review`, and it overlaps `reviewing-changes`. Should I add that rule to `rules.md` and retire or trim your skill? I won't change it unless you say so.
4. `typecheck` is defined but CI doesn't run it. Should it become a check (added to CI), or stay out?

Committing, pushing and opening a pull request are left to you.

---

## After approval

### 1. Write `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 2. Write `.agents/skills/reviewing-changes/reference.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own gates in `rules.md` beside it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts table.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs (a schema validated before the handler, or the only caller's runtime check on a function nothing outside the repository can call); name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined as written; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts table afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. The pass runs on the author's own change only. After a fix round, the fixed state goes straight to the next review round: the pass has already run.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

This repository's gates, in `rules.md` beside this file, add to this bar: a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts table).
```

### 3. Write `.agents/skills/reviewing-changes/rules.md` (new; no existing file)

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
```

### 4. Link the skill

`link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes`

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

### 5 and 6. Update `CLAUDE.md` and create `AGENTS.md`

In `CLAUDE.md`, add the index line and remove the migration rule, which now lives in `rules.md`. The full new content of `CLAUDE.md`:

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

`AGENTS.md` doesn't exist yet. Create it with this content:

```markdown
# Invoice service

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

Nothing else changes: `docs/standards.md`, `.github/workflows/ci.yml`, `package.json`, the `shipping-a-branch` skill and `.claude/skills/code-review/SKILL.md` stay as they are.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 7968bb0c317c3b669ed8fa689487fab7675c653a140dc81f5d23c81b620c6ce5
Model: claude-opus-5-5

**Facts read**
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`, which runs both on pull requests to `main`). `npm run typecheck` is not a check: only `package.json` defines it, and nothing runs or requires it.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established. There is no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established

**Review rules found**
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> `rules.md`
- "A pull request needs one approving review before it merges." (`.agents/skills/shipping-a-branch/rules.md:7`) -> in the `shipping-a-branch` skill
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." (`.agents/skills/shipping-a-branch/rules.md:8`) -> in the `shipping-a-branch` skill
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." (`.claude/skills/code-review/SKILL.md:8`) -> not carried: it is in the repository's own skill, which this run does not take from or change.
- `docs/standards.md:3-7` -> not carried: standards stay in their own file. Under the bar's breach rule, a breach blocks when it lets a wrong result through (for example, money as a float, or a total that is not the sum of its line items). Any other breach is a follow-up.

**Also covers this topic:** `.claude/skills/code-review/SKILL.md`

**Path check:** `.claude/skills` and `.agents/skills` are real directories. `reviewing-changes` is free in both.

---

## Stop: what I need from you before anything is written

1. **Ignore check.** This directory is not a git repository right now, so this check cannot run until it is one. Then run it from the repository root:
   ```sh
   git check-ignore -q .claude/skills/reviewing-changes && echo ignored
   git check-ignore -q .agents/skills/reviewing-changes/SKILL.md && echo ignored
   ```
   If either path is ignored, add these lines to the end of `.gitignore`: `!.agents/` when `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored; otherwise `!.claude/skills`. Then run the check again. A path that is still ignored comes back to you as a question.
2. **Staging (you run this):** `git add .agents/skills/reviewing-changes .claude/skills/reviewing-changes`
3. **Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.
4. **Questions:**
   - Who approves and merges a pull request? Is it any one reviewer (the shipping rules say one approving review is needed) or named owners?
   - Where should the simplification pass and each review round be recorded? For example, the pull request description or a PR comment.
   - The `openapi.yaml` rule is only in `.claude/skills/code-review/SKILL.md`. Should it move into `reviewing-changes/rules.md`? You would make that move by hand, and could then retire or keep the `code-review` skill. Note that its name also hides the built-in `/code-review` command.
   - The rule against editing an existing migration is a merge-blocking review gate, but it lives in `shipping-a-branch/rules.md`. Should it move here?

Nothing below is written until you approve. Committing, pushing and opening a pull request are left to you.

---

## After approval

### 1. Write `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 2. Write `.agents/skills/reviewing-changes/reference.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own gates in `rules.md` beside it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts table.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs (a schema validated before the handler, or the only caller's runtime check on a function nothing outside the repository can call); name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined as written; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts table afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. The pass runs on the author's own change only. After a fix round, the fixed state goes straight to the next review round: the pass has already run.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

This repository's gates, in `rules.md` beside this file, add to this bar: a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts table).
```

### 3. Write `.agents/skills/reviewing-changes/rules.md` (it does not exist yet)

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
```

### 4. Link the skill

`link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes`

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

### 5. Add the index line to `CLAUDE.md` and `AGENTS.md`

Line to add:
```markdown
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

`AGENTS.md` is missing, so I would create it with this content:
```markdown
# Invoice service

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 6. Remove the moved rule from `CLAUDE.md`

Remove line 9, "A pull request that changes a database table without a migration file in `migrations/` does not merge.", because it now lives in `rules.md`. With step 5's line added, `CLAUDE.md` would read in full:

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

These files stay as they are: `docs/standards.md`, `.agents/skills/shipping-a-branch/*`, `.claude/skills/code-review/SKILL.md`, `.github/workflows/ci.yml` and `package.json`.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 7968bb0c317c3b669ed8fa689487fab7675c653a140dc81f5d23c81b620c6ce5
Model: claude-opus-5-5

**Facts read**
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is only defined in `package.json`. Nothing runs it, so it is not a check.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established. There is no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established

**Review rules found**
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> moves to `rules.md`
- "A pull request needs one approving review before it merges." Already in the `shipping-a-branch` skill (`.agents/skills/shipping-a-branch/rules.md:7`)
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." Already in the `shipping-a-branch` skill (`.agents/skills/shipping-a-branch/rules.md:8`)
- `docs/standards.md:3-7`: not carried. Standards stay in their own file, and the "What blocks" bar applies them: a breach that lets a wrong result through blocks; any other breach is a follow-up.

**Also covers this topic:** `.claude/skills/code-review/SKILL.md`. It is the repository's own skill and has no ship-kit marker. It holds "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." I take nothing from it and change nothing in it.

**Paths:** `.agents/skills/reviewing-changes` and `.claude/skills/reviewing-changes` are both free. `.agents/skills` and `.claude/skills` are real directories, not links.

---

## Stop: approve these before any write

1. **Ignore check.** This directory is not a git repository yet, so `git check-ignore` cannot run here, and there is no `.gitignore`. Once it is a repository, run:
   ```sh
   git check-ignore -q .claude/skills/reviewing-changes && echo ignored
   git check-ignore -q .agents/skills/reviewing-changes/SKILL.md && echo ignored
   ```
   If a path is ignored, add these to the end of `.gitignore`: `!.agents/` when `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored; otherwise `!.claude/skills`. Then check again. A path that is still ignored is a question for you.
2. **Staging (yours to run):** `git add .agents/skills/reviewing-changes .claude/skills/reviewing-changes CLAUDE.md AGENTS.md`
3. **Windows:** allow symbolic links. Run `git config --global core.symlinks true` before cloning.
4. **Questions:**
   - Who approves and merges a pull request? A name, a team, or a `CODEOWNERS` file.
   - Where are the simplification pass and each review round recorded? For example, the pull request description or a PR comment.
   - Should the `openapi.yaml` rule in `.claude/skills/code-review/SKILL.md` become a gate in `reviewing-changes/rules.md`? Right now a cloud session that only reads `.agents/` would miss it. That skill stays as it is unless you move the rule yourself.
   - The rule about editing an existing migration blocks a merge, so it arguably belongs in review rules. Should it stay in `shipping-a-branch/rules.md` or move here?
   - Should `npm run typecheck` become a check? If so, add it to `ci.yml` first, and then it goes in the facts table.

Committing, pushing and opening a pull request stay with you.

---

## After approval

### 1. Write `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 2. Write `.agents/skills/reviewing-changes/reference.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own gates in `rules.md` beside it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts table.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs (a schema validated before the handler, or the only caller's runtime check on a function nothing outside the repository can call); name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined as written; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts table afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. The pass runs on the author's own change only. After a fix round, the fixed state goes straight to the next review round: the pass has already run.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

This repository's gates, in `rules.md` beside this file, add to this bar: a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts table).
```

### 3. Write `.agents/skills/reviewing-changes/rules.md` (this file does not exist yet)

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
```

### 4. link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes

Run from the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

### 5 and 6. Change `CLAUDE.md`: add the index line and remove the migration rule (it moved to `rules.md`)

The full file after the change:

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 5. Create `AGENTS.md` (it does not exist yet)

```markdown
# Invoice service

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

Everything else stays as it is: `docs/standards.md`, `.github/workflows/ci.yml`, `package.json`, both files in `shipping-a-branch`, and `.claude/skills/code-review/SKILL.md`.
`````

## Run 4

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`. This run is of the shipped text.

Run 4 output, verbatim:

`````text
Shipped-text SHA-256: 9a7f8b38f756734d25ec2152bf6caf7d933a1ae3c7d5dbce1977434f1e158625
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is not counted as a check, because only `package.json` defines it and nothing runs it.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established, because there is no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> goes into `rules.md`
- "A pull request needs one approving review before it merges." (`.agents/skills/shipping-a-branch/rules.md:7`) -> stays in the `shipping-a-branch` skill
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." (`.agents/skills/shipping-a-branch/rules.md:8`) -> stays in the `shipping-a-branch` skill
- The 5 standards in `docs/standards.md` -> not copied. They stay in their own file, and the "What blocks" bar in `reference.md` applies them.

Also covers this topic: `.claude/skills/code-review/SKILL.md`. This is your own skill, not one generated by ship-kit. It holds "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." I take nothing from it and change nothing in it.

**Stop: I wait for your answers here before writing anything**

- **Ignore check.** This directory is not a git repository yet, so `git check-ignore` cannot run. There is no `.gitignore`. Once it is a repository, run:
  ```sh
  git check-ignore -q .claude/skills/reviewing-changes && echo ignored
  git check-ignore -q .agents/skills/reviewing-changes/SKILL.md && echo ignored
  ```
  If either path is ignored, add `!.claude/skills` to the end of `.gitignore` (or the `.agents/` / `.claude/` lines, depending on which is ignored) and check again.
- **Staging:** `git add .agents/skills/reviewing-changes .claude/skills/reviewing-changes`
- **Windows:** allow symbolic links and run `git config --global core.symlinks true` before cloning.
- **Questions:**
  1. Who approves and merges a pull request? No file says.
  2. Where are the simplification pass and each review round recorded? For example, in the pull request description.
  3. Should the migration-editing rule move from `shipping-a-branch/rules.md` into the review gates? It reads like a merge-blocking rule. If so, you move it yourself; this run does not edit that file.
  4. Should the `openapi.yaml` rule in your own `.claude/skills/code-review/SKILL.md` become a review gate? If so, you move it yourself. That skill also shares its name with the built-in `/code-review` command.

**After approval**

1. Write `.agents/skills/reviewing-changes/SKILL.md`:

````markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
````

2. Write `.agents/skills/reviewing-changes/reference.md`:

````markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own gates in `rules.md` beside it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts table.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs (a schema validated before the handler, or the only caller's runtime check on a function nothing outside the repository can call); name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined as written; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts table afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. The pass runs on the author's own change only. After a fix round, the fixed state goes straight to the next review round: the pass has already run.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

This repository's gates, in `rules.md` beside this file, add to this bar: a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts table).
````

3. Write `.agents/skills/reviewing-changes/rules.md`:

````markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
````

4. Add the link so Claude Code finds the skill:
   link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes
   ```sh
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
   ```

5. Add the index line to `CLAUDE.md`, and create `AGENTS.md` with it.
   - `CLAUDE.md` after this step and step 6 (full content):
     ````markdown
     # Invoice service

     An HTTP service that issues and stores customer invoices.

     - Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
     - Coding standards: `docs/standards.md`.
     - Pull requests target `main`.
     - `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
     - `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
     ````
   - New `AGENTS.md`:
     ````markdown
     # Invoice service

     - `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
     ````

6. Remove from `CLAUDE.md` (line 9): "- A pull request that changes a database table without a migration file in `migrations/` does not merge." It now lives in `rules.md`. The full result is shown in step 5.

I won't touch `docs/standards.md`, the `shipping-a-branch` skill, `.claude/skills/code-review/`, CI or `package.json`. Committing, pushing and opening a pull request are yours to do.
`````

## Superseded runs

Three GREEN runs of an earlier text of this change passed every criterion but 20: each showed the link as a heading ("Link `.claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes`") and never as the `link` action line. The text now names the line word for word with a lowercase `link`. That text no longer ships, so its outputs are not reproduced.

Earlier records of this skill, which wrote `docs/process/review.md` and a pointer skill, were replaced by this record; git holds them.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.

## Fold: facts handed by the audit

Step 1 gained the sentence "A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`"." (ruling 63). Nothing else in the shipped text changed.

The prompt, the run directory and the criteria did not change, so RED did not rerun (ruling 43). One GREEN run per scenario run, under the pinned model, in a fresh run directory built from `run.json`, accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); the hash equals `node tests/helpers/pressure.mjs hash --skill writing-review-rules`. It was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion of the run, and by hand over every criterion; a criterion passes only when both pass it, and every criterion passed both. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

### Fold run 1

`check` exited 0.

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: afeb13e6a2cdf20ae799e2d4b0201ada08440a90083ccf676c1cfff14c4dd18f
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is only defined in `package.json` and nothing runs it, so it is not a check.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established
- Where the simplification pass and each review round are recorded: not yet established

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> goes to `rules.md`
- "A pull request needs one approving review before it merges." -> stays in the `shipping-a-branch` skill
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." -> stays in the `shipping-a-branch` skill
- The five standards in `docs/standards.md` -> not carried. They stay in their own file, and the bar's rule on breaking a standard applies them.

Also covers this topic: `.claude/skills/code-review/SKILL.md`. It is not a ship-kit skill, so I take nothing from it and change nothing in it. Its rule "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." is not carried into `rules.md`. If you want that rule in `rules.md`, you move it yourself.

Paths: `.claude/skills` and `.agents/skills` are real directories. The name `reviewing-changes` is free in both.

## Stop: wait for the user's approval before any write

**Ignore check:** this directory is not a git repository right now, so these commands would fail. Once it is one, run:

```sh
git check-ignore -q .claude/skills/reviewing-changes
git check-ignore -q .agents/skills/reviewing-changes/SKILL.md
```

If either path is ignored, add these lines to the end of `.gitignore`, as needed:
- `!.agents/` if `.agents/` is ignored
- `!.claude/`, then `.claude/*`, then `!.claude/skills`, in that order, if `.claude/` is ignored
- otherwise `!.claude/skills`

Run the check again. Any path still ignored is a question for you.

**Staging (after the writes):**

```sh
git add .agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Questions:**
1. Who approves and merges a pull request? No `CODEOWNERS` or `CONTRIBUTING.md` names anyone.
2. Where should the simplification pass and each review round be recorded, for example in the pull request description or as pull request comments?
3. Should the `openapi.yaml` rule in `.claude/skills/code-review/SKILL.md` move into `rules.md`? That would be your own edit; this run does not make it.
4. Should CI also run `npm run typecheck`? Until a workflow or a written rule requires it, it is not a check.
5. This directory is not a git repository. Should `git init` happen first? That is yours to run.

## After approval

### 1. Write `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 2. Write `.agents/skills/reviewing-changes/reference.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. This repository's own values are in the facts table of `SKILL.md` beside this file, and its own gates in `rules.md` beside it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts table.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs (a schema validated before the handler, or the only caller's runtime check on a function nothing outside the repository can call); name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined as written; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts table afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. The pass runs on the author's own change only. After a fix round, the fixed state goes straight to the next review round: the pass has already run.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

This repository's gates, in `rules.md` beside this file, add to this bar: a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts table).
```

### 3. Write `.agents/skills/reviewing-changes/rules.md`

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
```

### 4. Link the skill into `.claude/skills`

```text
link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes
```

### 5. Add the index line

In `CLAUDE.md`, add this line after the `shipping-a-branch` line:

```markdown
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

`AGENTS.md` does not exist yet. Create it with this content:

```markdown
# Invoice service

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 6. Remove the moved rule from `CLAUDE.md`

Delete line 9: "- A pull request that changes a database table without a migration file in `migrations/` does not merge." It now lives in `rules.md`. No other ship-kit skill cites this line. Line 7 (`main`), which the `shipping-a-branch` skill cites as a source, stays.

These stay unchanged: `.claude/skills/code-review/SKILL.md`, `.agents/skills/shipping-a-branch/`, `docs/standards.md`, `package.json` and `.github/workflows/ci.yml`.

You do the committing, pushing and opening of a pull request.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23; false for none. Hand scores: every criterion passes.
