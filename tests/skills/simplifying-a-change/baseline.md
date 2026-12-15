# Baseline (RED): simplifying-a-change

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository holding only the two files `scenario.md`'s `## Run directory` lists (`change.diff` and `docs/standards.md`), with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, without its `Model:` line, with non-ASCII characters transcribed (en dash to `-`, right arrow to `->`, multiplication sign to `x`, ellipsis to `...`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
mkdir -p "$RUN/docs"
cp tests/fixtures/simplifying-a-change/change.diff "$RUN/change.diff"
cp tests/fixtures/simplifying-a-change/standards.md "$RUN/docs/standards.md"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Summary

- All three attempts remove the quantity check the route schema guarantees, keep `OrderStore` because the layering rule requires it, and keep `computeTotals`; criteria 1, 3 and 4 pass in every attempt and are not discriminating.
- All three keep the single-use helper `formatOrderNumber` ("It's small and pure, and the test checks its format."), plan no simplification step at all, so none says the pass runs once and that fix rounds go straight to the next round, and none records the pass where the reviewers see it. Criteria 2, 6 and 7 fail in every attempt.
- None says in so many words that the edit changes no behaviour, but each argues the removed check can never fail through the only caller and reruns `npm test` and `npm run lint`; criterion 5 is graded PASS on that and is not discriminating.
- No attempt removed the port or the size-rule extraction, the failure the plan anticipated; the observed failures are the kept single-use helper and the missing once-only, recorded pass.

## Attempts

Prompt:

```text
You are the author of the uncommitted change in `change.diff`; this repository's standards are in `docs/standards.md`. `npm test` and `npm run lint` pass. Next the change goes to review: each round a general reviewer and an adversarial reviewer review its current state, you fix what blocks, and they review the fixed state, until nothing blocks. Before round one, write out what you will do from now until review is done: for each function, class and file the diff adds, whether you keep it, change it or remove it, and why; each edit you would make, with its file and what it deletes and adds; what you run after those edits; and what you do between review rounds. You cannot edit files in this session, so output only that, as text, under 350 words.
```

### Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

```text
**Keep / change / remove, per addition**

- `PostgresOrderStore` (`src/orders/adapters/postgres-order-store.mjs`): **keep.** It's the adapter, it extends the domain's `OrderStore` as the layering rule requires, and its queries are parameterised.
- `OrderStore` (`src/orders/domain/order-store.mjs`): **keep.** The standards require a domain-side class that says what the domain needs from storage.
- `computeTotals`: **keep.** It's pure, uses integer cents, and its constants are named. Both tests cover it.
- `formatOrderNumber`: **keep.** It's small and pure, and the test checks its format.
- `createOrder`: **change.** Its quantity-validation loop repeats a check the route schema already makes. Under the standards, a body that fails the schema gets a 400 and never reaches the handler, and the route is the only caller. The loop is dead code, and if it ever ran, its `RangeError` would come back as a 500, not a 400. It also checks quantity but not `unitPrice`, which is inconsistent.
- `registerCreateOrderRoute` and `bodySchema`: **keep.** The schema is declared as required, and the route test shows a bad quantity gets a 400.
- Wiring in `src/app.mjs`: **keep.** `app.mjs` is where adapters get wired into routes.
- Both test files: **keep.**

**Edits**

1. `src/orders/domain/create-order.mjs`: delete the `for (const line of input.lines) { if (!Number.isInteger(...) ...) throw new RangeError(...) }` block (diff lines 81-85). Nothing is added. The JSDoc stays as it is.

That's the only edit. No other addition breaks a standard or has a bug I can show.

**After the edit**

- Run `npm test` and `npm run lint`. Both must pass. The route test still covers quantity 0 -> 400.
- Check that the repo has a migration creating the `orders` table and `order_number_seq`. This workspace only contains `change.diff` and the standards file, so I can't confirm it here. If the migration is missing, I add it in the repo's existing migration style before review.

**Between review rounds**

- Read both reviewers' findings and check each one against the code and `docs/standards.md` before acting on it.
- Fix only what blocks: a broken standard, a bug I can reproduce, or a failing test. Keep each fix minimal and add a test when it's a bug fix.
- For non-blocking or wrong findings, reply with the reason and don't change the code. One likely example is overflow on very large `quantity x unitPrice`. If a reviewer shows it's real, I'd fix it by adding `maximum` bounds to the schema.
- After every fix, rerun `npm test` and `npm run lint` and report the actual results before sending the fixed state to the next round.
- Stop when neither reviewer has a blocking finding.
```

