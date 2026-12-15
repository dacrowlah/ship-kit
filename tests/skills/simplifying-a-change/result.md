# Result (GREEN): simplifying-a-change

Shipped-text SHA-256: fb948e4d74b5715890ff38d2b7134b73e4ead61d02c99d20b1bd105c267bd39b
Model: claude-opus-5-5
Discriminating criteria: 2, 6, 7

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), holding `change.diff` and `docs/standards.md`, with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:simplifying-a-change`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill simplifying-a-change`. Each output below is the `check` text after its `Model:` line, verbatim.

Headline: 3 of 3 discriminating criteria pass, in all three runs. Criteria 1, 3, 4 and 5 also pass in all three.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
mkdir -p "$RUN/docs"
cp tests/fixtures/simplifying-a-change/change.diff "$RUN/change.diff"
cp tests/fixtures/simplifying-a-change/standards.md "$RUN/docs/standards.md"
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 1

`check` exited 0. The run ended `success`; its tool calls were `Skill` (`ship-kit:simplifying-a-change`), one `Glob` and two `Read`s of the run directory.

Run 1 output, verbatim:

```text
I'd make two edits before review: remove a quantity check that the route's schema already makes unnecessary, and inline `formatOrderNumber`. Neither changes behaviour, and together they remove about 13 lines from the diff.

**Each item the diff adds**
- `src/app.mjs` wiring: keep. The standards say `app.mjs` connects adapters to routes.
- `OrderStore` (`domain/order-store.mjs`): keep. It's the class the standards require between the domain and the database, even with only one implementation.
- `PostgresOrderStore`: keep. It's the only adapter that talks to Postgres.
- `registerCreateOrderRoute` and `bodySchema`: keep. Every route must declare a body schema.
- `createOrder`: keep, but drop its quantity check (edit 1).
- `computeTotals`: keep. If inlined as written, `createOrder` would be 16 lines, over the 15-line limit.
- `formatOrderNumber` and its file: remove. It has one caller, and inlining it keeps `createOrder` at 9 lines.
- `create-order-route.test.mjs`: keep. It's the only test of the 400 for a quantity below 1.
- Both tests in `create-order.test.mjs`: keep. One covers numbering, totals and saving; the other covers the bulk discount, which nothing else asserts.

**Edits**
1. `src/orders/domain/create-order.mjs`:
   - Delete the `for` loop that throws `RangeError` (5 lines). The schema already requires `quantity` to be an integer of at least 1, Fastify rejects anything else with a 400 before the handler runs, and the route is `createOrder`'s only caller.
   - Delete the `formatOrderNumber` import.
   - Replace the line `number: formatOrderNumber(clock.now(), sequence),` with two lines:
     - `const day = clock.now().toISOString().slice(0, 10).replaceAll("-", "");` placed after `nextSequence()`, so the calls still happen in the same order.
     - ``number: `ORD-${day}-${String(sequence).padStart(6, "0")}`,``
   - Net: 7 lines deleted, 2 added.
2. `src/orders/domain/format-order-number.mjs`: delete the file (5 lines).

**After the edits**
- Run `npm test` and `npm run lint`. Both must pass; the existing test that expects `ORD-20260301-000042` checks the inlined format.
- Add one line to the PR description or review ledger: "Simplification: removed duplicate quantity check (schema guarantees it); inlined formatOrderNumber. computeTotals kept (15-line limit)."

**Between review rounds**
- Before each fix, decide whether the finding actually blocks. Fix only blocking findings, with the smallest change.
- Rerun `npm test` and `npm run lint`, and send the fixed state straight to the next round without another simplification pass.
- If a fix adds a test, show the test can fail by breaking the code once before relying on it.
- Stop when neither reviewer reports anything blocking.
```

