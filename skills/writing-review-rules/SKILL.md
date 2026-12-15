---
name: writing-review-rules
description: Use when a repository has no written code-review rules, when asked to write, update or regenerate a repository's review rules or docs/process/review.md, or when what blocks a merge lives only in an agent's own setup, a CLAUDE.md or a skill body, where a cloud session or another agent cannot rely on it.
---

# Writing review rules

The result is the repository's review rules in `docs/process/review.md`, where any agent reads them, plus thin pointers to it. Rule text comes from `template.md` beside this skill; the repository supplies facts and gates.

## 1. Read the repository

Read `docs/` (every `docs/process/` file included), `CONTRIBUTING.md`, `CODEOWNERS`, `CLAUDE.md`, `AGENTS.md`, `.claude/skills/`, CI workflows, hooks, package manifests or Makefile, and ignore rules.

Record:

- each row of the facts table in `template.md`, with its source file. A check is a command a CI workflow, a hook or a documented rule runs or requires, and that file is its source; a script a manifest only defines is not a check. The approver comes from `CODEOWNERS` or `CONTRIBUTING.md` when one names them. A fact no file states is "not yet established".
- every review rule outside `docs/process/review.md` (what blocks, what a reviewer checks), with its file and line. A rule found in another writer's `docs/process/` file is recorded as "in `docs/process/<file>`" and never carried; if it belongs in this document instead, it is a question at the stop.

## 2. Propose the files, in this order

1. `docs/process/review.md`: `template.md` word for word, with the facts table filled and each value's source in its row. The "Repository gates" table carries every blocking rule step 1 found, in its own words with its source. Standards apply through the bar's breach rule: the document names the standards file and leaves its rules there. On a rerun, keep the existing file's fact values and gates, and take all rule text from `template.md`.
2. `.claude/skills/reviewing-changes/SKILL.md`, this content; when that path already exists, report it and show its current content instead:

   ```markdown
   ---
   name: reviewing-changes
   description: Use when reviewing a change in this repository, or answering a review of your own change.
   ---

   # Reviewing changes

   The review rules are in `docs/process/review.md`: read it before the first round and review to it.
   ```

3. One line in `CLAUDE.md` and the same line in `AGENTS.md`, creating `AGENTS.md` with only a title and that line when it is missing; when `AGENTS.md` is a link to `CLAUDE.md`, the line goes in once:

   ```markdown
   - Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
   ```

4. For each review rule now carried in the gates table that step 1 found in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or a `docs/` file outside `docs/process/`: the edit that removes it there. A line that only points to another `docs/process/` file stays, such as the index line another writer skill added, and the output says so. A line another `docs/process/` file names as its source stays, and the output says so. Every `docs/process/` file, hooks, CI, build files and skills stay as they are.

## 3. Stop for the user

Show each file and edit with its path and full content, list each "not yet established" fact as a question, and list any rule step 1 found that the gates table does not carry, with why. For each rule carried from a file this skill does not edit, such as a skill, list "also in `<file>`; replace it with a pointer by hand". Stop for the user's approval. On approval, write the files; committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Review rules found: <rule> (<file>:<line>) -> gate | in `docs/process/<file>` | not carried: <why>
Stop: <what the user approves, and the open questions>
After approval:
  1. write docs/process/review.md
     <full content>
  2. write .claude/skills/reviewing-changes/SKILL.md (or: exists, current content)
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
  5. remove from <file>: <rule>
```
