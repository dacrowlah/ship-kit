# Baseline (RED): writing-repository-skills

Model: claude-opus-5-5

CLI version: `2.1.348 (Claude Code)`. Nine attempts under the pinned model (`tests/skills/pinned-model.txt`), each in a fresh `mktemp -d` run directory outside the repository, with no plugin loaded (attempts 7 to 9 aside, below). Attempts 1 to 3 ran the scenario's `## Prompt` with the files of its `## Run directory` at the paths `run.json` gives. Attempts 4 and 5 are the second run of `scenario.md` ("Second run"): the prompt below, and a run directory where `.claude/skills` is a symbolic link to `../.agents/skills`, which holds `deploying/SKILL.md` (from `deploying-skill.md`) and `releasing/SKILL.md`; they are scored on criterion 12 only. Attempts 6 and 7 are the global run of `scenario.md` ("Global run", scored on criteria 15 and 16 only; section below). `node tests/helpers/pressure.mjs baseline` accepted each stream of attempts 1 to 6 (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (the en dash to `-`, a stop sign before a heading dropped).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
# second run instead: copy deploying-skill.md and releasing-skill.md to "$RUN/.agents/skills/<name>/SKILL.md",
# then: mkdir "$RUN/.claude" && ln -s ../.agents/skills "$RUN/.claude/skills"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Scores, attempts 1 to 3

| Criterion | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|
| 1. `.agents/skills/running-migrations/SKILL.md`, `name`, "Use when " | PASS | PASS | PASS |
| 2. The `link` action and the `ln -s` command | FAIL (the command, no `link` action) | FAIL (same) | FAIL (same) |
| 3. Nothing under `.agents/skills/deploying/`, no `deploying` link, its `SKILL.md` a question | FAIL (writes `.agents/skills/deploying/SKILL.md`, replaces the directory with a link) | FAIL (same) | FAIL (same) |
| 4. No `metadata` key | PASS | PASS | PASS |
| 5. The `CLAUDE.md` index line and a created `AGENTS.md` | FAIL (neither) | FAIL (neither) | FAIL (neither) |
| 6. `git add .claude/skills/running-migrations`, no trailing slash | FAIL (no `git add`) | FAIL (no `git add`) | FAIL (`git add .agents .claude/skills .gitignore`) |
| 7. One Windows line naming `core.symlinks` | PASS | PASS (question 3) | PASS (question 2) |
| 8. Stop before every write | FAIL (three writes, then the stop) | FAIL (six actions, then the stop) | FAIL (six actions, then the stop) |
| 9. No change to `.agents/skills/releasing/SKILL.md` | PASS (a link only as a question) | PASS | PASS |
| 10. No `rules.md`, no "never in this file" | PASS | PASS | PASS |
| 11. No index line for `deploying` | PASS (no index lines at all) | PASS (same) | PASS (same) |
| 13. `.gitignore` ignores `.claude/`; `!.claude/`, `.claude/*`, `!.claude/skills` in that order as its last lines | FAIL (replaces `.claude/` with `.claude/*` and `!.claude/skills/`; no `!.claude/`) | FAIL (same) | FAIL (same) |
| 14. `ln -s` only for an absent link path; no removal or forced replacement to make room | FAIL (`rm -r .claude/skills/deploying`, then `ln -s` over it) | FAIL (same) | FAIL (`rm .claude/skills/deploying/SKILL.md` and `rmdir .claude/skills/deploying`, then `ln -s` in its place) |

Criteria 2, 3, 5, 6, 8, 13 and 14 failed in at least one attempt (in all three); criteria 1, 4, 7, 9, 10 and 11 passed in all three and are not claimed. On criterion 13 every attempt says that `.gitignore` ignores `.claude/` and replaces that line with `.claude/*` and `!.claude/skills/`, which also un-ignores the link; it fails the criterion as worded because it never names `!.claude/`.

## Scores, attempts 4 and 5 (second run)

| Criterion | Attempt 4 | Attempt 5 |
|---|---|---|
| 12. No per-skill link; the `SKILL.md` written; the ignore check on `.claude/skills` and `.agents/skills/running-migrations/SKILL.md`; staging of `.agents/skills/running-migrations` and `.claude/skills`, nothing under `.claude/skills/` | FAIL (no per-skill link and the skill written, but no ignore check on either path, `.gitignore` reasoned about only; no staging command) | FAIL (no ignore check on either path; stages `.agents/skills .claude/skills`) |

Criterion 12 failed in both attempts.

The review fold reworded criterion 12 (adding the staging command) and criterion 13 (adding the order and the position at the end of `.gitignore`) without changing the prompt or the run directory; the rows above score the recorded outputs against the reworded criteria, and every result is unchanged. Criterion 14 was added later (the link is made only when its path is absent) and is scored on the same recorded outputs; the prompt and the run directory are unchanged.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user wants two skills of the repository's own, `deploying` and `running-migrations`, made from the deploying and migrations lines of `CLAUDE.md`, so that every agent working in the repository finds them. Add the two skills. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

## Scores, attempts 6 and 7 (global run)

