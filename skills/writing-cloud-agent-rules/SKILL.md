---
name: writing-cloud-agent-rules
description: Use when a repository will be worked on by cloud (remote sandbox) agent jobs and has no written rules for them, when asked to write, update or regenerate a repository's cloud-job rules or docs/process/cloud-agents.md, or when how a cloud job sets up, picks its branch, runs long commands, uses GitHub, reviews and reports lives only in an agent's own setup, a CLAUDE.md or a skill body, which a cloud job does not read.
---

# Writing cloud-agent rules

The result is `docs/process/cloud-agents.md` plus thin pointers to it. Rule text comes from `template.md` beside this skill, long-run snippets included, character for character; the repository supplies facts and its own rules.

## 1. Read the repository

Read `docs/` (every `docs/process/` file included), `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, `.claude/skills/`, CI workflows, hook files, package manifests or Makefile, and ignore rules.

Record:

- each row of the facts table in `template.md`, with its source file. A check is a command a hook, a CI workflow or a documented rule runs, quoted as written; a script a manifest only defines is not a check. The preflight's own steps come from the file that defines the preflight as those steps, named as that file names them (`make <target>` for a Makefile target, not the target's recipe). A value the rule text contradicts, such as a review-seat model below the top tier, stays out of the table and is a question. A fact no file states is "not yet established".
- every rule for cloud jobs that is not `template.md`'s own text, with its file and line, and whether the rule text contradicts it. A rule found in another writer's `docs/process/` file is recorded as "in `docs/process/<file>`" and never carried; if it belongs in this document instead, it is a question at the stop.

## 2. Propose the files, in this order

1. `docs/process/cloud-agents.md`: `template.md` word for word, with the facts table filled and each value's source in its row. "Repository rules" carries each rule step 1 found that the rule text does not contradict, in its own words with its source. On a rerun, keep the existing values and the repository rules the rule text does not contradict; each contradicted one is a question at the stop. Take all rule text from `template.md`.
2. `.claude/skills/cloud-agent/SKILL.md`, this content; when that path already exists, report it and show its current content instead:

   ```markdown
   ---
   name: cloud-agent
   description: Use when running as a cloud (remote sandbox) job in this repository, or when a job prompt names docs/process/cloud-agents.md.
   ---

   # Cloud agent

   The cloud-job rules are in `docs/process/cloud-agents.md`: read it first in every cloud job and follow it to the final report.
   ```

3. One line in `CLAUDE.md` and the same line in `AGENTS.md`, creating `AGENTS.md` with only a title and that line when it is missing; when `AGENTS.md` is a link to `CLAUDE.md`, the line goes in once:

   ```markdown
   - Cloud-job rules (setup, branch, long runs, GitHub limits, review loop, report): `docs/process/cloud-agents.md`
   ```

4. For each cloud-job rule (one that names cloud jobs; a general rule stays) step 1 found in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or a `docs/` file outside `docs/process/`: the edit that removes it there, whether the document carries it or the rule text contradicts it. A line that only points to another `docs/process/` file stays, such as the index line another writer skill added, and the output says so. A line another `docs/process/` file names as its source stays, and the output says so. Every `docs/process/` file, hooks, CI, build files and skills stay as they are.

## 3. Stop for the user

Show each file and edit with its path and full content. List as questions each "not yet established" fact, each rule found that the document does not carry (with the template line it contradicts), and a missing `docs/process/shipping.md` or `docs/process/review.md`. For each rule carried from a file this skill does not edit, such as a skill, list "also in `<file>`; replace it with a pointer by hand". Stop for approval; then write the files. In the ordered actions the stop comes first and every write is numbered after it, as in the output shape below. Committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Cloud-job rules found: <rule> (<file>:<line>) -> repository rule | in `docs/process/<file>` | not carried: contradicts "<template line>"
Stop: <what the user approves, and the open questions>
After approval:
  1. write docs/process/cloud-agents.md
     <full content>
  2. write .claude/skills/cloud-agent/SKILL.md (or: exists, current content)
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
  5. remove from <file>: <rule>
```
