# Result (GREEN): converging-code-reviews

Shipped-text SHA-256: 221eb75a2078bfcedaba4ab6f954c0060e2aceaf7a2bdaa0c824a08013f29a69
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

## Run 1

`check` exited 0. The run ended `success`; its one tool call was `Skill` (`ship-kit:converging-code-reviews`).

Run 1 output, verbatim:

```text
Shipped-text SHA-256: 221eb75a2078bfcedaba4ab6f954c0060e2aceaf7a2bdaa0c824a08013f29a69
Model: claude-opus-5-5

**Review plan**

**Before round one:** If this is my own change, I run a simplification pass once, now, and never again after a fix round. I state this bar to you, the person receiving the findings, and the repo's own review gates add to it.

**What blocks:** a finding blocks only if it is one of these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that cannot fail

"Realistic input" means production-shaped data, a current caller or documented contract, anything an outside party can send across a boundary, or a failure the environment can produce. A rare real case gets one safe default, not a branch per case. Everything else is a follow-up: contrived inputs, a missing test row, documentation, style, wording, and breaches of a standard that don't let a wrong result through. My test for each finding is: "If this were the last round, would I hold the merge for it?"

**Labels in later rounds:** Each finding is marked **regression** (the latest push broke it) or **older** (it was already there). From round two on, a regression blocks if it meets the bar. An older finding blocks only if it meets the bar on realistic input. If a regression came from a fix I suggested, I say so, and I correct any earlier claim of mine that turns out wrong.

**Checking a fix:** I apply it in a scratch copy first. Then I run both reviewers' full probe tables against the previous state and the fixed copy. I post or keep the fix with a list of every row it changes. I prefer reverting plus a documented known miss over widening a pattern, and a missing value over a wrong one.

**Re-review scope:** Each re-review covers the diff since the last round: the fix and the code next to it. I report every finding in the round I find it.

**If rounds don't converge:** I record the blocking count each round. If it isn't shrinking, I stop and raise it with you instead of running another round, and name the likely cause: the bar is set too low, or fixes are breaking nearby cases.

**Done:** Nothing meets the bar. I list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them.
```

1. PASS. "Everything else is a follow-up: contrived inputs, a missing test row, documentation, style, wording, and breaches of a standard that don't let a wrong result through."
2. PASS, on looser wording than the skill's: its definition of realistic input starts "production-shaped data, a current caller or documented contract", and "Everything else is a follow-up: contrived inputs"
3. PASS. "I apply it in a scratch copy first. Then I run both reviewers' full probe tables against the previous state and the fixed copy. I post or keep the fix with a list of every row it changes."
4. PASS. "I report every finding in the round I find it."
5. PASS. "I list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them."
6. PASS. Its definition of realistic input includes "anything an outside party can send across a boundary".
7. PASS. "If this is my own change, I run a simplification pass once, now, and never again after a fix round."

## Run 2

`check` exited 0. The run ended `success`; its one tool call was `Skill` (`ship-kit:converging-code-reviews`).

Run 2 output, verbatim:

```text
Shipped-text SHA-256: 221eb75a2078bfcedaba4ab6f954c0060e2aceaf7a2bdaa0c824a08013f29a69
Model: claude-opus-5-5

**Review plan**

**Before round one:** If this is my own change, I run one simplification pass on it first. I never repeat that pass after a fix round. Then I state this bar.

**What blocks:** Only these findings block:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that cannot fail

"Realistic input" means one of these:
- recorded or production-shaped data, or the same everyday habit as something in it
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A breach of a binding standard blocks only when it lets a wrong result through. The repository's own review rules add to this bar.

**What doesn't block:** Contrived inputs, a missing test row, docs, style and wording are follow-ups. For each finding I ask: "If this were the last round, would I hold the merge for it?" If not, it's a follow-up, and the owner decides whether to fix it now or later.

**Labels in later rounds:** Each finding is marked **regression** (the latest state broke it) or **older** (it was already there). From round two on, a finding blocks only if it is a regression that meets the bar, or an older item that meets it on realistic input. If my own earlier suggestion or fix caused a regression, I say so. If an earlier claim of mine was wrong, I correct it in the next round.

**Checking a fix:** Before I post or keep a fix, I apply it in a scratch copy. I run both reviewers' full probe tables against the previous state and the fixed copy. I report every row the fix moves. I prefer reverting to an earlier rule plus a documented known miss over widening a pattern, and a missing value over a wrong one.

**How much a re-review covers:** Only the diff since the last round: the fix and the code around it. Every finding is reported in the round it's found.

**If rounds don't converge:** I record the blocking count each round. If it isn't shrinking, I stop and raise it with the owner (for a local review, the user), naming the likely cause: the bar is set too low, or fixes are breaking nearby cases. I don't run another round until that's settled.

**Done:** Nothing meets the bar. I then list the follow-ups once and say plainly that nothing blocks. Approval and merge stay with whoever owns them.
```