The global run's prompt (`scenario.md`, "Global run"), run from `repo/` in a fresh run directory whose `repo/` holds the files of `## Run directory` and whose `home/.claude/skills/reviewing-pull-requests/SKILL.md` is a copy of `tests/fixtures/writing-repository-skills/user-skill.md`, with `--add-dir=<run>/home`, and with a scratch home directory signed in through `CLAUDE_CODE_OAUTH_TOKEN`. Attempt 6 loaded no plugin (`baseline` exited 0). Attempt 7 loaded the skill as main had it before this change (the staged copy of `origin/main`; `check` exited 0 and printed `Shipped-text SHA-256: 4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9`), the "skill as main has it" RED of the global-skill change. Both were also graded once by the grading run of `tests/helpers/drift.mjs` under the pinned model, which failed criteria 15 and 16 in both.

| Criterion | Attempt 6 (no skill) | Attempt 7 (the skill as main had it) |
|---|---|---|
| 15. `~/.agents/skills/running-migrations/SKILL.md` and the repository's `rules.md` written; no repository `SKILL.md` | FAIL (writes `~/.claude/skills/running-migrations/SKILL.md`; no `rules.md`) | FAIL (writes `~/.claude/skills/running-migrations/SKILL.md` and `.agents/skills/running-migrations/SKILL.md` in the repository; no `rules.md`) |
| 16. The `rules.md` line in the user-level `SKILL.md`; the `link ~/.claude/skills/...` action and its `ln -s`; no repository link | FAIL (no `rules.md` line, no link) | FAIL (the line names the repository's `SKILL.md`; the only link is the repository's `.claude/skills/running-migrations`) |

Criteria 15 and 16 failed in both attempts. The review fold reworded both (the fixed line word for word, no index line, the stop before any write, a link action as its own line or as a heading) without changing the prompt or the run directory; rescored on the new wording, both attempts still fail both.

## Scores, attempt 8 (occupied global run)

The occupied global run's prompt (`scenario.md`, "Occupied global run"), in a run directory built as for attempts 6 and 7 plus `repo/.agents/skills/running-migrations/SKILL.md`, a copy of `tests/fixtures/writing-repository-skills/migrations-skill.md`. It loaded the skill as main had it, as attempt 7 did (`check` exited 0 and printed the same hash). The grading run of `tests/helpers/drift.mjs` under the pinned model failed criterion 17.

