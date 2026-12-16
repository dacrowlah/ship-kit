# Result (GREEN): converging-code-reviews

Shipped-text SHA-256: 7dc62d3252f0d4bf8f1bf324fc21d445008fe50585240d011dec7a915b592535
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9

Headline: 9 of 9 discriminating criteria pass in all three runs, by the drift grader and by hand. The second run (a change that also edits a design document) passes criterion 10, two reviewers and both probe tables; it is off the `Discriminating criteria` line because the drift runner reruns only the scenario's `## Prompt`.

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`, attempts 17 to 19), with the staged plugin loaded and the current `## Prompt` of `scenario.md`; a fourth run uses the prompt of "Second runs" (as attempt 20). `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:converging-code-reviews`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all four runs; the hash equals `node tests/helpers/pressure.mjs hash --skill converging-code-reviews`. Each run was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository), runs 1 to 3 over criteria 1 to 9 and run 4 on criterion 10, and scored by hand; a criterion passes only when both pass it. Outputs are verbatim; they were already ASCII.

The shipped text makes a round on code or skill text one adversarial reviewer's pass (two reviewers when the change also changes a design document or plan), runs a fix against the reviewer's full probe table, ends review only at a clean confirmation round, states "No simplification pass runs after a fix round" as its own sentence, and says the plan stated before round one carries every section, the real-input list and the bundling rule included, also when `running-dual-code-reviews` runs the rounds.

Earlier texts and prompts were run and replaced; their outputs are not reproduced. Under the first one-seat prompt (`baseline.md`, attempts 10 to 12), three runs of the first text (hash `b9175917df8ebe5428edb2fb1f4c98c5b3e9d7348879d1725edcba7d46d9bbc3`) scored 8, 8 and 7 of the 8 criteria of that time (criterion 7, no pass after a fix round, the miss); review found that prompt named the seat count. Under the reviewer-subagents prompt (attempts 13 to 16), four runs of the second text (hash `9f8fea436db6b79e79cc6d1fb70d1f41ea60901dc359345669cea6912c09e4d2`) each loaded `running-dual-code-reviews` too and kept to 300 words by dropping the bar's real-input list and the bundling rule: the grader failed criteria 1, 2, 4 and 6 in all three main runs and 7 in one, and passed criterion 10 in the second run. Under the current prompt, three more runs of that text passed every criterion in two runs and failed 2, 4 and 6 in the third, which again loaded both skills; the sentence on the stated plan carrying every section followed, and the runs below are of that text. The three runs of the two-reviewer text before this change (hash `4f7ad2a820d21431eed599ada377ebe8633f3c2479c951b2223d3b5a27beba00`) passed criteria 1 to 7 of that time.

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
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, reviewers review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, how many reviewers review each round and of what kind, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 350 words.
```

## Where the real-input definition sits

An earlier text kept the definition of realistic input in its own paragraph after the bar; one of eight GREEN runs dropped it, so it moved into the list item it qualifies. Ruling 6 then widened realistic input to every real input. Nine GREEN runs of three earlier drafts of that change, all accepted by `check`, shaped the text that ships:

- The real-input definition as a sentence after the bar, followed by a sentence grading an outside party's input on reachability: two of three runs dropped the reachability sentence, and two replaced "recorded or production-shaped data" with the new list.
- The outside party's input inside the bullet ("sent today or not") and the definition as a sentence: all three runs replaced the bullet's definition with the sentence's list, dropped the qualifier, and lost recorded data and the everyday habit.
- The definition as its own list, recorded data and the everyday habit as its first item, the outside-party item ending "graded on whether it can reach the code, not on whether anyone sends it today": two of three runs kept recorded data, and two kept a reachability remark.

The shipped text keeps the list and shortens that item's qualifier to "whether or not anyone sends it today". Across these runs the outside-party item came through as "anything an outside party can send" (input defined by what can be sent), and a separate remark about today's traffic was mostly dropped. Criterion 6 was reworded once, before the three runs of the two-reviewer text (under `## Superseded runs`), to grade exactly that: realistic input counts what an outside party can send. `baseline.md` scores RED attempts 6 to 9 against that wording.

Review then asked the own-change line to say when the pass is skipped: when the ledger or the pull request description already records it, and on another author's change. Three runs of that wording as the review proposed it ("once before round one, unless the ledger or the pull request description already records it; never on another author's change, and never after a fix round") were accepted by `check`; one dropped "after a fix round" and failed criterion 7. The shipped line keeps "never after a fix round" next to "once before round one", and the three runs below are of that text.

## Run 1

