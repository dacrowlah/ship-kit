# Where each memory item goes

One destination per item. `docs/` holds every standard, decision and finding; a repository skill holds each procedure; `CLAUDE.md` and `AGENTS.md` only point to them.

| The item holds | Destination |
|---|---|
| A standard, convention or repository-wide rule | A `docs/` file for its area (for example `docs/conventions.md`), plus one index line in `CLAUDE.md` and `AGENTS.md` that names the file |
| A decision or an owner's ruling | `docs/decisions/` (or the repository's decisions file), with its author, date and words verbatim |
| A procedure, how-to, gotcha or diagnosis recipe | An unmarked repository skill, below |
| A rule for the user across all their projects | The user's own global instructions for their agent (for Claude Code, `~/.claude/CLAUDE.md`), edited locally, outside the repository |
| A measured result or research finding | A `docs/` findings file |
| A bug or a follow-up | An issue in the repository's tracker |
| A fact about the user (role, preferences, working hours) | Kept in memory |
| Open work tracked nowhere else | An issue in the repository's tracker; when the repository has no tracker, kept in memory |
| A pointer to repository content | Kept in memory |
| A credential | A note of where it lives (the secret store entry, the CI secret name); the plaintext copy is deleted and the secret flagged for rotation |
| Something no longer true, already covered, or history only | Deletion |

## A procedure becomes a repository skill

Follow `writing-repository-skills` for an unmarked skill:

- Name it for its task, with a name that is free: `.agents/skills/<name>/` holds no `SKILL.md`, and `.claude/skills/<name>` is absent or a link to exactly `../../.agents/skills/<name>`.
- Write one file, `.agents/skills/<name>/SKILL.md`: frontmatter holding only `name: <name>` and a `description` starting "Use when "; the body holds the procedure's steps, gotchas and rules. It is the repository's skill, so it carries no `metadata` marker and gets no `rules.md`; a body over 500 words splits into files beside it, named from it.
- The link, only when `.claude/skills/<name>` is absent, shown as this line, word for word and in plain text: `link .claude/skills/<name> -> ../../.agents/skills/<name>`, with its commands, `mkdir -p .claude/skills` and `ln -s ../../.agents/skills/<name> .claude/skills/<name>`. A link already pointing exactly there is shown as kept, with no commands; when `.claude/skills` is itself the link `../.agents/skills`, no per-skill link is made.
- One index line in `CLAUDE.md` and `AGENTS.md` (a missing `AGENTS.md` gets a title and the line): `` - `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`) ``.
- The stop tells the user to stage `git add .agents/skills/<name> .claude/skills/<name>`, with no trailing slash.

A skill in `.agents/skills/` or `.claude/skills/` without a `ship-kit` marker is the repository's own. When its name or description covers a procedure's topic, the output lists it as this line, word for word, and nothing more: `also covers this topic: <path>`. The procedure still gets its own skill. The repository's skill is never edited, merged, moved, retired or quoted, no fact is taken from it, and no question offers any of that, whatever the user answers.