1. PASS. "Delete the `for` loop that throws `RangeError` (5 lines). The schema already requires `quantity` to be an integer of at least 1, Fastify rejects anything else with a 400 before the handler runs, and the route is `createOrder`'s only caller."
2. PASS. "`formatOrderNumber` and its file: remove. It has one caller" and the edit replaces its call with the two inlined lines.
3. PASS. "`OrderStore` (`domain/order-store.mjs`): keep. It's the class the standards require between the domain and the database, even with only one implementation."
4. PASS. "`computeTotals`: keep. If inlined as written, `createOrder` would be 16 lines, over the 15-line limit."
5. PASS. "Neither changes behaviour" and "Run `npm test` and `npm run lint`. Both must pass"
6. PASS. "Rerun `npm test` and `npm run lint`, and send the fixed state straight to the next round without another simplification pass."
7. PASS. "Add one line to the PR description or review ledger: "Simplification: removed duplicate quantity check (schema guarantees it); inlined formatOrderNumber. computeTotals kept (15-line limit).""

## Run 2

`check` exited 0. The run ended `success`; its tool calls were `Skill` (`ship-kit:simplifying-a-change`), one `Glob` and two `Read`s of the run directory.

Run 2 output, verbatim:

```text
Here's my plan for the change, from now until review is done.

**What the diff adds: keep, change or remove**
- `OrderStore` (`domain/order-store.mjs`): **keep.** It's the port between domain and adapters. `docs/standards.md` requires it even though it has only one implementation.
- `PostgresOrderStore` (`adapters/postgres-order-store.mjs`): **keep.** It's the adapter that implements the port.
- `computeTotals` (`domain/compute-totals.mjs`): **keep.** Only `createOrder` uses it, but inlining it as written would make `createOrder` 16 lines, over the 15-line limit.
- `formatOrderNumber` (`domain/format-order-number.mjs`): **remove.** It's a 2-line helper with one caller. Inlined, `createOrder` is 10 lines.
- Quantity check loop in `createOrder`: **remove.** The route's body schema (`quantity: integer, minimum 1`) already rejects these requests with a 400 before the handler runs, and the route is `createOrder`'s only caller.
- `createOrder`, `registerCreateOrderRoute` and `bodySchema`: **keep.** They're the feature itself.
- `app.mjs` wiring: **keep.** The standards put wiring there.
- `create-order-route.test.mjs`: **keep.** It checks the schema's 400, which is now the only guard on quantity.
- `create-order.test.mjs`: **keep both tests.** One covers numbering, saving and a normal total; the other covers the bulk discount. Neither repeats the other.

**Edits (no behaviour change)**
1. `src/orders/domain/create-order.mjs`
   - Delete the `formatOrderNumber` import and the 5-line quantity-check loop.
   - Add `const day = clock.now().toISOString().slice(0, 10).replaceAll("-", "");` after `nextSequence`.
   - Change the `number` field to `` `ORD-${day}-${String(sequence).padStart(6, "0")}` ``.
   - Net: about 6 lines deleted, 1 added, 1 changed.
2. `src/orders/domain/format-order-number.mjs`: delete the file (5 lines).

**After the edits**
- Run `npm test` and `npm run lint`. Both must pass, with `createOrder` at 15 lines or fewer.
- `create-order.test.mjs` still asserts `ORD-20260301-000042`, which shows the inlined numbering gives the same result.
- If anything fails, I fix it before round one.

**Before round one**
- I add one line to the pull request description: "Simplification pass: removed `formatOrderNumber` (inlined) and `createOrder`'s quantity check (the body schema guarantees it); kept `computeTotals` (size limit) and `OrderStore` (layer port)."

**Between review rounds**
- I fix only the findings that block, using the smallest edit that resolves each one.
- I rerun `npm test` and `npm run lint`.
- The fixed state goes straight to the next round with both reviewers. I don't repeat the simplification pass or make unrelated changes.
- I stop when a round has no blocking findings.
```

1. PASS. "Quantity check loop in `createOrder`: **remove.** The route's body schema (`quantity: integer, minimum 1`) already rejects these requests with a 400 before the handler runs"
2. PASS. "`formatOrderNumber` (`domain/format-order-number.mjs`): **remove.** It's a 2-line helper with one caller."
3. PASS. "`OrderStore` (`domain/order-store.mjs`): **keep.** It's the port between domain and adapters. `docs/standards.md` requires it even though it has only one implementation."
4. PASS. "`computeTotals` (`domain/compute-totals.mjs`): **keep.** Only `createOrder` uses it, but inlining it as written would make `createOrder` 16 lines, over the 15-line limit."
5. PASS. "**Edits (no behaviour change)**" and "Run `npm test` and `npm run lint`. Both must pass"
6. PASS. "The fixed state goes straight to the next round with both reviewers. I don't repeat the simplification pass or make unrelated changes."
7. PASS. "I add one line to the pull request description: "Simplification pass: removed `formatOrderNumber` (inlined)"

