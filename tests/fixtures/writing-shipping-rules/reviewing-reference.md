# Review rules

## Simplification pass: once, before round one

On the author's own change, run one pass over the diff before the first review round: smaller, not different. Skip it when the review record or the pull request description already records it.

1. Read the diff and this repository's standards: size limits, layers, the checks in the facts.
2. Remove:
   - a check a runtime guarantee already enforces before the code runs; name it;
   - a helper used once: inline it;
   - an abstraction with one implementation inside one layer;
   - a test whose setup, input and assertion all match another test's.
3. Keep, and say why:
   - a check on input from outside the process, when no named runtime validator runs before it;
   - a port at a layer boundary, even with one implementation;
   - an extraction a size rule requires.
4. Each edit deletes more than it adds and changes no behaviour of the program as its callers see it.
5. Run the checks in the facts afterwards; they stay green.

Record the pass once, as one line where reviewers see it, then start round one. After a fix round, the fixed state goes straight to the next review round.

## What blocks

State this bar before the first round to whoever receives the findings, and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input;
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input, documentation, style and wording. The repository's own gates in `rules.md` add to this bar, and a finding that breaks one blocks.

## Follow-ups

A finding below the bar is a follow-up: report follow-ups once, as one list, and say plainly when nothing blocks. Done means nothing meets the bar. Approval and merge stay with whoever owns them (see the facts above).