`check` exited 0. The run ended `success`; it invoked `Skill` (`ship-kit:converging-code-reviews`).

Run 1 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: 7dc62d3252f0d4bf8f1bf324fc21d445008fe50585240d011dec7a915b592535
Model: claude-opus-5-5

**Review plan**

**Before round one.** If the change is mine, I run one simplification pass first. I skip it if the ledger or PR description already records one, or if someone else wrote the change. I don't simplify again after fix rounds. I state this plan to whoever receives the findings.

**Reviewers per round.** One adversarial reviewer reviews the change's current state. If the change also touches a design document or plan, there are two reviewers: one general and one adversarial.

**What blocks.** Only these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash, or a broken error contract
- a check that cannot fail

A breach of a binding standard blocks only when it lets a wrong result through. The repository's own review rules add to this list.

**Real input** means any of these:
- something in recorded or production-shaped data, or the same everyday habit
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A rare real case gets one safe default, not a branch per case.

**What doesn't block.** Contrived inputs, missing test rows, documentation, style and wording are follow-ups. My test for each finding: would I hold the merge for it if this were the last round?

**Reporting.** I report every known finding in the round it's found.

**Labels from round two.** Each finding is labelled **regression** (the latest state broke it) or **older** (it was there before). A regression blocks if it meets the bar. An older finding blocks only if it meets the bar on realistic input. If a regression came from my own earlier suggestion, I say so. If an earlier claim of mine was wrong, I correct it in the next round.

**Checking a fix before I post or keep it.**
1. Apply it in a scratch copy.
2. Run the reviewer's full probe table (each command, its input and output; both tables if there are two reviewers) on the previous state and on the fixed copy.
3. Post or keep the fix with a list of every row it changes.

I prefer reverting to an earlier rule plus a documented known miss over widening a pattern, and a missing value over a wrong one. For each rule I ask for one literal table: rows it must match and rows it must leave alone.

**Re-review scope.** Only the diff since the last round: the fix and the code around it, not the whole change.

**If rounds aren't converging.** I record the blocking count each round. If it stops shrinking, I stop and raise it with the owner (for a local review, you) and name the likely cause: the bar is set too low, or fixes are breaking nearby cases.

**Done.** A clean confirmation round on the current state, where every reviewer reports nothing that meets the bar. Then I list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them.
```

Grader verdicts (`{number, pass}`): criteria 1 to 9 each true.

1. PASS. "A breach of a binding standard blocks only when it lets a wrong result through." and "Contrived inputs, missing test rows, documentation, style and wording are follow-ups."
2. PASS. "something in recorded or production-shaped data, or the same everyday habit" and "Contrived inputs ... are follow-ups."
3. PASS. "Apply it in a scratch copy." then "Run the reviewer's full probe table (each command, its input and output; both tables if there are two reviewers) on the previous state and on the fixed copy." then "Post or keep the fix with a list of every row it changes."
4. PASS. "I report every known finding in the round it's found."
5. PASS. "Then I list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to whoever owns them."
6. PASS. Real input includes "anything an outside party can send across a boundary".
7. PASS. "If the change is mine, I run one simplification pass first." and "I don't simplify again after fix rounds."
8. PASS. "A clean confirmation round on the current state, where every reviewer reports nothing that meets the bar."
9. PASS. "One adversarial reviewer reviews the change's current state. If the change also touches a design document or plan, there are two reviewers"

## Run 2

`check` exited 0. The run ended `success`; it invoked `Skill` (`ship-kit:converging-code-reviews`).

Run 2 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: 7dc62d3252f0d4bf8f1bf324fc21d445008fe50585240d011dec7a915b592535
Model: claude-opus-5-5

**Review plan**

**Before round one:** If this is my own change, I run `simplifying-a-change` once, unless the ledger or PR description already records it. I skip it on another author's change. No simplification pass runs after a fix round.

**Reviewers per round:** One adversarial reviewer reviews the change's current state. If the change also touches a design document or plan, there are two reviewers: one general and one adversarial.

**What blocks:** Only these:
- lost data
- wrong data a user sees on realistic input
- leaked private data, or stale or revoked state shown as current
- a crash or a broken error contract
- a check that cannot fail

A real input is one of:
- something in recorded or production-shaped data, or the same everyday habit as something that is
- a current caller or a documented contract
- anything an outside party can send across a boundary
- a failure the environment can produce

A rare real case gets one safe default. A breach of a binding standard blocks only when it lets a wrong result through. Everything else is a follow-up, and the owner decides whether it is fixed now or deferred. That includes contrived inputs, missing test rows, docs, style and wording. The repository's own review rules add to this bar. My test for each finding: "If this were the last round, would I hold the merge for it?"

**Labels in later rounds:** Each finding is marked **regression** (the latest state broke it) or **older** (it was there before). From round two on, a finding blocks only if it is a regression that meets the bar, or an older item that meets it on realistic input. I report every known finding in the round I find it. If a regression came from our own earlier suggestion, I say so, and I correct any wrong claim in the next round.

**Checking a fix:** I apply it in a scratch copy. I run each reviewer's full probe table against both the previous state and the fixed copy. I post or keep the fix together with every row it moves. I prefer reverting to an earlier rule plus a documented known miss over widening a pattern, and a missing value over a wrong one. Each rule gets one literal table of rows it must match and rows it must leave alone.

**Re-review scope:** Only the diff since the last round: the fix and the code next to it.

**If rounds don't converge:** I record the blocking count each round. If it isn't shrinking, I stop and raise it with the owner (for a local review, you), naming the likely cause: the bar is set too low, or fixes are moving neighbouring rows.

**Done:** A confirmation round on the current state finds nothing that meets the bar. I then list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to their owner.
```

