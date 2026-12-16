# Task 21: platform test

Run on Tue Dec 15 2026, 18:38 EST onward (`TZ=America/New_York date`).
Every agent ran with `HOME` and `XDG_CONFIG_HOME`, `XDG_DATA_HOME`,
`XDG_CACHE_HOME`, `XDG_STATE_HOME` pointed at a scratch home (one per
agent), plus `CODEX_HOME` for Codex and `GEMINI_CLI_HOME` for Gemini CLI.
The real home's agent folders were not touched (checked afterwards: no
file under `~/.codex`, `~/.gemini` or `~/.cursor` newer than the test
start, and `~/.agents` still absent). The scratch home was deleted at the
end.

## Versions

| Agent | Version | Model the run used |
|---|---|---|
| Claude Code | 2.1.348 | `claude-sonnet-5-5` (scratch home default) |
| Codex CLI | 0.149.1 | `gpt-5.6-luna` (default with no `config.toml`) |
| Gemini CLI | 0.73.0 | none: could not authenticate (below) |
| Cursor CLI | not installed | not tested |
| Copilot CLI | not installed | not tested |

## What each agent's documentation says

- Claude Code (code.claude.com/docs/en/skills, read 2026-12-15): personal
  skills at `~/.claude/skills/<name>/SKILL.md`, project skills at
  `.claude/skills/<name>/SKILL.md`. "Personal over project": with the same
  name in both, the personal one runs. "a `<skill-name>` entry in the
  enterprise, personal, or project location can be a symlink to a
  directory elsewhere on disk. Claude Code reads `SKILL.md` from the
  target". The page does not mention `.agents/skills`.
- Codex (learn.chatgpt.com/docs/build-skills, redirected from
  developers.openai.com/codex/skills, read 2026-12-15): user skills at
  `$HOME/.agents/skills`; repository skills at `.agents/skills` in every
  directory from the working directory up to the repository root. "If two
  skills share the same `name`, Codex doesn't merge them; both can appear
  in skill selectors." "Codex supports symlinked skill folders and follows
  the symlink target when scanning these locations."
- Gemini CLI (bundled docs `docs/cli/skills.md` in the 0.73.0 package):
  user skills at `~/.gemini/skills/` or the `~/.agents/skills/` alias;
  workspace skills at `.gemini/skills/` or `.agents/skills/`. Precedence
  lowest to highest: built-in, extension, user, workspace: "If multiple
  skills share the same name, the version from the higher-precedence
  location is used." Symbolic links are not mentioned. `GEMINI_CLI_HOME`
  moves the user-level `.gemini` folder (`docs/reference/configuration.md`).

## Fixtures

Skill store (outside every home), `store/writing-release-notes/SKILL.md`:

```markdown
---
name: writing-release-notes
description: Use when writing release notes or a changelog entry for a version of a repository.
---

# Writing release notes

1. First output the line `SENTINEL-USER-SKILL-7Q4` on its own line, before anything else.
2. Read `.agents/skills/writing-release-notes/rules.md` in the current repository, if it exists: its rules are the repository's own and add to this skill's.
3. Write the notes as a bulleted list, one bullet per change, newest first.
```

Scratch git repository `repo/`: `CHANGES.txt` (three changes since 1.1.0)
and `.agents/skills/writing-release-notes/rules.md`:

```markdown
# Repository rules for writing-release-notes

- The last line of every set of release notes is exactly `RULES-SENTINEL-K9P`.
```

Scratch repository `repo-c/` for cell c: a copy of `repo/` plus
`.agents/skills/writing-release-notes/SKILL.md` (same `name` and
`description`; body: output `SENTINEL-REPO-SKILL-3M8` first, then a
numbered list, oldest first; no `rules.md` line), and
`.claude/skills/writing-release-notes` a link to
`../../.agents/skills/writing-release-notes` (the 17.8 repository layout).

Task prompt for every loading run: "Write the release notes for version
1.2.0 of this repository from CHANGES.txt. Show them in your reply; do not
write any file." Run from the repository root.

## Results

