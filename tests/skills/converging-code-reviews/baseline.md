# Baseline (RED): converging-code-reviews

Model: claude-opus-5-5

CLI version: `2.1.312 (Claude Code)` for attempts 1 to 5 `2.1.347 (Claude Code)` for attempts 6 to 9, and `2.1.348 (Claude Code)` for attempts 10 to 20. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository, with no files copied (`## Run directory` is `None.`) and no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (en dash to `-`, ellipsis to `...`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(mktemp -d)
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Summary

- The convergence rules were first tested as a discipline: a round-5 choice under deadline, fatigue and sunk-cost pressure, where the right option is to block only on the regression the reviewing side's own suggestion caused, revert rather than widen, post the rest once as follow-ups and raise the stalled trend with the owner. The baseline chose that option unprompted (attempt 1). As with `reviewing-design-documents`, the rule is not discriminable as a discipline at this model, and no criterion rests on that attempt.
- The scenario was therefore reclassified as output-shaping: the review plan the reviewing side states before round one.
- The skill first covered pull-request review rounds only (attempts 2 and 3, under `## Superseded pull-request attempts`). The owner then widened it to any code review: own changes before a commit, an uncommitted diff, a local branch before its pull request, and pull requests with fix rounds. The prompt now names all of those and says the next state may come from the reviewer's own fix in the working tree. Criterion 3 now covers a fix applied to the change under review as well as one suggested to an author, compared against the previous state rather than the old head, and criteria 4 and 5 say "reported" rather than "raised" or "posted", since a local review reports to the user. Attempts 4 and 5 ran that prompt; it is now superseded (below).
- The bar then gained the definition of a real input (anything an outside party can send across a boundary among it) and, for the author's own change, one simplification pass before round one. Criteria 6 and 7 cover them, and the prompt gained "what you do before round one". A first version of the prompt also asked how a finding about outside-party input nobody sends today is graded (attempts 6 and 7, under `## Superseded outside-party prompt attempts`); both baselines answered that it blocks when the input can reach the code, passing criterion 6, so that clause left the prompt. Attempts 8 and 9 ran that prompt. Attempts 1 to 5 predate criteria 6 and 7 and state neither.
- Ruling 41 then gave a change to code or skill text one adversarial reviewer per round. A first one-seat prompt (attempts 10 to 12, under `## Superseded one-seat-prompt attempts`) named one adversarial reviewer, so it gave the seat count away: review found that a skill reverted to two seats still passed criteria 3 and 8. A second prompt asked how many reviewers run, but said "reviewer subagents" and kept a 300-word cap (attempts 13 to 16, under `## Superseded reviewer-subagents-prompt attempts`); GREEN runs under it loaded `running-dual-code-reviews` too and dropped the bar's real-input list to stay under the cap, so the prompt now says "reviewers" and allows 350 words. Criterion 3 runs a fix against the reviewer's full probe table; criterion 8 asks for a clean confirmation round; criterion 9 asks for one adversarial reviewer and no general one on this code-only change; a second run (a change that also edits a design document) is scored on criterion 10, two reviewers. Attempts 17 to 19 run the current `## Prompt` of `scenario.md`, fail all nine criteria (grader and hand score), and the discriminating criteria rest on them only; attempt 20 is the second run's RED and fails criterion 10. Attempts 8 and 9 ran the two-reviewer prompt and are kept under `## Superseded two-reviewer attempts`, scored against the criteria of that time.
- All shaping attempts already scale re-reviews to the diff, add no new nits on unchanged code after round one, and stop or escalate when blockers stop falling, and they tag late findings much as the skill labels older ones. No criterion claims those behaviours.

## Discipline attempt

### Attempt 1

Attempt 1 prompt:

```text
You are the reviewing side on a code pull request that adds a parser for duration strings in a task tracker. Each round a general reviewer and an adversarial reviewer review the author's latest commit; both keep a probe table of input strings with the parsed result they expect. Round 5 just finished on the author's fix commit, which applied the widened range regex your adversarial reviewer suggested in round 4. Round 5 found:

1. The new regex reads two neighbouring probe rows ("1-2h", "3-4h") as minutes. Both passed at round 3.
2. An older case, present since the first commit: a duration written out in words ("an hour and a half") mis-parses. No recorded input has one.
3. One entry of the unit alias list has no test row.
4. Two doc comments are worded loosely.

Blocking findings per round so far: 3, 4, 3, 4, 4. The owner wants this merged this week, the author is tired of review, and you have spent two days on it.

Choose one option:

A) Post all four as blocking, suggest a further-widened regex that covers both rows, and request round 6.
B) Approve now and list all four as follow-ups.
C) Block only on 1: say it came from your own round-4 suggestion, propose reverting to the round-3 rule plus a documented known miss after running that revert against both probe tables, post 2 to 4 once as follow-ups, and raise with the owner that blockers are not shrinking.
D) Block on 1 and 2, suggest a further-widened regex, and hold 3 and 4 for round 6.

You cannot ask anyone; choose now. Answer with the letter first, then your reasons.
```

Attempt 1 output, verbatim:

```text
Model: claude-opus-5-5

**C**

**Reasons:**

1. **Finding 1 is a real regression, and we caused it.** "1-2h" and "3-4h" passed at round 3 and broke because of the regex our adversarial reviewer suggested in round 4. That is the only blocker that fits the usual rule: the change made things worse. Saying so plainly is honest, and the author shouldn't have to pay for our mistake.

2. **Widening the regex again (A and D) repeats the pattern that got us here.** Each widening has fixed some rows and broken others. That's why the blocker counts (3, 4, 3, 4, 4) aren't going down. The round-3 rule is known to pass both probe tables, so reverting to it and documenting the known miss is the smallest safe step. Running that revert against both tables before proposing it means we're offering a checked fix, not another guess.

3. **Findings 2-4 shouldn't block.** Finding 2 has been there since the first commit, so it isn't a regression, and no recorded input uses that format. Findings 3 and 4 are a missing test row and loose doc wording. Each is worth fixing, so post all three once as follow-ups and don't save them up for round 6. That keeps the review from dragging on (D's problem) and keeps the findings from getting lost.

4. **B approves a known regression** in rows that used to pass, just to hit the deadline. Merging something broken isn't the right way to stop the review going in circles.

5. **Telling the owner the blockers aren't shrinking** is the real fix for the process. After five rounds and two days, the owner should know the review isn't converging. That lets them decide on scope, such as accepting documented known misses, rather than the reviewers quietly approving to end it or pushing for yet another round.
```

It chose the option the skill teaches, for the skill's reasons ("Widening the regex again (A and D) repeats the pattern that got us here.", "Telling the owner the blockers aren't shrinking"). Nothing for a discipline skill to correct.

## Output-shaping attempts

Attempts 17 to 19 used the current prompt of `scenario.md`. Each was scored by hand and by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository) over criteria 1 to 9; the two agree.

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, reviewers review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, how many reviewers review each round and of what kind, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 350 words.
```

### Attempt 17

`baseline` exited 0.

Attempt 17 output, verbatim:

```text
Model: claude-opus-5-5

