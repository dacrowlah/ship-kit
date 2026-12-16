---
name: writing-repository-skills
description: Use when adding a skill to a repository (its own procedure, process rules or how-to that every agent working in it should find), when another skill writes a skill into a repository, when a repository skill must be readable by Claude Code and by other coding agents such as Codex, Gemini CLI, Cursor or Copilot, or when a user asks for a global (user-level) skill for all of their repositories with per-repository refinements.
---

# Writing repository skills

Asked for a global (user-level) skill, one for all of the user's repositories, follow `global.md` beside this file instead of sections 1 to 3.

## 1. Check the paths

`.claude`, `.claude/skills`, `.agents` and `.agents/skills` are each absent or a real directory. When `.claude/skills` is the link `../.agents/skills` (or `.agents/skills` the link `../.claude/skills`), the two are one: judge each name by its `SKILL.md` alone and make no per-skill link. Any other link there, absolute included, occupies every name.

Per name, `.agents/skills/<name>` is free when it holds no `SKILL.md` or one with the calling skill's marker (a `rules.md` alone leaves it free); `.claude/skills/<name>` is free when absent or a link to exactly `../../.agents/skills/<name>`. An occupied name gets no skill, link, index line or command, in this run or planned for a later one, whatever the user answers or moves; the stop shows its path and `SKILL.md` for the user to settle by hand, with no command for it and no offer to handle it in a later run.

## 2. Write the skill

- `.agents/skills/<name>/SKILL.md`, `<name>` equal to the frontmatter `name`: lowercase letters, digits, hyphens, at most 64 characters.
- Frontmatter: `name`, a `description` starting "Use when ", triggers only, under 1,024 characters. Only a ship-kit skill's template adds the marker `metadata:` / `  ship-kit: <that skill>`.
- Body under 500 words and lines; more goes in files beside it, named from it.
- Unmarked: one `SKILL.md` holding the repository's rules, split only by the size rule (a long rules section may become `rules.md`, named from `SKILL.md`; an existing `rules.md` is kept).
- Marked: `rules.md` beside it holds the repository's rules, each with its source: created once (again if a rerun finds it missing), then kept, with contradicted or new rules asked at the stop. `SKILL.md` carries, word for word:

  ```markdown
  Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.
  ```

## 3. Link and index it

Only when `.claude/skills/<name>` is absent. The plan shows the action in a code block of its own, copied as written:

```text
link .claude/skills/<name> -> ../../.agents/skills/<name>
```

Then the commands, from the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/<name> .claude/skills/<name>
```

A link already pointing exactly at `../../.agents/skills/<name>` is kept, with no commands.

In `CLAUDE.md` and `AGENTS.md`, replace the line starting "- `<name>`:" or add one (a missing `AGENTS.md` gets a title and the line; if one links to the other, once):

```markdown
- `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`)
```

## 4. Stop for the user

Before any write:

- Ignore check: `git check-ignore -q` on `.claude/skills/<name>` and `.agents/skills/<name>/SKILL.md`; when the skill directories are one, on the linked parent itself and `<name>/SKILL.md` under the real one. If ignored, the un-ignore lines for the end of `.gitignore`: `!.agents/` when `.agents/` is ignored; `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, when `.claude/` is ignored; otherwise `!.claude/skills`. Recheck; a path still ignored is a question.
- Staging: `git add .agents/skills/<name> .claude/skills/<name>`, no trailing slash; when the skill directories are one, the real `<name>` directory and the linked parent itself.
- Windows: allow symbolic links; run `git config --global core.symlinks true` before cloning.

## Output shape

```
Stop: section 4 and questions
After approval:
  1. write .agents/skills/<name>/SKILL.md (full content)
  2. link .claude/skills/<name> -> ../../.agents/skills/<name> (the commands, or: link exists, kept; when the skill directories are one, this step is the line "no link: the skill directories are one" instead)
  3. the index lines
```
