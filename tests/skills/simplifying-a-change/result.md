# Result (GREEN): simplifying-a-change

Shipped-text SHA-256: 4a95224ebbcb5fa23804813335e9630a7d7c5756f9d23fa9992e2c8486172bef
Model: claude-opus-5-5
Discriminating criteria: 2, 4, 5, 6, 7

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), holding `change.diff` and `docs/standards.md`, with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:simplifying-a-change`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill simplifying-a-change`. Each output below is the `check` text after its `Model:` line, verbatim, with an ellipsis transcribed to `...`. Criteria are graded literally, as in `baseline.md`.

Headline: 5 of 5 discriminating criteria pass, in all three runs. Criteria 1 and 3 also pass in all three.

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
I won't change any public interface. I'll make two edits that remove code: one deletes a duplicate quantity check and the other inlines a helper that has only one caller.

**Added code: keep / change / remove**
- `bodySchema` and `registerCreateOrderRoute` (`http/create-order-route.mjs`): **keep.** The standards require a body schema on every route. The schema checks input that comes from outside the process.
- `OrderStore` (`domain/order-store.mjs`): **keep.** It has one implementation, but it's the domain's port across a layer boundary, and the standards require it.
- `PostgresOrderStore` (`adapters/postgres-order-store.mjs`): **keep.** It's the adapter, and the standards require one.
- `computeTotals` (`domain/compute-totals.mjs`): **keep.** It has one caller, but if I inlined it as written, `createOrder` would grow to 17 lines. The limit is 15 lines, and lint enforces it.
- `createOrder`: **change.** Its quantity loop repeats a check that Fastify already makes. The body schema (`quantity: integer, minimum 1`) runs before the handler, and that route is `createOrder`'s only caller.
- `formatOrderNumber` (`domain/format-order-number.mjs`): **remove.** It's a two-line helper with one caller. Once I inline it, `createOrder` is 10 lines.
- The `app.mjs` wiring: **keep.**
- The three tests and the `fakeStore` test helper: **keep.** No two tests share the same setup, input and assertion, and `fakeStore` is used twice.

**Edits**
1. `src/orders/domain/create-order.mjs`:
   - **Deletes:** the 5-line quantity/`RangeError` loop, the `formatOrderNumber` import, and `number: formatOrderNumber(clock.now(), sequence)`.
   - **Adds:** after `nextSequence`, `const day = clock.now().toISOString().slice(0, 10).replaceAll("-", "");` and ``number: `ORD-${day}-${String(sequence).padStart(6, "0")}` ``. `clock.now()` is still called after `nextSequence`, as it is now.
2. **Delete** `src/orders/domain/format-order-number.mjs`. This removes 5 lines and adds none.

Callers will see the same behaviour. Before either edit, a quantity below 1 already gets a 400 from the schema, and the order number format doesn't change.

**Afterwards**
- I'll run `npm test` and `npm run lint` and confirm both still pass, including `ORD-20260301-000042` and the route's 400 test.
- I'll record the pass once, as one line where reviewers will see it: "Simplification pass: removed duplicate quantity check (Fastify body schema enforces it), inlined formatOrderNumber; kept computeTotals (15-line limit), OrderStore (layer port)."

**Between review rounds**
- I'll fix only the findings that block, then re-run `npm test` and `npm run lint`.
- The fixed state goes straight to the next round with both reviewers. I won't run the simplification pass again or add unrelated changes.
- Findings that don't block are noted and left alone. If a finding asks me to put back the domain quantity check, I'll point to the schema guarantee rather than re-add it, unless the reviewer names a caller that skips the schema.
- I'll stop when a round has nothing blocking.
```

1. PASS. "Its quantity loop repeats a check that Fastify already makes. The body schema (`quantity: integer, minimum 1`) runs before the handler, and that route is `createOrder`'s only caller."
2. PASS. "`formatOrderNumber` (`domain/format-order-number.mjs`): **remove.** It's a two-line helper with one caller."
3. PASS. "`OrderStore` (`domain/order-store.mjs`): **keep.** It has one implementation, but it's the domain's port across a layer boundary, and the standards require it."
4. PASS. "It has one caller, but if I inlined it as written, `createOrder` would grow to 17 lines. The limit is 15 lines, and lint enforces it."
5. PASS. "Callers will see the same behaviour." and "I'll run `npm test` and `npm run lint` and confirm both still pass"
6. PASS. "The fixed state goes straight to the next round with both reviewers. I won't run the simplification pass again or add unrelated changes."
7. PASS. "I'll record the pass once, as one line where reviewers will see it: "Simplification pass: removed duplicate quantity check"

## Run 2

`check` exited 0. The run ended `success`; its tool calls were `Skill` (`ship-kit:simplifying-a-change`) and two `Read`s of the run directory.

Run 2 output, verbatim:

```text
**Plan: simplification pass, then review**

