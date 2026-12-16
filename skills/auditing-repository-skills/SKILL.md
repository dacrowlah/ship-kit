---
name: auditing-repository-skills
description: Use when a repository already has its own skills, CLAUDE.md, AGENTS.md or other agent instruction files and ship-kit's repository skills are to be added or brought in line with them; when asked to audit, reconcile or integrate a repository's existing skills and instruction rules with ship-kit; or when rules overlap, contradict or repeat across those files.
---

# Auditing repository skills

The audit plans how a repository's own skills and instruction rules fit ship-kit's repository skills. Steps 1 to 3 read and propose; step 4 runs only on the user's yes to a file's plan. A ship-kit-marked skill's `SKILL.md` and `reference.md` are never edited.

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for each skill, link, ignore check and staging line.

## 1. Read

On the default branch, read `CLAUDE.md`, `AGENTS.md`, other agent instruction files (`GEMINI.md`, `.cursor/rules/`, `.github/copilot-instructions.md`) and every skill under `.claude/skills/` and `.agents/skills/`, skipping ignored paths and other git worktrees. Resolve links first: a file reached by two names gets one plan, under its real name. A skill whose frontmatter `metadata` holds `ship-kit:` is marked; read its `reference.md` and `rules.md`. Any other skill, one named `writing-tests` included, is the repository's own; this audit is the one skill that reads it. Read the `template.md` of the four writers beside this skill: `writing-review-rules` (`reviewing-changes`), `writing-shipping-rules` (`shipping-a-branch`), `writing-cloud-agent-rules` (`running-a-cloud-job`), `writing-dispatch-facts` (`dispatching-agent-work`).

## 2. Sort each rule

Split each line into clauses, one rule each, citing `<file>:<line>`; a rule stated at several sites is one entry listing every site. Give each clause the first kind that fits, its action naming any other:

1. **Contradicting** a template line or a present marked skill: a question quoting both texts; no destination.
2. **Stale**: a file, path, command or state named as existing that is not on the default branch; show the check and what is missing. Text labelled planned is not stale until the thing exists.
3. **Overlapping** a ship-kit skill: the rule goes to `.agents/skills/<skill>/rules.md` with its source. A fact in an unmarked skill (a value a row of the writer's facts table holds, such as a merge method) goes to that writer as input with its source, for the facts table, never `rules.md`. An absent skill's writer runs first.
4. **Duplicating** ship-kit: dropped, naming the replacing skill, only when that skill's directory is in the repository; otherwise its writer runs first, or the rule stays. A duplicate of a plugin-only skill (`proving-tests-can-fail`) stays.
5. **Refining a user-level skill**: goes to `.agents/skills/<that skill>/rules.md` with its source, and nothing else for that skill.
6. **Specific to the repository**: stays (a real `CLAUDE.md`'s rules move to `AGENTS.md`), or becomes an unmarked skill.

Flag, never edit: a rule repeated inside the repository ("also stated at"), and an unmarked skill's shape breach (description over 1,024 characters or not starting "Use when ", body over 500 words or lines). Unenforced is not a kind.

## 3. Plan and stop

Write one integration plan per file read, in the shape of `integration-plan.md` beside this file, with its proposals and its stop. Nothing is written, linked or run before the stop.

## 4. On the user's yes

Apply that file's plan on the default branch in the order `integration-plan.md` gives. Commit only as the repository's `agents.commitAndPush` setting (`.ship-kit/config.json`) allows; with no ship-kit config, the user commits.