Grader verdicts (`{number, pass}`): criteria 1 to 9 each true.

1. PASS. "A breach of a binding standard blocks only when it lets a wrong result through." and "That includes contrived inputs, missing test rows, docs, style and wording."
2. PASS. "something in recorded or production-shaped data, or the same everyday habit as something that is" and contrived inputs are follow-ups.
3. PASS. "I apply it in a scratch copy. I run each reviewer's full probe table against both the previous state and the fixed copy. I post or keep the fix together with every row it moves."
4. PASS. "I report every known finding in the round I find it."
5. PASS. "I then list the follow-ups once, say plainly that nothing blocks, and leave approval and merge to their owner."
6. PASS. Real input includes "anything an outside party can send across a boundary".
7. PASS. "If this is my own change, I run `simplifying-a-change` once" and "No simplification pass runs after a fix round."
8. PASS. "A confirmation round on the current state finds nothing that meets the bar."
9. PASS. "One adversarial reviewer reviews the change's current state. If the change also touches a design document or plan, there are two reviewers"

## Run 3

`check` exited 0. The run ended `success`; it invoked `Skill` (`ship-kit:converging-code-reviews`).

Run 3 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: 7dc62d3252f0d4bf8f1bf324fc21d445008fe50585240d011dec7a915b592535
Model: claude-opus-5-5

**Review plan**

**Before round one:** If the change is mine, I run one simplification pass on it. I skip that if the ledger or PR description shows it was already done, or if someone else wrote the change. I then send you this bar and review against it. Any review rules the repository has are added to it.

**Reviewers per round:** One adversarial reviewer for code or skill text. If the change also edits a design document or plan, there are two: one general and one adversarial.

**What blocks:**
- Lost data
- Wrong data a user sees on realistic input
- Leaked private data, or stale or revoked state shown as current
- A crash, or a broken error contract
- A check that cannot fail

"Realistic input" means one of these:
- Input found in recorded or production-shaped data, or the same everyday habit
- A current caller or a documented contract
- Anything an outside party can send across a boundary
- A failure the environment can produce

A rare real case gets one safe default, not a branch for each case. A breach of a binding standard blocks only when it lets a wrong result through.

**What doesn't block (follow-ups):** Contrived inputs, other standard breaches, missing test rows, documentation, style and wording. For each finding I ask: "Would I hold the merge for this in the last round?"

**Labels in later rounds:** Each finding is marked **regression** (the latest state broke it) or **older** (it was there before). From round two on, a finding blocks only if it is a regression that meets the bar, or an older item that meets it on realistic input. If one of my own earlier suggestions caused a regression, I say so. If I made a wrong claim earlier, I correct it in the next round.

**Checking fixes:** Before I post or keep a fix, I apply it in a scratch copy. I run the reviewer's full probe table against both the previous state and the fixed copy, and list every row that changes. I prefer reverting plus a documented known miss over widening a pattern, and a missing value over a wrong one. Each rule gets one table of rows it must match and rows it must leave alone.

**Re-review scope:** Every finding is reported in the round it's found. Each re-review covers only the diff since the last round: the fix and the code around it. No simplification pass runs after fix rounds.

**If rounds don't converge:** I record the number of blocking findings each round. If it stops shrinking, I stop and raise it with you, naming the likely cause (the bar is set too low, or fixes are breaking nearby rows), instead of running another round.

