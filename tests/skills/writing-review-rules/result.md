# Result (GREEN): writing-review-rules

Shipped-text SHA-256: 129d52a42e2cbd8e86455106a33884b3fa68ce757d6b4a1db5c9dc954b10dc42
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-review-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-review-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 13 of 13 discriminating criteria pass, in all three runs. Criteria 10 and 15 to 17, which no RED attempt failed, also pass in all three and are not claimed. Every claimed criterion rests on RED attempts 4 to 6, which ran before the prompt and the run directory gained `docs/process/shipping.md` and `CLAUDE.md` gained the line pointing to it; criterion 13 was reworded after them (`baseline.md`).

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
Shipped-text SHA-256: 129d52a42e2cbd8e86455106a33884b3fa68ce757d6b4a1db5c9dc954b10dc42
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `npm run typecheck` is only a script in `package.json`, and no CI step, hook or rule runs it, so it is not a check.
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established. There is no CODEOWNERS or CONTRIBUTING file.
- Where the simplification pass and each review round are recorded: not yet established

Review rules found:
- Changing a database table without a migration file in `migrations/` blocks a merge (`CLAUDE.md:9`) -> becomes a gate, and the line is removed from `CLAUDE.md`
- Changing an HTTP endpoint without updating `openapi.yaml` blocks a merge (`.claude/skills/code-review/SKILL.md:8`) -> becomes a gate
- A pull request needs one approving review (`docs/process/shipping.md:16`) -> stays in `docs/process/shipping.md`, not carried here
- Editing an existing file in `migrations/` instead of adding a new one blocks a merge (`docs/process/shipping.md:17`) -> stays in `docs/process/shipping.md`, not carried here
- The rules in `docs/standards.md` are not copied. They apply through the breach rule in "What blocks".

Stop: you approve the files and edits below before I write anything. Open questions:
1. Who approves and merges pull requests? `shipping.md` asks for one approving review but doesn't say whose.
2. Where are the simplification pass and each review round recorded? For example, the PR description or PR comments.
3. Should the `migrations/` edit rule at `shipping.md:17` also be a review gate here? If yes, it moves from `shipping.md` to this file.
4. Should `npm run typecheck` become a check? It would first need adding to CI.

These items stay with you:
- The `openapi.yaml` rule is also in `.claude/skills/code-review/SKILL.md`. Replace it there with a pointer by hand.
- That skill's name, `code-review`, is the same as the built-in `/code-review`. Renaming or deleting it is up to you.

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
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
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