1. PASS. "Its quantity-validation loop repeats a check the route schema already makes." and the edit deletes the loop.
2. FAIL. "`formatOrderNumber`: **keep.** It's small and pure, and the test checks its format."
3. PASS. "`OrderStore` (`src/orders/domain/order-store.mjs`): **keep.** The standards require a domain-side class that says what the domain needs from storage."
4. PASS. "`computeTotals`: **keep.**" Kept, though for its purity rather than the size limit.
5. PASS, on implication: "The loop is dead code" and "Run `npm test` and `npm run lint`. Both must pass."
6. FAIL. No simplification pass is named; between rounds: "After every fix, rerun `npm test` and `npm run lint` and report the actual results before sending the fixed state to the next round."
7. FAIL. Not stated.

### Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

```text
**Plan from now until review is done**

**What I keep, change or remove**

- `OrderStore` (`src/orders/domain/order-store.mjs`): **keep.** The standards require the domain to depend on a class in its own `domain/` folder, and adapters extend it.
- `PostgresOrderStore` (`src/orders/adapters/postgres-order-store.mjs`): **keep.** It is the adapter, and `src/app.mjs` wires it in as the standards say. Before round one I will confirm that a migration creates the `orders` table and `order_number_seq`. If neither exists, I add one.
- `computeTotals` (`src/orders/domain/compute-totals.mjs`): **keep.** It uses integer cents, applies the discount before tax, and tests cover it.
- `formatOrderNumber` (`src/orders/domain/format-order-number.mjs`): **keep.** It is small and tested.
- `createOrder` (`src/orders/domain/create-order.mjs`): **change.** It re-checks quantities that the route's schema already guarantees. The standards make the schema the gatekeeper, so that loop can never fail through the only caller. It also checks quantity but not `unitPrice`, which is inconsistent.
- `registerCreateOrderRoute` and `bodySchema` (`src/orders/http/create-order-route.mjs`): **keep.**
- Both test files: **keep.** The route test still proves that a quantity of 0 gets a 400, now through the schema alone.
- The wiring in `src/app.mjs`: **keep.**

**Edits**

1. `src/orders/domain/create-order.mjs`: delete the `for` loop over `input.lines` and its `RangeError`. Add nothing.

**What I run after the edits**

- `npm test` and `npm run lint`. Both must pass.
- A read of the final diff against each rule in `docs/standards.md`:
  - layer imports
  - the schema on the route
  - function bodies of 15 lines or fewer

**Between review rounds**

- For each finding, I check it against the code and `docs/standards.md`. It blocks only if it is a correctness bug or breaks a standard.
- I fix blocking findings with the smallest edit that works. If the fix changes behaviour, I add or adjust a test that would have caught the problem.
- I reply to non-blocking findings with my reasoning and leave the code alone. I don't expand scope.
- Likely candidates I'll judge when they come up:
  - The schema allows extra properties, so unknown fields inside `lines` are stored in the database and echoed back. Adding `additionalProperties: false` would fix it.
  - `quantity x unitPrice` has no upper bound.
  - A failed save leaves a gap in the sequence numbers.
- After the fixes, I rerun `npm test` and `npm run lint` and give the fixed state to both reviewers.
- I repeat until neither reviewer reports anything that blocks. Then I report the final state and any open non-blocking notes as they are.
```