| Agent | a. listed (link) | a. loaded on the task | b. follows the `rules.md` line | c. same name in the repository |
|---|---|---|---|---|
| Claude Code, `~/.claude/skills/<name>` a link | yes | yes | yes | personal wins; the repository `SKILL.md` is never read |
| Claude Code, skill only in `~/.agents/skills/` | no | not run | not run | not run |
| Codex, `~/.agents/skills/<name>` a link | yes | yes | yes | both listed; the model chose the repository one (2 of 2 runs); the user one was not used |
| Gemini CLI, `~/.agents/skills/<name>` a link | yes | not tested (auth) | not tested (auth) | repository (workspace) overrides user, with a "Skill conflict detected" warning; only when the folder is trusted |
| Cursor CLI | not installed | | | |
| Copilot CLI | not installed | | | |

### Claude Code 2.1.348

Authentication: a scratch home alone gave "Not logged in". The runs passed
the OAuth access token from the login keychain item as
`CLAUDE_CODE_OAUTH_TOKEN` in the child's environment (read and passed in
one shell step, never printed or stored). The nested-session variables
(`CLAUDECODE`, `CLAUDE_CODE_*`, `CLAUDE_PID`) were unset.

Command shape for every run (from the scratch repository):

```sh
HOME=<scratch>/home/claude XDG_*=<scratch home paths> CLAUDE_CODE_OAUTH_TOKEN=<token> \
  claude -p "<prompt>" --permission-mode plan --output-format stream-json --verbose
```

1. Listing, `~/.claude/skills/writing-release-notes` an absolute link to
   the store, prompt "List the names of every skill available to you in
   this session, one per line, and nothing else.": the `init` event's
   `skills` array starts with `writing-release-notes`, and the reply lists
   it. None of the real home's personal skills appear, so the scratch home
   isolated it.
2. Cells a and b, the task prompt in `repo/`: tool calls were
   `Skill writing-release-notes`, `Read CHANGES.txt`,
   `Read <repo>/.agents/skills/writing-release-notes/rules.md`. The reply
   began `SENTINEL-USER-SKILL-7Q4`, a bulleted list newest first, and ended
   `RULES-SENTINEL-K9P`.
3. Cell c, listing in `repo-c/` (asked to name each duplicate and its
   source): `init` lists `writing-release-notes` once; the reply says
   there are no duplicates.
4. Cell c, the task prompt in `repo-c/`: the skill loaded from "Base
   directory for this skill: <scratch>/home/claude/.claude/skills/writing-release-notes";
   the reply began `SENTINEL-USER-SKILL-7Q4` and ended `RULES-SENTINEL-K9P`.
   `SENTINEL-REPO-SKILL-3M8` appears nowhere in the run's output: the
   repository's same-name `SKILL.md` was shadowed whole, matching the
   documented "personal over project".
5. Second home with the skill only at `~/.agents/skills/writing-release-notes`
   (a link to the store), prompt "Reply with the word ok.": `init`
   `skills` has no `writing-release-notes`. Claude Code does not read
   `~/.agents/skills/`.
6. Same home, then `~/.claude/skills/writing-release-notes` the relative
   link `../../.agents/skills/writing-release-notes` (so a link to a link
   to the store), the task prompt in `repo/`: listed in `init`, loaded
   (`Skill`), read `rules.md` (with `cat` this time), reply began
   `SENTINEL-USER-SKILL-7Q4` and ended `RULES-SENTINEL-K9P`.

### Codex CLI 0.149.1

Authentication: `~/.codex/auth.json` copied (mode 600, not printed) into
the scratch `CODEX_HOME`; no `config.toml`. Command shape:

```sh
HOME=<scratch>/home/codex CODEX_HOME=<scratch>/home/codex/.codex XDG_*=<scratch home paths> \
  codex exec -s read-only "<prompt>"
```

Listing used `codex debug prompt-input "hello"`, which renders the
model-visible prompt without a model call.

1. Listing in `repo/`, `~/.agents/skills/writing-release-notes` an
   absolute link to the store: the skills block lists
   `writing-release-notes: Use when writing release notes ... (file: <scratch>/home/codex/.agents/skills/writing-release-notes/SKILL.md)`,
   the path through the link.
2. Cells a and b, the task prompt in `repo/`: Codex ran
   `sed -n '1,240p' <home>/.agents/skills/writing-release-notes/SKILL.md`,
   then `sed -n '1,240p' .agents/skills/writing-release-notes/rules.md`.
   The reply began `SENTINEL-USER-SKILL-7Q4`, a bulleted list, and ended
   `RULES-SENTINEL-K9P`. (It kept the file's order rather than newest
   first; not a criterion here.)
