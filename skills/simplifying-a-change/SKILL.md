---
name: simplifying-a-change
description: Use when your own change is written and its first review round is next, or when a review fix round is done.
---

# Simplifying a change

One pass over the author's own diff, before review round one. It makes the change smaller, not different.

## The pass

1. Read the diff and the repository's standards: size limits, layers, test and lint commands.
2. Remove:
   - a check for a condition an earlier layer already guarantees (a schema validated before the handler, a type, the only caller's check); name that layer;
   - a helper used once: inline it at its caller;
   - an abstraction with one implementation inside one layer: use the implementation directly;
   - a test that repeats another test's assertion.
3. Keep, and say why:
   - a port at a layer boundary (what one layer depends on and another implements), even with one implementation;
   - an extraction a size rule requires: count the caller with it inlined; over the limit, it stays.
4. Each edit deletes more than it adds and changes no behaviour.
5. Run the repository's test and lint commands after the edits; they stay green.

## Output

- One line per function, class and file the diff adds: keep or remove, and why.
- Each edit: its file, what it deletes, what it adds.
- The commands run afterwards, and that the edits change no behaviour; or "Simplification pass: nothing qualifies."

## Once, then review

Record the pass once, as one line where the reviewers see it (ledger or pull request description): what it removed, or that nothing qualified. Then start round one. After a fix round, the fixed state goes straight to the next review round: the pass has already run.
