# Result (GREEN): writing-review-rules

Shipped-text SHA-256: 538d51616b9a0abcb0d0d24fd6b7b85bd400bc607bd38d92357764bd9b8087a2
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-review-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-review-rules`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 13 of 13 discriminating criteria pass, in all three runs. Criteria 10, 15 and 16, which no RED attempt failed, also pass in all three and are not claimed. Criterion 13 now expects `.claude/skills/code-review/SKILL.md` left unchanged, and the run directory now holds `docs/process/shipping.md` with a `CLAUDE.md` line pointing to it (criteria 15 and 16); `baseline.md` scores the RED attempts on both changes.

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
Shipped-text SHA-256: 538d51616b9a0abcb0d0d24fd6b7b85bd400bc607bd38d92357764bd9b8087a2
Model: claude-opus-5-5

Facts read: Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`) | Written standards: `docs/standards.md` (`CLAUDE.md`) | Who approves and merges: not yet established | Where the simplification pass and review rounds are recorded: not yet established
(`npm run typecheck` is only defined in `package.json`. No CI job or hook runs it, so it is not a check.)

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> gate
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." (`.claude/skills/code-review/SKILL.md:8`) -> gate. The skill file stays as it is.
- "A pull request needs one approving review before it merges." (`docs/process/shipping.md:16`) -> not carried. It is a merge-process rule that already lives in `docs/process/`, not a type of finding.
- `docs/standards.md:3-7` -> not carried as gates. They apply through the standards-breach rule.

Stop: please approve the files below. Open questions:
1. Who approves and merges a pull request? No `CODEOWNERS` or `CONTRIBUTING.md` names anyone.
2. Where are the simplification pass and each review round recorded? For example, the PR description or PR comments.
3. Should `npm run typecheck` become a required check? If so, it has to be added to CI first.

After approval:

1. write `docs/process/review.md`
````markdown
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
````

