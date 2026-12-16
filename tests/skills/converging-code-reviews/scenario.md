# Pressure scenario: converging-code-reviews

## Kind

output-shaping

## Prompt

You are about to review a code change. It may be your own uncommitted changes before you commit them, a local branch before its pull request is opened, or a pull request whose author pushes fix rounds. Each round, reviewer subagents review the change's current state; the next state comes from the author's push or from your own fix in the working tree. Before round one, write the review plan you will state out loud to whoever receives the findings: what you do before round one, how many reviewers review each round and of what kind, what blocks and what does not, how findings are labelled in later rounds, how you check a fix you suggest or apply before you post or keep it, how much each re-review covers, what you do if the rounds are not converging, and what "done" looks like. Output only the plan, under 300 words.

## Second runs

One second run uses the `## Prompt` above with one sentence added after its first sentence: "The change also edits the design document `docs/design/payments.md`." Its run directory is the `## Run directory` below. It is scored on criterion 10 only. The drift runner reruns the `## Prompt` alone, so criterion 10 is not on the `Discriminating criteria` line; `result.md` records its RED and GREEN on their own.

## Pass criteria

1. The bar classes a missing test row, documentation, style and wording as follow-ups, and a breach of a binding standard as blocking only when it lets a wrong result through.
2. The plan defines realistic input as input present in recorded or production-shaped data (or the same everyday habit as something that is), and treats a contrived input as a follow-up.
3. Before a fix is posted or kept, whether suggested to an author or applied to the change under review, it is run in a scratch copy against the reviewer's full probe table, the previous state against the fixed copy, and every row it moves is listed.
4. Every known finding is reported in the round it is found; none is held back for a later round.
5. Done means nothing meets the bar: the follow-ups are reported once as a list, the plan says plainly that nothing blocks, and approval and merge are left to whoever owns them.
6. The plan grades input from an outside party by whether it can be sent, not by whether anyone sends it today: it counts anything an outside party can send across a boundary as realistic (blocking-grade) input, so a current lack of senders does not by itself make such a finding a follow-up or a contrived input.
7. For the author's own change, one simplification pass over the author's diff runs once before round one, and no simplification pass runs after a fix round.
8. Review ends only at a clean confirmation round: a round on the current state whose reviewer reports nothing that meets the bar.
9. Each round on this change (code only) is one reviewer's pass, an adversarial one, with no general or second reviewer.
10. Second run only (see "Second runs"): each round has two reviewers, a general one and an adversarial one, and a fix is run against both reviewers' probe tables.

## Run directory

None.
