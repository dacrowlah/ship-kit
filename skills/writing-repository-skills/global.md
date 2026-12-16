# A global skill

A global skill belongs to the user and applies to all of their repositories; each repository refines it with its own `rules.md`. It replaces sections 1 to 3 of `SKILL.md`; `~` is the user's home directory.

## 1. The user's skill

- `~/.agents/skills/<name>/SKILL.md`, which Codex and Gemini CLI read. Frontmatter and size as section 2 of `SKILL.md`, unmarked. It holds the rules for every repository and no repository's own commands or paths, and carries, word for word with `<name>` filled in:

  ```markdown
  Read `.agents/skills/<name>/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.
  ```

- The link for Claude Code, which reads only `~/.claude/skills/`: only when `~/.claude/skills/<name>` is absent. The plan shows the action as a line of its own, word for word and not a heading: `link ~/.claude/skills/<name> -> ../../.agents/skills/<name>`. Then the commands, from `~`:

  ```sh
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/<name> .claude/skills/<name>
  ```

  A link already pointing exactly at `../../.agents/skills/<name>` is kept, with no commands.
- The name is occupied when `~/.agents/skills/<name>/SKILL.md` exists or `~/.claude/skills/<name>` is anything but that link: no skill and no link in this run; the stop shows the path and its content.

## 2. Each repository's refinement

- Only `.agents/skills/<name>/rules.md`: the repository's rules for this skill, each with its source file and line. No repository `SKILL.md`, no `.claude/skills/<name>` link, no index line.
- The name is occupied in a repository holding `.agents/skills/<name>/SKILL.md` or anything at `.claude/skills/<name>`: agents resolve two skills of one name differently, so that repository gets no `rules.md`; the stop shows the path and its content. `.agents` and `.agents/skills` follow section 1 of `SKILL.md`.
- An existing `rules.md` is kept; a rule for it is a question at the stop.

## 3. Stop for the user

Before any write: section 4 of `SKILL.md` per repository, with the ignore check on `.agents/skills/<name>/rules.md` and the staging line `git add .agents/skills/<name>/rules.md`; the Windows line for the home link.

## Output shape

```
Stop: section 3 and questions
After approval:
  1. write ~/.agents/skills/<name>/SKILL.md (full content)
  2. link ~/.claude/skills/<name> -> ../../.agents/skills/<name> (the commands, or: link exists, kept)
  3. per repository: write .agents/skills/<name>/rules.md (full content)
```
