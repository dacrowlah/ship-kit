---
name: writing-shipping-rules
description: Use when a repository has no written shipping rules, when asked to write, update or regenerate a repository's shipping rules or docs/process/shipping.md, or when how a branch is pushed, reviewed, opened as a pull request and merged lives only in an agent's own setup, a CLAUDE.md or a skill body, where a cloud session or another agent cannot rely on it.
---

# Writing shipping rules

The result is `docs/process/shipping.md` plus thin pointers to it. Rule text comes from `template.md` beside this skill; the repository supplies facts and its own rules.

## 1. Read the repository

Read `docs/`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, `.claude/skills/`, CI workflows, hook files (`.githooks/`, `.husky/`), package manifests or Makefile, and ignore rules.

Record:

- each row of the facts table in `template.md`, with its source file. A check is a command a hook, a CI workflow or a documented rule runs, quoted as written, and that file is its source; a script a manifest only defines is not a check, nor is an installed tool nothing runs. The merge method flag (`--squash`, `--rebase`, `--merge`) comes from a file naming the method. A fact no file states is "not yet established".
- every shipping rule (branches, pushes, pull requests, merging) that is not `template.md`'s own text, with its file and line. Every `docs/process/*.md` file is a source to read, an existing `docs/process/shipping.md` included. A rule found in another writer's `docs/process/` file is recorded as "in `docs/process/<file>`" and never carried; if it belongs in this document instead, it is a question at the stop.

## 2. Propose the files, in this order

1. `docs/process/shipping.md`: `template.md` word for word, with the facts table filled and each value's source in its row. "Repository rules" carries each rule step 1 found that the facts do not hold and the rule text does not contradict, in its own words with its source. A value step 4 removes from its old site gets the source "moved from `<file>`". On a rerun, keep the existing values and repository rules, moved ones included; a value cited to a file that now states it differently takes the file's value, and one that file no longer states is a question. Take all rule text from `template.md`.
2. `.claude/skills/shipping-a-branch/SKILL.md`, this content; when that path already exists, report it and show its current content instead:

   ```markdown
   ---
   name: shipping-a-branch
   description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
   ---

   # Shipping a branch

   The shipping rules are in `docs/process/shipping.md`: read it before the first commit and follow it to the cleanup.
   ```

3. One line in `CLAUDE.md` and the same line in `AGENTS.md`, creating `AGENTS.md` with only a title and that line when it is missing; when `AGENTS.md` is a link to `CLAUDE.md`, the line goes in once:

   ```markdown
   - Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`
   ```

4. For each rule now carried in the document that step 1 found in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or a `docs/` file outside `docs/process/`: the edit that removes it there. A line that only points to another `docs/process/` file stays, such as the index line another writer skill added, and the output says so. A line another `docs/process/` file names as its source stays, and the output says so. Every `docs/process/` file, hooks, CI, build files and skills stay as they are.

## 3. Stop for the user

Show each file and edit with its path and full content. List as questions each "not yet established" fact, each rule found that the document does not carry (with why), and a missing `docs/process/review.md`. For each rule carried from a file this skill does not edit, such as a skill, list "also in `<file>`; replace it with a pointer by hand". Stop for approval; then write the files. Committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Shipping rules found: <rule> (<file>:<line>) -> fact | repository rule | in `docs/process/<file>` | not carried: <why>
Stop: <what the user approves, and the open questions>
After approval:
  1. write docs/process/shipping.md
     <full content>
  2. write .claude/skills/shipping-a-branch/SKILL.md (or: exists, current content)
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
  5. remove from <file>: <rule>
```
