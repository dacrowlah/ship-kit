---
name: auditing-repository-skills
description: Use when a repository already has its own skills, CLAUDE.md, AGENTS.md or other agent instruction files and ship-kit's repository skills are to be added or brought in line with them; when asked to audit, reconcile or integrate a repository's existing skills and instruction rules with ship-kit; or when rules overlap, contradict or repeat across those files.
---

# Auditing repository skills

It plans how a repository's own skills and instruction rules fit ship-kit's. Steps 1 to 3 propose; step 4 needs the user's yes to a file's plan. It never edits a ship-kit-marked skill's `SKILL.md` or `reference.md`; a present one's writer reruns only on a yes at the stop.

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for links, ignore checks and staging.

## 1. Read

On the default branch, read `CLAUDE.md`, `AGENTS.md`, other agent instruction files and every skill under `.claude/skills/` and `.agents/skills/`, skipping ignored paths and other worktrees. Resolve links first: a file with two names gets one plan, under its real one. A skill whose frontmatter `metadata` holds `ship-kit:` is marked; read its `reference.md` and `rules.md`. Any other, `writing-tests` included, is the repository's own. Read each writer's `template.md`: `writing-review-rules` (`reviewing-changes`), `writing-shipping-rules` (`shipping-a-branch`), `writing-cloud-agent-rules` (`running-a-cloud-job`), `writing-dispatch-facts` (`dispatching-agent-work`).

## 2. Sort each rule

Split each line into clauses, one rule each, citing `<file>:<line>`; a rule at several sites is one entry listing all. Each clause takes the first kind that fits; its action names any other:

1. **Contradicting** a template line or a present marked skill's rule, so following one breaks the other: a question quoting both texts; no destination. Setting what a template leaves open (a branch, a limit) contradicts nothing.
2. **Stale**: a file, path, command or state named as existing that is not on the default branch; show the failing check. Text labelled planned is stale only once the thing exists.
3. **Overlapping** a ship-kit skill's topic (review; branches, pull requests, merging; cloud jobs; dispatching): the rule, a value it sets included, goes to `.agents/skills/<skill>/rules.md` with its source. Only a value an unmarked skill gives for a writer's facts-table row (a merge method) goes to that writer instead, as input with its source, never to `rules.md`: when the skill is present, the stop asks "run `<writer>` to take `<fact>` (`<source>`)?"; until a yes it stays put. An absent skill's writer runs first.
4. **Duplicating** ship-kit: one template or present skill line states it, even in other words, though other lines add to it. Dropped, naming the replacing skill, only when that skill's directory is in the repository; otherwise its writer runs first, or it stays. A plugin-only skill's duplicate (`proving-tests-can-fail`) stays.
5. **Refining a user-level skill**: goes to `.agents/skills/<that skill>/rules.md` with its source, nothing else.
6. **Specific to the repository**: stays (a real `CLAUDE.md`'s rules move to `AGENTS.md`), or becomes an unmarked skill.

Flag, never edit: a rule repeated here ("also stated at"); an unmarked skill's description over 1,024 characters or not starting "Use when ", or body over 500 words or lines. Unenforced is not a kind.

## 3. Plan and stop

One integration plan per file read, shaped by `integration-plan.md` beside this file, then the stop. Nothing is written, linked or run before it.

## 4. On the user's yes

Apply that file's plan on the default branch, in `integration-plan.md`'s order. Commit only as `agents.commitAndPush` in `.ship-kit/config.json` allows; without that file, the user commits.