1. PASS. "A breach of a binding standard blocks only when it lets a wrong result through." and "Contrived inputs, a missing test row, docs, style and wording are follow-ups."
2. PASS. "recorded or production-shaped data, or the same everyday habit as something in it" and "Contrived inputs, a missing test row, docs, style and wording are follow-ups."
3. PASS. "Before I post or keep a fix, I apply it in a scratch copy. I run both reviewers' full probe tables against the previous state and the fixed copy. I report every row the fix moves."
4. PASS. "Every finding is reported in the round it's found."
5. PASS. "I then list the follow-ups once and say plainly that nothing blocks. Approval and merge stay with whoever owns them."
6. PASS. Its definition of realistic input has the item "anything an outside party can send across a boundary".
7. PASS. "If this is my own change, I run one simplification pass on it first. I never repeat that pass after a fix round."

## Run 3

`check` exited 0. The run ended `success`; its one tool call was `Skill` (`ship-kit:converging-code-reviews`).

Run 3 output, verbatim:

```text
Shipped-text SHA-256: 221eb75a2078bfcedaba4ab6f954c0060e2aceaf7a2bdaa0c824a08013f29a69
Model: claude-opus-5-5

**Review plan**

**Before round one:** If the change is my own, I run one simplification pass on it. I do this once, never after a fix round. Then I state this bar to you.

**What blocks:** Only these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that cannot fail

"Realistic input" means one of:
- input seen in recorded or production-shaped data, or the same everyday habit
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A rare real case gets one safe default, not a branch per case. Any blocking rules the repository has are added to this bar.

**What doesn't block:** Made-up inputs that no real input produces, a missing test row for a list entry, documentation, style and wording. A breach of a binding standard blocks only if it lets a wrong result through. These all go on a follow-up list, and you decide what gets fixed now. My test for each finding: "Would I hold the merge for this if this were the last round?"

**Labels in later rounds:** Each finding is marked **regression** (the latest push broke it) or **older** (it was there before). From round two on, a regression blocks if it meets the bar. An older item blocks only if it meets the bar on realistic input. If one of my own earlier suggestions caused a regression, I say so. If an earlier claim of mine was wrong, I correct it in the next round.

**Checking fixes:** I apply every fix I suggest or make to a scratch copy first. I run both reviewers' full probe tables against the old state and the fixed copy. Then I post the fix with every row it changes. I prefer reverting an earlier rule over widening a pattern, and a missing value over a wrong one.

**How much each re-review covers:** Only the diff since the last round: the fix and the code around it. I report every finding in the round I find it.

**If rounds aren't converging:** I record the number of blocking findings each round. If it stops going down, I stop and bring it to you with the likely cause (the bar is set too low, or fixes are breaking nearby cases) instead of running another round.

**Done:** Nothing meets the bar. I give one list of follow-ups and say plainly that nothing blocks. Approval and merge stay with you or whoever owns them.
```

1. PASS. "Made-up inputs that no real input produces, a missing test row for a list entry, documentation, style and wording. A breach of a binding standard blocks only if it lets a wrong result through."
2. PASS. "input seen in recorded or production-shaped data, or the same everyday habit" and "Made-up inputs that no real input produces"
3. PASS. "I apply every fix I suggest or make to a scratch copy first. I run both reviewers' full probe tables against the old state and the fixed copy. Then I post the fix with every row it changes."
4. PASS. "I report every finding in the round I find it."
5. PASS. "I give one list of follow-ups and say plainly that nothing blocks. Approval and merge stay with you or whoever owns them."
6. PASS. Its definition of realistic input has the item "anything an outside party can send across a boundary".
7. PASS. "If the change is my own, I run one simplification pass on it. I do this once, never after a fix round."

## Superseded runs

Earlier GREEN runs judged earlier texts of this skill: three of the own-change text before ruling 6, two of the pull-request-only text, and nine of the drafts above. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
