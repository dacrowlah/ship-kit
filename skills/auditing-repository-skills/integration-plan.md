# The integration plan

One plan per file read, under the file's real path. The output follows this shape, the stop first and every write after it.

```
Read on <default branch>: <files>; skipped: <ignored paths, other worktrees>
## Plan: <file> (also reached as <link name>)
| Sites | Clause | Kind | Destination | Action |
Flags: also stated at <sites>; shape breach: <what>
Proposals: <links, deletions>
Stop: <questions; writers to run; unmerged branches; ignore checks, staging, Windows line>
After the user's yes to <file>'s plan: <the ordered actions below, each with full content or command>
```

## One entry per kind

| Sites | Clause | Kind | Destination | Action |
|---|---|---|---|---|
| `CONTRIBUTING.md:4` | "A cloud job opens its own pull request." | contradicting | none | Question, quoting it beside "Never open a pull request, merge, enable auto-merge, force-push, push to the main branch or another branch, or create a repository." (`writing-cloud-agent-rules`' `template.md`); it stays where it is until the user answers. |
| `CLAUDE.md:9` | "Deploy with `tools/deploy.sh`" | stale | none | `git cat-file -e main:tools/deploy.sh` fails: the file is missing. The user fixes or removes it. |
| `CLAUDE.md:5`, `AGENTS.md:3` | "Run `make check` before asking for review." | overlapping `reviewing-changes` | `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5` | Added if absent; removed at both sites. |
| `.claude/skills/deploying/SKILL.md:7` | "Merge with `--rebase`." | overlapping `shipping-a-branch` (a fact) | the merge method row of `shipping-a-branch`'s facts table | Handed to `writing-shipping-rules` with its source; the row reads "moved from `.claude/skills/deploying/SKILL.md`"; removed from the unmarked skill. |
| `.claude/skills/deploying/SKILL.md:9` | "Record each review round in the pull request description." | overlapping `reviewing-changes` (a fact; the skill is present) | the review-record row of `reviewing-changes`' facts table | Question at the stop: "run `writing-review-rules` to take this fact (`.claude/skills/deploying/SKILL.md:9`)?". On a yes the writer reruns with the fact handed; until then the line stays where it is. It never goes to `rules.md`. |
| `AGENTS.md:6` | "Never push to `main`." | duplicating `shipping-a-branch` | none | `.agents/skills/shipping-a-branch/` is absent: `writing-shipping-rules` runs first, then the line is dropped, naming `shipping-a-branch`. |
| `CLAUDE.md:11` | "With the user-level `writing-changelogs` skill, group entries by area." | refining a user-level skill | `.agents/skills/writing-changelogs/rules.md`, source `CLAUDE.md:11` | Created if absent; no repository `SKILL.md`, link or index line. |
| `CLAUDE.md:7` | "Fixtures live in `test/fixtures/`." | specific to the repository | `AGENTS.md` | Moves with the rest of `CLAUDE.md` (the `AGENTS.md` link below). |

## Proposals

- `AGENTS.md` real, `CLAUDE.md` link. When both are real files: merge into `AGENTS.md` only the rule text and open questions left in `CLAUDE.md` (its title, description, index lines and setup's managed block are dropped where `AGENTS.md` holds them, so each index line appears once), then `git rm -f CLAUDE.md` (earlier steps edited it, and plain `git rm` refuses a file with local changes) and `ln -s AGENTS.md CLAUDE.md`. A real `CLAUDE.md` with no `AGENTS.md`: the merge creates `AGENTS.md` first. `AGENTS.md` a link to `CLAUDE.md`: `rm AGENTS.md && git mv CLAUDE.md AGENTS.md && ln -s AGENTS.md CLAUDE.md`, no merge. `CLAUDE.md` already a link to `AGENTS.md`: nothing. Either one a link anywhere else: no proposal; the stop names the link. Ignore check `git check-ignore -q AGENTS.md`, then `git check-ignore -q CLAUDE.md`; staging `git add AGENTS.md CLAUDE.md`.
- The reverse link, for an unmarked skill only under `.claude/skills/<name>/` that the plan does not empty, when neither skill directory is a link to the other and nothing (`lstat`: a link or a file counts) is at `.agents/skills/<name>`. The action line, then its commands:

  ```text
  link .agents/skills/<name> -> ../../.claude/skills/<name>
  mkdir -p .agents/skills
  ln -s ../../.claude/skills/<name> .agents/skills/<name>
  ```

  Ignore check `git check-ignore -q .agents/skills/<name>`, then `git check-ignore -q .claude/skills/<name>/SKILL.md`; staging `git add .agents/skills/<name>`. The content stays where it is. Anything else at that path makes the name occupied: shown at the stop, no link.
- An unmarked skill the plan empties (no rule and no open question left): its deletion is its own yes, and it gets no link.
- Each skill or `rules.md` a writer or this audit creates: `writing-repository-skills`' ignore check, staging and Windows lines.

## The stop

The plans and flags; every question; each writer the plans call, asked as "run `<writer>`?", with that writer's own missing-skill questions; each present skill's writer asked to take a fact, as "run `<writer>` to take `<fact>` (`<source>`)?"; each unmerged branch that edits a file read (`git branch -r --no-merged <default>`, then `git diff --name-only <default>...<branch>`), with those files; the ignore checks, staging lines and the Windows line. Then stop.

## On the user's yes, in this order

1. Run each writer the plan calls: for an absent skill, and for a present one only on a yes to its fact question. Hand it each fact the plan sends it, with its source file and line.
2. Add every `rules.md` row the plan moves, with its source, only where that `rules.md` does not already hold it (a writer may have carried it); create a user-level skill's repository `rules.md` where needed.
3. Edit the unmarked skills: remove each moved rule.
4. Remove from `CLAUDE.md`, `AGENTS.md` and `docs/` what the writers left and the plan moves or drops.
5. Merge what is left of a real `CLAUDE.md` into `AGENTS.md` (Proposals).
6. Make the links, then the approved deletions.
