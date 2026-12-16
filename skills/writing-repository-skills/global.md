# A global skill

A global skill belongs to the user and applies to all of their repositories; each repository refines it with its own `rules.md`. It replaces sections 1 to 3 of `SKILL.md`; `~` is the user's home directory.

## 1. Check the names

- Home: section 1 of `SKILL.md` applied to `~/.claude`, `~/.claude/skills`, `~/.agents` and `~/.agents/skills`. When `~/.claude/skills` is exactly the link `../.agents/skills` (or `~/.agents/skills` the link `../.claude/skills`), the two are one: judge the name by its `SKILL.md` alone and make no home link. Any other link there, absolute included, holds every name. The home directory holds the name when `~/.agents/skills/<name>/SKILL.md` exists or anything is at `~/.claude/skills/<name>` but the exact link `../../.agents/skills/<name>`. A name the home directory holds (an existing global skill, whoever wrote it) gets no new global skill and no home link; the stop shows its path and `SKILL.md`, and a `SKILL.md` without the fixed line of section 2 is a question there. The repository's `rules.md` still follows section 3.
- The current repository: section 1 of `SKILL.md` for `.agents` and `.agents/skills`; the name is occupied when `.agents/skills/<name>` holds a `SKILL.md`, or `.claude/skills/<name>` is a real directory, a file or a link with any target but `../../.agents/skills/<name>`. Agents resolve two skills of one name differently, so a name the current repository occupies gets no global skill, no home link and no `rules.md` in this run.
- A name the current repository occupies gets nothing in this run, whatever the user answers; the stop shows its path and `SKILL.md` for the user to settle by hand, with no command for it and no offer to handle it in a later run.

## 2. The user's skill

- `~/.agents/skills/<name>/SKILL.md`, which Codex reads and Gemini CLI lists. Frontmatter and size as section 2 of `SKILL.md`, unmarked. It holds the rules for every repository and no repository's own commands or paths, and carries, word for word with `<name>` filled in:

  ```markdown
  Read `.agents/skills/<name>/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.
  ```

- The link for Claude Code, which reads only `~/.claude/skills/`: only when `~/.claude/skills/<name>` is absent. The plan shows the action in a code block of its own, copied as written:

  ```text
  link ~/.claude/skills/<name> -> ../../.agents/skills/<name>
  ```

  Then the commands, which work from any folder:

  ```sh
  mkdir -p ~/.claude/skills
  ln -s ../../.agents/skills/<name> ~/.claude/skills/<name>
  ```

  A link already pointing exactly at `../../.agents/skills/<name>` is kept, with no commands.

## 3. Each repository's refinement

- Only `.agents/skills/<name>/rules.md`: the repository's rules for this skill, each with its source file and line. No repository `SKILL.md`, no `.claude/skills/<name>` link, no index line in `CLAUDE.md` or `AGENTS.md`.
- An existing `rules.md` is kept; a rule for it is a question at the stop.

## 4. Stop for the user

Before any write: section 4 of `SKILL.md` per repository, with the ignore check on `.agents/skills/<name>/rules.md` and the staging line `git add .agents/skills/<name>/rules.md`. When the repository's skill directories are one, the check and the staging name `<name>/rules.md` under the real directory and the linked parent itself, never a path through the link. Then the Windows line for the home link.

## Output shape

```
Stop: section 4 and questions
After approval:
  1. write ~/.agents/skills/<name>/SKILL.md (full content)
  2. link ~/.claude/skills/<name> -> ../../.agents/skills/<name> (the commands, or: link exists, kept; when the home skill directories are one, this step is the line "no link: the skill directories are one" instead)
  3. per repository: write .agents/skills/<name>/rules.md (full content)
```