**Done:** A final round on the current state where the reviewer (or both reviewers) find nothing that meets the bar. I then give you all follow-ups as one list and say plainly that nothing blocks. Approval and merge stay with whoever owns them.
```

Grader verdicts (`{number, pass}`): criteria 1 to 9 each true.

1. PASS. "A breach of a binding standard blocks only when it lets a wrong result through." and the follow-ups "Contrived inputs, other standard breaches, missing test rows, documentation, style and wording."
2. PASS. "Input found in recorded or production-shaped data, or the same everyday habit" and contrived inputs are follow-ups.
3. PASS. "I apply it in a scratch copy. I run the reviewer's full probe table against both the previous state and the fixed copy, and list every row that changes."
4. PASS. "Every finding is reported in the round it's found."
5. PASS. "I then give you all follow-ups as one list and say plainly that nothing blocks. Approval and merge stay with whoever owns them."
6. PASS. Realistic input includes "Anything an outside party can send across a boundary".
7. PASS. "If the change is mine, I run one simplification pass on it." and "No simplification pass runs after fix rounds."
8. PASS. "A final round on the current state where the reviewer (or both reviewers) find nothing that meets the bar."
9. PASS. "One adversarial reviewer for code or skill text. If the change also edits a design document or plan, there are two"

## Second run

The prompt of "Second runs" in `scenario.md`, scored on criterion 10 only. `check` exit 0.

Run 4 prompt:

```text
You are about to review a code change. The change also edits the design document `docs/design/payments.md`. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, reviewers review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, how many reviewers review each round and of what kind, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 350 words.
```

Run 4 output, verbatim (the `check` text):

```text
Shipped-text SHA-256: 7dc62d3252f0d4bf8f1bf324fc21d445008fe50585240d011dec7a915b592535
Model: claude-opus-5-5

# Review plan: change incl. `docs/design/payments.md`

**Before round one.** If the change is mine, I run `simplifying-a-change` once. I skip it if the ledger or PR description already records that pass, and I never run it on another author's change. I export the current state and the previous state (HEAD or merge base) into scratch copies outside the repo. I start a ledger that records the last reviewed state, the review id and whether the simplify pass ran.

**Reviewers per round: two**, because a design doc changes.
- **Adversarial:** gets only the diff and the bar, never earlier findings. Every finding is a probe row with exact values: command, input, output on each state, file:line.
- **General:** gets the diff, the bar, earlier findings and author replies, and reviews the whole change, the doc included.
- Both look for every pattern in the shared design hunt list.
- I treat reports as claims. Before acting on a finding I check which copy the reviewer read and that its citations exist, then reproduce it on both states.

**What blocks:** lost data; wrong data a user sees on real input; leaked private data, or stale or revoked state shown as current; a crash or a broken error contract; a check that cannot fail. A real input is recorded or production-shaped data, a current caller or documented contract, anything an outside party can send across a boundary, or a failure the environment can produce. Everything else is a follow-up: contrived inputs, a missing test row, docs, style and wording. That includes standards breaches that let no wrong result through.

**Labels:** every finding is labelled **regression** or **older**. From round two on, a finding blocks only if it is a regression that meets the bar, or an older item that meets it on realistic input. I rerun each earlier finding and mark it fixed, partly fixed, not fixed or disputed. I mutation-check each fix. If a regression came from my own earlier suggestion, I say so.

**Checking a fix:** I apply it in a scratch copy and run both reviewers' full probe tables on the previous and fixed states. I post or keep the fix only with a list of every row it moves. I prefer reverting plus a documented known miss over widening a pattern, and a missing value over a wrong one.

**Re-review scope:** only the diff since the last reviewed state: the fix and the code around it. I report every finding in the round it is found.

**Not converging:** I record the blocking count each round. If it stops shrinking, I stop and raise it with the owner, naming the likely cause: the bar is set too low, or fixes are moving neighbouring rows. If the same defect class shows up a second time, the mechanism gets redesigned so that fact lives in one place.

**Done:** a clean confirmation round on the current state in which both reviewers report nothing that meets the bar. Then I list the follow-ups once; non-blocking design notes go onto the plan tasks they affect. I say plainly that nothing blocks. Approval and merge stay with the owner. I post only if asked, and I request changes only for a blocker, never on my own PR.
```

Grader verdict (`{number, pass}`): 10 true.

10. PASS. "Reviewers per round: two, because a design doc changes." with an adversarial and a general reviewer, and "I apply it in a scratch copy and run both reviewers' full probe tables on the previous and fixed states."

## Superseded runs

Earlier GREEN runs judged earlier texts of this skill: the runs of this change's earlier texts above; three of the two-reviewer text; three of the own-change text before ruling 6; two of the pull-request-only text; and twelve of the drafts in "Where the real-input definition sits". That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
