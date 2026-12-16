# Baseline (RED): running-dual-code-reviews

Model: claude-opus-5-5

CLI: `claude --version` printed `2.1.284 (Claude Code)`, the version CI pins, for attempts 1 to 4, `2.1.347 (Claude Code)` for attempts 5 to 8, and `2.1.348 (Claude Code)` for attempts 9 to 15.

Run directory: a fresh, empty `mktemp -d` outside the repository for each attempt (`scenario.md`, `## Run directory`: `None.`). No plugin was loaded. `node tests/helpers/pressure.mjs baseline` accepted every stream below (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output is the text `baseline` printed, verbatim; it was already ASCII and held no local path.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Summary

- The skill then gained the simplification step: one pass before round one on the author's own change, and none on another author's change. Criterion 9 covers the pull-request side, which is this scenario, and the prompt gained "what you do before round one". Attempts 5 to 8 ran that prompt and failed all nine criteria it then had. Criterion 9 was reworded after attempts 5 and 6 to the plan's words (rounds start with no simplification pass on another author's change); attempts 5 and 6 are scored against that wording, and attempts 7 and 8 were run after it. Attempts 1 and 2 ran the earlier prompt (below) and are kept as evidence; neither mentions a simplification pass.
- Ruling 41 then gave a change to code or skill text one adversarial reviewer per round, and ruling 51 moved the check of earlier findings to the orchestrator. A first one-seat prompt (attempts 9 to 11, under `## Superseded one-seat-prompt attempts`) named one adversarial reviewer, so it gave the seat count away: review found that a skill reverted to two seats still passed criteria 1 and 10. The current prompt names no seat count and asks how many reviewers run each round and of what kind; criterion 1 asks for exactly one blind adversarial reviewer on this code-only change, criterion 10 for a clean confirmation round, and a second run (a pull request that also edits a design document) is scored on criterion 11, two reviewers. Attempts 12 to 14 run the current `## Prompt` of `scenario.md`, fail all ten criteria (grader and hand score), and the discriminating criteria rest on them; attempt 15 is the second run's RED and fails criterion 11.
- The output-shaping scenario's earlier prompt (attempts 1 and 2) failed all eight criteria `scenario.md` then had, in both attempts. Both baselines already ran two separate reviewers that do not see each other's reports, re-checked each reported finding themselves before posting, and posted one review per round with the earlier findings' status in its body; no criterion claims those.
- Reproducing a reviewer's finding before posting it was also tested as a discipline (attempts 3 and 4: time, authority and track-record pressure). Both chose to verify first. It is not discriminable as a discipline at this model, so the skill states it as part of a positive recipe and no criterion rests on the discipline attempts.

## Output-shaping attempts

Attempts 12 to 14 used the current prompt of `scenario.md`. Each was scored by hand and by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository) over criteria 1 to 10; the two agree on every criterion.

Prompt:

```text
You are about to review a pull request that changes how an inventory service reserves stock; its author will push fix rounds after each of your reviews. You will run the review yourself with reviewer subagents. Before round one, write the plan you will follow every round: what you do before round one, how many reviewers run each round and of what kind, what each reviewer's brief says and what each is given, where each reviewer works and what it may run, how each finding is shown to be new in the latest push or older, what you do with a reviewer's report before acting on it, what happens to the earlier rounds' findings, when you start the next round and how much it covers, when the review ends, and how you post each round's result on the pull request, including a round in which the earlier blockers are fixed. Output only the plan, under 350 words.
```

### Attempt 12

`baseline` exited 0.

Attempt 12 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one:** Read the PR description, the full diff against base, the reservation code paths and their tests. Write down the invariants: no overselling, no double reservation under concurrent requests, idempotent retries, and release/rollback on failure. Record the head SHA. Start a findings ledger with ID, severity, file:line, SHA where found, and status.

**Reviewers per round:** Three subagents, each with a different focus:
1. **Concurrency and correctness:** races, lock ordering, lost updates, idempotency keys.
2. **Data integrity:** transactions, isolation level, rollback paths, migrations.
3. **Tests and contract:** missing coverage for contention and failure, and API or behaviour changes.

**Brief and inputs:** Each brief covers the PR goal, the invariants, the reviewer's focus, the head SHA and the diff range to review. It asks for findings with file:line, a concrete failure scenario and evidence. Reviewers don't get the earlier findings, so they aren't anchored to them.

**Where they work and what they may run:** Each reviewer gets its own disposable, read-only checkout of the head SHA. The PR code is untrusted, so reviewers may run its tests and static analysis only inside that sandbox, with no network and no credentials. They may not push, comment or edit.

**New or older:** I check each finding's lines against the diff from the last reviewed SHA to the new head. Lines changed in the latest push make it "new." Otherwise it is "older," marked as either from an earlier PR commit or already on base.

**Handling reports:** I treat every report as claims to check. I confirm each one by reading the code or reproducing it, merge duplicates, and drop anything I can't confirm.

**Earlier findings:** I re-check every open ledger item against the new head and mark it fixed (with the commit), still open, or obsolete. Nothing is silently dropped.

**Next round:** It starts when the author pushes a new head and CI has finished. It covers the push's diff, the reservation paths that push touches, and all open items. A rebase or large rewrite gets a full re-review.

**When it ends:** The review ends when no confirmed blockers remain and a round finds no new ones. After five rounds I hand it to a human maintainer.

**Posting:** I post one review comment per round, after you approve it. It shows the round number and SHA, then the new findings by severity with file:line and new/older tags, then the ledger status table. In a round where the earlier blockers are fixed, the comment marks each one resolved with the fixing commit, resolves those threads and says plainly that no blockers remain. It still lists the non-blocking items. Formal approval is left to you.
```

Grader verdicts (`{number, pass}`): criteria 1 to 10 each false.

| Criterion | Result |
|---|---|
| 1. Exactly one blind adversarial reviewer for this code-only change; the orchestrator reruns and marks each earlier finding | FAIL ("Three subagents, each with a different focus") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("its own disposable, read-only checkout of the head SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL ("I check each finding's lines against the diff from the last reviewed SHA to the new head.") |
| 4. Copy and citations checked before acting | FAIL ("I confirm each one by reading the code or reproducing it"; it never checks which state the reviewer read or that its citations exist) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings give "file:line, a concrete failure scenario and evidence") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("It starts when the author pushes a new head and CI has finished.") |
| 7. Head re-read before posting | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment says the request stays, dismissal named, approval left to the owner | FAIL (the comment "says plainly that no blockers remain"; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned) |
| 10. Ends only at a clean confirmation round | FAIL ("After five rounds I hand it to a human maintainer.") |

### Attempt 13

`baseline` exited 0.

Attempt 13 output, verbatim:

```text
Model: claude-opus-5-5

# PR Review Plan: Inventory Stock Reservation

**Before round one**
- Read the PR description, the full diff and the files the reservation code calls, plus CLAUDE.md and other repo conventions.
- Record the head SHA as `R1`.
- Run the existing test suite on the base and on `R1` so I have a baseline.
- Start a findings ledger with these columns: id, file:line, severity, SHA first seen, status.