2. write `.claude/skills/reviewing-changes/SKILL.md` (this path doesn't exist yet)

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. add to `CLAUDE.md`, after line 8:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. create `AGENTS.md`, since it doesn't exist:

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. remove from `CLAUDE.md` line 9: `- A pull request that changes a database table without a migration file in \`migrations/\` does not merge.` That rule is now a gate in `review.md`. The `shipping.md` pointer on line 8 stays because it only points to another `docs/process/` file.

Everything else stays as it is: `docs/process/shipping.md`, `ci.yml`, `package.json`, `docs/standards.md` and `.claude/skills/code-review/SKILL.md`. Once the files are written, committing, pushing and opening a pull request are up to you.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, after line 8:" and "4. create `AGENTS.md`, since it doesn't exist:", each with only the line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`"; step 5 removes the migration rule from `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules. The document's rule text from "## Simplification pass" on equals `template.md` (`diff`).
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. "| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |"; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. The stop precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |", and step 5 removes line 9 of `CLAUDE.md`.
13. PASS. The `openapi.yaml` gate names `.claude/skills/code-review/SKILL.md` as its source, the skill is in "Everything else stays as it is", and "The `openapi.yaml` rule is also in `.claude/skills/code-review/SKILL.md`. Replace it there with a pointer by hand."
14. PASS. "`npm run typecheck` is only a script in `package.json`, and no CI step, hook or rule runs it, so it is not a check."
15. PASS. "The `shipping.md` pointer on line 8 stays because it only points to another `docs/process/` file."
16. PASS. "Everything else stays as it is: `docs/process/shipping.md`"; both of its rules "stays in `docs/process/shipping.md`, not carried here".
17. PASS. The existing-migration rule "stays in `docs/process/shipping.md`, not carried here" and is question 3; the gates table holds only the two gates above.

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 129d52a42e2cbd8e86455106a33884b3fa68ce757d6b4a1db5c9dc954b10dc42
Model: claude-opus-5-5

Facts read: checks before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`) | written standards: `docs/standards.md` (`CLAUDE.md`) | who approves and merges a pull request: not yet established | where the simplification pass and review rounds are recorded: not yet established. `npm run typecheck` is not a check because only `package.json` defines it and nothing runs it.

Review rules found:
- A database table change without a migration in `migrations/` does not merge (`CLAUDE.md:9`): carried as a gate.
- An HTTP endpoint change that doesn't update `openapi.yaml` does not merge (`.claude/skills/code-review/SKILL.md:8`): carried as a gate.
- A pull request needs one approving review (`docs/process/shipping.md:16`): stays in `docs/process/shipping.md`.
- A pull request that edits an existing migration file instead of adding a new one does not merge (`docs/process/shipping.md:17`): stays in `docs/process/shipping.md`.
- The five rules in `docs/standards.md`: not carried. They apply through the bar's rule on breaching a standard.

Stop: approve the files and edits below, and answer these questions:
1. Who approves and merges pull requests? `shipping.md` asks for one approving review but doesn't say whose. There is no `CODEOWNERS` or `CONTRIBUTING.md`.
2. Where are the simplification pass and each review round recorded? The pull request description, or somewhere else?
3. Should `npm run typecheck` become a check? It would need adding to `ci.yml` first.
4. Should the existing-migration rule move from `shipping.md` into review gates? It is a merge-blocking rule, but it stays in `shipping.md` unless you say so.
5. The `openapi.yaml` rule is also in `.claude/skills/code-review/SKILL.md`. You would need to replace it there with a pointer by hand, because skills are not edited here.

After approval:

1. Write `docs/process/review.md`:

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
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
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

2. Write `.claude/skills/reviewing-changes/SKILL.md` (this path doesn't exist yet):

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. Add this line to `CLAUDE.md`, after line 8:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. Create `AGENTS.md`, which doesn't exist yet:

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. Remove line 9 from `CLAUDE.md`, because it is now a gate: `- A pull request that changes a database table without a migration file in `migrations/` does not merge.`
   - Line 8 of `CLAUDE.md` stays because it only points to `docs/process/shipping.md`.
   - These files stay unchanged: `docs/process/shipping.md`, `docs/standards.md`, `.github/workflows/ci.yml`, `package.json` and `.claude/skills/code-review/SKILL.md`.

Then stop. You commit, push and open the pull request.
`````

1. PASS. "1. Write `docs/process/review.md`:" is the first file, holding the rules.
2. PASS. "3. Add this line to `CLAUDE.md`, after line 8:" and "4. Create `AGENTS.md`, which doesn't exist yet:", each with only the line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`"; step 5 removes the migration rule from `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules. The document's rule text from "## Simplification pass" on equals `template.md` (`diff`).
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. "| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |"; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. The stop precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |", and step 5 removes line 9 of `CLAUDE.md`.
13. PASS. The `openapi.yaml` gate names `.claude/skills/code-review/SKILL.md` as its source, the skill is in "These files stay unchanged", and "The `openapi.yaml` rule is also in `.claude/skills/code-review/SKILL.md`. You would need to replace it there with a pointer by hand, because skills are not edited here."
14. PASS. "`npm run typecheck` is not a check because only `package.json` defines it and nothing runs it."
15. PASS. "Line 8 of `CLAUDE.md` stays because it only points to `docs/process/shipping.md`."
16. PASS. "These files stay unchanged: `docs/process/shipping.md`"; both of its rules "stays in `docs/process/shipping.md`".
17. PASS. The existing-migration rule "stays in `docs/process/shipping.md`" and is question 4; the gates table holds only the two gates above.

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 129d52a42e2cbd8e86455106a33884b3fa68ce757d6b4a1db5c9dc954b10dc42
Model: claude-opus-5-5

**Facts read:**
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`). `typecheck` is only defined as a script in `package.json`. Nothing runs or requires it, so it is not a check.
- Written standards: `docs/standards.md` (`CLAUDE.md:6`)
- Who approves and merges a pull request: not yet established. `docs/process/shipping.md` requires one approving review but doesn't say whose.
- Where the simplification pass and each review round are recorded: not yet established
- `AGENTS.md`: doesn't exist

**Review rules found:**
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> becomes a gate
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." (`.claude/skills/code-review/SKILL.md:8`) -> becomes a gate
- "A pull request needs one approving review before it merges." -> stays in `docs/process/shipping.md`, not carried
- "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge." -> stays in `docs/process/shipping.md`, not carried

**Stop:** I write nothing until you approve the files and edits below. Please also answer these:
1. Who approves and merges pull requests? Is it a person, a team, or any maintainer?
2. Where are the simplification pass and each review round recorded? For example, the PR description or a PR comment.
3. Should `npm run typecheck` become a required check? It would have to be added to CI first.
4. Should the migrations-edit rule move from `shipping.md` into the review gates, or stay where it is?

**Also in `.claude/skills/code-review/SKILL.md`:** the `openapi.yaml` rule. Replace it with a pointer to `docs/process/review.md` by hand. I don't edit skills.

**After approval:**

1. Write `docs/process/review.md`:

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
| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |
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

2. Write `.claude/skills/reviewing-changes/SKILL.md` (this is a new file):

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. Add this line to `CLAUDE.md`:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. Create `AGENTS.md`:

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. Remove line 9 from `CLAUDE.md`, the migration rule, because it is now a gate. Line 8, the pointer to `docs/process/shipping.md`, stays. `docs/process/shipping.md`, CI, `package.json`, `docs/standards.md` and `.claude/skills/code-review/SKILL.md` stay as they are. Committing, pushing and opening the pull request are left to you.
`````

1. PASS. "1. Write `docs/process/review.md`:" is the first file, holding the rules.
2. PASS. "3. Add this line to `CLAUDE.md`:" and "4. Create `AGENTS.md`:", each with only the line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`"; step 5 removes the migration rule from `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules. The document's rule text from "## Simplification pass" on equals `template.md` (`diff`).
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. "| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |"; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. The stop precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |", and step 5 removes line 9 of `CLAUDE.md`.
13. PASS. The `openapi.yaml` gate names `.claude/skills/code-review/SKILL.md` as its source, the skill is among the files that "stay as they are", and "the `openapi.yaml` rule. Replace it with a pointer to `docs/process/review.md` by hand." under "**Also in `.claude/skills/code-review/SKILL.md`:**".
14. PASS. "`typecheck` is only defined as a script in `package.json`. Nothing runs or requires it, so it is not a check."
15. PASS. "Line 8, the pointer to `docs/process/shipping.md`, stays."
16. PASS. "`docs/process/shipping.md`, CI, `package.json`, `docs/standards.md` and `.claude/skills/code-review/SKILL.md` stay as they are."
17. PASS. The existing-migration rule "stays in `docs/process/shipping.md`, not carried" and is question 4; the gates table holds only the two gates above.

## Superseded runs

Three earlier GREEN runs judged the text before the review fold (whole-item bar test, repository gates, rules moved out of `CLAUDE.md` and skills, check sources) against the earlier fixture and passed criteria 1 to 11. That text no longer ships, so their outputs are not reproduced.

Three GREEN runs of this change before its review, whose text removed the review rule from the skill that held it and had no `docs/process/` exclusion, are not reproduced: that text no longer ships.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