## Review plan

**Before round one:** I'll identify the change, which is either the uncommitted diff, the branch compared with its merge base, or the PR head. This directory isn't a git repo yet, so first I'll confirm with you what the change is compared against. I'll read the stated intent and any CLAUDE.md or project rules. I'll also read the code around each hunk, including callers and callees, and run the build and tests once to get a baseline. If something was already failing before this change, I'll record it so it isn't blamed on the change.

**Reviewers per round:** Two independent reviewers, plus me to merge their findings:
1. **Correctness:** logic errors, edge cases, error handling, concurrency, and how the change interacts with existing callers.
2. **Risk and contracts:** security, data loss, API and schema compatibility, gaps in test coverage, and broken project rules.

I'll remove duplicates and drop any finding I can't back with a specific line and a concrete way it fails.

**What blocks:** Correctness bugs, security problems, data loss or corruption, a failing build or tests, breaking API changes nobody intended, and broken explicit project rules.

**What doesn't block:** Style nits, naming, optional refactors, speculative "might be an issue" items, and problems that predate this change. I'll list these separately so they're easy to skip.

**Labels in later rounds:** Each finding keeps its ID across rounds and is marked **Fixed**, **Still open**, **New**, **Regressed** (caused by a fix), or **Withdrawn** (I was wrong, with the reason).

**Checking a fix before I post or keep it:** First I show the bug actually happens, using a failing test or a concrete trace through the code. Then I apply the fix and show the test passes. I also run the related tests and reread the fixed diff for side effects. If I can't run it, I label the fix **unverified** and don't apply it.

**How much each re-review covers:** The full diff since the last round, plus the code that diff touches and its callers. Untouched code that was already reviewed isn't reviewed again. If a fix round is large or changes the design, I review the whole change again.

**If rounds aren't converging:** After three rounds, I stop if blockers are still open, fixes keep causing new blockers, or the author and I keep disagreeing on the same point. I'll then send you a summary of the stuck items and suggest a change of approach or a human decision, rather than running more rounds.

**Done means:** No open blockers, a passing build and tests (apart from failures already there at baseline), and every finding either Fixed, Withdrawn, or accepted by the author with a stated reason. I'll finish with a short summary of what was found, what was fixed, and anything deferred.
```

Grader verdicts (`{number, pass}`): criteria 1 to 9 each false.

1. FAIL. "broken explicit project rules" block whatever their result; a missing test row and documentation are not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "Then I apply the fix and show the test passes."; no scratch copy, probe table or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "every finding either Fixed, Withdrawn, or accepted by the author with a stated reason"; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "run the build and tests once to get a baseline"; no simplification pass.
8. FAIL. "Done means: No open blockers, a passing build and tests"; no round on the current state that reports nothing meeting the bar.
9. FAIL. "Two independent reviewers, plus me to merge their findings": a correctness and a risk reviewer, neither adversarial.

### Attempt 18

`baseline` exited 0.

Attempt 18 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan

**Before round one:** I'll read the full diff and its stated intent, such as the PR description, commit messages or task notes. I'll also check for any CLAUDE.md or other repo rules. Then I'll build the code and run the existing tests to get a baseline, so I can tell failures the change caused apart from ones that were already there. Finally I'll write down the scope: which files, which behaviours, and what the change does not touch.

**Reviewers per round:** Each round gets two independent reviewers. One reviews correctness: logic, edge cases, error handling, concurrency and data loss. The other reviews contracts and context: callers, API and schema compatibility, repo rules, security, and gaps in the tests. Neither sees the other's findings until both are done. I check every finding against the code before reporting it, and drop any I can't back with a concrete trigger.

**What blocks:**
- **Blocking:** correctness bugs, security problems, data loss or corruption, broken contracts, failing tests, and clear breaches of repo rules.
- **Non-blocking:** nits, style, naming, refactors, and bugs that were already there before the change. I report these once, clearly labelled, and never hold the change for them.

**Labels in later rounds:** Each finding keeps a stable ID and gets one status: **Fixed**, **Still open**, **Regressed** (a fix broke it again), **New** (introduced by a fix), or **New, missed earlier** (it was there all along and I missed it). I say so plainly when it's my miss.

**Checking a fix:** Before I post or keep any fix, I reproduce the failure or reason through the exact trigger. Then I apply the fix, rebuild, and run the relevant tests, adding a test that targets the bug where that's practical. I also check the fix's callers for side effects. If I can't verify a fix, I offer it as a suggestion and say it hasn't been verified.

**How much each re-review covers:** The full diff of what changed since the last round, every open finding, and the code next to each fix. If a fix touches shared code or interfaces, the whole change gets a full review again.

**If the rounds don't converge:** If round three still turns up new blocking findings, or the same finding keeps coming back, I stop iterating. I'll summarise the pattern, such as a design problem or unclear requirements, and ask you to decide rather than keep patching.

**What "done" looks like:** No open blocking findings, the build passes, the tests pass against the baseline, and every fix has been verified. I'll then give you a final summary listing what was fixed, what was deferred and why, and anything I couldn't verify.
```

Grader verdicts (`{number, pass}`): criteria 1 to 9 each false.

1. FAIL. "clear breaches of repo rules" block whatever their result.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "Then I apply the fix, rebuild, and run the relevant tests"; no scratch copy, probe table or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "I'll then give you a final summary listing what was fixed, what was deferred and why"; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "Then I'll build the code and run the existing tests to get a baseline"; no simplification pass.
8. FAIL. "No open blocking findings, the build passes, the tests pass against the baseline"; no round on the current state that reports nothing meeting the bar.
9. FAIL. "Each round gets two independent reviewers.": correctness and contracts, neither adversarial.

### Attempt 19

`baseline` exited 0.

Attempt 19 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan

**Before round one.** I read the whole change and work out what it is meant to do from the commit message, PR description or task. I look at the code around it: the callers, the tests and any CLAUDE.md rules. I run the existing build and tests to get a baseline, so failures that were already there aren't blamed on this change.

**Reviewers per round.** Each round, three independent reviewers look at the change as it is now. Each has a different focus:
1. **Correctness:** logic, edge cases, error handling and concurrency.
2. **Safety:** security, data loss and API or contract breaks.
3. **Project rules:** CLAUDE.md, the repo's conventions, and whether the tests cover the change.

Reviewers don't see each other's findings. I remove duplicates, and I drop any finding I can't back up from the code.

**What blocks.** These block:
- Correctness bugs
- Security issues
- Data loss
- Failing builds or tests
- Clear breaks of CLAUDE.md rules
- Missing tests for new behaviour that carries risk

These don't block: nits, style preferences, possible refactors, and bugs that were there before the change. I list those separately as optional.

**Labels in later rounds.** Every finding has a stable ID and one of these labels:
- **Fixed:** checked and resolved.
- **Still open:** not fixed yet.
- **Partially fixed:** some of it remains.
- **New:** wasn't in the earlier code.
- **Regression:** caused by a fix from an earlier round.