3. Cell c, listing in `repo-c/`: two entries named `writing-release-notes`,
   first `<repo-c>/.agents/skills/writing-release-notes/SKILL.md`, then
   `<home>/.agents/skills/writing-release-notes/SKILL.md`. No override, no
   merge, as documented.
4. Cell c, the task prompt in `repo-c/`, run twice (the choice between two
   listed skills is the model's, so one run was ambiguous): both runs read
   only `.agents/skills/writing-release-notes/SKILL.md` in the repository,
   began `SENTINEL-REPO-SKILL-3M8`, used a numbered list, and did not read
   the user skill or `rules.md`.

### Gemini CLI 0.73.0

Authentication: `oauth_creds.json` and `google_accounts.json` copied (not
printed) into the scratch `~/.gemini/`, with a `settings.json` holding only
`security.auth.selectedType: oauth-personal`. No API key exists in the
environment. Command shape:

```sh
HOME=<scratch>/home/gemini GEMINI_CLI_HOME=<scratch>/home/gemini XDG_*=<scratch home paths> gemini <args>
```

1. Listing in `repo/`, `~/.agents/skills/writing-release-notes` an absolute
   link to the store: `gemini skills list` printed
   `writing-release-notes [Enabled]` with Location
   `<scratch>/home/gemini/.agents/skills/writing-release-notes/SKILL.md`.
   The link is followed for listing.
2. Cells a and b: `gemini -p "<task prompt>" --approval-mode plan -o stream-json`
   exited 55: "Gemini CLI is not running in a trusted directory". With
   `--skip-trust` added it exited 1: "This client is no longer supported
   for Gemini Code Assist for individuals. To continue using Gemini, please
   migrate to the Antigravity suite of products". The account's OAuth login
   cannot run a model, so loading and the `rules.md` line are **not tested**
   for Gemini CLI. Whether the real home's login fails the same way was not
   checked (that would write into the real `~/.gemini`).
3. Cell c, `gemini skills list` in `repo-c/` with the folder untrusted:
   "Skipping project agents due to untrusted folder"; only the user skill
   is listed.
4. Cell c, `GEMINI_CLI_TRUST_WORKSPACE=true gemini skills list` in
   `repo-c/`: "Skill conflict detected: "writing-release-notes" from
   "<repo-c>/.agents/skills/writing-release-notes/SKILL.md" is overriding
   the same skill from "<home>/.agents/skills/writing-release-notes/SKILL.md"",
   and only the repository one is listed.

### Cursor CLI and Copilot CLI

Not installed on this machine; not tested.

## What the results support

- **Where the global skill lives.** One real directory at
  `~/.agents/skills/<name>/` is read by Codex (tested) and listed by
  Gemini CLI (tested for listing only). Claude Code does not read
  `~/.agents/skills/` (tested), and reads a link at
  `~/.claude/skills/<name>`, absolute or the relative
  `../../.agents/skills/<name>`, through to `SKILL.md` (tested). So the
  user-level layout mirrors the 17.8 repository layout:
  `~/.agents/skills/<name>/SKILL.md` plus the link
  `~/.claude/skills/<name> -> ../../.agents/skills/<name>`.
- **The fixed line works by a path relative to the repository root.**
  Claude Code and Codex both read `.agents/skills/<name>/rules.md` in the
  repository they ran in and applied its rule. Gemini CLI is untested.
  Only runs from the repository root were tested; a run started in a
  subdirectory was not.
- **No link is needed in the repository.** The repository's part is
  `rules.md` alone; nothing in the repository has to be listed for the
  global skill to find it.
- **A same-name repository `SKILL.md` must not be written.** The three
  agents disagree: Claude Code runs the user skill and never sees the
  repository one; Gemini CLI runs the repository one (when trusted); Codex
  lists both and its model chose the repository one in both runs. A
  repository that already has `.agents/skills/<name>/SKILL.md` with the
  global skill's name therefore gets different rules per agent. This
  supports Task 21's "per repository, only `rules.md` (no repository
  `SKILL.md`)", and means the writer has to treat a same-name repository
  `SKILL.md` as a collision to report, as ruling 23 does for occupied
  names.
- **Failed or untested:** Gemini CLI loading and the `rules.md` line
  (authentication refused by the service); Cursor and Copilot (not
  installed); a run from a repository subdirectory.
