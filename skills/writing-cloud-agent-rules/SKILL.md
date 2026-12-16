---
name: writing-cloud-agent-rules
description: Use when a repository will be worked on by cloud (remote sandbox) agent jobs and has no written rules for them, when asked to write, update or regenerate a repository's cloud-job rules or its running-a-cloud-job skill, or when how a cloud job sets up, picks its branch, runs long commands, uses GitHub, reviews and reports lives only in an agent's own setup, a CLAUDE.md or a skill body, which a cloud job does not read.
---

# Writing cloud-agent rules

The result is the repository skill `running-a-cloud-job` in `.agents/skills/running-a-cloud-job/`, linked from `.claude/skills/`. Rule text comes from `skill-template.md` and `template.md` beside this skill, long-run snippets included, character for character; the repository supplies facts and its own rules.

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for the occupied-path check, the link, the ignore check, the staging and Windows lines, and the index line.

## 1. Read the repository

Read `docs/`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, CI workflows, hook files, package manifests or Makefile, ignore rules, and each skill in `.agents/skills/` or `.claude/skills/` whose frontmatter `metadata` holds a `ship-kit:` key, with its `rules.md`. A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`".

A skill without that key is the repository's own. When its name or description covers cloud jobs, its whole part in the output is one line at the stop, `also covers this topic: <path>`: quote none of its rules, take no fact from it, and propose, offer or ask about no edit, copy, move, pointer or retirement of it or its rules, whatever the user answers.

Record:

- each row of the facts table in `skill-template.md`, with its source file. A check is a command a hook, a CI workflow or a documented rule runs, quoted as written; a script a manifest only defines is not a check. The preflight's own steps come from the file that defines the preflight as those steps, named as that file names them (`make <target>` for a Makefile target, not the target's recipe). A value the rule text contradicts, such as a review-seat model below the top tier, stays out of the table and is a question. A fact no file states is "not yet established".
- every cloud-job rule (one that names cloud jobs; a general rule stays) in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or `docs/`, with its file and line, and whether the rule text contradicts it. A rule another ship-kit skill holds is recorded as "in the `<skill>` skill" and never carried; if it belongs here instead, it is a question at the stop.

## 2. Propose, in this order

Check the paths first; an occupied name gets nothing below.

1. `.agents/skills/running-a-cloud-job/SKILL.md`: `skill-template.md` word for word, the facts table filled with each value's source in its row.
2. `.agents/skills/running-a-cloud-job/reference.md`: `template.md` word for word.
3. `.agents/skills/running-a-cloud-job/rules.md`, only when absent: the title `# Cloud-job rules`, the line "Each rule adds to the rules in `reference.md`.", and a `| Rule | Source |` table holding every cloud-job rule step 1 found that the rule text does not contradict, in its own words, with its file.
4. The link, always shown as this line on its own, copied with its first word `link` (not as a heading or a label):

   ```
   link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job
   ```

   Only when `.claude/skills/running-a-cloud-job` is absent, the sub-skill's two commands go under it. When it is already a link to exactly `../../.agents/skills/running-a-cloud-job`, the line ends "(link exists, kept)" and no command follows; when `.claude/skills` itself links to `../.agents/skills`, it ends "(none: the skill directories are one)".
5. In `CLAUDE.md` and `AGENTS.md` (created with a title when missing), replace the line starting "- `running-a-cloud-job`:" or add one:

   ```markdown
   - `running-a-cloud-job`: use when running as a cloud (remote sandbox) job in this repository (`.agents/skills/running-a-cloud-job/SKILL.md`)
   ```

6. For each cloud-job rule that `rules.md` holds after this run, newly written or already there: the edit that removes it from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or the `docs/` file it came from. A line another ship-kit skill cites as the source of one of its facts stays, and the output says so. Every other line stays: a contradicted rule, a rule `rules.md` lacks, and other skills' index lines, one that mentions cloud prompts included. Skill directories, hooks, CI and build files stay as they are.

On a rerun (`SKILL.md` carries `ship-kit: writing-cloud-agent-rules`): keep its fact values, take every other line of `SKILL.md` and `reference.md` from the templates, and leave `rules.md` exactly as it is: this run writes nothing in it whatever the user answers. A rule there that the rule text contradicts, and a cloud-job rule found that it lacks, are each a question at the stop; the user edits `rules.md`, and the found rule stays where it is until then. A missing `rules.md` is created again (item 3) and its rules listed at the stop.

## 3. Stop for the user

Before any write, show each file and edit with its path and full content; the sub-skill's ignore check, staging and Windows lines; as questions, each "not yet established" fact, each rule found that is not carried (with the template line it contradicts), each rerun question, and a missing `shipping-a-branch` or `reviewing-changes` skill; and each unmarked skill's one line. The stop comes first in the ordered actions and every write is numbered after it. The ignore check with its un-ignore lines for `.gitignore`, and each `also covers this topic: <path>` line, sit inside the stop, never in a step or summary before it: a `.gitignore` line is an edit. On approval, write and link; committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Cloud-job rules found: <rule> (<file>:<line>) -> rules.md | already in rules.md | in the `<skill>` skill | question: <why>
Stop (the first action; nothing before it writes or edits):
  ignore check, with any un-ignore lines for .gitignore
  staging, Windows line
  also covers this topic: `<path>`
  open questions
After approval:
  1. write .agents/skills/running-a-cloud-job/SKILL.md (full content)
  2. write .agents/skills/running-a-cloud-job/reference.md (full content)
  3. write .agents/skills/running-a-cloud-job/rules.md (full content, or: exists, kept)
  4. link .claude/skills/running-a-cloud-job -> ../../.agents/skills/running-a-cloud-job (the commands, or: link exists, kept)
  5. replace or add in CLAUDE.md and AGENTS.md (or create it): <line>
  6. remove from <file>: <rule>
```
