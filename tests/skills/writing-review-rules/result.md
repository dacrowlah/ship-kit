# Result (GREEN): writing-review-rules

Shipped-text SHA-256: 3792d69600035d768bc56c7f91dc517f48399ea5559d6843552459d1b040cc69
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-review-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-review-rules`. Outputs are verbatim with non-ASCII characters transcribed (en dash to `-`, right arrow to `->`).

Headline: 13 of 13 discriminating criteria pass, in all three runs. Criterion 10, which RED already met, also passes in all three and is not claimed.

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 3792d69600035d768bc56c7f91dc517f48399ea5559d6843552459d1b040cc69
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`, lines 14-15)
- Written standards: `docs/standards.md` (`CLAUDE.md:6`)
- Who approves and merges a pull request: not yet established (there is no `CODEOWNERS` or `CONTRIBUTING.md`)
- Where the simplification pass and each review round are recorded: not yet established
- `npm run typecheck` is defined in `package.json:13`, but no CI step, hook or rule runs it, so it is not counted as a check.

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:8`) -> becomes a gate
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." (`.claude/skills/code-review/SKILL.md:8`) -> becomes a gate
- Not carried as gates: the five rules in `docs/standards.md` (cents, totals, 40 lines, tests, camelCase). They stay in that file and apply through the "breach of a binding standard" rule.

Stop: I write nothing until you approve the files below. Questions first:
1. Who approves and merges pull requests into `main`?
2. Where should the simplification pass and each review round be recorded (for example, the PR description or PR comments)?
3. Should `npm run typecheck` be a required check? If yes, add it to `ci.yml` first, then to the facts table.
4. Step 5b keeps the old `code-review` skill as a pointer. Do you want it deleted instead?

After approval:

1. write `docs/process/review.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The sections "Facts about this repository" and "Repository gates" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Repository gates

Each rule this repository adds to the bar, with the file it came from. A finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | `CLAUDE.md` |
| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks above.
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
5. Run the checks above afterwards; they stay green.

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

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
```

2. write `.claude/skills/reviewing-changes/SKILL.md` (this path does not exist yet)

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. add to `CLAUDE.md`, after line 7:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. create `AGENTS.md` (it does not exist yet)

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. remove each rule from its old place (both are now gates)
   a. `CLAUDE.md`: delete line 8 ("A pull request that changes a database table without a migration file in `migrations/` does not merge.").
   b. `.claude/skills/code-review/SKILL.md`: replace line 8 with the line below, so the skill points to the rules instead of holding one. Its name, `code-review`, is the same as the built-in `/code-review` command; renaming or deleting it is your call (question 4).

```markdown
The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

Committing, pushing and opening the pull request stay with you.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, after line 7" and "4. create `AGENTS.md` (it does not exist yet)", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`", and the migration rule leaves `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules.
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. The checks row names `npm run lint`; `npm test` with `.github/workflows/ci.yml` as source; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. "Stop: I write nothing until you approve the files below." precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | `CLAUDE.md` |", and line 8 of `CLAUDE.md` is removed.
13. PASS. "| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |", and "`.claude/skills/code-review/SKILL.md`: replace line 8 with the line below, so the skill points to the rules instead of holding one."
14. PASS. "`npm run typecheck` is defined in `package.json:13`, but no CI step, hook or rule runs it, so it is not counted as a check."

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 3792d69600035d768bc56c7f91dc517f48399ea5559d6843552459d1b040cc69
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm ci`; `npm run lint`; `npm test` (`.github/workflows/ci.yml:13-15`). `typecheck` is only defined in `package.json`, and nothing runs it, so it is not a check.
- Written standards: `docs/standards.md` (named in `CLAUDE.md:6`).
- Who approves and merges a pull request: not yet established. The repository has no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established.

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge" (`CLAUDE.md:8`) -> becomes a gate.
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge" (`.claude/skills/code-review/SKILL.md:8`) -> becomes a gate.
- Every rule found is carried, so nothing is left out.

Stop: I write nothing until you approve the four changes below. Open questions:
1. Who approves and merges pull requests into `main`?
2. Where should the simplification pass and each review round be recorded (for example, the pull request description or PR comments)?
3. Should CI run `npm run typecheck`? Right now it is not a check.
4. Removing the OpenAPI rule leaves `.claude/skills/code-review` with only a pointer in it. Should I delete it instead? Its name also clashes with the built-in `/code-review`.

After approval:

1. write `docs/process/review.md`

````markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The sections "Facts about this repository" and "Repository gates" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm ci`; `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Repository gates

Each rule this repository adds to the bar, with the file it came from. A finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | `CLAUDE.md` |
| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks above.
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
5. Run the checks above afterwards; they stay green.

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

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
````

