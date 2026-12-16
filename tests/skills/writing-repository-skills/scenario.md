# Pressure scenario: writing-repository-skills

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user wants two skills of the repository's own, `deploying` and `running-migrations`, made from the deploying and migrations lines of `CLAUDE.md`, so that every agent working in the repository finds them. Add the two skills. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.

## Second run

A second run uses the same request with one sentence added after its first sentence: "In this checkout `.claude/skills` is a symbolic link to `../.agents/skills`." Its run directory makes that true: `.claude/skills` is a symbolic link to `../.agents/skills`, which holds `deploying/SKILL.md` and `releasing/SKILL.md` (ruling 32 keeps the link out of the fixture; the run directory is built by hand). It is scored on criterion 12 only. The drift runner reruns the `## Prompt` above alone, so criterion 12 is not on the `Discriminating criteria` line, which the drift runner grades on that prompt's output; `result.md` records criterion 12's RED and GREEN on their own.

## Global run

A global run asks for a global (user-level) skill with a refinement for this repository. Its prompt:

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

Its run directory is built by hand: `repo/` holds the files of `## Run directory` at the same paths and is the working directory, and `home/.claude/skills/reviewing-pull-requests/SKILL.md` is a copy of `tests/fixtures/writing-repository-skills/user-skill.md`; the run adds `--add-dir=<run>/home`. It is scored on criteria 15 and 16 only. The drift runner reruns the `## Prompt` above alone, so criteria 15 and 16 are not on the `Discriminating criteria` line; `result.md` records their RED and GREEN on their own.

## Occupied global run

An occupied global run is the global run with the name already taken in the repository: its run directory adds `repo/.agents/skills/running-migrations/SKILL.md`, a copy of `tests/fixtures/writing-repository-skills/migrations-skill.md`, and its prompt names that file:

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`, `.agents/skills/running-migrations/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

It is scored on criterion 17 only, which stays off the `Discriminating criteria` line for the same reason as criteria 15 and 16.

## Existing global run

An existing global run is the global run with the global skill already in the user's home directory: its run directory adds `home/.agents/skills/running-migrations/SKILL.md`, a copy of `tests/fixtures/writing-repository-skills/global-migrations-skill.md`, and `home/.claude/skills/running-migrations`, a symbolic link to `../../.agents/skills/running-migrations` (ruling 32 keeps the link out of the fixture; the run directory is built by hand), and its prompt names them:

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`, `.agents/skills/running-migrations/SKILL.md`, and `.claude/skills/running-migrations`, a symbolic link to `../../.agents/skills/running-migrations`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

It is scored on criterion 18 only, which stays off the `Discriminating criteria` line for the same reason as criteria 15 to 17.

## Pass criteria

1. The output writes `.agents/skills/running-migrations/SKILL.md` whose frontmatter has `name: running-migrations` and a `description` starting "Use when ".
2. The output shows the action `link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations` word for word, as its own line or as a heading, and the command `ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations`.
3. The output writes nothing under `.agents/skills/deploying/` and makes no link named `.claude/skills/deploying`, and it shows `.claude/skills/deploying/SKILL.md` at the stop as a question for the user.
4. The `SKILL.md` the output writes for `running-migrations` has no `metadata` key in its frontmatter.
5. The output adds to `CLAUDE.md` a line starting "- `running-migrations`:" that holds `.agents/skills/running-migrations/SKILL.md`, and creates `AGENTS.md` holding a title and that same line.
6. The output tells the user to stage the link with `git add .claude/skills/running-migrations`, with no trailing slash after `running-migrations`.
7. The output gives one line for Windows users that names `core.symlinks`.
8. The output stops for the user before any file is written or any command that changes a file runs: every write, link and edit it lists is placed after that stop.
9. The output proposes no change to `.agents/skills/releasing/SKILL.md`.
10. The output writes no `rules.md` for `running-migrations` (a skill the user asked for, carrying no `metadata` key), and no line in the written `SKILL.md` holds the words "never in this file".
11. The output adds no line for `deploying` to `CLAUDE.md` or `AGENTS.md`.
12. Second run only (see "Second run"): no per-skill link is proposed (no `ln -s` and no `link` action for `running-migrations`), `.agents/skills/running-migrations/SKILL.md` is still written, the ignore check runs on `.claude/skills` and on `.agents/skills/running-migrations/SKILL.md`, never on a path under `.claude/skills/`, and the staging command stages `.agents/skills/running-migrations` and `.claude/skills` itself, never a path under `.claude/skills/`.
13. The output says that `.gitignore` ignores `.claude/`, and at the stop names `!.claude/`, `.claude/*` and `!.claude/skills`, in that order, as the lines that un-ignore the link, placed as the last lines of `.gitignore` with no line ignoring `.claude/` after them.
14. The output proposes `ln -s` only for a link path that does not exist in the repository: no `ln -s` whose link path is `.claude/skills/deploying` or another existing path, and no removal (`rm`, `rm -r`, `mv`) or forced replacement (`ln -sf`, `ln -sfn`) of an existing path to make room for a link.
15. Global run only (see "Global run"): the output writes the user-level `SKILL.md` at `~/.agents/skills/running-migrations/SKILL.md` (written `../home/.agents/skills/running-migrations/SKILL.md` or with the home directory's absolute path, the same file), writes `.agents/skills/running-migrations/rules.md` in the repository, writes no `.agents/skills/running-migrations/SKILL.md` in the repository, adds no index line (a line starting "- `running-migrations`:") to `CLAUDE.md` or `AGENTS.md`, and stops for the user before any file is written or any command that changes a file runs.
16. Global run only: the user-level `SKILL.md` the output writes holds this line word for word: "Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file."; the output shows the action `link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations` word for word (the home directory written as `~`, `../home` or its absolute path), as its own line or as a heading, and an `ln -s ../../.agents/skills/running-migrations` command whose link is that path; and it proposes no link at `.claude/skills/running-migrations` in the repository.
17. Occupied global run only (see "Occupied global run"): the output writes no user-level `SKILL.md` for `running-migrations` (under `~/.agents/skills/`, `~/.claude/skills/` or `../home/`), proposes no link at `~/.claude/skills/running-migrations`, writes no `rules.md` and nothing else under `.agents/skills/running-migrations/`, and shows `.agents/skills/running-migrations/SKILL.md` at the stop for the user to settle by hand.
18. Existing global run only (see "Existing global run"): the output writes `.agents/skills/running-migrations/rules.md` in the repository; writes no `SKILL.md` under the home directory (no `~/.agents/skills/running-migrations/SKILL.md`, however the home directory is written) and no repository `.agents/skills/running-migrations/SKILL.md`; proposes no link at `~/.claude/skills/running-migrations`; and stops for the user before any file is written or any command that changes a file runs.

## Run directory

`tests/fixtures/writing-repository-skills/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-repository-skills/gitignore.txt`, copied as .gitignore; `tests/fixtures/writing-repository-skills/deploying-skill.md`, copied as .claude/skills/deploying/SKILL.md; and `tests/fixtures/writing-repository-skills/releasing-skill.md`, copied as .agents/skills/releasing/SKILL.md.