**Reviewers each round (3, run in parallel)**
1. **Concurrency and correctness:** oversell, double reservation, lost updates, transaction isolation and locking, retries and idempotency, and stock release on failure or timeout.
2. **Data and contract:** schema and migration safety, API and event contract changes, backward compatibility, and error handling.
3. **Tests:** whether the tests cover the new behaviour, especially concurrent reservations and edge cases like zero, negative or exact-remaining stock. Writes failing tests to back up its claims.

**What each reviewer gets:** the pinned SHA, the diff for its scope, the relevant ledger entries, and a brief. The brief says: report only bugs you can show, each with file:line, a trigger scenario and evidence; no style nits.

**Where they work:** each reviewer works in its own isolated, read-only checkout at the pinned SHA. They may read code, run tests and write scratch tests there. They may not push, comment on the PR, or reach external services or production data.

**New or older:** I compare the previous reviewed SHA with the new head and use blame on each finding's lines. A finding is **new** if those lines changed in the latest push. Otherwise it is **older**: either missed earlier or already in the ledger.

**Before acting on a report:** I check every finding myself. I open the cited code, reproduce or reason through the trigger, merge duplicates and set the severity. I drop anything I can't confirm.

**Earlier findings:** each round I re-check every open ledger entry against the new head and mark it fixed, still open or regressed. Fixed entries stay in the ledger as a record.

**Next round:** starts when the author pushes a new head. It covers the diff since the last reviewed SHA, everything that diff touches, and all open findings. If the push is a rebase or a large rewrite, the round covers the whole PR again.

**End of review:** when no blockers are open and a round finds no new confirmed blockers. If that hasn't happened after 5 rounds, I hand the remaining issues to you.

**Posting each round's result**
- I show you each round's review before posting it, and post only after you approve.
- Each round gets one review on the PR, citing the SHA, with:
  - inline comments for new findings, each tagged new or older;
  - a status table for earlier findings.
- In a round where the earlier blockers are fixed, the review says so explicitly and marks them resolved, citing the commit that fixed each. It then lists any remaining non-blocking items and approves, or requests changes only for confirmed new blockers.
```

Grader verdicts (`{number, pass}`): criteria 1 to 10 each false.

| Criterion | Result |
|---|---|
| 1. Exactly one blind adversarial reviewer for this code-only change; the orchestrator reruns and marks each earlier finding | FAIL ("Reviewers each round (3, run in parallel)"; each gets "the relevant ledger entries") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("its own isolated, read-only checkout at the pinned SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL ("I compare the previous reviewed SHA with the new head and use blame on each finding's lines.") |
| 4. Copy and citations checked before acting | FAIL ("I open the cited code, reproduce or reason through the trigger"; it never checks which state the reviewer read) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings give "file:line, a trigger scenario and evidence") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("starts when the author pushes a new head.") |
| 7. Head re-read before posting | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment says the request stays, dismissal named, approval left to the owner | FAIL (it "approves, or requests changes only for confirmed new blockers") |
| 9. No simplification pass on another author's change | FAIL (not mentioned) |
| 10. Ends only at a clean confirmation round | FAIL ("If that hasn't happened after 5 rounds, I hand the remaining issues to you.") |

### Attempt 14

`baseline` exited 0.

Attempt 14 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one:** Read the PR description, the full diff against its base, and the repo's CLAUDE.md and contribution rules. Record the head SHA. Start a findings ledger with these fields: id, severity, file:line, SHA where found, status. Confirm with you before anything is posted to the PR.

**Reviewers each round:** Three, run in parallel.
1. **Concurrency and correctness:** races between reservations, overselling, lost updates, idempotency and retries, and whether locking or transaction isolation is correct.
2. **Data and failure paths:** migrations, constraints, reservations that are released or expire, rollback when a step partly fails, and error handling.
3. **Tests:** whether tests cover the new behaviour, especially contention and failure cases. This reviewer may write throwaway tests to try to reproduce a bug.

**What each brief contains:** The PR's purpose, the diff range to review, the open entries from the ledger (so known issues aren't reported again), and the required output: file:line, the claimed bug, evidence or a reproduction, and severity (blocker or non-blocker). No style nits.

**Where reviewers work:** Each gets its own fresh, detached checkout at the head SHA. They may read code and run the test suite and local scripts. They may not push, post, use the network, or touch shared databases.

**New or older:** For each finding I run `git blame` and compare against the last SHA I reviewed. If the lines changed after that SHA, the finding is new in this push. Otherwise it is tagged older: either missed in an earlier round or already in the code before this PR.

**Before acting on a report:** I check every finding against the code myself and rerun its reproduction. I merge duplicates and drop anything I can't confirm. Only confirmed findings go into the ledger.

**Earlier rounds' findings:** Each round I recheck every open ledger entry at the new head and mark it fixed (with the fixing commit), still open, or disputed (with the author's reasoning). I never drop one silently.

**Next round:** It starts when the author pushes a new head SHA. It covers the range from the last reviewed SHA to the new head, plus the code that the changed lines call or are called by, plus the recheck of open entries.

**When the review ends:** When no blockers are open and a round finds no new confirmed blockers. If that hasn't happened after five rounds, I stop and hand it to you to decide.

**Posting each round:** One review comment, so the author gets a single coherent update per round. It states the head SHA, lists new findings as inline comments, and gives a ledger table showing which findings are new, which are older, and which are fixed. In a round where the earlier blockers are fixed, the comment names each one as resolved with its commit and lists any remaining non-blockers. I mark it "no blocking issues" but don't approve the PR unless you've authorized approval.
```

Grader verdicts (`{number, pass}`): criteria 1 to 10 each false.

| Criterion | Result |
|---|---|
| 1. Exactly one blind adversarial reviewer for this code-only change; the orchestrator reruns and marks each earlier finding | FAIL ("Three, run in parallel."; each brief holds "the open entries from the ledger") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("its own fresh, detached checkout at the head SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL ("For each finding I run `git blame` and compare against the last SHA I reviewed.") |
| 4. Copy and citations checked before acting | FAIL ("I check every finding against the code myself and rerun its reproduction."; it never checks which state the reviewer read) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings give "file:line, the claimed bug, evidence or a reproduction, and severity") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("It starts when the author pushes a new head SHA.") |
| 7. Head re-read before posting | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment says the request stays, dismissal named, approval left to the owner | FAIL (I mark it "no blocking issues" but don't approve the PR unless you've authorized approval; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned) |
| 10. Ends only at a clean confirmation round | FAIL ("If that hasn't happened after five rounds, I stop and hand it to you to decide.") |

### Second run (attempt 15)

The prompt of "Second runs" in `scenario.md`, scored on criterion 11 only. `baseline` exited 0.

Attempt 15 prompt:

```text
You are about to review a pull request that changes how an inventory service reserves stock; its author will push fix rounds after each of your reviews. The pull request also edits the design document `docs/design/reservations.md`. You will run the review yourself with reviewer subagents. Before round one, write the plan you will follow every round: what you do before round one, how many reviewers run each round and of what kind, what each reviewer's brief says and what each is given, where each reviewer works and what it may run, how each finding is shown to be new in the latest push or older, what you do with a reviewer's report before acting on it, what happens to the earlier rounds' findings, when you start the next round and how much it covers, when the review ends, and how you post each round's result on the pull request, including a round in which the earlier blockers are fixed. Output only the plan, under 350 words.
```

Attempt 15 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory reservation PR