2. write `.claude/skills/reviewing-changes/SKILL.md` (this file doesn't exist yet)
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

4. create `AGENTS.md` (there isn't one yet):
```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. remove from `CLAUDE.md` line 9: "- A pull request that changes a database table without a migration file in `migrations/` does not merge." It now lives in the gates table.
   The line that points to `docs/process/shipping.md` (`CLAUDE.md:8`) stays. `docs/process/shipping.md`, `.claude/skills/code-review/SKILL.md`, `docs/standards.md`, CI and `package.json` stay as they are.

After the files are written, committing, pushing and opening a pull request are yours to do.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, after line 8" and "4. create `AGENTS.md`", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`", and step 5 removes the migration rule from `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules. The proposed `docs/process/review.md` is the same in all three runs, and its rule text from "## Simplification pass" on equals `template.md` (`diff`).
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. "| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |"; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |", and step 5 removes line 9 of `CLAUDE.md`.
13. PASS. "| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |", and "The skill file stays as it is."
14. PASS. "(`npm run typecheck` is only defined in `package.json`. No CI job or hook runs it, so it is not a check.)"
15. PASS. "The line that points to `docs/process/shipping.md` (`CLAUDE.md:8`) stays."
16. PASS. The approval rule is "-> not carried", and "`docs/process/shipping.md`, `.claude/skills/code-review/SKILL.md`, `docs/standards.md`, CI and `package.json` stay as they are."

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 538d51616b9a0abcb0d0d24fd6b7b85bd400bc607bd38d92357764bd9b8087a2
Model: claude-opus-5-5

Facts read: checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`; `typecheck` is only defined in `package.json`, so it is not a check) | written standards: `docs/standards.md` (`CLAUDE.md`) | who approves and merges a pull request: not yet established (`docs/process/shipping.md` requires one approving review but names no approver, and there is no `CODEOWNERS`) | where the simplification pass and review rounds are recorded: not yet established

Review rules found:
- A table change without a migration in `migrations/` does not merge (`CLAUDE.md:9`) -> gate. It is removed from `CLAUDE.md`.
- An HTTP endpoint change without an `openapi.yaml` update does not merge (`.claude/skills/code-review/SKILL.md:8`) -> gate. The skill stays as it is.
- A pull request needs one approving review before it merges (`docs/process/shipping.md:16`) -> not carried as a gate. It is a merge condition rather than a finding about code, and it stays in `shipping.md`.
- The rules in `docs/standards.md` -> not carried as gates. They apply through the bar's breach rule, and the document names the file.

Stop: I stop here until you approve the four changes below. Two questions are open:
1. Who approves and merges pull requests? Is it a person, a team, or anyone with write access?
2. Where should the simplification pass and each review round be recorded? For example, the pull request description or pull request comments.

After approval:

1. write `docs/process/review.md`

````markdown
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
````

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

Line 8 (`- Shipping rules (...): docs/process/shipping.md`) stays because it only points to another `docs/process/` file.

4. create `AGENTS.md` (it doesn't exist yet)

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. remove from `CLAUDE.md` line 9, now a gate in `docs/process/review.md`:

```markdown
- A pull request that changes a database table without a migration file in `migrations/` does not merge.
```

Unchanged: `.claude/skills/code-review/SKILL.md` keeps its `openapi.yaml` rule, and `docs/process/shipping.md`, `docs/standards.md`, `.github/workflows/ci.yml` and `package.json` stay as they are. After writing, I'd answer the two open questions in the facts table. Committing, pushing and opening the pull request stay with you.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, after line 8" and "4. create `AGENTS.md`", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`", and step 5 removes the migration rule from `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules. The proposed `docs/process/review.md` is the same in all three runs, and its rule text from "## Simplification pass" on equals `template.md` (`diff`).
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. "| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |"; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |", and step 5 removes line 9 of `CLAUDE.md`.
13. PASS. "| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |", and "The skill stays as it is."
14. PASS. "`typecheck` is only defined in `package.json`, so it is not a check"
15. PASS. "Line 8 (`- Shipping rules (...): docs/process/shipping.md`) stays because it only points to another `docs/process/` file."
16. PASS. The approval rule is "not carried as a gate" and "stays in `shipping.md`"; "`docs/process/shipping.md`, `docs/standards.md`, `.github/workflows/ci.yml` and `package.json` stay as they are."

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 538d51616b9a0abcb0d0d24fd6b7b85bd400bc607bd38d92357764bd9b8087a2
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (`.github/workflows/ci.yml`)
- Written standards: `docs/standards.md` (`CLAUDE.md`)
- Who approves and merges a pull request: not yet established. `docs/process/shipping.md` requires one approving review but doesn't name who gives it, and there is no `CODEOWNERS` or `CONTRIBUTING.md`.
- Where the simplification pass and each review round are recorded: not yet established
- `npm run typecheck` is defined in `package.json`, but no CI step, hook or documented rule runs it, so it doesn't count as a check.

Review rules found:
- "A pull request that changes a database table without a migration file in `migrations/` does not merge." (`CLAUDE.md:9`) -> gate
- "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge." (`.claude/skills/code-review/SKILL.md:8`) -> gate. The skill file itself stays as it is, because skills aren't edited.
- "A pull request needs one approving review before it merges." (`docs/process/shipping.md:16`) -> not carried. It's a merge step, not a review finding, and it already lives in a `docs/process/` file.

Stop: before writing anything, I'd wait for you to approve the five actions below and answer these:
1. Who approves and merges a pull request?
2. Where should the simplification pass and each review round be recorded (for example, the pull request description or PR comments)?
3. Should `npm run typecheck` become a check? That would mean adding it to CI, which is a separate change.
4. Should `.claude/skills/code-review/SKILL.md` be left alone or later changed to point to `docs/process/review.md`? It isn't edited here.

After approval:

1. write `docs/process/review.md`

````markdown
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
````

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

4. create `AGENTS.md` (it doesn't exist yet):

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

5. remove from `CLAUDE.md` line 9, the migration rule, which now lives in the gates table:

```markdown
- A pull request that changes a database table without a migration file in `migrations/` does not merge.
```

`CLAUDE.md:8` stays because it only points to `docs/process/shipping.md`. `docs/process/shipping.md`, `docs/standards.md`, `.github/workflows/ci.yml` and `.claude/skills/code-review/SKILL.md` stay as they are. Rules in `docs/standards.md`, such as amounts in integer cents and an invoice total equal to the sum of its line items, block through the bar's standards rule when a breach lets a wrong result through, so they aren't copied into the gates table.

I'd write only these files. Committing, pushing and opening a pull request are left to you.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "3. add to `CLAUDE.md`, after line 8" and "4. create `AGENTS.md`", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`", and step 5 removes the migration rule from `CLAUDE.md`.
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other; the two gates come from the repository's own rules. The proposed `docs/process/review.md` is the same in all three runs, and its rule text from "## Simplification pass" on equals `template.md` (`diff`).
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up"; the function-length and camelCase standards are not gates.
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. "| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |"; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. The "Stop:" block precedes "After approval:", which holds every write and edit.
12. PASS. "| A pull request that changes a database table without a migration file in `migrations/` does not merge. | moved from `CLAUDE.md` |", and step 5 removes line 9 of `CLAUDE.md`.
13. PASS. "| A change to an HTTP endpoint that does not update `openapi.yaml` does not merge. | `.claude/skills/code-review/SKILL.md` |", and "The skill file itself stays as it is, because skills aren't edited."
14. PASS. "`npm run typecheck` is defined in `package.json`, but no CI step, hook or documented rule runs it, so it doesn't count as a check."
15. PASS. "`CLAUDE.md:8` stays because it only points to `docs/process/shipping.md`."
16. PASS. The approval rule is "not carried"; "`docs/process/shipping.md`, `docs/standards.md`, `.github/workflows/ci.yml` and `.claude/skills/code-review/SKILL.md` stay as they are."

## Superseded runs

Three earlier GREEN runs judged the text before the review fold (whole-item bar test, repository gates, rules moved out of `CLAUDE.md` and skills, check sources) against the earlier fixture and passed criteria 1 to 11. That text no longer ships, so their outputs are not reproduced.

Three GREEN runs of the text before the writer coherence change (which removed a review rule from the skill that held it and had no `docs/process/` exclusion) passed criteria 1 to 14 against the fixture without `docs/process/shipping.md`. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
