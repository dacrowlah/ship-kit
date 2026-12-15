---
name: planning-deployable-pr-sequences
description: Use when turning a design, spec or set of requirements into an implementation plan, or when reviewing a plan before anyone executes it.
---

# Planning deployable PR sequences

A plan is a sequence of PRs. Each task is one PR, with its own review and
its own CI run, mergeable the moment its own checks are green.

## Each task states

- **Exact files**: every file to create, every file to modify, and every
  test file, named by path. Read the repository to find the paths; a
  release, version-bump or docs task names its files like any other, and a
  test file the task needs is created by the task and named. Every path
  is stated as a fact: a file that may be absent is created by the task,
  and no path or file list is conditional on the repository.
- **The failing test first**: every code task writes its test before the
  implementation; it names the test file, the test, and what it asserts.
- **Verification commands**: the exact commands to run, with the output
  or exit code that means the task is done.
- **Acceptance criteria**: the observable conditions that make the task
  complete.
- **Why it is safe to deploy alone**: a line in the task that states one or
  more of these reasons in these words (a release task, being last, states
  "no dependency on a later PR"):
  - additive before use (new code, nothing calls it yet)
  - new behavior dark until switched on (behind a flag or unused path)
  - no dependency on a later PR (nothing in this task references a file,
    export or config key that a later task adds)
  - tests pass at that commit

## Waves

Group tasks touching disjoint files into the same wave; they can run and
merge in parallel. A file two tasks both touch puts them in different
waves. State the dependency order as edges between task numbers (for
example, "2 -> 5" means task 5 depends on task 2). Release or version-bump
steps go in the last task, after every other task in the plan.

## Model tier per task

Name the lowest tier that fits, with a one-line reason:

- **Smallest**: transcribing complete, given content, or a single-file
  mechanical edit. A task that touches more than one file, or creates a
  test, is never Smallest.
- **Middle**: standard implementation work.
- **Largest**: design-level judgment (architecture, a stalled review,
  writing a discipline skill's rationalization table from observed
  behavior).

## Decide, do not defer

Every point the source spec leaves open gets one ruling, one line, in the
plan itself. A plan that pushes an open question to "later" or to whoever
implements the task has not finished planning.

## A worked example before the first build wave

When a task writes files into users' repositories (a template setup
copies, a generator, a skill that writes into the repository it runs in),
the plan puts one step before the first wave that builds such a task:
render the design's output for one real target repository as a
before-and-after file tree and one sample file in full, and show it to the
owner. That wave starts after the owner has seen it.

## Reviewing a plan

Fix blockers only. Record anything non-blocking as a note on the task it
concerns, not as a plan-wide rewrite.

## Output check

Before handing a plan over, confirm:

1. Numbered sequence of tasks, each one PR.
2. Every task lists exact files by path, including test files, with no
   "if it exists" or "whatever X updates".
3. Every task, release task included, states why it is safe to merge
   alone, in the words of one of the four reasons above.
4. Every code task writes its test before its implementation.
5. Every task names exact verification commands.
6. Tasks are grouped into waves of disjoint files, with dependency order
   stated between task numbers.
7. Every task names a model tier with a one-line reason matching the
   tier rule.
8. The plan states that its own review fixes blockers only.
9. A plan whose tasks write into users' repositories has the worked-example
   step, placed before the first wave that builds one.