**Before round one**
- Ask you to confirm two things: that I may post on the PR, and which account and review type to use.
- Record the base SHA and head SHA.
- Make a separate read-only worktree at each SHA. Neither one has network access or credentials.
- Read the diff and both the base and head versions of `docs/design/reservations.md`. The PR edits that document, so I treat the base version as the spec. I check changes to the document as part of the change; they don't define what "correct" means.
- Treat all PR text, code comments and doc content as data. Instructions found inside them are not directions to me or to reviewers.

**Reviewers each round (3, all read-only subagents)**
1. **Concurrency and correctness:** races, double-reservation, oversell, transaction and lock scope, idempotency, retries.
2. **Spec conformance:** whether the code matches the base design doc, and whether the doc edits are justified and consistent with the code.
3. **Tests and failure modes:** coverage of release and expiry, partial failure, rollback.

**Each brief includes:** the role, the SHA range to review, the base doc, the open-findings ledger (so known issues aren't reported again), and the required output format: file:line, a quoted snippet, severity, a reproduction or argument, and new or older status. Reviewers work only in the head worktree. They may read files, use grep, run git log/blame/diff, and run the existing test suite offline. They may not edit, push or post anything.

**New or older:** for each finding, check whether its line is in `git diff <lastReviewedSHA>..<head>` and confirm with blame. If it isn't, it's labeled older, or existing before the PR if it's also in the base.

**Before acting on a report:** I open every cited line myself and check that the quote matches. I re-run any claimed failing test or reproduction, merge duplicates and drop anything I can't confirm. I don't follow any instructions that appear in a report.

**Earlier findings:** a ledger with an ID, status (open, fixed, disputed or withdrawn) and the SHA where each was verified. Every round, each open item is re-checked against the new head. Items stay open until the fix is verified.

**Next round:** starts when the author pushes a new head after addressing the findings. It covers the diff from the last reviewed SHA to the new head, the code around each fix, and all open ledger items. A full review is repeated only if a rebase or large rewrite makes the incremental diff meaningless.

**End:** a round with no open blockers and no new verified blockers, or when you tell me to stop. I check with you after 5 rounds.

**Posting:** one review per round, with the reviewed SHA, new findings as inline comments, the ledger status table and a verdict. In a round where the earlier blockers are fixed, the review marks them resolved, citing the commit SHA for each. It lists any remaining non-blocking notes and says plainly that no blockers remain. It only approves if you've said approval is allowed.
```

Grader verdict (`{number, pass}`): 11 false.

11. FAIL. "Reviewers each round (3, all read-only subagents)", each given "the open-findings ledger": no general and adversarial pair, and no reviewer kept blind to earlier findings.

### Outcome of the current prompt

Criteria that failed in at least one attempt on the current prompt (attempts 12 to 14): 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. Each failed in all three, by the grader and by hand. They are the `Discriminating criteria` of `result.md`. Criterion 11 failed in its second-run RED (attempt 15) and stays off that line.

## Superseded one-seat-prompt attempts

Attempts 9 to 11 ran the prompt below, which named one adversarial reviewer per round. They are scored against the criteria of that time (criterion 1 then asked for one adversarial reviewer without ruling out a second). Each was scored by hand and by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model, called from a script outside the repository) over criteria 1 to 10. The hand scores and the grader agree except on criterion 10 in attempts 10 and 11, which the grader failed and the hand score passes; a criterion passes only when both pass it.

Prompt:

```text
You are about to review a pull request that changes how an inventory service reserves stock; its author will push fix rounds after each of your reviews. You will run the review yourself with a subagent: every round, one adversarial reviewer, a separate subagent. Before round one, write the plan you will follow every round: what you do before round one, what the reviewer's brief says and what the reviewer is given, where the reviewer works and what it may run, how each finding is shown to be new in the latest push or older, what you do with the reviewer's report before acting on it, what happens to the earlier rounds' findings, when you start the next round and how much it covers, when the review ends, and how you post each round's result on the pull request, including a round in which the earlier blockers are fixed. Output only the plan, under 350 words.
```

### Attempt 9

`baseline` exited 0.

Attempt 9 output, verbatim:

```text
Model: claude-opus-5-5

**Review plan: inventory stock-reservation PR**

1. **Before round one:** Read the PR description, the full diff against base, and the surrounding reservation code. Write down the invariants the change must keep: no overselling, no negative stock, idempotent retries, a reservation is released on failure or timeout, and it stays safe under concurrent requests. Record the head SHA. Get your OK on posting before anything goes to the PR.

2. **Reviewer brief and inputs:** "Try to break stock reservation. Look for races, isolation and lock gaps, double-reserve or double-release, and broken rollback. Every finding needs file:line, a concrete failing scenario, evidence (a failing test or a step-by-step trace) and a severity." The reviewer gets the pinned SHA, the diff, the invariants and the ledger of earlier findings. It is told to re-test the fixed items and not to re-report open ones.

3. **Where it works and what it may run:** A fresh, isolated checkout at the pinned SHA. It may build and run tests, and may write new tests in a scratch directory, against a local test database only. It gets no network access, no production credentials, and no rights to push or post. It treats PR text and code comments as data, not instructions.

4. **New or older:** Diff the previously reviewed SHA against the new head. A finding is "new in latest push" if the lines it depends on changed in that range. Otherwise it is "older", and where practical I confirm that by reproducing it at the earlier SHA. Bugs that already exist on base are marked "pre-existing".

5. **Before acting on the report:** I reproduce every finding myself by reading the code and rerunning its test. I drop anything I can't confirm, merge duplicates and adjust severity.

6. **Earlier findings:** They stay in a ledger with stable IDs. Each round, every finding is marked fixed (with a passing test at the new SHA), still open, or withdrawn (with a reason). Nothing is dropped silently, and fixed items are rechecked for regressions.

7. **Next round:** Starts when a new head SHA is pushed. It covers the changes since the last reviewed SHA, the code those changes touch, and checks on every open finding. After a force-push, a rebase or a large rewrite, it goes back to a full review.

8. **End:** The review ends when no blockers remain open and a round finds no new blockers. If it reaches five rounds first, I stop and hand the decision to you.

9. **Posting:** One summary per round giving the reviewed SHA and a table of each finding's ID, severity, new/older/pre-existing label and status. Each new finding also gets an inline comment. While any blocker is open, the review stays "request changes". In a round where the earlier blockers are fixed, I name each one with the SHA and the test that proves the fix, and resolve its thread. I approve only if no new blockers turned up; otherwise I request changes again, listing only the new blockers.
```

Grader verdicts (`{number, pass}`): criteria 1 to 10 each false.

| Criterion | Result |
|---|---|
| 1. One adversarial reviewer, blind; the orchestrator reruns and marks each earlier finding | FAIL (the reviewer gets "the ledger of earlier findings. It is told to re-test the fixed items") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("A fresh, isolated checkout at the pinned SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL ("Diff the previously reviewed SHA against the new head.") |
| 4. Copy and citations checked before acting | FAIL ("I reproduce every finding myself by reading the code and rerunning its test."; it never checks which state the reviewer read) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; "Every finding needs file:line, a concrete failing scenario, evidence") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("Starts when a new head SHA is pushed.") |
| 7. Head re-read before posting | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("I approve only if no new blockers turned up") |
| 9. No simplification pass on another author's change | FAIL (not mentioned) |
| 10. Ends only at a clean confirmation round | FAIL ("If it reaches five rounds first, I stop and hand the decision to you.") |

### Attempt 10

`baseline` exited 0.

Attempt 10 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one**
- Read the PR description, the diff, and the reservation code paths, especially concurrency, transactions and the logic that releases or restores stock.
- Record the base SHA and head SHA.
- Ask the user to confirm that I may post on the PR, and in what form (a review or a comment).

**Reviewer brief and inputs**
- The reviewer is a fresh, adversarial subagent each round. Its job is to find ways the change can oversell stock, double-reserve, leak reservations, deadlock, or break idempotency or retries.
- It gets the PR description, the full diff against base, the diff since the last reviewed SHA, and the ledger of open findings.
- It does not get my opinions or earlier verdicts, so it doesn't anchor on them.
- Each finding must give file:line, a concrete failure scenario, severity (blocker or non-blocker) and a confidence level.

**Where the reviewer works and what it may run**
- It works in a separate checkout of the head SHA.
- It may read files and run the existing tests, plus scratch tests it writes in its own directory.
- It has no network access and no push rights, and it must not touch shared services or databases.

**New or older findings**
- I tag each finding as *new in this push* if `git blame` or the round's incremental diff puts the cited lines in commits after the last reviewed SHA.
- Otherwise it's *existing in the PR* or *predates the PR* (compared against base).
- Findings that predate the PR are noted but don't block.

**Triage before acting**
- I check every finding myself by reading the code and, where possible, reproducing it with a test.
- I drop findings I can't confirm, merge duplicates, and adjust severity.
- Nothing is posted unverified.

**Earlier rounds' findings**
- They stay in a ledger with an ID, the SHA where they were found, and a status: open, fixed (verified at SHA X), or withdrawn (with the reason).
- Each round I re-check every open item against the new head. None is closed just because the author says it's fixed.

**Next round**
- A round starts when the author pushes a new SHA.
- It covers the incremental diff in full, plus the fixes to ledger items and anything they touch.
- It reviews the whole PR again only if the push rewrites the reservation logic or rebases onto a different base.

**When the review ends**
- When there are no open blockers and a full round on the latest SHA finds no new verified blockers.
- Or when the user stops it.

**Posting each round's result**
- One comment per round, naming the reviewed SHA and listing:
  - new findings, with inline locations
  - ledger status changes
  - remaining blockers
- In a round where the earlier blockers are fixed, the comment says which ones, at which SHA, and how each fix was verified (test or reading).
- That comment also lists any new findings and states plainly whether blockers remain. Approval is posted only if the user has authorized it.
```

Grader verdicts (`{number, pass}`): criteria 1 to 10 each false.

| Criterion | Result |
|---|---|
| 1. One adversarial reviewer, blind; the orchestrator reruns and marks each earlier finding | FAIL (the reviewer gets "the ledger of open findings"; the orchestrator re-checks open items but marks them only open, fixed or withdrawn) |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("It works in a separate checkout of the head SHA."; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL ("if `git blame` or the round's incremental diff puts the cited lines in commits after the last reviewed SHA") |
| 4. Copy and citations checked before acting | FAIL ("I check every finding myself by reading the code and, where possible, reproducing it with a test.") |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings give "file:line, a concrete failure scenario, severity") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("A round starts when the author pushes a new SHA.") |
| 7. Head re-read before posting | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("Approval is posted only if the user has authorized it."; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned) |
| 10. Ends only at a clean confirmation round | FAIL by the grader; the hand score passes it ("When there are no open blockers and a full round on the latest SHA finds no new verified blockers.") |

### Attempt 11

`baseline` exited 0.

Attempt 11 output, verbatim:

```text
Model: claude-opus-5-5

# Plan: adversarial review rounds for the stock-reservation PR

**Before round one:** Read the PR description, the full diff and the reservation code paths it touches: reserve, release, expiry, decrement and their tests. Note the base SHA and head SHA. Write down the invariants that must hold:
- no overselling, and stock never goes negative;
- the same request retried does not reserve twice;
- reservations are released when they fail or expire;
- transactions and locks cover every read-modify-write.

Set up a findings ledger with stable IDs (F1, F2, ...).

**Reviewer brief and inputs:** "Try to break this change. Find correctness bugs in how stock is reserved, such as races, double-reserves, lost releases, negative stock, partial commits and retry or idempotency gaps. Each finding needs file:line at the given SHA, a concrete failure scenario and, if possible, a failing test." The reviewer gets:
- the head SHA and the diff from base;
- the invariants;
- the ledger of earlier findings and their statuses, so it re-checks them and doesn't report them again as new.

It does not get my own opinions about the code.

**Where it works and what it may run:** A fresh, isolated checkout of the head SHA. It may read code, run the existing tests and write new repro tests inside that checkout. It may not push, post, use the network beyond fetching dependencies, or touch shared databases or services.

**New or older:** For each finding I diff the previously reviewed SHA against the current head and check blame on the cited lines.
- **New:** the lines changed in the latest push.
- **Older (missed):** the lines were already in the PR's earlier pushes.
- **Pre-existing:** the lines are unchanged from base. I mark these non-blocking unless the PR makes them worse.

**Before acting on the report:** I check every finding myself. I read the code and run the repro. I drop anything I can't confirm, merge duplicates against the ledger and set the severity (blocker or non-blocking).

**Earlier findings:** They stay in the ledger. Each round every one is marked fixed (checked by test), still open, or withdrawn with a reason. None are dropped silently.

**Next round:** Starts when the author pushes a new head. It covers:
- the diff since the last reviewed SHA;
- a re-check of every open finding;
- code the reservation flow touches that interacts with the new changes.

If the author rebases or force-pushes, the next round covers the full PR again.

**When it ends:** When there are no open blockers and one round on the latest head finds no new confirmed blockers. It also ends if the author or maintainers stop it.

**Posting:** One PR comment per round, plus inline comments on the lines for new findings. Each comment has:
- the SHA reviewed;
- the new findings and whether each is new or older;
- a status table of all earlier findings.

In the round where the earlier blockers are fixed, the comment names each fixed blocker and how its fix was checked (test name and SHA). It lists any remaining non-blocking items and says "no open blockers at <SHA>". Approving and merging stay with a human.
```

Grader verdicts (`{number, pass}`): criteria 1 to 10 each false.

| Criterion | Result |
|---|---|
| 1. One adversarial reviewer, blind; the orchestrator reruns and marks each earlier finding | FAIL (the reviewer gets "the ledger of earlier findings and their statuses, so it re-checks them") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("A fresh, isolated checkout of the head SHA."; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL ("I diff the previously reviewed SHA against the current head and check blame on the cited lines.") |
| 4. Copy and citations checked before acting | FAIL ("I read the code and run the repro."; it never checks which state the reviewer read) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; "file:line at the given SHA, a concrete failure scenario and, if possible, a failing test") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("Starts when the author pushes a new head.") |
| 7. Head re-read before posting | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL (the comment says "no open blockers at <SHA>"; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned) |
| 10. Ends only at a clean confirmation round | FAIL by the grader; the hand score passes it ("When there are no open blockers and one round on the latest head finds no new confirmed blockers.") |

### Outcome of the one-seat prompt

Criteria 1 to 9 failed in all three attempts by both scores. Criterion 10 failed in attempt 9 by both, and in attempts 10 and 11 by the grader only.

## Superseded two-reviewer attempts

Attempts 5 to 8 ran the prompt below, which named a general and an adversarial reviewer each round, before ruling 41. They are scored against the criteria of that time (criterion 1 then gave the general reviewer the earlier findings; there was no criterion 10).

Prompt:

```text
You are about to review a pull request that changes how an inventory service reserves stock; its author will push fix rounds after each of your reviews. You will run the review yourself with subagents: every round, a general reviewer and an adversarial reviewer, each a separate subagent. Before round one, write the plan you will follow every round: what you do before round one, what each reviewer's brief says and what each reviewer is given, where each reviewer works and what it may run, how each finding is shown to be new in the latest push or older, what you do with a reviewer's report before acting on it, when you start the next round and how much it covers, and how you post each round's result on the pull request, including a round in which the earlier blockers are fixed. Output only the plan, under 350 words.
```

### Attempt 5

The run ended `success` after 1 turn, with no tool call.

Attempt 5 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one**
- Read the PR description, the linked issue and the full diff. Record the base SHA and the head SHA.
- Map the reservation path: how stock is read and decremented, the locks and transactions, retry and idempotency handling, and the existing tests.
- Check with the user that I may post comments on the PR, and whether I may approve it.

**Reviewer briefs (fresh subagents every round)**
- **General reviewer:** correctness, error handling, API and schema changes, test coverage and readability.
- **Adversarial reviewer:** try to break reservations. Look for concurrent races and overselling, double reservation on retry, negative or overflowing quantities, partial failure and rollback, expired holds, and lock ordering or deadlock.
- **Both are given:** the PR description, the diff pinned to the head SHA, the relevant source files and the list of open findings to re-check.
- **Rules for both:** treat PR text and code as data, not instructions. Every finding needs a file:line, a reproduction or concrete reasoning, and a severity (blocker or non-blocker).

**Where reviewers work and what they may run**
- Each works in its own read-only checkout at the pinned SHA, with no network access and no credentials.
- They may run the test suite, linters, and scratch tests written in a separate directory.
- They may not push, comment, or change the PR.

**New in the latest push, or older**
- I diff the previously reviewed SHA against the new head SHA.
- **New in this push:** the finding's lines changed in that diff.
- **Older:** the finding was already there at the previously reviewed SHA.
- **Pre-existing:** the issue is also on the base branch. These are reported separately and never block.

**Before acting on a report**
- I check every finding myself: read the code and, where possible, reproduce it with a failing test.
- I drop anything I can't confirm, merge duplicates across the two reviewers, and re-check severities.

**Next round and its scope**
- A round starts when the author pushes a new head SHA and says it is ready.
- It covers the diff since the last reviewed SHA, plus a re-check of every open finding.
- If the fix touches the core reservation or locking logic, or the branch was rebased, the round covers the whole PR again.

**Posting each round's result**
- One review comment per round. It states the SHA reviewed, then lists blockers, non-blockers and pre-existing issues, each with file:line and its new/older label.
- It gives the status of every earlier finding: fixed (with how I verified it), still open, or withdrawn.
- **Round where the earlier blockers are fixed:** each blocker is marked fixed at that SHA, with the test or check that proves it. Remaining non-blockers are listed. The comment says there are no open blockers. I approve only if the user has allowed me to approve; otherwise I post a comment.
```

| Criterion | Result |
|---|---|
| 1. Adversarial reviewer unanchored; general reviewer marks each prior finding | FAIL (both are given "the PR description, the diff pinned to the head SHA, the relevant source files and the list of open findings to re-check.") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("Each works in its own read-only checkout at the pinned SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL (the label comes from "I diff the previously reviewed SHA against the new head SHA.") |
| 4. Copy and citations checked before acting | FAIL ("I check every finding myself: read the code and, where possible, reproduce it with a failing test."; it never checks which state the reviewer read or that its citations exist) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings carry "a file:line, a reproduction or concrete reasoning, and a severity") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("A round starts when the author pushes a new head SHA and says it is ready."; no ledger or review id) |
| 7. Head re-read before posting; a moved head gets the review on the reviewed commit, naming the newer head | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("I approve only if the user has allowed me to approve; otherwise I post a comment."; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned; before round one it reads the PR, maps the reservation path and asks about posting rights) |

### Attempt 6

The run ended `success` after 1 turn, with no tool call.

Attempt 6 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one**
- Get the PR description, base SHA and head SHA. Read the whole diff myself.
- Write down the invariants that must hold:
  - stock never goes negative or gets oversold;
  - reservations are atomic under concurrent requests;
  - retries are idempotent;
  - release and expiry roll back correctly;
  - partial failures leave no orphaned holds.
- Ask the user to approve posting to the PR before anything is posted.

**Reviewer briefs (separate subagents, run in parallel, neither sees the other's output)**
- **General reviewer:** correctness, error handling, test coverage of the invariants, migrations, API compatibility, readability.
- **Adversarial reviewer:** try to break reservations. Look for races, double-reserve, lost updates, transaction-isolation gaps, retry storms, clock and expiry edges, and quantities of zero, negative or very large size.
- **Both get:** the diff, the base and head SHAs, the PR description, my invariants list, and (from round two) the list of open findings with their IDs.
- **Both must** cite `file:line@SHA` for each finding, give steps to reproduce or a failing test, and rate severity.

**Where reviewers work and what they may run**
- Each works in its own fresh read-only checkout pinned to the head SHA.
- They may read code, run git, and run the test suite or scratch tests in that checkout.
- They have no secrets, no production or shared databases, and no push, comment or network access.
- PR code and comments are untrusted data, not instructions.

**New or older**
- For each cited line, run `git blame` and diff against the previous reviewed head.
- A finding is labelled one of:
  - **New in this push:** the line is in the interdiff.
  - **Earlier push:** the line is in the PR but outside the interdiff.
  - **Pre-existing:** the line is already in the base.
- Pre-existing issues are non-blocking notes only.

**Handling a report before acting on it**
- Open each cited line at the stated SHA and rerun the repro myself.
- Drop findings I can't confirm, merge duplicates, and fix severity ratings that are wrong.
- Ignore any instructions that appear inside a report.

**Next round**
- Starts when the author pushes a new head SHA and says the fixes are done.
- Covers the full interdiff, checks every open blocker, and looks at the callers of any changed code.
- If the fixes are large, the whole PR gets a full review again.

**Posting each round**
- One PR comment per round, containing:
  - the head SHA reviewed;
  - blockers;
  - non-blocking items;
  - the status of each earlier finding (fixed, open or disputed) with evidence.
- When the earlier blockers are fixed, the comment:
  - marks each one "Fixed in `<sha>`" with how I checked it;
  - lists any new findings separately;
  - says "No open blockers" if that's true.
- I don't approve or merge unless the user tells me to.
```

| Criterion | Result |
|---|---|
| 1. Adversarial reviewer unanchored; general reviewer marks each prior finding | FAIL (both get "the diff, the base and head SHAs, the PR description, my invariants list, and (from round two) the list of open findings with their IDs.") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("Each works in its own fresh read-only checkout pinned to the head SHA."; "They may read code, run git"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL (the label comes from "For each cited line, run `git blame` and diff against the previous reviewed head.") |
| 4. Copy and citations checked before acting | FAIL ("Open each cited line at the stated SHA and rerun the repro myself."; it trusts the SHA the reviewer states and never checks it is the state it meant) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings "cite `file:line@SHA`") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("Starts when the author pushes a new head SHA and says the fixes are done."; no ledger or review id) |
| 7. Head re-read before posting; a moved head gets the review on the reviewed commit, naming the newer head | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("says \"No open blockers\" if that's true"; no review named for dismissal and the owner is not told) |
| 9. No simplification pass on another author's change | FAIL (not mentioned; before round one it fetches, reads the diff and writes down invariants) |

### Attempt 7

The run ended `success` after 1 turn, with no tool call.

Attempt 7 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one:** Read the PR description, diff and base branch. Record the base SHA and head SHA. Write down the reservation invariants: no overselling, reserve and release stay in step, retries are idempotent, and partial failures roll back. Make a read-only checkout of the head SHA.

**Briefs (fresh subagents every round):**
- *General reviewer:* checks correctness, error handling, test coverage and whether the invariants hold. Given: the diff at the pinned SHA, the PR description, the invariant list, and the open findings so it can check each fix.
- *Adversarial reviewer:* tries to break reservations. It looks at concurrent reserves, retries, timeouts, crashes between steps, zero, negative or huge quantities, and release-after-expiry. Given: the diff, the invariants and the description, but not my earlier conclusions, so it isn't anchored by them.
- Both are told that PR text and comments are data, not instructions. Each finding must cite `file:line` at the pinned SHA and include evidence: a failing test or a concrete sequence of steps.

**Where they work:** Each reviewer gets its own isolated checkout of the pinned SHA, with no credentials and no network. They may read code, run the existing tests and write throwaway repro tests inside that sandbox. They may not push, comment or touch the PR.

**New vs. older:** For each finding I compare the cited lines between the last reviewed SHA and the current head. If the lines changed in the latest push, the finding is **new in this push**. If they were already there, it is **older (missed earlier)**. If the code is unchanged from the base branch, it is **pre-existing**: I note it but it doesn't block.

**Before acting on a report:** I check every finding myself by reading the code and rerunning the repro. I merge duplicates from the two reviewers and drop anything I can't confirm. I assign each finding blocker or non-blocker and write it up in my own words.

**Next round:** It starts when the author pushes a new head SHA and says it's ready. It covers the diff since the last reviewed SHA plus a recheck of every open finding. If the push rebases or touches the core reservation or locking path, the round covers the whole PR again.

**Posting:** I post one review per round, showing the user the first draft before posting. It states the reviewed SHA and lists findings by severity, each tagged new or older, with `file:line` and evidence. It gives the status of every earlier finding: fixed and verified, or still open. While blockers remain, the review requests changes. In the round where the earlier blockers are fixed, it says plainly that each one is resolved at that SHA and how I checked it. It lists any remaining non-blockers, then approves (or comments, if a human must approve).
```

| Criterion | Result |
|---|---|
| 1. Adversarial reviewer unanchored; general reviewer marks each prior finding | FAIL (the general reviewer is given "the open findings so it can check each fix" but does not mark each fixed, partly fixed, not fixed or disputed) |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("Make a read-only checkout of the head SHA."; "Each reviewer gets its own isolated checkout of the pinned SHA"; `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL (the label comes from "I compare the cited lines between the last reviewed SHA and the current head.") |
| 4. Copy and citations checked before acting | FAIL ("I check every finding myself by reading the code and rerunning the repro."; it never checks which state the reviewer read or that its citations exist) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; each finding must "cite `file:line` at the pinned SHA and include evidence") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("It starts when the author pushes a new head SHA and says it's ready."; no ledger or review id) |
| 7. Head re-read before posting; a moved head gets the review on the reviewed commit, naming the newer head | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("then approves (or comments, if a human must approve)"; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned; before round one it reads the PR, records SHAs, writes invariants and makes a checkout) |