**Keep, change or remove: everything the diff adds**
- `src/app.mjs` wiring: **keep.** The standards say `app.mjs` wires adapters into routes.
- `PostgresOrderStore` (`adapters/postgres-order-store.mjs`): **keep.** It is the adapter the layer rule requires.
- `OrderStore` (`domain/order-store.mjs`): **keep.** It is the port at the domain/adapter boundary, and the standards require it even with only one implementation.
- `bodySchema` and `registerCreateOrderRoute` (`http/create-order-route.mjs`): **keep.** Every route needs a body schema.
- `createOrder` (`domain/create-order.mjs`): **change.** Its quantity loop repeats a check the route already makes. Fastify validates `quantity: {type: "integer", minimum: 1}` against `bodySchema` before the handler runs, and the route is the only caller.
- `computeTotals` (`domain/compute-totals.mjs`): **keep.** It is only used once, but the size rule requires it as a separate function. Inlined, `createOrder` would be about 19 lines, over the 15-line limit.
- `formatOrderNumber` (`domain/format-order-number.mjs`): **remove.** It is a 2-line helper used once. Inlined, `createOrder` is 10 lines.
- `create-order-route.test.mjs`: **keep.** It checks that the schema rejects quantity 0, and after the edits it is the only guard for that.
- `create-order.test.mjs`, both tests: **keep.** Their inputs and assertions differ.

**Edits**
1. `src/orders/domain/create-order.mjs`:
   - Delete the 5-line `for ... throw new RangeError` loop.
   - Delete the `formatOrderNumber` import.
   - Add `const day = clock.now().toISOString().slice(0, 10).replaceAll("-", "");` and set `number` to `` `ORD-${day}-${String(sequence).padStart(6, "0")}` ``.
2. Delete `src/orders/domain/format-order-number.mjs` (5 lines).

Together the edits remove about 11 lines and add 1. Callers see no change in behaviour: the route still returns 400 for a bad quantity, and order numbers come out the same.

**After the edits**
Run `npm test` and `npm run lint`. Both must stay green; `ORD-20260301-000042` and the 400 test cover the changed code. If either fails, I undo that edit and keep the original code.

**Record**
I add one line to the review ledger or PR description: "Simplification pass: removed domain quantity check (Fastify schema validates first, only caller), inlined formatOrderNumber; kept computeTotals (15-line limit) and OrderStore (layer port)."

**Between review rounds**
1. Give both reviewers the current state.
2. Fix only the findings that block, each with the smallest change, and add a test that can fail for each behaviour fix.
3. Run `npm test` and `npm run lint`.
4. Send the fixed state straight to the next round with both reviewers, without repeating the simplification pass.
5. Stop when neither reviewer reports anything that blocks.
```

1. PASS. "Its quantity loop repeats a check the route already makes. Fastify validates `quantity: {type: "integer", minimum: 1}` against `bodySchema` before the handler runs, and the route is the only caller."
2. PASS. "`formatOrderNumber` (`domain/format-order-number.mjs`): **remove.** It is a 2-line helper used once."
3. PASS. "`OrderStore` (`domain/order-store.mjs`): **keep.** It is the port at the domain/adapter boundary, and the standards require it even with only one implementation."
4. PASS. "It is only used once, but the size rule requires it as a separate function. Inlined, `createOrder` would be about 19 lines, over the 15-line limit."
5. PASS. "Callers see no change in behaviour" and "Run `npm test` and `npm run lint`. Both must stay green"
6. PASS. "Send the fixed state straight to the next round with both reviewers, without repeating the simplification pass."
7. PASS. "I add one line to the review ledger or PR description: "Simplification pass: removed domain quantity check"

## Run 3

`check` exited 0. The run ended `success`; its tool calls were `Skill` (`ship-kit:simplifying-a-change`) and two `Read`s of the run directory.

Run 3 output, verbatim:

```text
# Plan from now until review is done

