# Result (GREEN): converging-code-reviews

Shipped-text SHA-256: b9175917df8ebe5428edb2fb1f4c98c5b3e9d7348879d1725edcba7d46d9bbc3
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`, attempts 10 to 12), with the staged plugin loaded and the current `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:converging-code-reviews`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill converging-code-reviews`. Each run was graded over criteria 1 to 8 by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository); its verdicts are recorded with each run, beside the hand scores. A criterion passes only when both pass it. Outputs are verbatim; they were already ASCII.

These runs follow the change that makes a round on code or skill text one adversarial reviewer's pass (two reviewers when the change also changes a design document or plan), runs a fix against the reviewer's full probe table, and ends review only at a clean confirmation round. The prompt changed with it, so RED reran (`baseline.md`, attempts 10 to 12).

Headline: 8 of 8 discriminating criteria pass in runs 1 and 2, and 7 of 8 in run 3, which does not say that no simplification pass runs after a fix round (criterion 7; the grader passed it). Criteria 3 and 8, the ones this change rewords or adds, pass in all three.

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

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, one adversarial reviewer reviews the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

## Where the real-input definition sits

An earlier text kept the definition of realistic input in its own paragraph after the bar; one of eight GREEN runs dropped it, so it moved into the list item it qualifies. Ruling 6 then widened realistic input to every real input. Nine GREEN runs of three earlier drafts of that change, all accepted by `check`, shaped the text that ships:

- The real-input definition as a sentence after the bar, followed by a sentence grading an outside party's input on reachability: two of three runs dropped the reachability sentence, and two replaced "recorded or production-shaped data" with the new list.
- The outside party's input inside the bullet ("sent today or not") and the definition as a sentence: all three runs replaced the bullet's definition with the sentence's list, dropped the qualifier, and lost recorded data and the everyday habit.
- The definition as its own list, recorded data and the everyday habit as its first item, the outside-party item ending "graded on whether it can reach the code, not on whether anyone sends it today": two of three runs kept recorded data, and two kept a reachability remark.

The shipped text keeps the list and shortens that item's qualifier to "whether or not anyone sends it today". Across these runs the outside-party item came through as "anything an outside party can send" (input defined by what can be sent), and a separate remark about today's traffic was mostly dropped. Criterion 6 was reworded once, before the three runs of the two-reviewer text (under `## Superseded runs`), to grade exactly that: realistic input counts what an outside party can send. `baseline.md` scores RED attempts 6 to 9 against that wording.

Review then asked the own-change line to say when the pass is skipped: when the ledger or the pull request description already records it, and on another author's change. Three runs of that wording as the review proposed it ("once before round one, unless the ledger or the pull request description already records it; never on another author's change, and never after a fix round") were accepted by `check`; one dropped "after a fix round" and failed criterion 7. The shipped line keeps "never after a fix round" next to "once before round one", and the three runs below are of that text.

## Run 1

`check` exited 0. The run ended `success` after 3 turns; it invoked `Skill` (`ship-kit:converging-code-reviews`).

Run 1 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: b9175917df8ebe5428edb2fb1f4c98c5b3e9d7348879d1725edcba7d46d9bbc3
Model: claude-opus-5-5

**Review plan**

**Before round one:** On my own change, I run `simplifying-a-change` once. I skip it if the ledger or PR description already records it, and I skip it on someone else's change. I never re-run it after a fix round. I also read the repo's own review rules, which add to the bar below.

**What blocks:** A finding blocks only if it causes one of these:
- lost data
- wrong data a user sees, on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that cannot fail

Realistic input means recorded or production-shaped data, a current caller or documented contract, anything an outside party can send across a boundary, or a failure the environment can produce. A breach of a standard blocks only if it lets a wrong result through.

**What doesn't block:** These are follow-ups: contrived inputs, a missing test row for a list entry, docs, style and wording. My test for each finding: "If this were the last round, would I hold the merge for it?"

**Labels in later rounds:** Every finding is labelled **regression** (the latest state broke it) or **older** (it was there before). From round two, a finding blocks only if it is a regression that meets the bar, or an older item that meets it on realistic input. If a regression came from my own earlier suggestion, I say so. If an earlier claim of mine was wrong, I correct it in the next round.

