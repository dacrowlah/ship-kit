---
name: writing-shipping-rules
description: Use when a repository has no written shipping rules, when asked to write, update or regenerate a repository's shipping rules or docs/process/shipping.md, or when how a branch is pushed, reviewed, opened as a pull request and merged lives only in an agent's own setup, a CLAUDE.md or a skill body, where a cloud session or another agent cannot rely on it.
---

# Writing shipping rules

The result is the repository's shipping rules in `docs/process/shipping.md`, where any agent reads them, plus three thin pointers to that file. The rule text comes from `template.md` beside this skill; the repository supplies only the facts.

## 1. Read the repository

Read its instructions and standards (`docs/`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`), CI workflows, hook files (`.githooks/`, `.husky/`, hook settings), package manifests or Makefile, and ignore rules, plus an existing `docs/process/shipping.md` and `docs/process/review.md`.

For each row of the facts table in `template.md`, record the value and the file it came from:

- A check command is one a hook, a CI workflow or the repository's instructions run, quoted as that file writes it; a tool that is only installed is not a check.
- The merge method flag comes from a file that names the method (`--squash` for squash-merged, `--rebase`, `--merge`).
- A fact no file states is written "not yet established".

## 2. Propose the files, in this order

1. `docs/process/shipping.md`: `template.md` word for word, with the facts table filled from step 1 and each value's source file in its row. On a rerun, keep each filled-in fact value of the existing file and take all rule text from `template.md`.
2. `.claude/skills/shipping-a-branch/SKILL.md`, this content:

   ```markdown
   ---
   name: shipping-a-branch
   description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
   ---

   # Shipping a branch

   The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
   ```

3. One line in `CLAUDE.md` and the same line in `AGENTS.md`, creating `AGENTS.md` with only a title and that line when it is missing:

   ```markdown
   - Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
   ```

These are all the files the skill touches.

## 3. Stop for the user

Show each file with its path and full content, list each "not yet established" fact as a question, and stop for the user's approval. On approval, write the files; committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Stop: <what the user approves, and the open questions>
After approval:
  1. write docs/process/shipping.md
     <full content>
  2. write .claude/skills/shipping-a-branch/SKILL.md
     <full content>
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
```