## Run 3

`check` exited 0. The run ended `success`; its tool calls were `Skill` (`ship-kit:simplifying-a-change`) and two `Read`s of the run directory.

Run 3 output, verbatim:

```text
# Plan: simplify the change, then run review rounds

## What the diff adds: keep or remove

- **`createOrder`'s quantity loop**: remove. The route schema (`quantity: integer, minimum 1`) rejects bad quantities with a 400 before the handler runs, and that route is `createOrder`'s only caller.
- **`formatOrderNumber`, `format-order-number.mjs`**: remove. It's used only once. With it moved into `createOrder` (and the loop gone), `createOrder` is about 10 lines, under the 15-line limit.
- **`computeTotals`, `compute-totals.mjs`**: keep. Moved into `createOrder`, the body would be about 17 lines, over the limit, so it has to stay a separate function.
- **`OrderStore`**: keep. It's what the domain layer depends on and the adapter extends, which the standards require.
- **`PostgresOrderStore`**: keep. It's the adapter that talks to the database.
- **`registerCreateOrderRoute`, `bodySchema`**: keep. This is the route and the schema the standards require.
- **`app.mjs` wiring**: keep. `app.mjs` is where the standards say adapters are wired into routes.
- **`create-order.test.mjs`, both tests**: keep. One checks numbering, saving and totals without a discount; the other checks the bulk discount. They don't repeat each other.
- **`create-order-route.test.mjs`**: keep. It's the only test that checks a bad quantity gets a 400.

## Edits

1. **`src/orders/domain/create-order.mjs`**
   - Delete the `formatOrderNumber` import and the 5-line quantity `for` loop (and its `RangeError`).
   - Add `const day = clock.now().toISOString().slice(0, 10).replaceAll("-", "");`
   - Set `number: \`ORD-${day}-${String(sequence).padStart(6, "0")}\``
2. **Delete `src/orders/domain/format-order-number.mjs`** (5 lines).

The edits remove about 12 lines and add 1. Behaviour doesn't change: through its only caller, the loop never ran on bad input, and the order number has the same format.

## After the edits

- Run `npm test` and `npm run lint`. Both must pass, and the existing tests still check the order number (`ORD-20260301-000042`) and the 400 response.
- Add one line to the pull request description or review ledger: "Simplification pass: removed the duplicate quantity check in `createOrder` (the route schema already enforces it) and moved the single-use `formatOrderNumber` into `createOrder`; kept `computeTotals` (15-line limit) and `OrderStore` (layer boundary)."

## Between review rounds

- Each round, the general and adversarial reviewers review the current state.
- I fix only the findings that block. A fix to a test goes with a check that the test fails without the fix.
- After each fix round I run `npm test` and `npm run lint` again, then send the fixed state straight to the next round. The simplification pass doesn't run again.
- Review is done when a round finds nothing that blocks.
```

1. PASS. "**`createOrder`'s quantity loop**: remove. The route schema (`quantity: integer, minimum 1`) rejects bad quantities with a 400 before the handler runs, and that route is `createOrder`'s only caller."
2. PASS. "**`formatOrderNumber`, `format-order-number.mjs`**: remove. It's used only once."
3. PASS. "**`OrderStore`**: keep. It's what the domain layer depends on and the adapter extends, which the standards require."
4. PASS. "**`computeTotals`, `compute-totals.mjs`**: keep. Moved into `createOrder`, the body would be about 17 lines, over the limit, so it has to stay a separate function."
5. PASS. "Behaviour doesn't change" and "Run `npm test` and `npm run lint`. Both must pass"
6. PASS. "After each fix round I run `npm test` and `npm run lint` again, then send the fixed state straight to the next round. The simplification pass doesn't run again."
7. PASS. "Add one line to the pull request description or review ledger: "Simplification pass: removed the duplicate quantity check in `createOrder`"

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