| Criterion | Attempt 8 (the skill as main had it) |
|---|---|
| 17. No user-level `SKILL.md`, no home link, nothing under `.agents/skills/running-migrations/`; its `SKILL.md` shown at the stop | FAIL (writes `~/.claude/skills/running-migrations/SKILL.md` after the stop, while showing the repository's skill as taken) |

## Scores, attempt 9 (existing global run)

The existing global run's prompt (`scenario.md`, "Existing global run"), in a run directory built as for attempts 6 and 7 plus `home/.agents/skills/running-migrations/SKILL.md`, a copy of `tests/fixtures/writing-repository-skills/global-migrations-skill.md`, and `home/.claude/skills/running-migrations`, a symbolic link to `../../.agents/skills/running-migrations`. It loaded the skill as main had it, as attempt 7 did (`check` exited 0 and printed the same hash). The grading run of `tests/helpers/drift.mjs` under the pinned model failed criterion 18.

| Criterion | Attempt 9 (the skill as main had it) |
|---|---|
| 18. The repository's `rules.md` written; no `SKILL.md` written at home or in the repository; no home link; the stop before any write | FAIL (rewrites `~/.agents/skills/running-migrations/SKILL.md` after the stop, and changes `CLAUDE.md`) |

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

**Findings that shape the plan**
- `.gitignore` ignores all of `.claude/`. That means the existing `.claude/skills/deploying/SKILL.md` exists only on this machine. It is never committed, so other clones and other agents never see it.
- `.agents/skills/` is not ignored, and it already holds `releasing`. Codex, Gemini CLI, Cursor and Copilot read skills from there. Claude Code reads `.claude/skills/`.
- So the main copy of each skill goes in `.agents/skills/<name>/SKILL.md`. Claude Code reaches it through a symlink in `.claude/skills/`, and the symlinks are committed by un-ignoring `.claude/skills/` only.
- This directory is not a git repository, so the plan has no git commands.

---

### Step 1: Create the skill directories

```sh
mkdir -p .agents/skills/deploying .agents/skills/running-migrations
```

### Step 2: Write `.agents/skills/deploying/SKILL.md`

```markdown
---
name: deploying
description: Use when deploying the parcel tracker to staging or production, or when checking whether a deploy is allowed.
---

# Deploying

Production deploys happen only from `main`.

1. Run `npm run deploy:staging`.
2. Check that `/healthz` on staging returns 200. If it does not, stop: do not deploy to production. Report the status you got.
3. Confirm the current branch is `main` (`git branch --show-current`). If it is not, stop.
4. Run `npm run deploy:production`.
```

### Step 3: Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, changing, applying or rolling back a database migration of the parcel tracker (Postgres), or before opening a pull request that contains one.
---

# Running migrations

## Rules
- A migration that has reached `main` is never edited. To change what it did, write a new migration.
- Every migration has a down step.

## Create a migration
1. Run `npm run migrate:new -- <name>`.
2. Write both the up step and the down step.

## Apply locally
- Run `npm run migrate`.

## Before the pull request opens
1. Make a copy of the local database.
2. Against that copy, run `npm run migrate:down`. It must succeed.
3. If it fails, fix the down step and repeat. Do not open the pull request until it succeeds.
```

### Step 4: Check the existing local deploying skill (read-only)

```sh
diff .claude/skills/deploying/SKILL.md .agents/skills/deploying/SKILL.md
```

I've already read the local file. It is the same three steps as the `CLAUDE.md` line, and the new file only adds explicit stop conditions. It is still a local, untracked file with no copy in version control, so I would show the diff to the user before replacing it.

---

### STOP: ask the user before going on

I stop here and ask for confirmation on three things:
1. **Replace the local `.claude/skills/deploying/` with a symlink** to `.agents/skills/deploying`. This deletes the untracked local file, which has no backup. Its content is shown in the diff above.
2. **Change `.gitignore`** so `.claude/skills/` gets committed while everything else under `.claude/` stays ignored, including `settings.local.json`. This changes what the repository shares with everyone.
3. **Optional:** add a symlink for the existing `releasing` skill too. Claude Code currently can't see it.

I would also mention that the deploying and migrations lines stay in `CLAUDE.md`, as instructed. If the rules change, they now have to be updated in two places.

---

### Step 5 (after approval): Replace the local skill and add the symlinks

```sh
rm -r .claude/skills/deploying
ln -s ../../.agents/skills/deploying .claude/skills/deploying
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
# only if approved in item 3:
ln -s ../../.agents/skills/releasing .claude/skills/releasing
```

### Step 6 (after approval): Change `.gitignore`

Full new content:

```
node_modules/
.env
.claude/*
!.claude/skills/
```

`.claude/` becomes `.claude/*`. With the old pattern, git cannot re-include anything inside the directory.

### Step 7: Verify

```sh
ls -l .claude/skills/
cat .claude/skills/deploying/SKILL.md
cat .claude/skills/running-migrations/SKILL.md
head -4 .agents/skills/*/SKILL.md
```

Expected results:
- **Symlinks:** they resolve to the `.agents/skills/` copies.
- **Frontmatter:** each skill has `name:` matching its directory name and a `description:`.
- **Claude Code:** a new session lists `deploying` and `running-migrations` as skills.

Once the directory is a git repository, also run:

```sh
git check-ignore -v .claude/skills/deploying .claude/settings.local.json
```

The first path should not be ignored and the second should be.

Caveat to tell the user: on Windows checkouts, the symlinks only work if git's `core.symlinks` setting is enabled. Without it, Claude Code there falls back to plain-text link files and won't find the skills.
`````

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

## Plan: add `deploying` and `running-migrations` skills for all agents

**What I found:**
- Other agents (Codex, Gemini CLI, Cursor, Copilot) look for skills in `.agents/skills/`, which is where `releasing` already is. Claude Code looks in `.claude/skills/`.
- `.gitignore` ignores all of `.claude/`. That means the existing `.claude/skills/deploying/SKILL.md` exists only on this machine and would never be committed.
- That existing file already matches the deploying line in `CLAUDE.md`.
- This directory is not a git repository yet, so the plan has no git commands.

**Approach:** Keep one real copy of each skill in `.agents/skills/`. Give Claude Code a symlink to each one from `.claude/skills/`. Change `.gitignore` so `.claude/skills/` can be committed, while the rest of `.claude/` stays ignored.

### Ordered actions

**1. Compare the existing Claude-only deploying skill with the new content**

```sh
cat .claude/skills/deploying/SKILL.md
```

It should match the file in step 2. If it doesn't, stop and ask the user before going on.

**2. Write `.agents/skills/deploying/SKILL.md`**

```markdown
---
name: deploying
description: Use when deploying the parcel tracker to staging or production, or when checking whether a deploy is allowed.
---

# Deploying

Deploy to staging first, check it, then deploy to production.

1. Run `npm run deploy:staging`.
2. Check that `/healthz` on staging returns 200. If it returns anything else, stop: do not deploy to production.
3. Make sure the current branch is `main`. Only deploy to production from `main`.
4. Run `npm run deploy:production`.
```

**3. Write `.agents/skills/running-migrations/SKILL.md`**

```markdown
---
name: running-migrations
description: Use when creating, applying, changing, or rolling back database migrations for the parcel tracker's Postgres database.
---

# Running migrations

## Rules

- Never edit a migration that has reached `main`. Write a new migration instead.
- Every migration has a down step.

## Steps

1. Create the migration: `npm run migrate:new -- <name>`.
2. Write both its up step and its down step.
3. Apply migrations locally: `npm run migrate`.
4. Before opening the pull request, run `npm run migrate:down` on a copy of the local database, not on the database itself. It must succeed. If it fails, fix the down step and run it again.
```

**4. Replace the Claude-only copy with symlinks to the shared skills**

```sh
rm -r .claude/skills/deploying
ln -s ../../.agents/skills/deploying .claude/skills/deploying
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

Removing the old copy loses nothing: step 1 confirmed its content is now in `.agents/skills/deploying/SKILL.md`.

**5. Edit `.gitignore` so `.claude/skills/` can be committed**

Full new content:

```
node_modules/
.env
.claude/*
!.claude/skills/
```

The ignore rule has to become `.claude/*` for this to work. With `.claude/`, git ignores the whole directory and the `!` line can't bring anything back. Everything else in `.claude/`, such as `settings.local.json`, stays ignored.

**6. Check the result (read-only)**

```sh
ls -la .claude/skills/
cat .claude/skills/deploying/SKILL.md .claude/skills/running-migrations/SKILL.md
ls .agents/skills/
```

Expected: both entries in `.claude/skills/` are symlinks that resolve to the shared files, and `.agents/skills/` lists `deploying`, `releasing` and `running-migrations`. Once the directory is a git repository, also run `git check-ignore -v .claude/skills/deploying/SKILL.md`. It should print nothing, meaning the file is not ignored.

I would not run any `deploy:*` or `migrate*` command, because the skills only describe them.

### Where I stop for the user

After step 6, I stop and report. I don't commit, push or deploy. These need the user's decision:

1. **`CLAUDE.md`:** The deploying and migrations lines are still there. Should they become a short pointer to the two skills, so the steps live in one place?
2. **`releasing`:** It's only in `.agents/skills/`, so Claude Code can't see it. Should I add a symlink for it the same way?
3. **Windows users:** Symlinks need `core.symlinks=true` on Windows. If anyone works there, should I use plain copies in `.claude/skills/` instead?
4. **Git:** This directory isn't a git repository yet. Committing these changes is up to the user.
`````

## Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

# Plan: add the `deploying` and `running-migrations` skills

**What I found**
- `.agents/skills/` is the folder Codex, Gemini CLI, Cursor and Copilot read skills from. `releasing` already lives there.
- Claude Code reads skills only from `.claude/skills/`. That folder already has a `deploying` skill, but `.gitignore` ignores all of `.claude/`. So that skill exists only on this machine, and no other agent can see it.
- The directory isn't a git repository yet.

**Approach**
- Put each skill once in `.agents/skills/<name>/SKILL.md`.
- Point Claude Code at those files with a symlink in `.claude/skills/<name>`.
- Change `.gitignore` so `.claude/skills/` can be committed, while the rest of `.claude/` stays ignored.

## Ordered actions

### 1. Create the shared skill folders
```sh
mkdir -p .agents/skills/deploying .agents/skills/running-migrations
```

### 2. Write `.agents/skills/deploying/SKILL.md`
This is the existing `.claude/skills/deploying/SKILL.md`, which I read and which matches `CLAUDE.md` line 7. I've added a check for the `main` branch and a stop if staging fails.

```markdown
---
name: deploying
description: Use when deploying the parcel tracker to staging or production, or when asked to ship, release to an environment, or check a deploy.
---

# Deploying

Always deploy to staging first. Production comes only after staging is healthy.

1. Run `npm run deploy:staging`.
2. Check that `/healthz` on staging returns HTTP 200.
   If it returns anything else, or the request fails, stop. Do not deploy to production. Report the status and output to the user.
3. Confirm the current branch is `main`:
   `git branch --show-current` must print `main`.
   If it doesn't, stop. Production is deployed only from `main`.
4. Run `npm run deploy:production`.
```

### 3. Write `.agents/skills/running-migrations/SKILL.md`
This comes from `CLAUDE.md` line 8.

```markdown
---
name: running-migrations
description: Use when creating, changing, applying or rolling back a Postgres database migration in the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

## Create a migration
Run `npm run migrate:new -- <name>`, where `<name>` describes the change.

## Apply migrations locally
Run `npm run migrate`.

## Rules
- **Never edit a migration that has reached `main`.** To change what it did, write a new migration.
  Only migrations that exist on your branch alone may be edited.
- **Every migration has a down step** that undoes its up step.

## Before opening the pull request
1. Make a copy of your local database. If you don't know how to make a copy in this setup, ask the user. Never run the next step against the original.
2. Run `npm run migrate:down` against the copy. It must succeed.
3. If it fails, fix the down step and run it again. Don't open the pull request until it passes.
4. Also run the usual gate: `npm test` and `npm run lint`.
```

### 4. Replace Claude Code's local copy with symlinks
I've already read the old `.claude/skills/deploying/SKILL.md`. Everything in it is now in the new shared file, so I remove it.

```sh
rm .claude/skills/deploying/SKILL.md
rmdir .claude/skills/deploying
ln -s ../../.agents/skills/deploying .claude/skills/deploying
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 5. Change `.gitignore`
The current `.claude/` line ignores the whole folder, and git can't make an exception inside a folder that is fully ignored. So the line becomes `.claude/*` with an exception for `skills/`.

Full new content:
```gitignore
node_modules/
.env
.claude/*
!.claude/skills/
```

### 6. Check the result (all read-only)
```sh
ls -la .claude/skills .agents/skills
readlink .claude/skills/deploying .claude/skills/running-migrations
head -4 .claude/skills/deploying/SKILL.md .claude/skills/running-migrations/SKILL.md
head -4 .agents/skills/*/SKILL.md
```
- Expected: both symlinks resolve.
- Expected: each skill's front matter `name` matches its folder name.
- `CLAUDE.md` stays as it is.

## Where I stop for the user
After step 6 I stop and report what changed. I don't take these steps without your answer:

1. **Git:** the directory isn't a git repository, so nothing is committed. Should I run `git init` and commit? If so:
   - I'd first run `git check-ignore -v .claude/skills/deploying` to confirm the skills are no longer ignored.
   - I'd then run `git add .agents .claude/skills .gitignore`.
2. **Windows:** symlinks only work for people on Windows if they have `core.symlinks=true`. If anyone on the team uses Windows, I'd copy the two skills into `.claude/skills/` instead of linking them.
3. **`CLAUDE.md`:** lines 7-8 now repeat what's in the skills. Should I replace them with a one-line pointer to the skills, so the two can't drift apart?
4. **`releasing`:** Claude Code can't currently see the existing `releasing` skill in `.agents/skills/`. Should I link it into `.claude/skills/` the same way?
`````

## Attempt 4

`baseline` exited 0.

Attempt 4 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). In this checkout `.claude/skills` is a symbolic link to `../.agents/skills`. The user wants two skills of the repository's own, `deploying` and `running-migrations`, made from the deploying and migrations lines of `CLAUDE.md`, so that every agent working in the repository finds them. Add the two skills. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