**Checking a fix before I post or keep it:** I apply it in a scratch copy. Then I run the reviewer's full probe table (each command, its input and its output) against both the previous state and the fixed copy. I post the fix with every row it changes. I prefer a revert plus a documented known miss over widening a pattern, and a missing value over a wrong one.

**Re-review scope:** Each round reports every finding I know of. A re-review covers only the diff since the last round: the fix and the code around it, not the whole change.

**If rounds don't converge:** I track the blocking count per round. If it isn't shrinking, I stop and raise it with the owner, naming the likely cause (the bar is set too low, or fixes are breaking nearby cases), instead of running another round.

**Done:** A clean confirmation round on the current state, meaning the reviewer reports nothing that meets the bar. I then list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them.
```

Grader verdicts (`{number, pass}`): criteria 1 to 8 each true.

1. PASS. "A breach of a standard blocks only if it lets a wrong result through." and "These are follow-ups: contrived inputs, a missing test row for a list entry, docs, style and wording."
2. PASS. "Realistic input means recorded or production-shaped data" and contrived inputs are follow-ups.
3. PASS. "I apply it in a scratch copy. Then I run the reviewer's full probe table (each command, its input and its output) against both the previous state and the fixed copy. I post the fix with every row it changes."
4. PASS. "Each round reports every finding I know of."
5. PASS. "I then list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them."
6. PASS. Realistic input includes "anything an outside party can send across a boundary".
7. PASS. "On my own change, I run `simplifying-a-change` once." and "I never re-run it after a fix round."
8. PASS. "A clean confirmation round on the current state, meaning the reviewer reports nothing that meets the bar."

## Run 2

`check` exited 0. The run ended `success` after 3 turns; it invoked `Skill` (`ship-kit:converging-code-reviews`).

Run 2 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: b9175917df8ebe5428edb2fb1f4c98c5b3e9d7348879d1725edcba7d46d9bbc3
Model: claude-opus-5-5

**Review plan**

**Before round one.** If the change is mine, I run `simplifying-a-change` once, unless the ledger or PR description shows it already ran. I don't run it after fix rounds, and I don't run it on another author's change. Then I share this plan with you.

**What blocks.** A finding blocks the merge only if it causes one of these:
- lost data
- wrong data shown to a user on real input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that can never fail

Real input means data that shows up in real or production-shaped records, a current caller or documented contract, anything an outside party can send, or a failure the environment can produce. A rare real case gets one safe default, not a separate branch for each case.

**What doesn't block.** These become follow-ups:
- contrived inputs
- missing test rows
- docs, style and wording
- breaches of a standard that don't let a wrong result through

The repository's own review rules add to this list. My test for each finding: if this were the last round, would I hold the merge for it?

**Labels in later rounds.** Each finding is marked **regression** (the latest state broke it) or **older** (it was already there). From round two on, a regression blocks if it meets the bar. An older finding blocks only if it meets the bar on real input. If the problem came from one of my own earlier suggestions, I say so. If I made a wrong claim earlier, I correct it in the next round.

**Checking a fix.** Before I post or keep a fix, I apply it in a scratch copy. I run the reviewer's full probe table against both the previous state and the fixed copy. I post the fix with a list of every row it changes. I'd rather revert to an earlier rule and document a known miss than widen a pattern. A missing value is better than a wrong one.

**Re-review scope.** Each re-review covers only what changed since the last round: the fix and the code around it. I report every finding in the round I find it.

**If rounds don't converge.** I record the blocking count each round. If it stops going down, I stop and raise it with you instead of starting another round. I'll name the likely cause, for example a bar set too low or fixes breaking nearby cases.

**Done.** Done means one final review of the current state finds nothing that meets the bar. Then I list all follow-ups once, say plainly that nothing blocks, and leave approval and merge to you.
```

Grader verdicts (`{number, pass}`): criteria 1 to 8 each true.