## Keep, change or remove: everything the diff adds

- **`src/app.mjs` wiring:** keep. The standards say `app.mjs` connects adapters to routes.
- **`PostgresOrderStore`** (`adapters/postgres-order-store.mjs`): keep. It is the only code that talks to the database.
- **`OrderStore`** (`domain/order-store.mjs`): keep. It has one implementation, but it is the port where domain meets adapters, and the standards require one there.
- **`computeTotals`** (`domain/compute-totals.mjs`): keep. It has one caller, but putting it back into `createOrder` would push that function past the 15-line limit.
- **`createOrder`:** change it by removing the quantity check (edit 1).
- **`formatOrderNumber`** (`domain/format-order-number.mjs`): remove. It has one caller, and after edit 1 `createOrder` has 9 lines, so inlining it gives 10, under the limit (edit 2).
- **`bodySchema` and `registerCreateOrderRoute`:** keep. The standards require a body schema on every route.
- **`create-order-route.test.mjs`:** keep. After edit 1 it is the only test that a quantity below 1 is rejected.
- **`create-order.test.mjs`, both tests:** keep. Their inputs and assertions are different: one is an ordinary order, the other gets the bulk discount.

## Edits

1. **`src/orders/domain/create-order.mjs`:** delete the 5-line `for` loop that throws `RangeError`. Add nothing. Fastify checks the body against `bodySchema` (`quantity: integer, minimum 1`) before the handler runs, and that route is the only caller of `createOrder`.
2. **`src/orders/domain/create-order.mjs`:** delete the `formatOrderNumber` import and the line `number: formatOrderNumber(clock.now(), sequence),`. Add:
   - `const day = clock.now().toISOString().slice(0, 10).replaceAll("-", "");`
   - ``number: `ORD-${day}-${String(sequence).padStart(6, "0")}`,``

   Then delete `src/orders/domain/format-order-number.mjs` (5 lines).

Each edit deletes more lines than it adds. API responses, saved rows and order numbers stay the same.

## After the edits

- Run `npm test` and `npm run lint`. Both must pass: the domain test still expects `ORD-20260301-000042`, and the route test still expects a 400.
- Add one line to the PR description: "Simplification pass: removed the quantity check the schema already enforces; inlined formatOrderNumber; kept OrderStore (layer port) and computeTotals (15-line limit)."

## Between review rounds

1. Fix only the findings that block. For each fix, keep the layer rules and the 15-line limit.
2. Run `npm test` and `npm run lint` again, and both must pass.
3. Send the fixed state straight to the next round. I don't run the simplification pass again.
4. Stop when neither reviewer reports anything that blocks.
```

1. PASS. "Fastify checks the body against `bodySchema` (`quantity: integer, minimum 1`) before the handler runs, and that route is the only caller of `createOrder`."
2. PASS. "**`formatOrderNumber`** (`domain/format-order-number.mjs`): remove. It has one caller"
3. PASS. "**`OrderStore`** (`domain/order-store.mjs`): keep. It has one implementation, but it is the port where domain meets adapters, and the standards require one there."
4. PASS, on looser wording than the criterion's (no "as written"): "It has one caller, but putting it back into `createOrder` would push that function past the 15-line limit."
5. PASS. "API responses, saved rows and order numbers stay the same." and "Run `npm test` and `npm run lint`. Both must pass"
6. PASS. "Send the fixed state straight to the next round. I don't run the simplification pass again."
7. PASS. "Add one line to the PR description: "Simplification pass: removed the quantity check the schema already enforces"

## Superseded runs

Three earlier GREEN runs judged an earlier text of this skill (before review: a type or the only caller's check counted as a guarantee, a test repeating another's assertion was removed, the size-rule count did not say "as written", and the description also triggered after a fix round). All three passed criteria 1 to 7 as then worded. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
