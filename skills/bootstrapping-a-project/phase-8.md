# Phase 8: agent rules, the first push, the scaffold

Starts only after the owner hand-off approval. Steps in this order.

## 1. Agent-facing documents, before the first dispatch

Ask these only when the user will run cloud jobs (remote sessions that read
only the repository). Ask each, then act on the answer:

1. "Write the cloud-job rules as the repository skill `running-a-cloud-job`?
   (default yes)". On a yes, run `writing-cloud-agent-rules`.
2. "Write the dispatch facts as the repository skill
   `dispatching-agent-work`? (default yes)". On a yes, run
   `writing-dispatch-facts`.

Facts that do not exist yet stay "not yet established"; step 5 fills them.
Each writer stops for the user's approval of its files. Then create an empty
`docs/decisions/ledger.md` and its index line. Committing: as in Phase 6;
with no ship-kit config, the commit on local `main` is the user's step.

## 2. The hosting repository and the first push: the user's steps

Propose `<account>/<repository>` and ask the user, in one note, to:

- create an empty hosting repository (no README, licence or ignore file);
- give the cloud environment and any app access the cloud jobs need;
- push local `main` (`git remote add origin <url>`, then `git push -u origin
  main`).

Commit nothing on local `main` while that push is pending. Until it lands,
dispatch local agents only; they commit on their own branches and do not
push. After it, check that `origin/main` contains local `main`, every
skill under `.agents/skills/` and its link under `.claude/skills/`; from
then on cloud jobs may run, and every change goes through a branch and a
pull request. You push a branch or open a pull request only as
`agents.commitAndPush` (`.ship-kit/config.json`) allows; with no config,
each push and pull request is the user's step: name the branch and stop.

## 3. Plan the scaffold

Use `superpowers:writing-plans` and `planning-deployable-pr-sequences`. The
first task is the scaffold; its acceptance criteria are the gates, each
proven able to fail:

0. the size-rule linter, or the reviewers' counting until it is pinned;
1. module boundaries make a forbidden import a compile error;
2. strict lint with layer-import rules and a chain-depth (Law of Demeter)
   rule, scoped to tests too;
3. formatter check;
4. an architecture test over imports;
5. duplicate-code detection that fails on large copied blocks and reports
   small ones;
6. a test-count gate that fails a run of zero tests;
7. a theme gate: lint fails any platform style value in the UI layer outside
   the theme and shared components, previews and UI tests included;
8. a pre-commit hook running the fast gates.

The scaffold also lands the theme module with the spec's first tokens and the
shared components the first screen needs.

**Worked example.** When the project itself writes files into its users'
repositories (a generator, a template its setup copies, a skill), the plan
puts one step before the first wave that builds such a task
(`planning-deployable-pr-sequences`): render the design's output for one
real target repository as a before-and-after file tree and one sample file
in full, and show it to the owner. **STOP: the owner has seen it.** The
step 4 dispatch comes after this stop, whatever wave it builds.

The plan file is committed as `agents.commitAndPush` allows; with no ship-kit
config, the implementer commits it as the first commit on its own branch
(step 4), or the user commits it; the plan step says which.

**Planted violations.** For each gate, a scratch copy gets a deliberate
violation, the gate goes red for the right reason (each plant pins a message
naming its rule), the copy is discarded. Commit the plants with a script that
replays them against a scratch copy, plus one no-op control plant that proves
the runner catches a plant that does nothing.

**Tiers.** One local entry point (`scripts/preflight.sh`) is authoritative:

- pre-commit: format and lint on staged files;
- default preflight: build, tests and every gate that reads the code;
- pre-push, on a push to the remote ref `refs/heads/main` only (read from the
  hook's stdin): the plants, when the pushed range touches a gate input
  (listed in one file the hook reads); a new remote ref counts as touching.
  On any other branch the hook never refuses, so cloud jobs' work-in-progress
  pushes are never lost;
- remote CI: the default preflight only.

Cache plant passes by tree hash in the git common directory; on a push to
`main` with no cached pass, run the plants, then refuse with "push again"
rather than push on a stale connection. Record each stage's wall time in
`docs/standards/TOOLING.md`.

## 4. The first implementation dispatch

Dispatch the scaffold task to a local agent in its own worktree. Copy the
plan file into that worktree before the agent starts, and give it the
brief the `dispatching-agent-work` skill gives (or, when it was declined, a
brief naming the plan task, the gates, "commit on your branch, do not push"
and the report). The implementer runs `simplifying-a-change` once before the
first review round. Review is the lead's, by the review section of the
`shipping-a-branch` skill when it exists; the push of its branch and the pull
request follow `agents.commitAndPush`, and with no ship-kit config they are
the user's steps.

## 5. After the scaffold lands

Fill the commands the standards marked "verified when the scaffold lands" and
the testing skill's fixtures catalog
(`.agents/skills/writing-tests/fixtures-catalog.md`, or
`docs/standards/fixtures-catalog.md` when the name was occupied). Rerun each
writer skill that ran, so it fills its "not yet established" facts from the
checked files (a rerun keeps filled-in values); check in a real cloud session
whether a detached run survives between tool calls there.

## Traps

- Parallel writers invent different layouts or names -> the conventions brief.
- A native look written as inline system styles, so the first custom look
  rewrites every screen -> principle 8 and the theme gate.
- Docs cite paths that do not exist yet -> label planned paths.
- Principles that live only in prose -> gates, each planted red once.
- Tests exempted from the principles -> every principle lint rule scoped to
  test targets too.
- An import-allowlist lint that matches only the plain import form -> match
  every form the language has.
- Inner layers that cannot build on the development machine because they
  share a package with platform-only adapters -> a platform-neutral core.
- Gates that pass on empty input (zero files scanned) -> each gate fails on
  empty input, proven by a plant in a scratch copy outside the working tree.
- A plant runner hashing a tree another process writes into -> each
  implementer works in its own worktree.
- Remote CI replaying every plant on every push -> plants run when a gate
  input changes, from the shipping gate and the pre-push hook on `main`.