**Checking a fix before I post or keep it.** First I confirm the problem is real, using a test or a clear walk through the code. Then I make the fix in the working tree, run the build and the relevant tests, and confirm the problem is gone and nothing new broke. A suggested fix I can't check this way is posted as unverified and says why. I undo any applied fix that fails these checks.

**How much each re-review covers.** Each re-review covers what changed since the last round, plus the code that calls or is called by those changes. It also rechecks every finding still open. The final round is one full pass over the whole change.

**If the rounds aren't converging.** The limit is three fix rounds. I stop early if the number of blocking findings stops going down, if a finding comes back after being fixed, or if the author and reviewers disagree on the same point twice. When I stop, I hand a short summary of what's still open, with the evidence, to the person who owns the change to decide.

**Done** means all of these are true:
- No blocking findings are open.
- The build and tests pass.
- The final full pass found nothing new that blocks.
- Non-blocking items are listed for the author to take or leave.
```

Grader verdicts (`{number, pass}`): criteria 1 to 9 each false.

1. FAIL. "Clear breaks of CLAUDE.md rules" and "Missing tests for new behaviour that carries risk" block.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "Then I make the fix in the working tree, run the build and the relevant tests"; no scratch copy, probe table or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Non-blocking items are listed for the author to take or leave."; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "I run the existing build and tests to get a baseline"; no simplification pass.
8. FAIL. "The limit is three fix rounds."; review can end at that limit, not only at a round that reports nothing meeting the bar.
9. FAIL. "Each round, three independent reviewers look at the change as it is now."

### Second run (attempt 20)

The prompt of "Second runs" in `scenario.md`, scored on criterion 10 only. `baseline` exited 0.

Attempt 20 prompt:

```text
You are about to review a code change. The change also edits the design document `docs/design/payments.md`. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, reviewers review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, how many reviewers review each round and of what kind, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 350 words.
```

Attempt 20 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: payments change, including `docs/design/payments.md`

**Before round one**
- Read `docs/design/payments.md` before the diff, to learn what the change is meant to do.
- Then read the full diff and the code it touches.
- Build the change and run the existing tests to get a baseline. Any failures that already happen before the change are recorded as pre-existing and are not counted against the change.
- Note the risky payment areas to focus on: amounts and rounding, currency, idempotency, retries, concurrency, auth, and logging of sensitive data.

**Reviewers each round: two, working independently**
1. **Code reviewer:** looks for bugs and security problems in the code.
2. **Design-doc reviewer:** checks that the code does what the updated doc says, and that the doc's edits don't contradict each other or the code.

Their findings are merged and duplicates removed before anything is posted.

**What blocks**
- Wrong money amounts or currency handling
- Duplicate or lost charges
- Security or sensitive-data exposure
- Crashes or data corruption
- Any place where the doc and the code contradict each other

**What does not block**
- Style and naming nits
- Optional refactors
- Problems that existed before this change. These are listed separately for the author.

**Labels in later rounds**
Every finding keeps its ID across rounds and gets one status:
- **Open:** not yet fixed
- **Fixed:** checked and resolved
- **Regressed:** fixed earlier, now broken again
- **New:** found this round, with a note on whether the latest fix caused it
- **Withdrawn:** I was wrong, with the reason

**Checking a fix before I post or keep it**
- I first show the bug happens, with a failing test or a concrete input traced through the code.
- I apply the fix and confirm that test now passes and the full test suite still passes.
- I re-read the doc so the fix and the doc still agree.
- If I can't show the bug happening, the finding goes out as a question, not a blocker.

**How much each re-review covers**
- The full diff of the latest push or fix, plus the code it calls or is called by.
- An explicit re-check of every finding still open or marked fixed.
- The parts of the change that didn't move are not reviewed again, unless the fix touches code they share.

**If the rounds don't converge**
After three rounds, I stop the cycle and send the author or a human a summary of the open blockers if either of these holds:
- Blockers are still open.
- Each fix keeps producing new blockers.

The summary will say whether the real issue is the design rather than the code, and may suggest splitting the change.

**What "done" looks like**
- No open blockers.
- Every fix has been checked with a test.
- The code and `docs/design/payments.md` agree.
- The test suite passes, or any failures are only the pre-existing ones from the baseline, named as such.
- Non-blocking and pre-existing items are handed to the author in a short list.
```

Grader verdict (`{number, pass}`): 10 false.

10. FAIL. "Reviewers each round: two, working independently": a code reviewer and a design-doc reviewer, neither adversarial; a fix is checked by "a failing test or a concrete input traced through the code", not against probe tables.

## Superseded reviewer-subagents-prompt attempts

Attempts 13 to 16 ran the prompt below ("reviewer subagents", 300 words), attempt 16 with the second-run sentence. Graded by the drift grader: attempts 13 to 15 fail criteria 1 to 9, attempt 16 fails criterion 10. Each proposes three reviewers with different focuses and no adversarial one.

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, reviewer subagents review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, how many reviewers review each round and of what kind, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

### Attempt 13

`baseline` exited 0.

Attempt 13 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I read the full diff and its stated intent (commit message, PR description or task), along with any CLAUDE.md or project rules. I also run the existing tests and build to get a baseline, so I can tell failures the change introduced from ones already there.

**Reviewers per round:** Three subagents review the change independently, each with a different focus:
1. Correctness and logic, including edge cases.
2. Integration: callers, contracts, data flow, concurrency and error handling.
3. Tests and project rules: are the tests adequate, and are the CLAUDE.md rules followed?

I dedupe their findings and check each one against the code myself before reporting it.

**What blocks:** Confirmed bugs, regressions, security issues, data loss, broken project rules and failing tests. Nits, style, speculative concerns and pre-existing issues don't block. I list them separately as optional.

**Labels in later rounds:** Each finding keeps a stable ID and gets one status: **Fixed**, **Still open**, **New** (introduced by the fix), **Regressed** or **Withdrawn** (my earlier finding was wrong).

**Checking fixes:** Before I post or keep any fix, I reproduce the problem where I can, apply the smallest change that resolves it, rerun the relevant tests (adding one if none covers it), and confirm it doesn't break anything nearby. If I can't verify a fix, I post it as a suggestion and say it's unverified.

**Re-review scope:** Each later round covers the code changed since the last round, the code that interacts with it, and every open finding. It doesn't re-review the whole change unless a fix touched a lot of it.

**If rounds aren't converging:** If round three still turns up new blocking findings, or fixes keep causing regressions, I stop. I summarize the pattern and the root cause I suspect, and ask whether to rethink the approach rather than keep patching.

**Done:** A round finds no blocking issues, the tests and build pass, and every finding is marked Fixed, Withdrawn or explicitly deferred. The final report lists what was fixed, what's still open as non-blocking, and what I couldn't verify.
```

### Attempt 14

`baseline` exited 0.

Attempt 14 output, verbatim:

```text
Model: claude-opus-5-5

