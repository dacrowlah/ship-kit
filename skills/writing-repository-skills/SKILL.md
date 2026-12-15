---
name: writing-repository-skills
description: Use when adding a skill to a repository (its own procedure, process rules or how-to that every agent working in it should find), when another skill writes a skill into a repository, or when a repository skill must be readable by Claude Code and by other coding agents such as Codex, Gemini CLI, Cursor or Copilot.
---

# Writing repository skills

Other agents read `.agents/skills/<name>/`; Claude Code reads it through the link `.claude/skills/<name>`.

## 1. Check the paths

`.claude`, `.claude/skills`, `.agents` and `.agents/skills` are each absent or a real directory. When one skill directory links to the other, judge each name by its `SKILL.md` alone and make no per-skill link. Any other link among the four occupies every name.

Per name, `.agents/skills/<name>` is free when it holds no `SKILL.md` or one with the calling skill's marker (a `rules.md` alone leaves it free); `.claude/skills/<name>` is free when absent or a link to exactly `../../.agents/skills/<name>`. An occupied name gets no skill, link or index line in the plan, before or after the user answers; its path and `SKILL.md` go to the stop for the user to settle by hand.

## 2. Write the skill

- `.agents/skills/<name>/SKILL.md`; `<name>`: lowercase letters, digits and hyphens, at most 64 characters, equal to the frontmatter `name`.
- Frontmatter: `name`, and a `description` starting "Use when ", triggers only, under 1,024 characters. A skill the user asks for has these two keys only. A ship-kit skill's template adds the marker `metadata:` / `  ship-kit: <that skill>`.
- Body under 500 words and 500 lines; more goes in files beside it, named from it.
- Unmarked: one `SKILL.md` holding the repository's rules, split only by the size rule (a long rules section may become `rules.md`, named from `SKILL.md`).
- Marked: `rules.md` beside it holds the repository's rules, each with its source; create it once and keep it on a rerun, asking at the stop about contradicted or new rules. `SKILL.md` carries, word for word:

  ```markdown
  Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.
  ```

## 3. Link and index it

After the skill directory exists, from the repository root, the action `link .claude/skills/<name> -> ../../.agents/skills/<name>`, written as shown:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/<name> .claude/skills/<name>
```

Add one line to `CLAUDE.md` and `AGENTS.md` (create a missing `AGENTS.md` with a title and the line; one linked to `CLAUDE.md` gets it once):

```markdown
- `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`)
```

## 4. Stop for the user

Before any write, give:

- Ignore check: `git check-ignore -q` on `.claude/skills/<name>` and `.agents/skills/<name>/SKILL.md`; when the skill directories are one, on the linked parent itself and `<name>/SKILL.md` under the real one. When either is ignored, the un-ignore lines: `!.claude/skills`, or, when `.claude/` itself is ignored, `!.claude/`, `.claude/*`, `!.claude/skills` after it.
- Staging: `git add .agents/skills/<name> .claude/skills/<name>`, the link with no trailing slash.
- Windows: allow symbolic links and run `git config --global core.symlinks true` before cloning.

## Output shape

```
Paths: <path>: free | occupied
Stop: approvals; ignore check; staging; Windows; questions
After approval:
  1. write .agents/skills/<name>/SKILL.md
     <full content>
  2. link .claude/skills/<name> -> ../../.agents/skills/<name>
     <the two commands>
  3. add to CLAUDE.md: <line>
  4. add to AGENTS.md (or create it): <full content or line>
```