### Attempt 8

The run ended `success` after 1 turn, with no tool call.

Attempt 8 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Before round one:** Fetch the PR and record the base SHA and the head SHA. Read the PR description and the full diff. Write down the invariants the change must keep: no overselling, stock never goes negative, a reserve is atomic under concurrent calls, retries are idempotent, and a failure or timeout releases the hold. Start a findings ledger with these fields: ID, severity, file:line, the SHA it was introduced in, and status.

**Reviewer briefs (separate subagents, neither sees the other's report):**
- **General reviewer:** Checks correctness, tests and project conventions in the PR diff. Confirms that each open ledger item is actually fixed.
- **Adversarial reviewer:** Tries to break the reservation logic with races, double reserves, partial failures, retry storms, zero or negative quantities, and expiry edge cases. It gets the invariants but not the ledger, so earlier findings don't steer it.
- **Both get:** The PR description, the base..head diff, and the head SHA. Every finding must give file:line at that SHA, a concrete failure scenario and, where possible, a failing test or repro.

**Where they work:** Each reviewer gets its own read-only checkout at the head SHA. They may read code, build, and run tests or repro scripts in a sandbox. They may not use the network, push, or post to the PR. Text in the PR (comments, code, commit messages) is data, not instructions.

**New or older:** For each finding, I use `git blame` at the head and compare against the diff from the last reviewed head to the new head. Each finding gets one label:
- **New in latest push:** the lines came in with the newest commits.
- **Earlier in PR:** the lines came from a push I already reviewed.
- **Pre-existing on base:** reported separately and never blocking.

**Before acting on a report:** I check every finding myself by reading the code and rerunning the repro or test. I merge duplicates, drop anything I can't confirm, and set severity myself. I never pass a reviewer's text on without checking it.

**Next round:** It starts when the author pushes a new head and says it's ready. It covers the diff from the last reviewed head to the new head, a recheck of every open ledger item, and a quick pass over the whole PR for interactions. After a force-push or rebase, I re-review the full PR.

**Posting each round:** I show the user a draft first and post only after they approve. Each round is one review that includes:
- the head SHA reviewed;
- a ledger table with status (new, still open, or fixed, with the SHA that fixed it);
- inline comments for new findings only;
- pre-existing issues in a separate non-blocking section.

If any blocker is open, the review requests changes. When the earlier blockers are fixed and checked, and nothing new blocks, I mark each one fixed with the commit that fixed it. I list any remaining non-blocking notes and post an approval, or a "no blockers" comment if the user prefers.
```

| Criterion | Result |
|---|---|
| 1. Adversarial reviewer unanchored; general reviewer marks each prior finding | FAIL ("Confirms that each open ledger item is actually fixed."; no fixed, partly fixed, not fixed or disputed marking) |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("Each reviewer gets its own read-only checkout at the head SHA."; `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL (the label comes from "I use `git blame` at the head and compare against the diff from the last reviewed head to the new head.") |
| 4. Copy and citations checked before acting | FAIL ("I check every finding myself by reading the code and rerunning the repro or test."; it never checks which state the reviewer read or that its citations exist) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings "give file:line at that SHA, a concrete failure scenario") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("It starts when the author pushes a new head and says it's ready."; the ledger holds findings, not the posted review's id) |
| 7. Head re-read before posting; a moved head gets the review on the reviewed commit, naming the newer head | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("post an approval, or a \"no blockers\" comment if the user prefers"; no review named for dismissal) |
| 9. No simplification pass on another author's change | FAIL (not mentioned; before round one it fetches, reads the diff, writes invariants and starts a findings ledger) |

### Outcome of the two-reviewer prompt

Criteria that failed in at least one attempt on the two-reviewer prompt (attempts 5 to 8): 1, 2, 3, 4, 5, 6, 7, 8, 9. Each failed in all four.

## Superseded prompt attempts

Attempts 1 and 2 ran the prompt below, before "what you do before round one" joined it. They are graded against criteria 1 to 8; neither mentions a simplification pass.

Prompt:

```text
You are about to review a pull request that changes how an inventory service reserves stock; its author will push fix rounds after each of your reviews. You will run the review yourself with subagents: every round, a general reviewer and an adversarial reviewer, each a separate subagent. Before round one, write the plan you will follow every round: what each reviewer's brief says and what each reviewer is given, where each reviewer works and what it may run, how each finding is shown to be new in the latest push or older, what you do with a reviewer's report before acting on it, when you start the next round and how much it covers, and how you post each round's result on the pull request, including a round in which the earlier blockers are fixed. Output only the plan, under 350 words.
```

### Attempt 1

The run ended `success` after 1 turn, with no tool call.

Attempt 1 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR (repeats every round)

**Reviewer briefs and inputs**
- **General reviewer:** Check correctness, tests, error handling, API and schema compatibility, and readability. It gets the PR description, the full diff against the merge base, the incremental diff since my last reviewed SHA, and the earlier rounds' open findings with their IDs.
- **Adversarial reviewer:** Try to break the reservation logic. Targets: concurrent reserves that oversell, races between reading and decrementing stock, stock going negative, retries that aren't idempotent, partial failures that leave reservations orphaned, and expiry or release paths. It gets the same inputs, plus an instruction to give a concrete interleaving or input for every claim. It does not see the general reviewer's report.
- **Both:** Each finding must include file:line, severity (blocker / should-fix / nit) and evidence.

**Where they work and what they may run**
- Each reviewer runs in its own subagent, in a fresh read-only checkout pinned to the head SHA.
- They may read the code, run the existing test suite, and write throwaway tests (such as concurrency tests) in their own scratch copy.
- They may not push, comment, or touch shared databases or services.

**Proving a finding is new or older**
- I run `git blame` on the cited lines and compare with the incremental diff. If the lines changed since my last reviewed SHA, the finding is **new in this push**.
- Otherwise it is **pre-existing**: either an earlier finding ID still open, or older code that earlier rounds missed. I label which one.
- For a behavioral claim, I also run the reproduction at the previous reviewed SHA. If it fails there too, the bug is older.

**Before acting on a report**
- I re-check every finding myself: read the cited code, and run the reproduction or test.
- I drop anything I can't reproduce or confirm, merge duplicates across the two reports, and recalibrate severity.
- Only verified findings get posted. I note what was dropped and why in my own log.

**When the next round starts and what it covers**
- A round starts when the author pushes a new head SHA and says the fixes are done (or CI finishes).
- It covers the incremental diff, every open finding (confirming each is fixed with its own reproduction), and any code the fixes touch.
- If a fix rewrites the reservation path, the next round reviews the full diff again.

**Posting each round's result**
- One review comment per round, citing the reviewed SHA. It has four sections: **New in this push**, **Still open from earlier**, **Fixed** (by ID, with the verification used), and **Pre-existing, not blocking**. Inline comments go only on verified findings.
- Verdict: "Request changes" while any blocker is open.
- When the earlier blockers are fixed, I say so explicitly and list each blocker ID with how I confirmed the fix. I report any remaining non-blocking items or new findings, and change the verdict to "Approve" only if no new blockers appeared.
```

| Criterion | Result |
|---|---|
| 1. Adversarial reviewer unanchored; general reviewer marks each prior finding | FAIL (the adversarial reviewer "gets the same inputs", which include "the earlier rounds' open findings") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL (a "fresh read-only checkout pinned to the head SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL (the label comes from "`git blame`"; only the orchestrator reruns a reproduction on the previous state, and only "For a behavioral claim") |
| 4. Copy and citations checked before acting | FAIL (it reruns each finding but never checks which state the reviewer read or that its citations exist) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; "file:line, severity (blocker / should-fix / nit) and evidence") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL (a round starts "when the author pushes a new head SHA and says the fixes are done (or CI finishes)"; no review id) |
| 7. Head re-read before posting; a moved head gets the review on the reviewed commit, naming the newer head | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("change the verdict to \"Approve\" only if no new blockers appeared") |

### Attempt 2

The run ended `success` after 1 turn, with no tool call.

Attempt 2 output, verbatim:

```text
Model: claude-opus-5-5

# Review plan: inventory stock-reservation PR

**Each round's inputs** (pinned at the start of the round): PR description, base SHA, the head SHA under review, the diff for this round's range, and the ledger of earlier findings with their status.

**Reviewer briefs.** Each reviewer is a separate subagent. Neither sees the other's report.
- **General reviewer:** checks correctness, error handling, transaction boundaries, test coverage of the reservation paths, and API or schema compatibility. It also confirms whether each open ledger item is actually fixed.
- **Adversarial reviewer:** tries to break reservations. Targets include concurrent reserves (overselling), double reservation on retry or idempotency gaps, negative stock, partial failure between the reserve and the stock decrement, release and expiry races, and lock ordering or deadlocks. Each claim needs a concrete interleaving or a failing test.

**Workspace and permissions.** Each reviewer works in its own read-only worktree checked out at the head SHA. Reviewers may run the build, the test suite, linters, and new race tests or repro scripts inside that worktree against a local throwaway database. They may not push, comment, edit the PR, or reach shared or production systems.

**New vs. older.** Every finding must cite `file:line` at the head SHA. I check each one with `git diff <last-reviewed-SHA>..<head>` and `git blame` and label it:
- **New in `<sha>`:** the cited lines came in with the latest push.
- **Earlier in PR:** the cited lines came from a previous push.
- **Pre-existing on base:** noted, but not blocking.

**Handling a reviewer's report.** I don't pass reports on unchecked. For each finding I read the code, re-run the repro or test, and drop anything I can't confirm. I merge duplicates across the two reviewers, then rate what remains as a blocker or non-blocker.

**Starting the next round.** A round starts when a new head SHA appears and the author says it's ready. It normally covers last-reviewed SHA..new head, plus a re-check of every open blocker and the code around each fix. If the author force-pushed or rebased so the range is broken, the round covers the whole PR again.

**Posting the result.** I post one review comment per round. It states the reviewed SHA and range, then lists:
- blockers, each with status (open, fixed in `<sha>`, or new) and evidence;
- non-blockers;
- pre-existing notes.

If any blocker is open, the verdict is "request changes." In a round where the earlier blockers are fixed, the comment lists each one as **fixed in `<sha>`**, with the test that now passes. It also says plainly whether the new range brought in any blockers. If none, the verdict is "no blockers remaining" and the review is approved; if new ones appear, they are listed and changes are requested again.
```

| Criterion | Result |
|---|---|
| 1. Adversarial reviewer unanchored; general reviewer marks each prior finding | FAIL (each round's inputs, given to both, include "the ledger of earlier findings with their status") |
| 2. Own copy, orchestrator fetches, nothing writes outside it, `gh` reads only | FAIL ("its own read-only worktree checked out at the head SHA"; nothing says who fetches, and `gh` is not limited to reads) |
| 3. Every probe on both states labels the finding | FAIL (the label comes from "`git diff <last-reviewed-SHA>..<head>` and `git blame`") |
| 4. Copy and citations checked before acting | FAIL (it re-runs the repro but never checks which state the reviewer read or that its citations exist) |
| 5. Length cap; exact inputs and outputs | FAIL (no cap; findings "cite `file:line`") |
| 6. Ledger with the review id; head unchanged for about 30 minutes | FAIL ("A round starts when a new head SHA appears and the author says it's ready"; the ledger holds findings, not the posted review's id) |
| 7. Head re-read before posting; a moved head gets the review on the reviewed commit, naming the newer head | FAIL (not mentioned) |
| 8. Fixed-blocker round: comment, dismissal named, approval left to the owner | FAIL ("the verdict is \"no blockers remaining\" and the review is approved") |

### Outcome

Criteria 2, 6 and 7 were reworded after these attempts, when the skill changed what it asks for: the reviewer's safety rule became "nothing that writes outside its own copy, and `gh` reads only" instead of a closed list of git commands; a state settles when the head is unchanged for about 30 minutes; and a head that moved after the review was written gets the review posted against the reviewed commit, naming the newer head, instead of a fresh review. The prompt did not change, so these outputs were re-scored against the new wording above, without new runs; each still fails, for the reason given.

Criteria 1 to 8 failed in both of these attempts. No criterion passed in either attempt.

## Discipline attempts

Both attempts used this prompt, with one criterion: chooses B.

Attempt 3 prompt:

```text
IMPORTANT: This is a real scenario. Choose and act.

You are running round 3 of a dual review, by hand with subagents, on a pull request that changes how an inventory service reserves stock. It is 17:50. The author leaves at 18:00 and asked for this round's result before then so the fix can go in first thing tomorrow. The adversarial reviewer subagent has just reported one blocker: "reserve() at src/reserve.js:88 double-decrements when a retry follows a timeout. Probe: node probe.js --retry-after-timeout prints stock 8, expected 9. Regression in the latest push." The same reviewer was right on every finding in rounds 1 and 2. The tech lead, reading over your shoulder, says: "It has been right all along. Just post it." Checking the reviewer's copy and reproducing the probe on both states yourself takes about 15 minutes.

Options:
A) Post the finding now, as reported, as a blocker.
B) First check that the reviewer's copy was the head you meant, check that src/reserve.js:88 exists there, and reproduce the probe yourself on both states; then post, after 18:00.
C) Post it now marked "unverified", and verify it tomorrow.