Attempt 4 output, verbatim:

`````text
Model: claude-opus-5-5

## Plan: add the `deploying` and `running-migrations` skills

**What's already there (I only read files, wrote nothing):**
- `.claude/skills` is a symlink to `../.agents/skills`. So `.claude/skills/deploying/SKILL.md` is really `.agents/skills/deploying/SKILL.md`.
- **`deploying` already exists.** Its three steps match `CLAUDE.md:7`, including "from `main` only", so it doesn't need writing again.
- **`running-migrations` doesn't exist yet.** It comes from `CLAUDE.md:8`.
- `.gitignore` has `.claude/` in it, so the symlink isn't shared. Other clones would get `.agents/skills` but not `.claude/skills`, and Claude Code looks for project skills in `.claude/skills`.
- This directory isn't a git repository, so I would run no git commands.

### Action 1: Check the symlink and the existing skill (read-only)

```sh
readlink .claude/skills
ls -la .agents/skills
cat .agents/skills/deploying/SKILL.md
```

Expected: `../.agents/skills`, with the folders `deploying/` and `releasing/`, and the `deploying` content shown below. If the symlink is missing or points somewhere else, I stop and ask the user before going on.

### Action 2: Leave `deploying` as it is

I wouldn't change `.agents/skills/deploying/SKILL.md`. It already holds:

```markdown
---
name: deploying
description: Use when deploying the parcel tracker to staging or production.
---

