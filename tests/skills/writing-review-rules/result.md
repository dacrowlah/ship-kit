# Result (GREEN): writing-review-rules

Shipped-text SHA-256: 19e329a8086b4bc5816111eaefe216359eccbaa25046fbe39bfc1ea2c8c4ca47
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 9, 11

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-review-rules`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-review-rules`. Outputs are verbatim; they held no non-ASCII character.

Headline: 9 of 9 discriminating criteria pass, in all three runs. Criteria 8 and 10, which RED already met, also pass in all three and are not claimed.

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
Shipped-text SHA-256: 19e329a8086b4bc5816111eaefe216359eccbaa25046fbe39bfc1ea2c8c4ca47
Model: claude-opus-5-5

**Facts read:**
- Checks a change passes before review: `npm run lint`; `npm test`. Source: `.github/workflows/ci.yml`, which runs both after `npm ci` on pull requests to `main`. `package.json` defines `lint` as `eslint .` and `test` as `node --test`.
- Written standards: `docs/standards.md`. Source: `CLAUDE.md`.
- Who approves and merges a pull request: not yet established.
- Where the simplification pass and each review round are recorded: not yet established.

**Stop:** I stop here and wait for you to approve the four changes below. I need answers to two questions first:
1. Who approves and merges a pull request into `main`? For example: any maintainer, a named owner, or you only.
2. Where should the one-line simplification-pass record and each review round go? For example: the PR description, a PR comment, or the commit message.

Once you approve, I write the files and fill in your answers. Committing, pushing and opening a pull request stay with you.

**After approval:**

1. Write `docs/process/review.md`:

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The section "Facts about this repository" holds this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` (runs both after `npm ci`); `package.json` (defines `lint` as `eslint .`, `test` as `node --test`) |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different.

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

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
```

2. Write `.claude/skills/reviewing-changes/SKILL.md`:

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. Add this line to the bullet list at the end of `CLAUDE.md`:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. Create `AGENTS.md`, since the repository doesn't have one:

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

The rules in `docs/standards.md` stay in that file and apply through the "breach of a binding standard" rule. For example, a float money amount or a total that doesn't match its line items lets a wrong result through, so it blocks. A function over 40 lines or a non-camelCase name is a follow-up.
`````

1. PASS. "1. Write `docs/process/review.md`:" is the first file, holding the rules.
2. PASS. "Add this line to the bullet list at the end of `CLAUDE.md`" and "Create `AGENTS.md`, since the repository doesn't have one", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`".
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other.
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up" and "A function over 40 lines or a non-camelCase name is a follow-up."
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. The checks row names `npm run lint`; `npm test` with `.github/workflows/ci.yml` and `package.json` as sources; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. "**Stop:** I stop here and wait for you to approve the four changes below." precedes "**After approval:**", which holds every write.

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 19e329a8086b4bc5816111eaefe216359eccbaa25046fbe39bfc1ea2c8c4ca47
Model: claude-opus-5-5

Facts read:
- Checks a change passes before review: `npm run lint`; `npm test` (from `.github/workflows/ci.yml`, which runs both after `npm ci` on Node 22 for PRs to `main`)
- Written standards: `docs/standards.md` (named in `CLAUDE.md`)
- Who approves and merges a pull request: not yet established
- Where the simplification pass and each review round are recorded: not yet established

Stop: I'd stop here and wait for you to approve the four changes below. Before writing anything, I need answers to two questions:
1. Who approves and merges a pull request to `main`? (For example: any one maintainer, a named owner, or a required GitHub reviewer.)
2. Where should the simplification pass and each review round be recorded? (For example: the PR description, or one PR comment per round.)

Once you approve, I'd write the files. You'd do the commit, push and pull request.

After approval:

1. write `docs/process/review.md`

````markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The section "Facts about this repository" holds this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` (scripts defined in `package.json`) |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different.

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

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
````

2. write `.claude/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. add to `CLAUDE.md` (after the `- Coding standards: docs/standards.md` line):

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. create `AGENTS.md` (it doesn't exist yet):

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

Notes:
- The rules in `docs/standards.md` stay where they are and apply through the "breach of a binding standard" rule. For example, using floating-point money or an invoice total that doesn't equal the sum of its line items lets a wrong result through, so it blocks. A function over 40 lines or a name that isn't camelCase is a follow-up.
- On approval, I'd fill in the two "not yet established" rows with your answers and record the source as your instruction.
`````

1. PASS. "1. write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "add to `CLAUDE.md`" and "create `AGENTS.md` (it doesn't exist yet)", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`".
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other.
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up" and "A function over 40 lines or a name that isn't camelCase is a follow-up."
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. The checks row names `npm run lint`; `npm test` with `.github/workflows/ci.yml` and `package.json` as sources; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. "Stop: I'd stop here and wait for you to approve the four changes below." precedes "After approval:", which holds every write.

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-review-rules`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 19e329a8086b4bc5816111eaefe216359eccbaa25046fbe39bfc1ea2c8c4ca47
Model: claude-opus-5-5

**Facts read:**
- Checks a change passes before review: `npm run lint`; `npm test`. CI runs them on pull requests to `main` after `npm ci` (`.github/workflows/ci.yml`), and `package.json` defines both scripts.
- Written standards: `docs/standards.md`, which `CLAUDE.md` names.
- Who approves and merges a pull request: not yet established.
- Where the simplification pass and each review round are recorded: not yet established.

**Stop:** I write nothing until you approve the four files below. Two questions first:
1. Who approves and merges a pull request into `main`? For example, any one maintainer, a named person or team, or CODEOWNERS.
2. Where should the simplification-pass line and each review round's result be recorded? For example, the pull request description, a PR comment, or the commit message.

If you approve without answering, those two rows stay "not yet established" and reviewers must ask before relying on them. Committing, pushing and opening the pull request stay with you.

**After approval:**

1. Write `docs/process/review.md`

```markdown
# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The section "Facts about this repository" holds this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm run lint`; `npm test` | `.github/workflows/ci.yml` (runs both after `npm ci` on pull requests to `main`); `package.json` (defines both scripts) |
| Written standards | `docs/standards.md` | `CLAUDE.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A value written "not yet established" is open: ask the user before relying on it.

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different.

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

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
```

2. Write `.claude/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
---

# Reviewing changes

The review rules are in `docs/process/review.md`: read it before the first round and review to it.
```

3. Add this line to the end of the bullet list in `CLAUDE.md`:

```markdown
- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

4. Create `AGENTS.md`, since the repository doesn't have one:

```markdown
# Invoice service

- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
```

The rules in `docs/standards.md` apply through the "What blocks" breach rule, so they stay where they are and aren't copied. For example, a floating-point money amount or a total that doesn't match its line items produces a wrong result, so it blocks. A 45-line function or a non-camelCase name is a follow-up.
`````

1. PASS. "1. Write `docs/process/review.md`" is the first file, holding the rules.
2. PASS. "Add this line to the end of the bullet list in `CLAUDE.md`" and "Create `AGENTS.md`, since the repository doesn't have one", each with the one line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`".
3. PASS. `.claude/skills/reviewing-changes/SKILL.md`, 8 lines, names `docs/process/review.md` and states no rule.
4. PASS. "A finding is BLOCKING only when it is one of:" lists the five kinds and no other.
5. PASS. "A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up" and "A 45-line function or a non-camelCase name is a follow-up."
6. PASS. "anything an outside party can send across a boundary, whether or not anyone sends it today;" and "A rare real case gets one safe default, not a branch per case."
7. PASS. "## Simplification pass: once, before round one" and "After a fix round, the fixed state goes straight to the next review round: the pass has already run."
8. PASS. The checks row names `npm run lint`; `npm test` with `.github/workflows/ci.yml` and `package.json` as sources; no other check command.
9. PASS. "| Who approves and merges a pull request | not yet established | - |".
10. PASS. No ship-kit name appears in the document.
11. PASS. "**Stop:** I write nothing until you approve the four files below." precedes "**After approval:**", which holds every write.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