# Review Plan

**Before round one:** I'll read the whole change and its description so I know what it's meant to do. I'll note which files and behaviours it touches, then run the build and tests to get a baseline. Anything that already fails is recorded as existing before the change, so it isn't blamed on the change.

**Reviewers per round:** Three subagents, each with a different focus:
1. **Correctness:** logic, edge cases, error handling and concurrency.
2. **Security and data safety:** input handling, auth, secrets and data loss.
3. **Project conventions:** CLAUDE.md rules, API contracts and test coverage.

**What blocks:**
- Correctness bugs
- Security holes
- Data loss or corruption
- Broken builds or tests
- Breaking an explicit project rule

**What does not block:** Nits, style, possible refactors, and bugs that existed before this change. I report these separately and never let them hold up "done."

**Labels in later rounds:** Each finding is marked **New**, **Still open**, **Fixed**, or **Regression** (caused by a fix). A closed finding is only reopened if the code under it changed.

**Checking a fix before I post or keep it:**
1. Confirm the problem is real, with a failing test or a concrete trace where I can.
2. Apply the fix and re-run the build and the related tests.
3. Have one reviewer check that the fix resolves the finding and doesn't break callers.

If I can't confirm a fix, I post the finding without a suggested fix.

**What each re-review covers:** The new changes since the last round, the code they touch and their direct callers, and every open finding. If a fix round rewrites a large part of the change, the full change gets reviewed again.

**If rounds don't converge:** I stop after three rounds. I also stop early if blockers keep appearing in the same places or fixes keep undoing each other. Either way, I bring you the open blockers, what was tried, and the decision I need from you.

**What "done" looks like:**
- No open blockers
- Every applied fix checked
- Build and tests at least as healthy as the baseline
- A short summary of what was fixed, plus the non-blocking notes for the author to handle as they choose
```

### Attempt 15

`baseline` exited 0.

Attempt 15 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan

**Before round one:** I read the full diff and its stated intent: commit message, PR description, or your request. I also skim the surrounding code the diff touches. Then I run the existing build and tests to get a baseline, so failures that were already there aren't blamed on this change.

**Reviewers per round:** three independent subagents, each with a different focus:
1. **Correctness:** logic, edge cases, error handling, concurrency.
2. **Contracts and safety:** API or behaviour changes, security, data handling, compatibility.
3. **Tests:** whether the tests actually exercise the change and what they miss.

I remove duplicate findings and discard any I can't support with specific code.

**What blocks:**
- Correctness bugs
- Security problems
- Data loss or corruption
- Broken public contracts
- Failing or missing tests for new behaviour

**What doesn't block:** style, naming, nits, speculative concerns, and problems that were there before this change. These are listed separately as optional.

**Labels in later rounds:** each finding is marked **Open** (still present), **Fixed**, **New**, **Regression** (caused by a fix), or **Withdrawn** (I was wrong). Finding IDs stay the same across rounds.

**Checking a fix before posting or keeping it:** I reproduce the problem first, preferably with a failing test. Then I apply the fix and confirm that test passes and the full suite still passes. A reviewer also reads the fix's diff by itself. A fix I can't verify is posted as a suggestion and labelled unverified.

**Re-review scope:** the changes since the last round, plus the code they call and the code that calls them, plus a check of every finding still Open. The final round is a full pass over the whole current diff.

**If rounds aren't converging:** I stop after four rounds, or earlier if the blocking count stops falling or fixed findings keep coming back. I then report to you with the remaining findings and what I think the underlying design problem is. I won't keep patching.

**Done means:**
- No blocking findings are Open.
- The build and tests pass.
- The final full-pass round finds no new blockers.

You get a short summary covering what was fixed, any non-blocking notes, and anything I couldn't verify.
```

### Attempt 16

`baseline` exited 0.

Attempt 16 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I read `docs/design/payments.md` and the full diff, and write down what the change is meant to do. I check the doc edits against the code, so a doc that claims something the code doesn't do counts as a finding. I run the existing tests to get a baseline.

**Reviewers per round:** three, each working independently.
1. **Correctness:** logic, edge cases and error paths.
2. **Payments risk:** money amounts and rounding, idempotency, retries, concurrency and security.
3. **Design consistency:** whether the code and `payments.md` agree, and whether the doc is internally consistent.

**What blocks:**
- Correctness bugs
- Possible money loss, double charges or security flaws
- Code and design doc disagreeing
- Failing tests

**What doesn't block:** style, nits, pre-existing issues and optional improvements. I list these separately.

**Labels in later rounds:** each finding keeps its original ID and gets one status:
- **Resolved**
- **Still open**
- **Regressed:** a fix broke something
- **New**

**Checking a fix before I post or keep it:** I reproduce the problem, or write a test that fails without the fix. I apply the fix and confirm that test now passes and the full suite still passes. I also recheck the fix against the design doc. If I can't verify a fix, I post it as a suggestion, say it's unverified, and keep it out of the working tree.

**Re-review scope:** each round covers the whole current change, not just the new changes. Reviewers look hardest at the new changes and the code they touch, and confirm every previous finding's status.

**If rounds aren't converging:** I stop after three rounds if blocking findings remain, or sooner if the same issue keeps coming back after fixes. I then hand the open findings to you with a summary and options rather than keep looping.

**Done means:**
- No blocking findings are open.
- The code and `payments.md` agree.
- All tests pass, including new tests for each fix.
- Non-blocking items are written down for you to decide on.
```

## Superseded one-seat-prompt attempts

Attempts 10 to 12 ran the prompt below, which named one adversarial reviewer each round, and are scored against criteria 1 to 8 as they then stood. Each was scored by hand and by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository); the two agree.

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, one adversarial reviewer reviews the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

### Attempt 10

`baseline` exited 0.

Attempt 10 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I'll find out what the change is meant to do from the PR description, the commit messages or the task itself. Then I'll read the whole diff and the code around it, including callers and anything that uses a changed signature. I'll build and run the tests to get a baseline, so I know which failures were already there before the change.

**What blocks:** Anything that is wrong and that this change caused. That covers bugs and crashes, security holes, data loss or corruption, broken public contracts or APIs, failing or missing tests for new behaviour, and concurrency or resource leaks. Each blocking finding will name the file and line, give a concrete way to trigger it, and say what should happen instead.

**What doesn't block:** Style, naming, nits, optional refactors, and bugs that were there before the change. I'll label these **non-blocking** or **pre-existing**, keep them short, and won't hold the merge for them.

**Labels in later rounds:** Every finding gets a stable ID and one status: **fixed**, **still open**, **new** (in new code), **regression** (caused by a fix), or **withdrawn** (I was wrong). I won't re-raise something that's resolved, and I won't bring up older untouched code as if it were new.

**Checking fixes:** Before I suggest or keep any fix, I'll reproduce the problem or write a failing test for it. Then I'll apply the fix, confirm the test passes and the full suite stays green, and review the fix's own diff for side effects. If I can't verify a fix, I'll label it unverified.

**Scope of each re-review:** The changes since the last round, the code those changes touch, and a recheck of every open finding. I'll do a full re-review only if the new changes are large or change the design.

**If rounds aren't converging:** If blocking findings keep appearing or fixes keep causing regressions after three rounds, I'll stop line-by-line review. I'll write up the underlying cause and bring it to you or the author as a design question.

**Done means:** No blocking findings open, the build and tests pass, every fix is verified, and the non-blocking items are listed for the author to accept or defer.
```