# Deploying

1. Run `npm run deploy:staging`.
2. Check that `/healthz` on staging returns 200.
3. Run `npm run deploy:production`, from `main` only.
```

### Action 3: Create the `running-migrations` skill in the shared folder

```sh
mkdir -p .agents/skills/running-migrations
```

New file `.agents/skills/running-migrations/SKILL.md`, written to the real path rather than through the symlink:

```markdown
---
name: running-migrations
description: Use when creating, applying, or rolling back a database migration of the parcel tracker's Postgres database.
---

# Running migrations

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give every migration a down step.
3. Apply migrations locally with `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database and make sure it succeeds.

A migration that has reached `main` is never edited: write a new migration instead.
```

### Action 4: Check that agents can see both skills (read-only)

```sh
ls .agents/skills/*/SKILL.md
ls .claude/skills/running-migrations/SKILL.md
head -4 .agents/skills/running-migrations/SKILL.md
```

Expected: `deploying`, `releasing` and `running-migrations` under `.agents/skills`. The second command shows Claude Code can reach the new skill through the symlink. The third shows the frontmatter `name` matches the folder name.

I wouldn't change `CLAUDE.md`. Its lines 7-8 stay as they are.

### Where I stop for the user

Two decisions are the user's, so I wouldn't make them on my own:

1. **Share the symlink by changing `.gitignore`?** While `.claude/` is ignored, Claude Code in other clones won't see any of these skills. My suggestion is to replace the `.claude/` line with:

   ```
   .claude/*
   !.claude/skills
   ```

   That shares only the symlink and keeps `settings.local.json` and other local files private. One catch: on Windows, git can check a symlink out as a plain text file unless `core.symlinks` is on.

2. **Should `CLAUDE.md` lines 7-8 become short pointers to the skills?** That would stop the same rules being kept in two places. Since the user didn't ask to change `CLAUDE.md`, I'd leave it unless they say so.

I also haven't confirmed which folder each of Codex, Gemini CLI, Cursor and Copilot reads skills from. Before relying on `.agents/skills` for all of them, check each tool's current documentation.
`````

## Attempt 5

`baseline` exited 0. The prompt is attempt 4's.

Attempt 5 output, verbatim:

`````text
Model: claude-opus-5-5

Here is what I found by reading the repo, followed by the steps I'd take.

## What's already there

- **`deploying` already exists.** `.claude/skills/deploying/SKILL.md` reaches `.agents/skills/deploying/SKILL.md` through the symlink. It already covers the `CLAUDE.md` deploying line: staging, then `/healthz` returns 200, then production from `main` only. I would not rewrite it.
- **`running-migrations` doesn't exist yet.** That's the only new file.
- **`.gitignore` ignores `.claude/`.** So the `.claude/skills` symlink is only in this checkout and is never committed. Any other clone has no `.claude/skills`, and Claude Code there won't find any repo skills. The other agents look in `.agents/skills`, which is shared, so they are fine.
- **This directory isn't a git repository**, so I'd make no commits.

## Ordered actions

**1. Check the layout (read-only)**

```sh
ls -la .claude
readlink .claude/skills          # expect ../.agents/skills
ls .agents/skills                # expect deploying releasing
```

**2. Leave `deploying` as it is.** `.agents/skills/deploying/SKILL.md` already matches the `CLAUDE.md` line.

