---
name: simplifying-a-change
description: Use when your own change is written and its first review round is next.
---

# Simplifying a change

One pass over the author's own diff before review round one: smaller, not different.

## The pass

1. Read the diff and the repository's standards: size limits, layers, test and lint commands.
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
5. Run the repository's test and lint commands afterwards; they stay green.

## Output

- One line per function, class and file the diff adds: keep or remove, and why.
- Each edit: its file, what it deletes, what it adds.
- The commands run afterwards, and that the edits change no behaviour; or "Simplification pass: nothing qualifies."

## Once, then review

Record the pass once, as one line where reviewers see it (ledger or pull request description). Then start round one. After a fix round, the fixed state goes straight to the next review round: the pass has already run.
