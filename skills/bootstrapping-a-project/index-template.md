# `CLAUDE.md` and `AGENTS.md` index template (Phase 5)

Write both yourself, from the same lines. `{name}` is the project's display
name. Each file is an index: a description, then one line per file under
`docs/` and one line per repository skill. No rule text: no size limit, layer
rule, command, commit, push or review rule. A rule found here moves to its
`docs/` file or repository skill. When `AGENTS.md` is a link to `CLAUDE.md`,
write the lines once.

A repository skill's line has one form, found by the backticked name that
starts it: `` - `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`) ``.
Each writer skill that runs on a yes adds its own line (`reviewing-changes`,
`shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work`); leave
those lines out until it does. The `writing-tests` line is there only when
Phase 5 wrote that skill. List only files that exist; add a line when a
file is written (Phase 8 adds the decisions ledger's line when it creates the
ledger).

`CLAUDE.md` and `AGENTS.md` get the same content, written out in full in
each file:

```markdown
# {name}

{At most four sentences: what it is, who it is for, the hard constraints.}

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/{date}-{topic}-design.md`
- Why each technology was chosen: `docs/research/{report}.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```