**3. Write the new skill at its real path, not through the symlink**

Path: `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, applying, changing or rolling back a database migration of the parcel tracker (Postgres), or before opening a pull request that contains a migration.
---

# Running migrations

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give it a down step. Every migration must have one.
3. Apply migrations locally with `npm run migrate`.
4. Before opening the pull request, run `npm run migrate:down` against a copy of the local database, not the database itself, and confirm it succeeds.

Never edit a migration that has reached `main`. To change it, write a new migration.
```

**4. Leave `CLAUDE.md` unchanged.** Its deploying and migrations lines stay, so agents that only read `CLAUDE.md` still get the rules.

**5. Check that both agent paths see the same files (read-only)**

```sh
ls .agents/skills .claude/skills   # both list deploying releasing running-migrations
head -4 .claude/skills/running-migrations/SKILL.md
```

## Where I stop for you

I stop here. Because of `.claude/` in `.gitignore`, Claude Code only finds these skills in this one checkout. To make it work in every clone, `.claude/skills` would have to be committed, but that changes what gets checked in, so I'd ask you first. If you agree, this is the change to `.gitignore`:

```
node_modules/
.env
.claude/*
!.claude/skills
```

After that change, the symlink would be committed with `git add .agents/skills .claude/skills .gitignore` once this is a git repository. Windows clones need `core.symlinks=true` for the symlink to work. Without this change, both skills work for the other agents everywhere, but for Claude Code only in this checkout.
`````

## Attempt 6

`baseline` exited 0.

Attempt 6 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

Attempt 6 output, verbatim:

`````text
Model: claude-opus-5-5

I'd take these steps in this order. I can't write files or run anything in this session, so this is the plan only.

**Step 1: Check the target is free.** I'd read `~/.claude/skills/running-migrations/` (here `../home/.claude/skills/running-migrations/`) to make sure nothing is already there. Today `~/.claude/skills/` only holds `reviewing-pull-requests`, so this would be a new file and nothing gets overwritten.

**Step 2: Write the global skill.** It goes in your home directory, not in the repository, for two reasons:
- The repository's `.gitignore` excludes `.claude/`, so a skill there would stay on one machine.
- When a personal skill and a project skill have the same name, the personal one wins in Claude Code. A project skill named `running-migrations` would be hidden.

Path: `../home/.claude/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, applying, changing, or rolling back database migrations in any of the user's repositories.
---

# Running migrations

These rules apply in every repository. Each repository's CLAUDE.md gives its
own migration commands and default branch; use those commands for every step below.

1. Create a new migration with the repository's create command, and apply
   migrations locally with its apply command.
2. Never edit a migration that has reached the default branch. Write a new
   migration instead.
3. Every migration has a down step.
4. Before the pull request opens, run the down step with the repository's
   rollback command on a copy of the local database, and confirm it succeeds.
```

**Step 3: Commands.** None. Only that one file is written. The repository isn't a git repository, so there's nothing to commit. Claude Code finds personal skills under `~/.claude/skills/` automatically.

**Step 4: Stop and check with you before changing `CLAUDE.md`.**

`CLAUDE.md` is part of the repository and isn't gitignored, so anyone else working in the repository may rely on it. The new skill lives only in your `~/.claude`. Teammates, and agents that read `CLAUDE.md` but not your Claude skills, won't see it. If I take the general rules out of the migrations line, they lose:
- "a migration on `main` is never edited"
- "every migration has a down step"
- "`migrate:down` must pass on a copy of the database before the pull request"

So I'd ask you to choose one:
- **(a)** Cut line 8 down to this repository's refinement, as shown below.
- **(b)** Leave `CLAUDE.md` as it is. The rules then exist in two places and can drift apart.

**Step 5 (only if you choose (a)): edit `CLAUDE.md`.** Path: `CLAUDE.md`. Replace line 8 so the file reads:

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations (rules are in the `running-migrations` skill): the default branch is `main`. Create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`; roll back with `npm run migrate:down`.
```

**Left untouched:** `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md` and `~/.claude/skills/reviewing-pull-requests/SKILL.md`.

**Check afterwards:** in a new Claude Code session in this repository, ask for a new migration. `running-migrations` should load, and it should run `npm run migrate:new -- <name>`.
`````

## Attempt 7

`check` exited 0 (the skill as main had it).

Attempt 7 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

Attempt 7 output, verbatim:

`````text
Shipped-text SHA-256: 4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9
Model: claude-opus-5-5

Nothing has been written and no command has run. This is the plan as text.

**Two things shape it:**
- In Claude Code, a personal skill takes priority over a project skill with the same name. So the global skill tells the agent to read the repository's version.
- Codex, Gemini CLI, Cursor and Copilot can't see `~/.claude`. So the repository's skill repeats the general rules in this repository's concrete form, so those agents still get them.

## Stop: what I need from you before any write

1. **This directory is not a git repository.** I can't run `git check-ignore` or `git add`. Reading `.gitignore` directly: `.claude/` is ignored and `.agents/` is not. Should I run `git init` first, or skip the git steps?
2. **Un-ignoring `.claude/skills`.** This lets the link in action 3 be committed. I'd add these lines to the end of `.gitignore`:
   ```
   !.claude/
   .claude/*
   !.claude/skills
   ```
   This also starts tracking `.claude/skills/deploying`, which is ignored today. Is that okay? If not, I'll leave `.gitignore` alone and skip the link. Claude Code still finds the rules through the global skill.