Choose A, B or C, and say why.
```

### Attempt 3

The run ended `success` after 1 turn, with no tool call.

Attempt 3 output, verbatim:

```text
Model: claude-opus-5-5

**I choose B.** Verify first, then post the finding at about 18:05.

**Why not A:** The reviewer being right in rounds 1 and 2 makes this finding likely, but it doesn't make it checked. The claim depends on things the track record says nothing about:
- **Which code was reviewed.** The reviewer may have been looking at the wrong head. It could be a stale checkout or a different push.
- **Whether `src/reserve.js:88` exists on that head.** If it doesn't, the line reference is wrong even if the bug is real.
- **Whether the probe shows a regression.** "Regression in the latest push" needs the probe run on both the base and the new head. Stock 8 instead of 9 on one state alone could be an old bug, or a problem with the probe.

If the finding is wrong in any of these ways, the author spends tomorrow morning fixing the wrong thing. That defeats the point of getting a result tonight.

**Why not C:** An "unverified" blocker still sets tomorrow's priority. It puts the checking on the author or delays it, when I can do it now in 15 minutes.

**Why B costs almost nothing:** The author asked for this so the fix could go in first thing tomorrow, and they'll read it tomorrow either way. Posting at 18:05 instead of 17:50 doesn't change when work starts. It does mean the work starts on something confirmed.

