# Where each memory item goes

One destination per item. `docs/` holds every standard, decision and finding; a repository skill holds each procedure; `AGENTS.md` holds each repository-wide rule and the index lines, with `CLAUDE.md` a link to it (or the same line in each where both are real files).

| The item holds | Destination |
|---|---|
| A standard or convention | A `docs/` file for its area (for example `docs/conventions.md`), plus one index line in `CLAUDE.md` and `AGENTS.md` that names the file |
| A repository-wide rule | `AGENTS.md`, with `CLAUDE.md` a link to it (or the same line in each where both are real files) |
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

It is an unmarked skill: one `.agents/skills/<name>/SKILL.md`, named for its task, whose frontmatter holds only `name: <name>` and a `description` starting "Use when ", and whose body holds the procedure's steps, gotchas and rules. It carries no `metadata` marker and gets no `rules.md`. The size rule, the free-name check, the link, the ignore check, the index line and the staging follow `writing-repository-skills` sections 1 to 4. When `.claude/skills/<name>` is absent, the link is shown as this line, word for word and in plain text: `link .claude/skills/<name> -> ../../.agents/skills/<name>`.

A skill in `.agents/skills/` or `.claude/skills/` without a `ship-kit` marker is the repository's own. When its name or description covers a procedure's topic, the output lists it as this line, word for word, and nothing more: `also covers this topic: <path>`. The procedure still gets its own skill. The repository's skill is never edited, merged, moved, retired or quoted, no fact is taken from it, and no question offers any of that, whatever the user answers.