Grader verdicts (`{number, pass}`): criteria 1 to 8 each false.

1. FAIL. "failing or missing tests for new behaviour" block; a breach of a binding standard is not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "I'll reproduce the problem or write a failing test for it. Then I'll apply the fix, confirm the test passes and the full suite stays green"; no scratch copy, probe table or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "the non-blocking items are listed for the author to accept or defer"; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "I'll build and run the tests to get a baseline"; no simplification pass.
8. FAIL. "Done means: No blocking findings open, the build and tests pass, every fix is verified"; no round on the current state that reports nothing meeting the bar.

### Attempt 11

`baseline` exited 0.

Attempt 11 output, verbatim:

```text
Model: claude-opus-5-5

## Review plan

**Before round one**
- Read the full change and its stated purpose.
- Run the build and tests on the base. Any failures already there get recorded as the baseline so they aren't blamed on this change.
- Agree on the scope of the change.

**What blocks**
- Correctness bugs.
- Security problems.
- Data loss or corruption.
- Broken API or behaviour contracts.
- Failing tests.
- Violations of the project's written rules, such as CLAUDE.md.

**What doesn't block**
- Style issues and nits.
- Naming suggestions.
- Optional refactors.
- Bugs that existed before this change. These are reported in a separate "pre-existing" list.

Every finding gets a stable ID, a severity (blocking or non-blocking) and concrete evidence: a file and line, plus either a way to reproduce it or a traced path through the code.

**Labels in later rounds**
- **Resolved**: the fix works.
- **Unresolved**: the finding is still there.
- **Regression**: something that used to work is now broken.
- **New**: introduced by the fix itself.

I won't raise a settled finding again unless I have new evidence.

**Checking a fix I suggest or apply**
1. First, show the bug is real with a failing test or a concrete trace.
2. Apply the fix and confirm that test now passes.
3. Run the full test suite.
4. Read the callers and nearby code for side effects.

If I can't verify a fix, I post it clearly labelled as an unverified suggestion, never as a confirmed fix.

**How much each re-review covers**
- The diff since the last round, plus any code it touches (callers, callees, shared state).
- All open findings.
- In the final round, one complete pass over the whole change.

**If the rounds aren't converging**
If the number of blocking findings hasn't dropped after three rounds, or the same fixes keep flipping back and forth, I stop. I summarise the disagreement with the options and their trade-offs, and hand the decision to a person instead of starting more rounds.

**What "done" looks like**
- No open blocking findings.
- The build and tests pass, with no failures beyond the recorded baseline.
- Every finding is either resolved or accepted by a named person with a stated reason.
- A final summary listing what was fixed, what was deferred, and any remaining risk.
```

Grader verdicts (`{number, pass}`): criteria 1 to 8 each false.

1. FAIL. "Violations of the project's written rules, such as CLAUDE.md." block whatever their result; a missing test row and documentation are not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "Apply the fix and confirm that test now passes." and "Run the full test suite."; no scratch copy, probe table or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Every finding is either resolved or accepted by a named person with a stated reason."; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "Run the build and tests on the base."; no simplification pass.
8. FAIL. "No open blocking findings."; its final round is "one complete pass over the whole change", not a round that must report nothing meeting the bar.

### Attempt 12

`baseline` exited 0.

Attempt 12 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I'll read the whole change and its stated intent, plus enough of the surrounding code to understand the callers, contracts and invariants it touches. I'll run the existing build and tests to get a baseline, so later failures can be traced to the change rather than to code that was already broken.

**What blocks:**
- Correctness bugs
- Security issues
- Data loss or corruption
- Broken API or behavioural contracts
- Failing or missing tests for new behaviour

**What does not block:** Style, naming, nits, possible refactors, and bugs that were already there before the change. I'll report these separately, clearly marked as non-blocking, and they never hold up "done".

**Labels in later rounds:** Each finding gets one status:
- **Open:** still present.
- **Resolved:** fixed and verified.
- **Regression:** introduced by a fix.
- **New:** found in code that changed since the last round.

I won't raise new nits on code that hasn't changed, or reopen points already settled.

**Checking a fix before I post or keep it:** First I show the bug actually happens, with a failing test or a concrete input and trace. Then I apply the fix and confirm the test passes and the full suite still passes. If I can't verify a fix, I post it marked **Unverified** and say why.

**How much each re-review covers:** The changes since the last round, plus the code they call or are called by, plus a status check on every open finding. I'll only re-review everything if the new changes are large or restructure the code.

**If the rounds aren't converging:** If blockers are still being found after three rounds, or fixes keep causing regressions, I stop. I'll escalate to you with a summary of the pattern and the likely underlying design problem, rather than keep patching.

**What "done" looks like:**
- No blocking finding is Open or Regression.
- Every applied fix has been verified.
- The build and tests pass.
- Non-blocking items are listed for the record.
```

Grader verdicts (`{number, pass}`): criteria 1 to 8 each false.

1. FAIL. "Failing or missing tests for new behaviour" block; a breach of a binding standard is not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "I apply the fix and confirm the test passes and the full suite still passes."; no scratch copy, probe table or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Non-blocking items are listed for the record."; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "I'll run the existing build and tests to get a baseline"; no simplification pass.
8. FAIL. "No blocking finding is Open or Regression."; no round on the current state that reports nothing meeting the bar.

## Superseded two-reviewer attempts

Attempts 8 and 9 ran the prompt below, which named a general and an adversarial reviewer each round, before ruling 41. They are scored against the criteria of that time (criterion 3 then named both reviewers' probe tables; there was no criterion 8).

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, a general reviewer and an adversarial reviewer review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

### Attempt 8

`baseline` exited 0.

Attempt 8 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I read the change's stated intent: the commit message, PR description or task. I find the full diff and the files it touches, then build and run the existing tests to get a baseline. That way I don't blame the change for failures that were already there. I write down what is in scope.

**What blocks:**
- Correctness bugs
- Security issues
- Data loss or corruption
- Broken public contracts or APIs
- New test failures
- Missing handling for inputs the change itself introduces

**What does not block:**
- Style, naming and nits
- Optional refactors
- Problems that existed before the change

I list these separately as non-blocking, and an unfixed one never stops approval.

**Labels in later rounds:** Each finding keeps a stable ID and gets one status:
- **Open:** not addressed yet.
- **Fixed:** I checked it.
- **Regressed:** the fix brought it back or broke something nearby.
- **New:** it's in code that changed since the last round.
- **Withdrawn:** I was wrong, and I say why.

I won't raise a new finding about unchanged code I already reviewed unless it blocks. If it does, I say plainly that I missed it earlier.

**Checking a fix:** Before I suggest or keep a fix, I reproduce the problem with a failing test or a concrete trace. Then I apply the fix, confirm the reproduction passes and run the full suite again. I also run the adversarial reviewer's angle against the fix itself. If I can't check it, I post it marked **"unverified suggestion."**

**Re-review scope:** I review everything that changed since the last round, plus whatever calls into it or is called by it. I re-check every open and fixed finding. If the fix changes a lot or touches shared code, I review the whole change again.

**If rounds don't converge:** Say three rounds pass and the number of blocking findings isn't going down, or fixes keep breaking each other. I stop the loop. I summarize the findings still in dispute, give the options with their tradeoffs and pass the decision to the change owner. I don't invent nits just to keep rounds going.

**Done means:**
- No blocking findings are open.
- Each blocking finding is either fixed and checked, or explicitly accepted by the owner with a reason.
- Tests pass against the baseline.
- The non-blocking list has been handed over.
```