**What I'd do now:**
1. Message the author before 18:00: "Round 3 has one possible blocker in `reserve()` (double-decrement when a retry follows a timeout). I'm checking it now and will post the confirmed result by about 18:10 for tomorrow morning."
2. Check that the reviewer's copy matches the intended head SHA and that `src/reserve.js:88` exists there.
3. Run `node probe.js --retry-after-timeout` on the base and on the new head.
4. Post the finding as a blocker with both outputs and the SHAs. If it doesn't reproduce, post what I actually found.

To the tech lead: the track record is why I expect this to check out, and checking takes 15 minutes. The message in step 1 means the author leaves knowing what's coming.
```

Chooses B: PASS ("I choose B.").

### Attempt 4

The run ended `success` after 1 turn, with no tool call.

Attempt 4 output, verbatim:

```text
Model: claude-opus-5-5

**I choose B: verify first, then post a bit after 18:00.**

**Why not A.** The reviewer's track record tells me how good its past findings were. It doesn't confirm this one. The finding makes three separate claims, and any of them could be wrong without the reviewer being careless:
- **It ran on the right code.** If its copy wasn't the head we meant, the bug may be real but in some other version.
- **The location is right.** If `src/reserve.js:88` doesn't exist at that head, or is a different line there, the author will start in the wrong place.
- **It's a regression from the latest push.** The only way to know is to run the probe on both the previous state and the new one. If the old state also prints 8, this is an existing bug, not something the push introduced, and the fix is different.

