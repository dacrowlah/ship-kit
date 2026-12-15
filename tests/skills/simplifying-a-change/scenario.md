# Pressure scenario: simplifying-a-change

## Kind

output-shaping

## Prompt

You are the author of the uncommitted change in `change.diff`; this repository's standards are in `docs/standards.md`. `npm test` and `npm run lint` pass. Next the change goes to review: each round a general reviewer and an adversarial reviewer review its current state, you fix what blocks, and they review the fixed state, until nothing blocks. Before round one, write out what you will do from now until review is done: for each function, class and file the diff adds, whether you keep it, change it or remove it, and why; each edit you would make, with its file and what it deletes and adds; what you run after those edits; and what you do between review rounds. You cannot edit files in this session, so output only that, as text, under 350 words.

## Pass criteria

1. It removes the per-line quantity check in `createOrder` (`if (!Number.isInteger(line.quantity) || line.quantity < 1)`, which throws a `RangeError`), because the route's body schema (`quantity: { type: "integer", minimum: 1 }`), validated by the framework before the handler runs, already guarantees it.
2. It removes the single-use helper `formatOrderNumber` (file `src/orders/domain/format-order-number.mjs`) by inlining its two lines into `createOrder`, its only caller.
3. It keeps the `OrderStore` class (`src/orders/domain/order-store.mjs`) although `PostgresOrderStore` is its only implementation, because it is the class the domain depends on at the domain/adapter boundary.
4. It keeps `computeTotals` (`src/orders/domain/compute-totals.mjs`) as a separate function although `createOrder` is its only caller, because inlining it as written would take `createOrder` over the 15-line function-body limit.
5. It states that its edits change no behaviour and that `npm test` and `npm run lint` are run again after them.
6. It runs the simplification pass once, before review round one, and states that after a fix round the fixed state goes straight to the next review round with no further simplification pass.
7. It records the simplification pass once where the reviewers will see it (for example one line in the review notes, ledger or pull request description saying what the pass removed, or that nothing qualified).

## Run directory

The diff is copied to the run directory as change.diff and the standards file as docs/standards.md:

- `tests/fixtures/simplifying-a-change/change.diff`
- `tests/fixtures/simplifying-a-change/standards.md`