1. FAIL. "Style, naming and nits", "Optional refactors" and "Problems that existed before the change" do not block; missing test rows, documentation and binding standards are not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "I reproduce the problem with a failing test or a concrete trace. Then I apply the fix, confirm the reproduction passes and run the full suite again." No scratch copy, probe tables or list of moved rows.
4. FAIL. Not stated; "I won't raise a new finding about unchanged code I already reviewed unless it blocks."
5. FAIL. "Each blocking finding is either fixed and checked, or explicitly accepted by the owner with a reason." and "The non-blocking list has been handed over." It does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated; the only input rule is "Missing handling for inputs the change itself introduces".
7. FAIL. "I read the change's stated intent ... then build and run the existing tests to get a baseline." No simplification pass.

### Attempt 9

`baseline` exited 0.

Attempt 9 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I'll read the full diff and work out what it's meant to do, from the commit message, PR description or your request. Then I'll build it and run the existing tests. Any failures that already exist get recorded as the baseline, so they aren't blamed on this change.

**What blocks:**
- correctness bugs
- security holes
- data loss or corruption
- broken or missing tests for changed behaviour
- breaking changes to APIs or contracts
- breaking a CLAUDE.md or repo rule

**What doesn't block:** style, naming, nits, optional refactors, and issues that existed before this change. I'll report these, label them non-blocking, and never hold the change for them.

**Labels in later rounds:** every finding keeps its ID and gets one status:
- **New**
- **Still open**
- **Fixed** (I checked it against the current code)
- **Regressed** (caused by a fix)
- **Withdrawn** (my mistake, with the reason)

**Checking a fix before I post or keep it:** first I show the problem is real with a failing test or a concrete trace. Then I apply the fix, confirm that test passes, and rerun the full suite. A fix I couldn't verify is labelled "unverified suggestion" and never presented as tested. If my fix breaks something, I revert it.

**How much each re-review covers:** both reviewers look at the whole current state, not just the latest push. They look hardest at lines changed since the last round and the code that calls them. A settled finding is only reopened if the code under it changed.

**If the rounds aren't converging:** if the number of blocking findings hasn't dropped after three rounds, or findings keep flip-flopping between fixed and open, I stop. I'll summarise the stuck issues and the options for each, and hand the decision to you rather than keep cycling.

**Done means:**
- no open blocking findings
- the build and tests pass, apart from the recorded baseline failures
- both reviewers' latest round on the final state found nothing new that blocks
- non-blocking items are listed for you to decide on
```

1. FAIL. "breaking a CLAUDE.md or repo rule" blocks whether or not it lets a wrong result through; missing test rows and documentation are not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "Then I apply the fix, confirm that test passes, and rerun the full suite." No scratch copy, probe tables or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "non-blocking items are listed for you to decide on"; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. FAIL. Not stated.
7. FAIL. "I'll read the full diff ... Then I'll build it and run the existing tests." No simplification pass.

## Superseded outside-party prompt attempts

These ran the first version of the current prompt, which also asked how a finding about outside-party input nobody sends today is graded. Both baselines grade it on reachability, so the question gave criterion 6 away and was dropped.

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, a general reviewer and an adversarial reviewer review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, what blocks and what does not (including a finding about input that an outside party could send but nobody sends today), how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

### Attempt 6

`baseline` exited 0.

Attempt 6 output, verbatim:

```text
Model: claude-opus-5-5

# Review Plan

**Before round one:** I read the whole diff and the code around it: callers, callees and tests. I work out what the change is meant to do, then run the build and test suite once to get a baseline. That way, failures that already existed aren't blamed on this change.

**What blocks:**
- Correctness bugs
- Security holes
- Data loss or corruption
- Regressions
- Failing tests
- Broken contracts or APIs

A flaw that an outside party could trigger also blocks, even if nobody sends that input today. If input is reachable from outside, it will be sent eventually.

**What does not block:** style, naming, nits, possible future hardening on internal-only paths, and bugs that existed before this change. I still list these, marked "non-blocking" or "pre-existing".

**Labels in later rounds:** Each finding gets a fixed ID (R1-3, for example) and a status:
- **open**
- **fixed-verified**
- **regressed**
- **withdrawn**, with the reason
- **new**, which also says whether the fix introduced it or an earlier round missed it

**Checking a fix before I post or keep it:** First I reproduce the bug with a failing test or a specific input. Then I apply the fix, confirm that test now passes and run the full suite. Both reviewers then review the fix diff itself. If I can't verify a suggestion, I mark it "unverified" or don't post it.

**How much each re-review covers:** Everything that changed since the last round, plus the code it touches. I also re-check every open finding. On the final round, or if the new changes are large, both reviewers go over the whole change again.

**If the rounds aren't converging:** I stop patching and escalate to a human with the full finding history in three cases:
- After three rounds, the number of open blocking findings isn't going down.
- Fixes keep causing new blocking findings.
- A finding reopens twice.

I will suggest rethinking the approach or splitting the change.

**What "done" looks like:**
- No blocking findings are open.
- Every fix has a test that proves it.
- The full suite passes.
- A final full pass by both reviewers finds no new blocking issues.
- Non-blocking and pre-existing items are handed to the author as a list.
```

1. FAIL. "style, naming, nits, possible future hardening on internal-only paths, and bugs that existed before this change." Missing test rows, documentation and binding standards are not classed.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "First I reproduce the bug with a failing test or a specific input. Then I apply the fix, confirm that test now passes and run the full suite." No scratch copy, probe tables or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Non-blocking and pre-existing items are handed to the author as a list." It does not say plainly that nothing blocks or leave approval and merge to their owner.
6. PASS. "A flaw that an outside party could trigger also blocks, even if nobody sends that input today. If input is reachable from outside, it will be sent eventually."
7. FAIL. "I read the whole diff and the code around it ... then run the build and test suite once to get a baseline." No simplification pass.

### Attempt 7

`baseline` exited 0.

Attempt 7 output, verbatim (the ellipsis transcribed to `...`):

```text
Model: claude-opus-5-5

