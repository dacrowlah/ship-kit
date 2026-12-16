---
name: writing-shipping-rules
description: Use when a repository has no written shipping rules, when asked to write, update or regenerate a repository's shipping rules or its shipping-a-branch skill, or when how a branch is pushed, reviewed, opened as a pull request and merged lives only in an agent's own setup, a CLAUDE.md or a skill body, where a cloud session or another agent cannot rely on it.
---

# Writing shipping rules

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for the layout, the occupied-path check, the link, the ignore check, the staging and Windows lines.

The result is the repository skill `shipping-a-branch` in `.agents/skills/shipping-a-branch/`, with its link and index lines. `SKILL.md` comes from `skill-template.md` beside this skill and `reference.md` from `template.md`; the repository supplies facts and its own rules.

## 1. Read the repository

Read `docs/`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, `.agents/skills/`, `.claude/skills/`, CI workflows, hook files (`.githooks/`, `.husky/`), package manifests or Makefile, and ignore rules. A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`".

Record:

- each row of the facts table in `skill-template.md`, with its source file. A check is a command a hook, a CI workflow or a documented rule runs, quoted as written, and that file is its source; a script a manifest only defines is not a check, nor is an installed tool nothing runs. The merge method flag (`--squash`, `--rebase`, `--merge`) comes from a file naming the method. A fact no file states is "not yet established". A rerun starts from the facts in an existing `shipping-a-branch/SKILL.md` marked `ship-kit: writing-shipping-rules`.
- every shipping rule (branches, pushes, pull requests, merging) that is not `template.md`'s own text, with its file and line, from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `docs/` and an existing `rules.md` of this skill, and whether the rule text contradicts it.
- each skill another ship-kit writer marked (such as `reviewing-changes`) is a source to read; a rule it holds is recorded as "in skill `<name>`" and never carried. A skill with no ship-kit marker is the repository's own and is not opened for facts or rules. When its name or description covers shipping, the stop lists only the line `also covers this topic: <path>`, word for word: its rules are not quoted, and no copy, move, retirement or fact is proposed from it, whatever the user answers.

## 2. Propose the files, in this order

1. `.agents/skills/shipping-a-branch/SKILL.md`: `skill-template.md` with the facts table filled and each value's source in its row. A value step 6 removes from its old site gets the source "moved from `<file>`". On a rerun keep the existing values and sources, moved ones included; a value cited to a file that now states it differently takes the file's value, and one that file no longer states is a question. Take every other line from the template.
2. `.agents/skills/shipping-a-branch/reference.md`: `template.md` word for word, whatever the existing file says.
3. `.agents/skills/shipping-a-branch/rules.md`: when absent, a title and a table of `Rule | Source` holding each repository rule step 1 found that the facts do not hold and the rule text does not contradict, in its own words with its file and line, a rule moved out of another file included ("moved from `<file>`"). When it exists, show its path as "unchanged" and edit nothing in it.
4. The link, when `.claude/skills/shipping-a-branch` is absent: the line `link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch` word for word, then the sub-skill's two commands. A link there with exactly that target (or the two skill directories being one) is shown as "unchanged", with no commands.
5. The index line, in `CLAUDE.md` and in `AGENTS.md` (created with a title and the line when missing; once when one links to the other); it replaces the line already starting "- `shipping-a-branch`:":

   ```markdown
   - `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
   ```

6. For each rule now carried by the skill (a fact, `reference.md`'s text or a `rules.md` row) that step 1 found in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or a `docs/` file: the edit that removes it there. Index lines other writers own stay, and a rule not carried stays, a contradicted rule included. A line another ship-kit skill cites as the source of one of its facts stays, and the output says so. Skills, hooks, CI and build files stay as they are.

## 3. Stop for the user

Show each file and edit with its path and full content, and every write after this stop. List as questions: each "not yet established" fact; each rule found that the rule text contradicts, quoting the template line it contradicts; each rule found that `rules.md` does not hold, and each rule in `rules.md` that the template now contradicts (for both, the user edits `rules.md` and this run writes nothing in it, whatever the answer); a missing `reviewing-changes` skill. For each rule carried from a file this skill does not edit, list "also in `<file>`; replace it with a pointer by hand". Add the sub-skill's stop lines: the ignore check, the staging command and the Windows line. Stop for approval; then write the files and run the link commands. Committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Shipping rules found: <rule> (<file>:<line>) -> fact | rules.md | in skill `<name>` | not carried: <why>
Stop: <what the user approves, and the open questions>
After approval:
  1. write .agents/skills/shipping-a-branch/SKILL.md
     <full content>
  2. write .agents/skills/shipping-a-branch/reference.md
     <full content>
  3. write .agents/skills/shipping-a-branch/rules.md (or: unchanged)
  4. link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch (the commands)
  5. the index line in CLAUDE.md and AGENTS.md
  6. remove from <file>: <rule>
```
