---
name: writing-dispatch-facts
description: Use when a lead session dispatches local agents or cloud jobs in a repository that has no written dispatch facts, when asked to write, update or regenerate a repository's dispatch facts or its dispatching-agent-work skill, or when where worktrees go, which gates run and how long they take, what may run at once, how a job or a brief is written, which model tier does what and where decisions go live only in an agent's own setup, a CLAUDE.md or a skill body.
---

# Writing dispatch facts

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for the layout, the occupied-path check, the link, the ignore check, the staging and Windows lines.

The result is the repository skill `dispatching-agent-work` in `.agents/skills/dispatching-agent-work/`, with its link and index lines. `SKILL.md` comes from `skill-template.md` beside this skill and `reference.md` from `template.md`; the repository supplies facts and its own rules.

## 1. Read the repository

Read `docs/`, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, `.agents/skills/`, `.claude/skills/`, CI workflows, hook files (`.githooks/`, `.husky/`), package manifests or Makefile, and ignore rules. A fact `auditing-repository-skills` hands this run, with its source file and line, is read as stated at that source, and its row's source reads "moved from `<path>`".

Record:

- each row of the facts table in `skill-template.md`, with its source file. A check is a command a hook, a CI workflow or a documented rule runs, quoted as written, and that file is its source; a script a manifest only defines is not a check and is named in no proposed file (a question at the stop may name it). A time, a limit, a model tier or an environment is a fact only where a file states it. A row no file states is "not yet established" and goes on the "Not yet established" list in `SKILL.md`, one line of under 12 words. A value the rule text or the `shipping-a-branch` skill contradicts, such as a review-seat tier below the top tier, stays out of the table and is a question at the stop. A rerun starts from the facts in an existing `dispatching-agent-work/SKILL.md` marked `ship-kit: writing-dispatch-facts`.
- every dispatch rule (worktrees, gates, what runs at once, prompts, briefs, pushes, model tiers, decisions) that is not `template.md`'s own text, with its file and line, from `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `docs/` and an existing `rules.md` of this skill, and whether the rule text contradicts it.
- each skill another ship-kit writer marked (such as `running-a-cloud-job`) is a source to read; a rule it holds is recorded as "in skill `<name>`" and never carried. A skill with no ship-kit marker is the repository's own and is not opened for facts or rules. When its name or description covers dispatching, the stop lists only the line `also covers this topic: <path>`, word for word: its rules are not quoted, and no copy, move, retirement or fact is proposed from it, whatever the user answers.

## 2. Propose the files, in this order

1. `.agents/skills/dispatching-agent-work/SKILL.md`: `skill-template.md` with the facts table filled, each value's source in its row, and the "Not yet established" list holding one line per open row. A value step 6 removes from its old site gets the source "moved from `<file>`". On a rerun keep the existing values and sources, moved ones included; a value cited to a file that now states it differently takes the file's value, and one that file no longer states is a question. Take every other line from the template. The body stays under 500 words: a source cell holds file names only.
2. `.agents/skills/dispatching-agent-work/reference.md`: `template.md` word for word, whatever the existing file says.
3. `.agents/skills/dispatching-agent-work/rules.md`: when absent, a title and a table of `Rule | Source` holding each repository rule step 1 found that the facts do not hold and the rule text does not contradict, in its own words with its file and line, a rule moved out of another file included ("moved from `<file>`"). When it exists, show its path as "unchanged" and edit nothing in it.
4. The link, only when `.claude/skills/dispatching-agent-work` is absent: one fenced block of these three lines, the first being the action (a heading or label naming it does not replace that line), then the sub-skill's two commands:

   ```
   link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/dispatching-agent-work .claude/skills/dispatching-agent-work
   ```

   A link there with exactly that target (or the two skill directories being one) is shown as "unchanged", with no commands.
5. The index line, in `CLAUDE.md` and in `AGENTS.md` (created with a title and the line when missing; once when one links to the other); it replaces the line already starting "- `dispatching-agent-work`:":

   ```markdown
   - `dispatching-agent-work`: use when dispatching a local agent or a cloud job, making a worktree for one, writing its brief or prompt, or choosing its model tier (`.agents/skills/dispatching-agent-work/SKILL.md`)
   ```

6. For each rule now carried by the skill (a fact, `reference.md`'s text or a row `rules.md` already holds, or this run creates) that step 1 found in `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` or a `docs/` file: the edit that removes it there. A rule leaves a file only once it is in `rules.md`, a fact or `reference.md`: a contradicted rule, a rule an existing `rules.md` lacks and a rule another skill holds (such as "Cloud jobs follow the `running-a-cloud-job` skill") stay where they are. A line another ship-kit skill cites as the source of one of its facts stays, and the output says so. Index lines other writers own stay. Skills, hooks, CI and build files stay as they are.

## 3. Stop for the user

Show each file and edit with its path and full content, and every write after this stop. List as questions: each "not yet established" fact; each rule found that `rules.md` does not hold, and each rule in `rules.md` that the template now contradicts (for both, the user edits `rules.md` and this run writes nothing in it, whatever the answer); each value its cited file no longer states; a missing `shipping-a-branch`, `reviewing-changes` or `running-a-cloud-job` skill. For each rule carried from a file this skill does not edit, list "also in `<file>`; replace it with a pointer by hand". Add the sub-skill's stop lines: the ignore check, the staging command and the Windows line. The ignore check only reads; any `.gitignore` line it calls for is a write, listed after the stop. Stop for approval; then write the files and run the link commands. Committing, pushing and opening a pull request stay with the user.

## Output shape

```
Facts read: <fact>: <value> (<source file>) | <fact>: not yet established
Dispatch rules found: <rule> (<file>:<line>) -> fact | rules.md | in skill `<name>` | not carried: <why>
Stop: <what the user approves, and the open questions>
After approval:
  1. write .agents/skills/dispatching-agent-work/SKILL.md
     <full content>
  2. write .agents/skills/dispatching-agent-work/reference.md
     <full content>
  3. write .agents/skills/dispatching-agent-work/rules.md (or: unchanged)
  4. link .claude/skills/dispatching-agent-work -> ../../.agents/skills/dispatching-agent-work (the commands, or: unchanged)
  5. the index line in CLAUDE.md and AGENTS.md
  6. remove from <file>: <rule>
  7. add to .gitignore: <un-ignore lines> (only when the ignore check found a path ignored)
```
