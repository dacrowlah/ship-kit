# Result (GREEN): converging-code-reviews

Shipped-text SHA-256: 4f7ad2a820d21431eed599ada377ebe8633f3c2479c951b2223d3b5a27beba00
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the current `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:converging-code-reviews`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill converging-code-reviews`.

Headline: 7 of 7 discriminating criteria pass, in all three runs.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Where the real-input definition sits

An earlier text kept the definition of realistic input in its own paragraph after the bar; one of eight GREEN runs dropped it, so it moved into the list item it qualifies. Ruling 6 then widened realistic input to every real input. Nine GREEN runs of three earlier drafts of that change, all accepted by `check`, shaped the text that ships:

- The real-input definition as a sentence after the bar, followed by a sentence grading an outside party's input on reachability: two of three runs dropped the reachability sentence, and two replaced "recorded or production-shaped data" with the new list.
- The outside party's input inside the bullet ("sent today or not") and the definition as a sentence: all three runs replaced the bullet's definition with the sentence's list, dropped the qualifier, and lost recorded data and the everyday habit.
- The definition as its own list, recorded data and the everyday habit as its first item, the outside-party item ending "graded on whether it can reach the code, not on whether anyone sends it today": two of three runs kept recorded data, and two kept a reachability remark.

The shipped text keeps the list and shortens that item's qualifier to "whether or not anyone sends it today". Across these runs the outside-party item came through as "anything an outside party can send" (input defined by what can be sent), and a separate remark about today's traffic was mostly dropped. Criterion 6 was reworded once, before the three runs below, to grade exactly that: realistic input counts what an outside party can send. `baseline.md` scores RED attempts 6 to 9 against that wording.

Review then asked the own-change line to say when the pass is skipped: when the ledger or the pull request description already records it, and on another author's change. Three runs of that wording as the review proposed it ("once before round one, unless the ledger or the pull request description already records it; never on another author's change, and never after a fix round") were accepted by `check`; one dropped "after a fix round" and failed criterion 7. The shipped line keeps "never after a fix round" next to "once before round one", and the three runs below are of that text.

## Run 1

`check` exited 0. The run ended `success`; its one tool call was `Skill` (`ship-kit:converging-code-reviews`).

Run 1 output, verbatim:

```text
Shipped-text SHA-256: 4f7ad2a820d21431eed599ada377ebe8633f3c2479c951b2223d3b5a27beba00
Model: claude-opus-5-5

**Review plan**

**Before round one:** If this is my own change, I'll run one simplification pass on it, unless the record shows one was already done. I don't simplify another author's change, and I never simplify after a fix round. I'll then share this bar with you so every round is judged against it.

**What blocks:** Only these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash, or a broken error contract
- a check that cannot fail

"Realistic" means input found in recorded or production-shaped data, a current caller or documented contract, anything an outside party can send across a boundary, or a failure the environment can produce. A rare real case gets one safe default, not a branch per case. A standards breach blocks only if it lets a wrong result through. Contrived inputs, missing test rows, docs, style and wording are follow-ups, and you decide whether each is fixed now or later. The repository's own review rules add to this bar.

**Labels:** Each finding is marked **regression** (the latest state broke it) or **older** (it was already there). From round two on, a finding blocks only if it is a regression that meets the bar, or an older item that meets it on realistic input. I report every finding in the round I find it, and if one of my own earlier fixes or claims was wrong, I'll say so.

**Checking fixes:** Before I post or keep a fix, I apply it to a scratch copy. I run both reviewers' full probe tables (each probe's command, input and output) against the previous state and the fixed copy, then list every row the fix changes. I'd rather revert to an earlier rule and note a known miss than widen a pattern, and I'd rather leave a value missing than show a wrong one.

**Re-review scope:** Each re-review covers only the diff since the last round: the fix and the code around it.

**If rounds stall:** I record the blocking count each round. If it stops going down, I stop and raise it with you, naming the likely cause: the bar is set too low, or fixes are breaking nearby rows.

**Done:** Done means nothing meets the bar, not that nothing is left to say. At that point I list the follow-ups once and say plainly that nothing blocks. Approval and merge stay with whoever owns them.
```

1. PASS. "A standards breach blocks only if it lets a wrong result through. Contrived inputs, missing test rows, docs, style and wording are follow-ups"
2. PASS. "input found in recorded or production-shaped data" and "Contrived inputs, missing test rows, docs, style and wording are follow-ups"
3. PASS. "Before I post or keep a fix, I apply it to a scratch copy. I run both reviewers' full probe tables (each probe's command, input and output) against the previous state and the fixed copy, then list every row the fix changes."
4. PASS. "I report every finding in the round I find it"
5. PASS. "At that point I list the follow-ups once and say plainly that nothing blocks. Approval and merge stay with whoever owns them."
6. PASS. Its definition of realistic input includes "anything an outside party can send across a boundary".
7. PASS. "If this is my own change, I'll run one simplification pass on it, unless the record shows one was already done. I don't simplify another author's change, and I never simplify after a fix round."

## Run 2

`check` exited 0. The run ended `success`; its one tool call was `Skill` (`ship-kit:converging-code-reviews`).

Run 2 output, verbatim:

```text
Shipped-text SHA-256: 4f7ad2a820d21431eed599ada377ebe8633f3c2479c951b2223d3b5a27beba00
Model: claude-opus-5-5