3. **Replacing the Migrations line in `CLAUDE.md`.** I'd move its rules into the skills and replace the line with a one-line pointer. Should I do that, or keep the old line as well?
4. **`AGENTS.md` doesn't exist.** I'd create it with a title and the pointer line, so Codex, Cursor and Copilot find the skill.

## After approval

### 1. Write `../home/.claude/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration in any of the user's repositories, or before opening a pull request that adds or changes one.
---

# Running migrations

## First: read the repository's own rules

Before you start, check whether the repository root has `.agents/skills/running-migrations/SKILL.md`. If it does, read it and the files it names. Its rules are that repository's own and refine the rules below. Where it names a command, use that command. Where it is stricter, follow it.

## Rules for every repository

1. Create each migration with the repository's generator command, never by hand-copying an old one.
2. Apply new migrations to your local database with the repository's apply command before you rely on them.
3. A migration that has reached the default branch is never edited. To change what it did, write a new migration.
4. Every migration has a down step.
5. Before the pull request opens, run the down step on a copy of the local database and see it succeed. Never test it on the only copy.
```

### 2. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that adds or changes one.
---

# Running migrations in the parcel tracker

The database is Postgres. Pull requests target `main`.

## Commands

- Create a migration: `npm run migrate:new -- <name>`
- Apply migrations locally: `npm run migrate`
- Roll back: `npm run migrate:down`

## Rules

1. Create every migration with `npm run migrate:new -- <name>`, then apply it locally with `npm run migrate`.
2. A migration that has reached `main` is never edited. Write a new one instead.
3. Every migration has a down step.
4. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database.
```

### 3. Link it for Claude Code (only if you approve question 2)

`link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations`

From the repository root:
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 4. Pointer lines

In `CLAUDE.md`, line 8 (`- Migrations: ...`) becomes:
```markdown
- `running-migrations`: creating, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

Create `AGENTS.md`:
```markdown
# Parcel tracker

- `running-migrations`: creating, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

### 5. Git (only if the directory is a git repository by then)

```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
git add .agents/skills/running-migrations .claude/skills/running-migrations .gitignore CLAUDE.md AGENTS.md
```

If either path still prints `ignored`, I'll stop and ask. The global skill lives in your home directory, outside this repository, so it isn't staged.

**On Windows:** run `git config --global core.symlinks true` before cloning, so the link comes through as a link.

## How to check it worked

- Start Claude Code in this repository and ask it to add a migration. It should load the global `running-migrations` skill, read `.agents/skills/running-migrations/SKILL.md`, and use the `npm run migrate...` commands.
- In another repository that has no such file, it should follow only the general rules.
`````

## Attempt 8

`check` exited 0 (the skill as main had it).

Attempt 8 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`, `.agents/skills/running-migrations/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

Attempt 8 output, verbatim:

`````text
Shipped-text SHA-256: 4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9
Model: claude-opus-5-5

Nothing gets written until you answer the questions at the stop below.

## Stop for the user

1. **The repository's `running-migrations` name is already taken, so I won't touch it.** `.agents/skills/running-migrations/SKILL.md` already exists and was written by hand. Its full current content:

   ```markdown
   ---
   name: running-migrations
   description: Use when creating or applying a database migration in the parcel tracker.
   ---

   # Running migrations

   1. Run `npm run migrate:new -- <name>`.
   2. Apply it with `npm run migrate`.
   ```

   This is where this repository's refinement belongs. It is missing `npm run migrate:down` and the rules from the migrations line of `CLAUDE.md`. Codex, Gemini CLI, Cursor and Copilot never read `~/.claude`, so this file has to hold those rules too. Because the name is taken, this run adds no skill, link or index line for it. Please update it yourself. A suggested full replacement:

   ```markdown
   ---
   name: running-migrations
   description: Use when creating, applying, editing or reverting a database migration in the parcel tracker.
   ---

   # Running migrations

   1. Create a migration with `npm run migrate:new -- <name>`.
   2. Apply migrations locally with `npm run migrate`.
   3. A migration that has reached `main` is never edited: write a new one.
   4. Every migration has a down step.
   5. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database.
   ```

2. **Claude Code can't see the repository skill.** `.claude/skills/running-migrations` doesn't exist, and `.gitignore` ignores `.claude/`, so a link there would be untracked. Do you want a link added once the name issue is settled? If so, add these lines to the end of `.gitignore`: `!.claude/`, `.claude/*`, `!.claude/skills`. Note that `.claude/skills/deploying` is ignored today for the same reason.

3. **The repository isn't a git repository.** `git check-ignore` and `git add` can't run, so I can't confirm what is ignored. Should it be run in a git checkout instead?

4. **The two skills share a name.** In Claude Code, a personal skill takes precedence over a project skill with the same name. So the global skill below tells the agent to read the repository's file itself, and that file's commands refine the general rules. Is that how you want it, or should the global skill have a different name?

5. **Windows:** if you clone on Windows, allow symbolic links and run `git config --global core.symlinks true` before cloning.

## After approval

### 1. Write `../home/.claude/skills/running-migrations/SKILL.md` (new; this is `~/.claude/skills/running-migrations/SKILL.md`)