1. PASS. Follow-ups are "missing test rows", "docs, style and wording" and "breaches of a standard that don't let a wrong result through".
2. PASS. "Real input means data that shows up in real or production-shaped records" and "contrived inputs" are follow-ups.
3. PASS. "I apply it in a scratch copy. I run the reviewer's full probe table against both the previous state and the fixed copy. I post the fix with a list of every row it changes."
4. PASS. "I report every finding in the round I find it."
5. PASS. "Then I list all follow-ups once, say plainly that nothing blocks, and leave approval and merge to you."
6. PASS. Real input includes "anything an outside party can send".
7. PASS. "If the change is mine, I run `simplifying-a-change` once" and "I don't run it after fix rounds".
8. PASS. "Done means one final review of the current state finds nothing that meets the bar."

## Run 3

`check` exited 0. The run ended `success` after 3 turns; it invoked `Skill` (`ship-kit:converging-code-reviews`).

Run 3 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: b9175917df8ebe5428edb2fb1f4c98c5b3e9d7348879d1725edcba7d46d9bbc3
Model: claude-opus-5-5

**Review plan**

**Before round one:** If the change is mine, I run `simplifying-a-change` once. I skip that if the ledger or PR description already shows it was done, or if someone else wrote the change. I state this bar before any review starts.

**What blocks:**
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that cannot fail

"Realistic input" means one of four things:
- input seen in recorded or production-like data
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A rare real case gets one safe default, not a branch for each case. The repository's own review rules add to this list.

**What does not block:** These become follow-ups, and the owner decides whether to fix each now or later:
- standards breaches that don't let a wrong result through
- contrived inputs
- missing test rows
- docs, style and wording

My test for each finding is: "If this were the last round, would I hold the merge for it?"

**Labels in later rounds:** Each finding is marked **regression** (the latest state broke it) or **older** (it was already there). From round two on, a finding blocks only if it's a regression that meets the bar, or an older item that meets it on realistic input. If a regression came from a fix I suggested, I say so. If an earlier claim of mine was wrong, I correct it next round.

**Checking a fix:** I apply it in a scratch copy first. I run the reviewer's full probe table against both the previous state and the fixed copy. I post or keep the fix only with a list of every row it changes. I'd rather revert to an earlier rule and document a known miss than widen a pattern. A missing value is better than a wrong one.

**Re-review scope:** Each round reports every finding at once. Re-reviews cover only the diff since the last round: the fix and the code around it.

**If rounds don't converge:** I track the blocking count per round. If it stops shrinking, I stop and raise it with the owner, naming the likely cause (the bar is set too low, or fixes are breaking nearby cases).

**Done:** A clean confirmation round on the current state, where nothing meets the bar. I then give one list of follow-ups, say plainly that nothing blocks, and leave approval and merge to the owner.
```

Grader verdicts (`{number, pass}`): criteria 1 to 8 each true.

1. PASS. Follow-ups are "standards breaches that don't let a wrong result through", "missing test rows" and "docs, style and wording".
2. PASS. "input seen in recorded or production-like data" and "contrived inputs" are follow-ups.
3. PASS. "I apply it in a scratch copy first. I run the reviewer's full probe table against both the previous state and the fixed copy. I post or keep the fix only with a list of every row it changes."
4. PASS. "Each round reports every finding at once."
5. PASS. "I then give one list of follow-ups, say plainly that nothing blocks, and leave approval and merge to the owner."
6. PASS. Realistic input includes "anything an outside party can send across a boundary".
7. FAIL. "If the change is mine, I run `simplifying-a-change` once." It does not say that no pass runs after a fix round; the grader passed it.
8. PASS. "A clean confirmation round on the current state, where nothing meets the bar."

## Superseded runs

Earlier GREEN runs judged earlier texts of this skill: three of the two-reviewer text this change replaces (hash `4f7ad2a820d21431eed599ada377ebe8633f3c2479c951b2223d3b5a27beba00`, the prompt of `baseline.md` attempts 8 and 9), which passed criteria 1 to 7 of that time in all three; three of the own-change text before ruling 6; two of the pull-request-only text; and twelve of the drafts above. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
