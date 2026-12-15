---
name: writing-dispatch-facts
description: Use when a lead session dispatches local agents or cloud jobs in a repository that has no written dispatch facts, when asked to write, update or regenerate a repository's dispatch facts or docs/process/dispatching.md, or when where worktrees go, which gates run and how long they take, what may run at once, how a job or a brief is written, which model tier does what and where decisions go live only in an agent's own setup, a CLAUDE.md or a skill body.
---

# Writing dispatch facts

The result is `docs/process/dispatching.md` plus thin pointers to it. Rule text comes from `template.md` beside this skill; the repository supplies the facts, each with the file that states it.

## 1. Read the repository

Read `docs/` (every `docs/process/` file included), `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, `.claude/skills/`, CI workflows, hook files (`.githooks/`, `.husky/`), package manifests or Makefile, and ignore rules.

Record:

- each row of the facts table in `template.md`, with the file that states it. A check is a command a hook, a CI workflow or a documented rule runs, quoted as written; a script a manifest only defines is not a check. A time, a limit, a model tier or an environment is a fact only where a file states it. A row no file states is "not yet established" and goes on the "Not yet established" list. A value the rule text or `docs/process/shipping.md` contradicts, such as a review-seat tier below the top tier, stays out of the table and is a question at the stop.
- every dispatch rule (worktrees, gates, what runs at once, prompts, briefs, pushes, model tiers, decisions) that is not `template.md`'s own text, with its file and line, and whether the rule text contradicts it. A rule found in another writer's `docs/process/` file is recorded as "in `docs/process/<file>`" and never carried; if it belongs in this document instead, it is a question at the stop.

## 2. Propose the files, in this order

1. `docs/process/dispatching.md`: `template.md` word for word, with the facts table filled, each value's source in its row, and the "Not yet established" list holding one line per open row. "Repository rules" carries each rule step 1 found that the rule text does not contradict, in its own words with its source. A value step 4 moves from its old site gets the source "moved from `<file>`". On a rerun, keep the existing values and the repository rules the rule text does not contradict; a value its cited file now states differently takes the file's value; each contradicted one, and each value its cited file no longer states, is a question at the stop. Take all rule text from `template.md`.
2. `.claude/skills/dispatching-agent-work/SKILL.md`, this content; when that path already exists, report it and show its current content instead:

   ```markdown
   ---
   name: dispatching-agent-work
   description: Use before dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
   ---

   # Dispatching agent work

   The dispatch facts are in `docs/process/dispatching.md`: read it before every dispatch.
   ```

3. One line in `CLAUDE.md` and the same line in `AGENTS.md`, creating `AGENTS.md` with only a title and that line when it is missing; when `AGENTS.md` is a link to `CLAUDE.md`, the line goes in once:

   ```markdown
   - Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`
   ```

4. For each dispatch fact or rule the document now carries that step 1 found in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or a `docs/` file outside `docs/process/`: the edit that removes it there. A contradicted rule the document does not carry stays where it is and is a question at the stop. A line that only points to another `docs/process/` file stays, such as the index line another writer skill added, and the output says so. A line another `docs/process/` file names as its source stays, and the output says so. Every `docs/process/` file, hooks, CI, build files and skills stay as they are.

## 3. Stop for the user

Show each file and edit with its path and full content. List as questions each "not yet established" fact, each rule found that the document does not carry (with the template line it contradicts), and each missing `docs/process/review.md`, `docs/process/shipping.md` or `docs/process/cloud-agents.md`. For each rule carried from a file this skill does not edit, such as a skill, list "also in `<file>`; replace it with a pointer by hand". Stop for approval; then write the files. In the ordered actions the stop comes first and every write is numbered after it. Committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Dispatch rules found: <rule> (<file>:<line>) -> fact | repository rule | in `docs/process/<file>` | not carried: contradicts "<template line>"
Stop: <what the user approves, and the open questions>
After approval:
  1. write docs/process/dispatching.md
     <full content>
  2. write .claude/skills/dispatching-agent-work/SKILL.md (or: exists, current content)
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
  5. remove from <file>: <rule>
```
