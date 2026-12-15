# Review rules

These are this repository's code-review rules. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review. The sections "Facts about this repository" and "Repository gates" hold this repository's own values; every other section is the rule text.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `<command>`; `<command>` | `<the CI workflow, hook or documented rule that runs or requires each command>` |
| Written standards | `<path>` | `<file that names it>` |
| Who approves and merges a pull request | not yet established | `<CODEOWNERS or CONTRIBUTING, when one names them>` |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Repository gates

Each rule this repository adds to the bar, with the file it came from. A finding that breaks one blocks.

| Gate | Source |
|---|---|
| `<rule, in its own words>` | `<file it came from>` |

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
