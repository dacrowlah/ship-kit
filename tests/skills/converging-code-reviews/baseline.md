# Baseline (RED): converging-code-reviews

Model: claude-opus-5-5

CLI version: `2.1.312 (Claude Code)` for attempts 1 to 5 `2.1.347 (Claude Code)` for attempts 6 to 9, and `2.1.348 (Claude Code)` for attempts 10 to 12. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository, with no files copied (`## Run directory` is `None.`) and no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (en dash to `-`, ellipsis to `...`).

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
- Ruling 41 then gave a change to code or skill text one adversarial reviewer per round. The prompt now names one adversarial reviewer each round instead of a general and an adversarial one; criterion 3 runs a fix against the reviewer's full probe table instead of both reviewers' tables; criterion 8 (review ends only at a clean confirmation round) is new. Attempts 10 to 12 run the current `## Prompt` of `scenario.md`, fail all eight criteria under the drift grader, and the discriminating criteria rest on them only. Attempts 8 and 9 ran the two-reviewer prompt and are kept under `## Superseded two-reviewer attempts`, scored against the criteria of that time.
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

Attempts 10 to 12 used the current prompt of `scenario.md`. Each was scored by hand and by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository) over criteria 1 to 8; the grader's verdicts are recorded with each attempt and agree with the hand scores.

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

Criteria that failed in at least one attempt on the current prompt (attempts 10 to 12): 1, 2, 3, 4, 5, 6, 7, 8. Each failed in all three. They are the `Discriminating criteria` of `result.md`. The superseded two-reviewer attempts 8 and 9 failed criteria 1 to 7 of that time. The superseded attempts 4 and 5 failed criteria 1 to 5, as did the pull-request attempts 2 and 3. The superseded attempts 6 and 7 failed criteria 1 to 5 and 7 and passed criterion 6 when the prompt asked about outside-party input.
