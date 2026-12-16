---
name: converging-code-reviews
description: Use when reviewing code of any kind - own changes before a commit, an uncommitted diff or working tree, a local branch before its pull request is opened, or a pull request, including re-reviews of an author's fix rounds - and when deciding whether a review finding blocks, before suggesting or applying a fix for a finding, or when review rounds are not converging.
---

# Converging code reviews

A round on code or skill text is one adversarial reviewer's pass over the current state of the change; a change that also changes a design document or plan keeps two reviewers, a general one and an adversarial one. The next state comes from the author's push or from a fix made in the working tree. A round's output is a pull request comment, a report to the user, or a fix to the change under review. `/ship-kit:ship`'s own loop and the CI review seats are outside this skill: their convergence is the seats' aggregate, and a seat FAIL is part of the bar there.

Every requested change costs a round: a commit, a review, probes, and a new surface for the next defect. Weigh that cost before asking. For any finding, ask: "If this were the last round, would I hold the merge for it?" If not, it is a follow-up. Only blocking findings must be fixed in the same change; the owner decides whether each follow-up is fixed now or deferred.

A review plan stated before round one carries every section below, the real-input list and the rule on reporting every finding in its round included, also when `running-dual-code-reviews` runs the rounds.

## 1. State the bar before round one

On your own change, run `simplifying-a-change` once before round one; skip it when the ledger or the pull request description already records it, and on another author's change. No simplification pass runs after a fix round: the fixed state goes straight to the next round.

State this bar before the first round to whoever receives the findings (the author, the owner or the user), and review to it.

A finding is BLOCKING only when it is one of:

- lost data;
- wrong data a user sees, on realistic input (a real input, below);
- leaked private data, or stale or revoked state shown as current;
- a crash, or a broken error contract;
- a check that cannot fail (see `proving-tests-can-fail`).

A real input is one of:

- input present in recorded or production-shaped data, or the same everyday habit as something that is;
- a current caller, or a documented contract;
- anything an outside party can send across a boundary, whether or not anyone sends it today;
- a failure the environment can produce.

A rare real case gets one safe default, not a branch per case.

A breach of a binding standard blocks when it lets a wrong result through. Every other breach is a follow-up, as are a contrived input (one no real input produces), a missing test row for a list entry, documentation, style and wording. A repository's own review rules (its gates, and what blocks there) add to this bar.

## 2. Label every finding

Each finding is labelled **regression** (the latest state broke it) or **older** (it was there before the latest state). From round two on, a finding blocks only when it is a regression that meets the bar, or an older item that meets it on realistic input. The adversarial reviewer will always find another older case; that is the stance working, not a sign the change is unready.

## 3. Bundle each round

Report every known finding in the round it is found. A re-review is scaled to the diff since the last round: the fix and its neighbours, not the whole package, and its findings are what that fix changed.

## 4. Run a fix before proposing or keeping it

A fix suggested to an author, or applied to the change under review, is a change too. Before posting or keeping one:

1. Apply it in a scratch copy.
2. Run the reviewer's full probe table (its list of probes: the command, its input and its output; with two reviewers, both tables) against the previous state and against the fixed copy.
3. Post or keep the fix with the list of every row it moves.

Prefer reverting to an earlier rule plus a documented known miss over widening a pattern, and a missing value over a wrong one. Ask for one literal table per rule, in both directions: rows it must match and rows it must leave alone.

## 5. Own the reviewing side's mistakes

When a regression came from the reviewing side's own earlier suggestion or fix, say so in the finding. When an earlier claim turns out wrong, correct it in the next round.

## 6. Watch the trend

Record the blocking count per round. When it is not shrinking round over round, stop and raise it with the owner (for a local review, the user), naming the likely cause (the bar is set too low, or fixes are moving neighbouring rows), instead of running another round. `reviewing-design-documents`' pattern method fits stalled code rounds too.

## 7. Done

Done means nothing meets the bar, not nothing left to say: review ends only at a clean confirmation round, a round on the current state whose reviewers (one, or both when a design document or plan changes) report nothing that meets the bar. Then:

1. Report the follow-ups once, as one list.
2. Say plainly that nothing blocks.
3. Leave approval and merge to whoever owns them.
