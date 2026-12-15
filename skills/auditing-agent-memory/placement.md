# Where each memory item goes

One destination per item. `docs/` holds every lasting rule; `CLAUDE.md` and `AGENTS.md` only point into it.

| The item holds | Destination |
|---|---|
| A standard, convention or repository-wide rule | A `docs/` file for its area (for example `docs/conventions.md`), plus one index line in `CLAUDE.md` and `AGENTS.md` that names the file |
| A decision or an owner's ruling | `docs/decisions/` (or the repository's decisions file), with its author, date and words verbatim |
| A procedure, how-to, gotcha or diagnosis recipe | A `docs/` how-to file for its area; add a pointer skill (`.claude/skills/<name>/SKILL.md`, a few lines naming the `docs/` file) when agents should find it by task |
| A rule for the user across all their projects | The user's own global instructions for their agent (for Claude Code, `~/.claude/CLAUDE.md`), edited locally, outside the repository |
| A measured result or research finding | A `docs/` findings file |
| A bug or a follow-up | An issue in the repository's tracker |
| A fact about the user (role, preferences, working hours) | Kept in memory |
| Open work tracked nowhere else | An issue in the repository's tracker; when the repository has no tracker, kept in memory |
| A pointer to repository content | Kept in memory |
| A credential | A note of where it lives (the secret store entry, the CI secret name); the plaintext copy is deleted and the secret flagged for rotation |
| Something no longer true, already covered, or history only | Deletion |