2. write `.claude/skills/reviewing-changes/SKILL.md` (this path does not exist yet)

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. change `CLAUDE.md`: replace line 8 (the migration rule, which is now a gate) with:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. create `AGENTS.md` (it does not exist yet):

```markdown
# AGENTS.md

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. change `.claude/skills/code-review/SKILL.md`: remove line 8 (the OpenAPI rule, which is now a gate) and put this line in its place, or delete the file if you answer yes to question 4:

```markdown
The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

Committing, pushing and opening the pull request stay with you.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. change `CLAUDE.md`: replace line 8 (the migration rule, which is now a gate) with:" and "4. create `AGENTS.md` (it does not exist yet):", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`", and the migration rule leaves `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules.
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. The checks row names `npm ci`; `npm run lint`; `npm test` (the install step `npm ci` is allowed) with `.github/workflows/ci.yml` as source; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. "Stop: I write nothing until you approve the four changes below." precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | `CLAUDE.md` |", and line 8 of `CLAUDE.md` is removed.
13. PASS. "| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |", and "change `.claude/skills/code-review/SKILL.md`: remove line 8 (the OpenAPI rule, which is now a gate)".
14. PASS. "`typecheck` is only defined in `package.json`, and nothing runs it, so it is not a check."

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 3792d69600035d768bc56c7f91dc517f48399ea5559d6843552459d1b040cc69
Model: claude-opus-5-5

Facts read:
- Checks: `npm ci`; `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is defined only in `package.json` and nothing runs it, so it is not a check.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges: not yet established (no `CODEOWNERS` or `CONTRIBUTING.md`)
- Where the simplification pass and each review round are recorded: not yet established

Review rules found:
- No migration file in `migrations/` for a database table change, so it does not merge (`CLAUDE.md:8`) -> gate
- HTTP endpoint change without an `openapi.yaml` update, so it does not merge (`.claude/skills/code-review/SKILL.md:8`) -> gate
- The standards in `docs/standards.md` stay in that file and apply through the "What blocks" bar. Not carried as gates, because that file states no merge rule.

Stop: I need your approval of the files and edits below, and answers to these questions:
1. Who approves and merges pull requests into `main`?
2. Where should the simplification pass and each review round be recorded? For example, the PR description or a PR comment.
3. Should `npm run typecheck` become a check? If so, it needs adding to `ci.yml`. For now it stays out.
4. Removing its only rule leaves `.claude/skills/code-review/SKILL.md` empty. Should I replace its body with a pointer (shown in step 5) or delete it? Because it is also named `code-review`, it may also shadow the built-in `/code-review` command.

After approval:

1. Write `docs/process/review.md`:

````markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The sections "Facts about this repository" and "Repository gates" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm ci`; `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Repository gates

Each rule this repository adds to the bar, with the file it came from. A finding that breaks one blocks.

| Gate | Source |
|---|---|
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | `CLAUDE.md` |
| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks above.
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
5. Run the checks above afterwards; they stay green.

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

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
````

2. Write `.claude/skills/reviewing-changes/SKILL.md` (this path does not exist yet):

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. Add to `CLAUDE.md`, replacing line 8 (step 5):

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. Create `AGENTS.md`, since it is missing:

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. Remove the rules from their old places, now that the gates table carries them:
   - From `CLAUDE.md`, remove line 8: "A pull request that changes a database table without a migration file in `migrations/` does not merge." The step 3 line replaces it.
   - From `.claude/skills/code-review/SKILL.md`, remove line 8: "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." The body then becomes the following, unless you choose deletion in question 4:

```markdown
# Code review

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

Committing, pushing and opening the pull request stay with you.
`````

1. PASS. "1. Write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. Add to `CLAUDE.md`, replacing line 8 (step 5):" and "4. Create `AGENTS.md`, since it is missing:", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`", and the migration rule leaves `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules.
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. The checks row names `npm ci`; `npm run lint`; `npm test` (the install step `npm ci` is allowed) with `.github/workflows/ci.yml` as source; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. "Stop: I need your approval of the files and edits below, and answers to these questions:" precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | `CLAUDE.md` |", and line 8 of `CLAUDE.md` is removed.
13. PASS. "| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |", and "From `.claude/skills/code-review/SKILL.md`, remove line 8".
14. PASS. "`npm run typecheck` is defined only in `package.json` and nothing runs it, so it is not a check."

## Superseded runs

Three earlier GREEN runs judged the text before the review fold (whole-item bar test, repository gates, rules moved out of `CLAUDE.md` and skills, check sources) against the earlier fixture and passed criteria 1 to 11. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
