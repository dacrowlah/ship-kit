# `CLAUDE.md` and `AGENTS.md` index template (Phase 5)

Write both yourself, from the same lines. `{name}` is the project's display
name. Each file is an index: a description, then one line per file under
`docs/` (and the testing skill). No rule text: no size limit, layer rule,
command, commit, push or review rule. A rule found here moves to its `docs/`
file. When `AGENTS.md` is a link to `CLAUDE.md`, write the lines once.

Each writer skill that runs on a yes adds its own line (review, shipping,
cloud jobs, dispatch facts); leave those lines out until it does. List only
files that exist; add a line when a file is written.

`CLAUDE.md`:

```markdown
# {name}

{At most four sentences: what it is, who it is for, the hard constraints.}

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/{date}-{topic}-design.md`
- Why each technology was chosen: `docs/research/{report}.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
- Decisions: `docs/decisions/ledger.md`
```

`AGENTS.md`:

```markdown
# {name}

{The same description.}

Every rule lives under `docs/`. Read the file for your task before you start.

{The same lines as CLAUDE.md.}
```
