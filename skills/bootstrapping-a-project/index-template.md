# `AGENTS.md` index template and the `CLAUDE.md` link (Phase 5)

Write `AGENTS.md` yourself, once, from the template below. `{name}` is the
project's display name. It is the index: a description, then one line per
file under `docs/` and one line per repository skill. No rule text: no size
limit, layer rule, command, commit, push or review rule. A rule found here
moves to its `docs/` file or repository skill.

`CLAUDE.md` is not written: it is the relative link to `AGENTS.md`, made from
the repository root after `AGENTS.md` exists. Show it as this action, word for
word, with its command:

```
link CLAUDE.md -> AGENTS.md
ln -s AGENTS.md CLAUDE.md
```

A real `CLAUDE.md` already there is shown at the stop as a question, in full,
and replaced by the link only on the user's yes; a `CLAUDE.md` that is already
this link is kept, with no command.

At the stop, also show the ignore check, `git check-ignore -q AGENTS.md` and
`git check-ignore -q CLAUDE.md` (one path per call; an ignored path is a
question), and the staging line `git add AGENTS.md CLAUDE.md`. With
`core.symlinks` false (Windows), `CLAUDE.md` checks out as a file holding the
text `AGENTS.md`, so the Windows line covers it too.

A repository skill's line has one form, found by the backticked name that
starts it: `` - `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`) ``.
Each writer skill that runs on a yes adds its own line (`reviewing-changes`,
`shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work`) to
`AGENTS.md`, once, through the link; leave those lines out until it does. The
`writing-tests` line is there only when Phase 5 wrote that skill. List only
files that exist; add a line when a file is written (Phase 8 adds the
decisions ledger's line when it creates the ledger).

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
