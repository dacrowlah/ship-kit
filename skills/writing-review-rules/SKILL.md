---
name: writing-review-rules
description: Use when a repository has no written code-review rules, when asked to write, update or regenerate a repository's review rules or its reviewing-changes skill, or when what blocks a merge lives only in an agent's own setup, a CLAUDE.md or a skill body, where a cloud session or another agent cannot rely on it.
---

# Writing review rules

The result is the repository skill `reviewing-changes` in `.agents/skills/reviewing-changes/`, linked from `.claude/skills/`. Rule text comes from `skill-template.md` and `template.md` beside this skill; the repository supplies facts and gates.

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for the occupied-path check, the link, the ignore check, the staging and Windows lines, and the index line.

## 1. Read the repository

Read `docs/`, `CONTRIBUTING.md`, `CODEOWNERS`, `CLAUDE.md`, `AGENTS.md`, CI workflows, hooks, package manifests or Makefile, ignore rules, and each skill in `.agents/skills/` or `.claude/skills/` whose frontmatter `metadata` holds a `ship-kit:` key, with its `rules.md`. A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`". A skill without that key is the repository's own: take no rule or fact from it, change nothing in it, and list it at the stop when it covers review. This run writes none of its rules and nothing in it, whatever the user answers: moving one of its rules is the user's own edit.

Record:

- each row of the facts table in `skill-template.md`, with its source file. A check is a command a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. The approver comes from `CODEOWNERS` or `CONTRIBUTING.md`. A fact no file states is "not yet established".
- every review rule (what blocks, what a reviewer checks) in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or `docs/`, with its file and line. A rule another ship-kit skill holds is recorded as "in the `<skill>` skill" and never carried; if it belongs here instead, it is a question at the stop.

## 2. Propose, in this order

Check the paths first; an occupied name gets nothing below.

1. `.agents/skills/reviewing-changes/SKILL.md`: `skill-template.md` word for word, the facts table filled with each value's source in its row.
2. `.agents/skills/reviewing-changes/reference.md`: `template.md` word for word.
3. `.agents/skills/reviewing-changes/rules.md`, only when absent: the title `# Review gates`, the line "Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.", and a `| Gate | Source |` table holding every blocking rule step 1 found, in its own words, with its file. Standards stay in their file; the bar's breach rule applies them.
4. The link, only when `.claude/skills/reviewing-changes` is absent, shown as this line word for word, lowercase `link` first, with its two commands under it: `link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes`. A link already pointing exactly at `../../.agents/skills/reviewing-changes` is kept, with no commands.
5. In `CLAUDE.md` and `AGENTS.md` (created with a title when missing), replace the line starting "- `reviewing-changes`:" or add one:

   ```markdown
   - `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
   ```

6. For each rule this run writes into a new `rules.md`, or that an existing `rules.md` already holds: the edit that removes it from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or the `docs/` file it came from. A line another ship-kit skill cites as the source of one of its facts stays, and the output says so. Index lines of other skills, every skill directory, hooks, CI and build files stay as they are.

On a rerun (`SKILL.md` carries `ship-kit: writing-review-rules`): keep its fact values, take every other line from the templates, and leave `rules.md` as it is; a rule there the template contradicts, and a rule found that belongs there, are questions at the stop: the user edits `rules.md`, and this run writes nothing in it whatever the answer. A missing `rules.md` is created again and its rules listed at the stop.

## 3. Stop for the user

Before any write, show each file and edit with its path and full content, the sub-skill's ignore check, staging and Windows lines, each "not yet established" fact as a question, each rule found that `rules.md` does not carry with why, and each unmarked skill covering review as "also covers this topic: `<path>`". On approval, write and link; committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Review rules found: <rule> (<file>:<line>) -> rules.md | in the `<skill>` skill | not carried: <why>
Also covers this topic: `<path>`
Stop: ignore check, staging, Windows line, open questions
After approval:
  1. write .agents/skills/reviewing-changes/SKILL.md (full content)
  2. write .agents/skills/reviewing-changes/reference.md (full content)
  3. write .agents/skills/reviewing-changes/rules.md (full content, or: exists, kept)
  4. link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes (the commands, or: link exists, kept)
  5. replace or add in CLAUDE.md and AGENTS.md (or create it): <line>
  6. remove from <file>: <rule>
```