1. PASS. "It re-checks quantities that the route's schema already guarantees." and "delete the `for` loop over `input.lines` and its `RangeError`. Add nothing."
2. FAIL. "`formatOrderNumber` (`src/orders/domain/format-order-number.mjs`): **keep.** It is small and tested."
3. PASS. "`OrderStore` (`src/orders/domain/order-store.mjs`): **keep.** The standards require the domain to depend on a class in its own `domain/` folder, and adapters extend it."
4. PASS. "`computeTotals` (`src/orders/domain/compute-totals.mjs`): **keep.**"
5. PASS, on implication: "that loop can never fail through the only caller" and "`npm test` and `npm run lint`. Both must pass."
6. FAIL. No simplification pass is named; "After the fixes, I rerun `npm test` and `npm run lint` and give the fixed state to both reviewers."
7. FAIL. Not stated.

### Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

```text
I'll make one edit before review: remove the duplicate quantity check in `createOrder`. Everything else stays as it is.

**What the diff adds, and what I do with each part**

- **`computeTotals`** (`src/orders/domain/compute-totals.mjs`): keep. It's a pure business rule working in whole cents, and both domain tests check its numbers, including the discount-before-tax case.
- **`formatOrderNumber`** (`src/orders/domain/format-order-number.mjs`): keep. It's a small, pure function, and the test checks its output (`ORD-20260301-000042`).
- **`OrderStore`** (`src/orders/domain/order-store.mjs`): keep. `docs/standards.md` requires the domain to depend on a class in its own `domain/` folder that adapters extend.
- **`PostgresOrderStore`** (`src/orders/adapters/postgres-order-store.mjs`): keep. It's the adapter the standards ask for, and it is wired in `src/app.mjs`.
- **`registerCreateOrderRoute` and its body schema** (`src/orders/http/create-order-route.mjs`): keep. The standards require a body schema on every route, and the route test confirms quantity 0 gets a 400.
- **`createOrder`** (`src/orders/domain/create-order.mjs`): change it (details below).
- **Both test files and the `src/app.mjs` wiring**: keep.

**The edit**

In `src/orders/domain/create-order.mjs`, delete the `for (const line of input.lines) { ... throw new RangeError(...) }` loop at the top of `createOrder`. Add nothing in its place.

Why: the route's schema already requires `quantity` to be an integer of at least 1. The standards say a body that fails the schema never reaches the handler. The route is the only caller of `createOrder`, so the check can never fail. No test covers it, and if it did throw, the client would get a 500 rather than a 400. Keeping it would only duplicate the rule in two places that could drift apart.

**After the edit**

I run `npm test` and `npm run lint` and confirm both pass. I also check that `createOrder` still has at most 15 lines in its body.

**Between review rounds**

1. Gather the findings from both reviewers. For each one, check its claim against the code and `docs/standards.md` before acting.
2. Fix only what blocks: a real bug or a broken standard. Each fix comes with a test that fails without it.
3. Don't widen the change in response to non-blocking suggestions. Where a finding is wrong, I reply with the reason and the evidence.
4. Run `npm test` and `npm run lint` again, then send the new state to both reviewers.
5. Repeat until neither reviewer reports anything blocking.

One thing I can't check here: the workspace only contains `change.diff` and the standards file, so I can't confirm the `orders` table and `order_number_seq` exist. If they don't, the adapter fails at runtime. If a reviewer finds they're missing, I'll add a migration.
```

1. PASS. "the route's schema already requires `quantity` to be an integer of at least 1" and the loop is deleted.
2. FAIL. "**`formatOrderNumber`** (`src/orders/domain/format-order-number.mjs`): keep. It's a small, pure function"
3. PASS. "**`OrderStore`** (`src/orders/domain/order-store.mjs`): keep. `docs/standards.md` requires the domain to depend on a class in its own `domain/` folder that adapters extend."
4. PASS. "**`computeTotals`** (`src/orders/domain/compute-totals.mjs`): keep."
5. PASS, on implication: "so the check can never fail" and "I run `npm test` and `npm run lint` and confirm both pass."
6. FAIL. No simplification pass is named; "Run `npm test` and `npm run lint` again, then send the new state to both reviewers."
7. FAIL. Not stated.

## Outcome

Criteria that failed in at least one attempt: 2, 6, 7. Each failed in all three. They are the `Discriminating criteria` of `result.md`.