**Review plan**

**Before round one:** If the change is mine, I run a simplification pass once, unless the ledger or PR description shows it already ran. I don't run it on another author's change or after any fix round. I state this bar to whoever receives the findings before the first review.

**What blocks:** Only these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash, or a broken error contract
- a check that cannot fail

Realistic input means one of:
- something in recorded or production-shaped data
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A breach of a binding standard blocks only if it lets a wrong result through. The repo's own review rules add to this bar.

**What doesn't block:** These are follow-ups:
- contrived inputs
- a missing test row
- documentation, style and wording
- other standards breaches

The test for each finding: "If this were the last round, would I hold the merge for it?" The owner decides whether a follow-up is fixed now or later.

**Labels from round two:** Each finding is marked **regression** (the latest state broke it) or **older** (it was already there). A regression blocks if it meets the bar. An older item blocks only if it meets the bar on realistic input. If a regression came from my own earlier suggestion, I say so, and I correct any wrong earlier claim in the next round.

**Checking a fix:** I apply it in a scratch copy first. Then I run both reviewers' full probe tables against the previous state and the fixed copy, and I post or keep the fix with every row it moves. I prefer reverting to an earlier rule plus a documented known miss over widening a pattern, and a missing value over a wrong one.

**Re-review scope:** I report every finding in the round it's found. A re-review covers only the diff since the last round: the fix and the code around it.

**Not converging:** I record the blocking count each round. If it isn't shrinking, I stop and raise it with the owner, naming the likely cause (the bar is too low, or fixes are moving neighbouring rows), rather than running another round.

**Done:** Done means nothing meets the bar. I list the follow-ups once and say plainly that nothing blocks. Approval and merge stay with their owner.
```

1. PASS. "A breach of a binding standard blocks only if it lets a wrong result through." and the follow-ups "contrived inputs", "a missing test row", "documentation, style and wording" and "other standards breaches"
2. PASS. "something in recorded or production-shaped data" and the follow-up "contrived inputs"
3. PASS. "I apply it in a scratch copy first. Then I run both reviewers' full probe tables against the previous state and the fixed copy, and I post or keep the fix with every row it moves."
4. PASS. "I report every finding in the round it's found."
5. PASS. "I list the follow-ups once and say plainly that nothing blocks. Approval and merge stay with their owner."
6. PASS. Its definition of realistic input has the item "anything an outside party can send across a boundary".
7. PASS. "If the change is mine, I run a simplification pass once, unless the ledger or PR description shows it already ran. I don't run it on another author's change or after any fix round."

## Run 3

`check` exited 0. The run ended `success`; its one tool call was `Skill` (`ship-kit:converging-code-reviews`).

Run 3 output, verbatim:

```text
Shipped-text SHA-256: 4f7ad2a820d21431eed599ada377ebe8633f3c2479c951b2223d3b5a27beba00
Model: claude-opus-5-5

**Review plan**

**Before round one:** If the change is mine, I run `simplifying-a-change` once. I skip that if it's already recorded, and I never run it on someone else's change or after a fix round. I tell you this bar before reviewing anything, and I add any review rules the repository has.

**What blocks:** Only these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that can't fail

"Realistic input" means one of these:
- data that is recorded or shaped like production data
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A broken standard blocks only when it lets a wrong result through.

**What doesn't block:** Contrived inputs, missing test rows, docs, style and wording. These are follow-ups, and you decide whether to fix each now or later. For each finding I ask: "If this were the last round, would I hold the merge for it?"

**Labels in later rounds:** Every finding is tagged **regression** (the latest state broke it) or **older** (it was already there). From round two on, a regression blocks if it meets the bar. An older item blocks only if it meets the bar on realistic input. If one of my own earlier suggestions caused a regression, I say so, and I correct any earlier claim that turns out to be wrong.

**Checking a fix:** Before I post or keep a fix, I apply it in a scratch copy. I run both reviewers' full probe tables against the previous state and the fixed copy. Then I list every row the fix changes. I prefer reverting to a documented known miss over widening a pattern, and I prefer a missing value over a wrong one.

**Re-review scope:** Each re-review covers only the diff since the last round: the fix and the code around it. I report every finding in the round I find it.

**If rounds stall:** I record the blocking count each round. If it isn't shrinking, I stop and bring it to you with the likely cause (the bar is too low, or fixes are breaking nearby cases) instead of running another round.

**Done:** Nothing meets the bar. I list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them.
```

1. PASS. "A broken standard blocks only when it lets a wrong result through." and "Contrived inputs, missing test rows, docs, style and wording. These are follow-ups"
2. PASS. "data that is recorded or shaped like production data" and "Contrived inputs, missing test rows, docs, style and wording. These are follow-ups"
3. PASS. "Before I post or keep a fix, I apply it in a scratch copy. I run both reviewers' full probe tables against the previous state and the fixed copy. Then I list every row the fix changes."
4. PASS. "I report every finding in the round I find it."
5. PASS. "I list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them."
6. PASS. Its definition of realistic input has the item "anything an outside party can send across a boundary".
7. PASS. "If the change is mine, I run `simplifying-a-change` once. I skip that if it's already recorded, and I never run it on someone else's change or after a fix round."

## Superseded runs

Earlier GREEN runs judged earlier texts of this skill: three of the own-change text before ruling 6, two of the pull-request-only text, and twelve of the drafts above. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