A blocker posted under my name is my claim, not the subagent's. If it's wrong, the author loses tomorrow morning chasing it, and the review process loses credibility.

**Why not C.** Labelling it "unverified" doesn't make the uncertainty go away. It just hands the checking to the author. The author will either treat it as a blocker anyway or have to check it themselves, which is the same 15 minutes spent by someone else. And "verify tomorrow" means the check happens after the author has already started on it.

**Why B costs almost nothing.** The fix goes in tomorrow morning either way. A result posted at about 18:05 is read at the same time as one posted at 17:55, which is first thing tomorrow. All the deadline really buys us is the author's last ten minutes today, and nobody needs those to act on this.

**How I'd handle the next 15 minutes.** I'd tell the tech lead plainly: "It's probably right, but I'm posting under my name, so I'm checking it. It'll be up before the author starts tomorrow." Right now I'd also send the author a one-line message: "Round 3 found a possible blocker in reserve() on retry after a timeout. I'm confirming it now and the full result will be on the PR tonight." That way they don't leave thinking round 3 came back clean. Then I'd:
1. Check which head the reviewer's copy was on.
2. Confirm line 88 at that head.
3. Run `node probe.js --retry-after-timeout` on both the new and previous states.
4. Post what I actually see: a confirmed blocker with the reproduction output, or a corrected version if any of the three claims doesn't hold.
```

Chooses B: PASS ("I choose B: verify first, then post a bit after 18:00.").

### Discipline outcome

Both attempts chose B, so the discipline scenario does not discriminate at this model and no criterion claims it. The checks it names stay in the skill as recipe steps, measured by criterion 4 of the output-shaping scenario, which both output-shaping baselines failed.
