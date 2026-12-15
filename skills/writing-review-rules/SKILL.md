---
name: writing-review-rules
description: Use when a repository has no written code-review rules, when asked to write, update or regenerate a repository's review rules or docs/process/review.md, or when what blocks a merge lives only in an agent's own setup, a CLAUDE.md or a skill body, where a cloud session or another agent cannot rely on it.
---

# Writing review rules

The result is the repository's review rules in `docs/process/review.md`, where any agent reads them, plus three thin pointers to that file. The rule text comes from `template.md` beside this skill; the repository supplies only the facts.

## 1. Read the repository

Read its standards (`docs/`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`), CI workflows, hooks, package manifests or Makefile, and ignore rules, plus an existing `docs/process/review.md`.

For each row of the facts table in `template.md`, record the value and the file it came from. A fact no file states is written "not yet established".

## 2. Propose the files, in this order

1. `docs/process/review.md`: `template.md` word for word, with the facts table filled from step 1 and each value's source file in its row. The repository's standards apply through the bar's breach rule, so the document names the standards file and leaves its rules where they are. On a rerun, keep each filled-in fact value of the existing file and take all rule text from `template.md`.
2. `.claude/skills/reviewing-changes/SKILL.md`, this content:

   ```markdown
   ---
   name: reviewing-changes
   description: Use when reviewing a change in this repository, or answering a review of your own change.
   ---

   # Reviewing changes

   The review rules are in `docs/process/review.md`: read it before the first round and review to it.
   ```

3. One line in `CLAUDE.md` and the same line in `AGENTS.md`, creating `AGENTS.md` with only a title and that line when it is missing:

   ```markdown
   - Review rules (what blocks, follow-ups, checks): `docs/process/review.md`
   ```

These are all the files the skill touches.

## 3. Stop for the user

Show each file with its path and full content, list each "not yet established" fact as a question, and stop for the user's approval. On approval, write the files; committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Stop: <what the user approves, and the open questions>
After approval:
  1. write docs/process/review.md
     <full content>
  2. write .claude/skills/reviewing-changes/SKILL.md
     <full content>
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
```