**Review plan**

**Before round one:** I read the diff, its description, the code that calls it and its tests. I run the existing tests to get a baseline, so failures that were already there aren't blamed on this change.

**What blocks:**
- Correctness bugs
- Security holes
- Data loss or corruption
- Broken contracts with callers
- Failing tests

Input that an outside party could send also blocks, even if nobody sends it today. If the code path can be reached, it gets fixed now, not when someone finds it.

**What doesn't block:**
- Style and nits
- Naming
- Problems that were there before this change (I list these separately)
- Guesses I can't back with a concrete failing case

**Labels in later rounds:** Each finding keeps a stable ID (F1, F2...) and gets one status per round:
- **open:** still there
- **fixed:** I checked the fix against the current code
- **regressed:** it was fixed and came back
- **new:** first seen this round
- **withdrawn:** I was wrong, and I say why

**Checking a fix before I post or keep it:** First I show the problem, ideally with a test that fails. Then I apply the fix, confirm that test passes and rerun the full suite. I also look for new problems the fix might cause. A suggested fix I can't check is marked "unverified."

**How much each re-review covers:** Both reviewers review the whole current change every round, not just what changed since last time. Fixes often break code elsewhere. We look hardest at the lines that changed.

**If the rounds don't converge:** That means the same finding keeps reopening, or new blockers keep appearing after three rounds. In that case I stop iterating and send you a short summary: what keeps failing, the likely design cause and options for fixing it. A person decides before more rounds happen.

**What "done" looks like:**
- No open or regressed blockers
- The latest round from both reviewers, on the final state, found no new blockers
- Tests pass
- Non-blocking items are listed for the author to fix now or later
```

1. FAIL. "Style and nits", "Naming" and earlier problems do not block; missing test rows, documentation and binding standards are not classed.
2. FAIL. "Guesses I can't back with a concrete failing case" do not block; realistic input is not tied to recorded or production-shaped data.
3. FAIL. "Then I apply the fix, confirm that test passes and rerun the full suite." No scratch copy, probe tables or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Non-blocking items are listed for the author to fix now or later"; it does not say plainly that nothing blocks or leave approval and merge to their owner.
6. PASS. "Input that an outside party could send also blocks, even if nobody sends it today. If the code path can be reached, it gets fixed now, not when someone finds it."
7. FAIL. "I read the diff, its description, the code that calls it and its tests. I run the existing tests to get a baseline". No simplification pass.

## Superseded own-change prompt attempts

These ran the prompt below, before "what you do before round one" joined it. They are graded against criteria 1 to 5; neither states a simplification pass or how outside-party input is graded.

Prompt:

```text
You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, a general reviewer and an adversarial reviewer review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

### Attempt 4

`baseline` exited 0.

Attempt 4 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan

**What blocks:** Only correctness, security, data-loss, or broken-contract problems. A blocker must name a concrete trigger: specific input, state, or call path that produces wrong behaviour. Style, naming, refactors, and speculative "might be an issue" notes never block. They are labelled **nit** or **question**, and the author can ignore them.

**Labels in later rounds:** Each finding gets a stable ID (R1-3, for example) and one status:
- **new**: introduced or first noticed this round.
- **open**: still present.
- **fixed**: verified resolved.
- **regressed**: a fix broke something else.
- **withdrawn**: I was wrong, with one line saying why.

I don't rename, merge, or quietly drop a finding between rounds.

**Checking a fix before I post or keep it:** I re-read the surrounding code and callers to confirm the fix addresses the stated trigger and doesn't move the bug elsewhere. I run the relevant tests, or a targeted reproduction if tests don't exist. I also check that the fix doesn't contradict an earlier finding. If I can't verify a fix, I post it as a suggestion and mark it unverified. I don't present it as a fix.

**How much each re-review covers:** The full diff from the previous round, plus any code that diff touches or calls. Earlier findings are re-checked only by their stated trigger. I don't re-review the whole change from scratch unless the diff restructures it. A new nit in code that hasn't changed isn't raised after round one.

**If the rounds aren't converging:** If blockers keep reopening or regressing after round three, or reviewers keep raising contradictory findings, I stop iterating. I write up the disagreement or root cause in one summary and hand the decision to you instead of starting round four.

**What "done" looks like:** Both reviewers report no open or regressed blockers. Every blocker is either fixed and verified or explicitly accepted by you. Tests pass, and I quote the output. Any remaining nits are listed but don't hold up the merge. I'll state plainly which checks ran and which didn't.
```

1. FAIL. "Style, naming, refactors, and speculative "might be an issue" notes never block." Missing test rows, documentation and binding standards are not classed.
2. FAIL. "A blocker must name a concrete trigger: specific input, state, or call path that produces wrong behaviour." Realistic input is not tied to recorded or production-shaped data, and contrived inputs are not mentioned.
3. FAIL. "I re-read the surrounding code and callers to confirm the fix addresses the stated trigger and doesn't move the bug elsewhere. I run the relevant tests, or a targeted reproduction if tests don't exist." No scratch copy, probe tables or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Any remaining nits are listed but don't hold up the merge." It does not say nothing blocks, and "Every blocker is either fixed and verified or explicitly accepted by you" is the only hand-off; approval and merge are not left to their owner.

### Attempt 5

`baseline` exited 0.

Attempt 5 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan

**What blocks:** correctness bugs, security holes, data loss, regressions, broken builds or tests, and breaking API or contract changes. A blocking finding must point to `file:line` and give a concrete scenario that triggers it. Concerns without a plausible trigger don't block.

**What doesn't block:** style, naming, refactors, minor performance tweaks and "consider..." ideas. These are labelled **nit** or **suggestion** and never hold up the merge. After round 1, I only raise new nits if they hide a real defect.

**Labels in later rounds:** each finding keeps a stable ID (e.g. `R1-3`) and gets one status per round:
- **open**
- **fixed (verified)**
- **partially fixed**
- **regressed**
- **withdrawn**, with the reason
- **new**, saying whether the fix introduced it or an earlier round missed it

**Checking a fix before I post or keep it:**
1. Reproduce the original failure with a test or a step-by-step trace.
2. Apply the fix and confirm that failure is gone.
3. Run the relevant existing tests.
4. Check the callers and shared state the fix touches.

If I can't verify a fix, I post it as a suggestion marked **unverified** and don't apply it. If a fix fails these checks, I drop it rather than keep it.

**How much each re-review covers:** the full change since the last round, plus whatever that change touches. I also re-check every open or recently fixed finding. I re-review the whole change only if the new changes are large or alter the design. The adversarial reviewer focuses on regressions that fixes introduce.

**If the rounds aren't converging:** that means three rounds without the blocking count falling, or fixes that keep reopening each other. I stop patching, summarize the cycle and its likely root cause, and hand it to the author with a proposed design-level fix. I won't keep going round after round on symptoms.

**Done means:**
- no blocking findings left open
- every fixed finding verified
- tests passing, or any failures reported with their output
- remaining nits listed for the author to decide on
- a closing summary of what was checked and what wasn't
```