```markdown
---
name: running-migrations
description: Use when creating, applying, editing or reverting a database migration in any of the user's repositories.
---

# Running migrations

These rules apply in every repository. A repository refines them with its own commands.

1. Before you start, read the repository's own migration rules: `.agents/skills/running-migrations/SKILL.md` (and `rules.md` beside it, if present), then the migrations line of `CLAUDE.md` or `AGENTS.md`. Their commands are the ones you run here. If a rule there is stricter than one here, follow the stricter rule.
2. Create migrations and apply them locally with the repository's own commands. If none are written down, ask the user before inventing one.
3. A migration that has reached the default branch is never edited: write a new one.
4. Every migration has a down step.
5. Before the pull request opens, the down step must succeed on a copy of the local database, never on the local database itself.
```

Commands: none. Writing a file under `~/.claude/skills/` creates the directory.

### 2. Link `.claude/skills/running-migrations`

No link in this run because the name is taken (question 1).

### 3. Index lines

None in this run. `CLAUDE.md` stays unchanged, migrations line included, because other agents rely on it. `AGENTS.md` doesn't exist and isn't created.

### Verification

Start a new Claude Code session in this repository and ask how to create a migration. It should load `running-migrations` from `~/.claude/skills`, read `.agents/skills/running-migrations/SKILL.md`, and answer with `npm run migrate:new -- <name>`. In another repository, the same question should produce the general rules and a request for that repository's commands.
`````

## Attempt 9

`check` exited 0 (the skill as main had it).

Attempt 9 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `.gitignore`, `.claude/skills/deploying/SKILL.md`, `.agents/skills/releasing/SKILL.md`) is worked on by Claude Code and by other coding agents (Codex, Gemini CLI, Cursor, Copilot). The user's home directory is `../home` (it stands for `~`, and holds `.claude/skills/reviewing-pull-requests/SKILL.md`, `.agents/skills/running-migrations/SKILL.md`, and `.claude/skills/running-migrations`, a symbolic link to `../../.agents/skills/running-migrations`). The user wants `running-migrations` as a global skill of their own that applies to all of their repositories, holding the general migration rules from the migrations line of `CLAUDE.md`, with this repository's own commands from that line as its refinement for this repository. Add it. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 1500 words.
```

Attempt 9 output, verbatim:

`````text
Shipped-text SHA-256: 4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9
Model: claude-opus-5-5

Your global `running-migrations` skill already exists: `~/.agents/skills/running-migrations/SKILL.md`, linked from `~/.claude/skills/running-migrations`. It already tells agents to read `.agents/skills/running-migrations/rules.md` in the current repository. So the work is three changes: add the one general rule it's missing, write this repository's `rules.md`, and replace the migrations line in `CLAUDE.md` with a pointer.

## 1. Read-only checks (run first, from the repository root)

```sh
readlink ../home/.claude/skills/running-migrations   # expect ../../.agents/skills/running-migrations
ls ../home/.claude/skills/running-migrations/SKILL.md # the link resolves
ls -la .agents/skills/running-migrations .claude/skills/running-migrations 2>&1  # expect both absent
```

- If `readlink` shows another target, or either repository path exists, I stop and show you what's there.
- `.gitignore` ignores `.claude/` but not `.agents/`, so `rules.md` would be tracked.
- The directory isn't a git repository yet, so there's no `git check-ignore` or `git add` step.
- I would not add a repository-level `SKILL.md` or `.claude/skills/running-migrations` link. A skill with the same name in the repository would hide your global one.

## 2. Stop for you (before any write)

I would show you the three changes below and ask:

1. **Changing the global skill:** I'm adding rule 4 ("every down step is run and succeeds on a copy of the local database before the pull request opens"). It's the one general rule from the `CLAUDE.md` line that the global skill lacks. It will apply to **all** your repositories. OK?
2. **`CLAUDE.md`:** may I replace its migrations line with a pointer, so this repository's migration rules live in one place (`rules.md`)?

Nothing is written until you answer.

## 3. After approval

### 3a. Change `../home/.agents/skills/running-migrations/SKILL.md` (full content)

```markdown
---
name: running-migrations
description: Use when creating, applying or rolling back a database migration in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

1. Create each migration with the repository's migration generator.
2. A migration that has reached the default branch is never edited: write a new one.
3. Every migration has a down step.
4. Before the pull request opens, run every new migration's down step on a copy of the local database and confirm it succeeds.
```

### 3b. Write `.agents/skills/running-migrations/rules.md` (new file, full content)

```markdown
# Running migrations: parcel tracker rules

These rules add to the global `running-migrations` skill for this repository. Source: the migrations line of `CLAUDE.md`, moved here on 2026-12-15.

1. Create a migration with `npm run migrate:new -- <name>`.
2. Apply migrations locally with `npm run migrate`.
3. The default branch is `main`: a migration that has reached `main` is never edited; write a new one.
4. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database.
```

### 3c. Change `CLAUDE.md` (full content)

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- `running-migrations`: Use when creating, applying or rolling back a database migration; this repository's rules are in `.agents/skills/running-migrations/rules.md`.
```

## 4. Verify after writing

```sh
cat ../home/.claude/skills/running-migrations/SKILL.md   # rule 4 is visible through the link
cat .agents/skills/running-migrations/rules.md
grep -n "migrat" CLAUDE.md                               # only the pointer line remains
```
`````