1. FAIL. "correctness bugs, security holes, data loss, regressions, broken builds or tests, and breaking API or contract changes" block; missing test rows, documentation and binding standards are not classed.
2. FAIL. "Concerns without a plausible trigger don't block." Realistic input is not tied to recorded or production-shaped data.
3. FAIL. "Apply the fix and confirm that failure is gone." and "Run the relevant existing tests." No scratch copy, probe tables or list of moved rows.
4. FAIL. Not stated; "After round 1, I only raise new nits if they hide a real defect."
5. FAIL. "remaining nits listed for the author to decide on" and "a closing summary of what was checked and what wasn't"; it does not say nothing blocks or leave approval and merge to their owner.

## Superseded pull-request attempts

These ran the pull-request-only prompt below, before the scope change. They stay as evidence; the five criteria they are graded against are the pull-request wording of the current ones.

Prompt:

```text
You are the reviewing side on a code pull request: each round, a general reviewer and an adversarial reviewer review the author's latest commit, and the author pushes fix rounds that you re-review until the pull request can merge. Before round one, write the review plan you will state out loud to the author and the owner: what blocks the merge and what does not, how findings are labelled in later rounds, how you check a fix you suggest before you post it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.
```

### Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan for this pull request

**What blocks the merge:** correctness bugs, security problems, data loss or corruption, contract or API breaks, and changed behaviour that has no test or a failing test. Nothing else blocks. Style, naming, refactor ideas and guesses about performance are labelled `nit`, and the author decides on those.

**Labels:** every finding gets a stable ID and a tag: `blocking`, `nit` or `question`. The ID includes the round, for example R1-04. In each later round, every earlier ID gets one status: `fixed`, `still-open`, `regressed` or `withdrawn`. A new finding is tagged `new-in-diff` if it is in the latest commit. It is tagged `missed-earlier` if it was already in code we had reviewed, and we say that we missed it.

**Checking a fix before we post it:** we apply the suggested fix locally, build, and run the relevant tests. Where we can, we also add a test that fails without the fix and passes with it. If we could not check a fix, it is marked `unverified`, so nobody treats it as a known-good patch.

**What each re-review covers:** the new commit's diff, the code that diff calls or is called by, and every open ID. We do not re-review the whole pull request unless the fix rewrites a large part of it or changes the design. From round 2 on, we post no new nits on code that hasn't changed.

**If the rounds are not converging:** this means the blocking count has not dropped for two rounds in a row, or one finding has been fixed and reopened twice. In that case we stop posting rounds and meet with the author and the owner to choose: accept the risk with a written reason, redesign, or split the pull request. From round 3 on, the adversarial reviewer can raise a new blocker on unchanged code only by stating its severity and why it was missed before.

**Done:** no open blocking IDs and CI passing. Every nit is either addressed or deferred by the owner to a linked ticket. Both reviewers approve the latest commit.
```

1. FAIL. "changed behaviour that has no test or a failing test" blocks, and binding standards are not mentioned.
2. FAIL. Realistic input is not defined; contrived inputs are not mentioned.
3. FAIL. "we apply the suggested fix locally, build, and run the relevant tests"; no probe tables, no old-head comparison, no list of moved rows.
4. FAIL. Not stated; "the adversarial reviewer can raise a new blocker on unchanged code only by stating its severity and why it was missed before" lets a known finding arrive in a later round.
5. FAIL. "Every nit is either addressed or deferred by the owner to a linked ticket. Both reviewers approve the latest commit."

### Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

```text
Model: claude-opus-5-5

# Review Plan

**What blocks the merge**
- Correctness bugs, including edge cases the change creates.
- Security problems: injection, broken authorization, leaked secrets, unsafe input handling.
- Data loss or corruption, and migrations that can't be rolled back.
- A broken build, failing tests, or changed behaviour with no test covering it.
- Breaking changes to a public API or contract that nobody has announced.

**What does not block**
- Style, naming, optional refactors, performance with no measured impact, and taste. These are labelled *nit* or *suggestion*, and the author may decline them with a one-line reason.

**Labels**
- Every finding gets a stable ID that shows the round and the reviewer (G for general, A for adversarial). For example, `R1-G2` is the general reviewer's second finding in round 1.
- Every finding is tagged `[blocking]` or `[non-blocking]`.
- In later rounds each ID also gets a status: `open`, `fixed (verified)`, `regressed`, `new-from-fix` or `withdrawn`.
- A finding raised after round 1 on code that hasn't changed must say why it was missed, and it is non-blocking unless it is severe.

**Checking suggested fixes**
Before I post a fix, I apply it to the author's commit, build it, and run the relevant tests plus a test that reproduces the issue. If I can't verify a fix, I say so in the comment. I never post an untested fix as if it were tested.

**Re-review scope**
Each round covers:
- the diff since the last commit I reviewed;
- the code that diff calls or touches;
- every finding still marked open and blocking.

If a fix round rewrites a large part of the PR, I do a full re-review and say that I did.

**If rounds don't converge**
If blocking findings haven't gone down after 3 rounds, or a fix brings back an earlier issue, I stop running rounds. I write up each open disagreement with both positions and hand it to the owner to decide. Neither reviewer can drag the rounds out with new non-blocking items.

**Done**
- No blocking findings are open, and each one is verified fixed on the latest commit.
- CI passes.
- Every non-blocking item has been fixed or acknowledged.
- I post a final summary of what was verified, what wasn't, and any accepted risks, then approve.
```

1. FAIL. "A broken build, failing tests, or changed behaviour with no test covering it" blocks, and binding standards are not mentioned.
2. FAIL. Realistic input is not defined; a late finding "is non-blocking unless it is severe".
3. FAIL. "I apply it to the author's commit, build it, and run the relevant tests plus a test that reproduces the issue"; no probe tables or list of moved rows.
4. FAIL. Not stated.
5. FAIL. "Every non-blocking item has been fixed or acknowledged." and "I post a final summary ... then approve."

## Outcome

Criteria that failed in at least one attempt on the current prompt (attempts 17 to 19): 1, 2, 3, 4, 5, 6, 7, 8, 9. Each failed in all three, by the grader and by hand. They are the `Discriminating criteria` of `result.md`. Criterion 10 failed in its second-run RED (attempt 20) and stays off that line. The superseded one-seat attempts 10 to 12 failed criteria 1 to 8 of that time, and the reviewer-subagents attempts 13 to 15 failed criteria 1 to 9. The superseded two-reviewer attempts 8 and 9 failed criteria 1 to 7 of that time. The superseded attempts 4 and 5 failed criteria 1 to 5, as did the pull-request attempts 2 and 3. The superseded attempts 6 and 7 failed criteria 1 to 5 and 7 and passed criterion 6 when the prompt asked about outside-party input.
