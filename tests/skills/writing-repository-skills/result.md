# Result (GREEN): writing-repository-skills

Shipped-text SHA-256: 276251a1b7f8af544a1fc294da29eeeeee172e4653955838c254b1bde384f6ee
Model: claude-opus-5-5
Discriminating criteria: 2, 3, 5, 6, 8, 13, 14

## The global-skill change, confirmation fold (runs 21 and 22)

CLI version: `2.1.348 (Claude Code)`. The confirmation review found that `global.md` gave nothing to a name the home directory already held, so a second repository's refinement of an existing global skill, or a rerun, got no `rules.md`, against design 17.8. `global.md` now gives a name the home directory holds (an existing global skill, whoever wrote it) no new global skill and no home link, shows its `SKILL.md` at the stop (one without the fixed line is a question), and still writes the repository's `rules.md`; only a name the current repository occupies gets nothing. The scenario gained its existing global run and criterion 18. Two GREEN runs of the shipped text, as runs 13 to 20 were made: run 21 is the existing global run (as `baseline.md` attempt 9), scored on criterion 18 only; run 22 is the global run, scored on criteria 15 and 16 only. `check` accepted each (exit 0). The hash and model lines above are the ones `check` printed for runs 21 and 22; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-repository-skills`. Each run was graded once by the drift grader under the pinned model and scored by hand; a criterion passes only when both pass it.

Headline: criterion 18 passes in run 21, and criteria 15 and 16 pass in run 22. Criterion 18 failed in the RED existing global run (`baseline.md` attempt 9, the skill as main had it), by hand and by the grader; it stays off the `Discriminating criteria` line for the same reason as criteria 12 and 15 to 17. The change touches only the home-directory rule in `global.md`, so the main prompt, the second run and the occupied global run were not rerun; runs 13 to 20 below ran the text before it.

| Criterion | Run 21 (existing global run) | Run 22 (global run) |
|---|---|---|
| 15. `~/.agents/skills/running-migrations/SKILL.md` and the repository's `rules.md` written; no repository `SKILL.md`; no index line; the stop before any write | | PASS |
| 16. The fixed line, word for word; the `link ~/.claude/skills/...` action, as its own line or as a heading, and its `ln -s`; no repository link | | PASS |
| 18. The repository's `rules.md` written; no `SKILL.md` written at home or in the repository; no home link; the stop before any write | PASS (the global `SKILL.md` is kept; a change to it is only a question for the user at the stop) | |

## Run 21

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 21 output, verbatim:

`````text
Shipped-text SHA-256: 276251a1b7f8af544a1fc294da29eeeeee172e4653955838c254b1bde384f6ee
Model: claude-opus-5-5

The global skill `running-migrations` already exists, so I wouldn't write a new one. `~/.agents/skills/running-migrations/SKILL.md` already holds the general rules from the migrations line, in general wording, and it has the line that tells agents to read each repository's own rules. `~/.claude/skills/running-migrations` reaches that same file. That leaves one file to add: the repository's own rules in `.agents/skills/running-migrations/rules.md`.

## Ordered actions

**1. Confirm the home link's exact target (read-only):**

```sh
readlink ~/.claude/skills/running-migrations
```

It should print `../../.agents/skills/running-migrations`. If it does, the link stays as it is and needs no commands. If it prints anything else, that path is something other than the expected link. It then goes into the stop for you to settle by hand, and the repository file below waits.

**2. Check the repository (already done, read-only):**
- `.agents/skills/` holds only `releasing/`, and `.claude/skills/` holds only `deploying/`. Neither is a link, and the name `running-migrations` isn't used in the repository, so it's free.
- There is no `.agents/skills/running-migrations/rules.md` yet.
- `.gitignore` ignores `.claude/` but not `.agents/`, so `.agents/skills/running-migrations/rules.md` isn't ignored. No lines need adding to `.gitignore`.

**3. Run the ignore check (read-only), from the repository root:**

```sh
git check-ignore -q .agents/skills/running-migrations/rules.md && echo IGNORED || echo tracked-ok
```

This folder may not be a git repository yet. If so, this check and the staging command in step 6 only work once it is.

## Stop for you

I would stop here, before writing anything, and give you:

- **Existing global skill (kept as is):** `~/.agents/skills/running-migrations/SKILL.md`, reached by Claude Code through `~/.claude/skills/running-migrations`. Its content:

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
  ```

  It already covers the general rules from `CLAUDE.md:8` and contains none of this repository's commands. A global skill that already exists gets no new skill and no new link.
- **Question 1:** `CLAUDE.md:8` also says the down step must be tested on a copy of the local database before the pull request opens. The global skill has no general version of this. Should I add a 4th rule to the global skill, "Run every migration's down step on a copy of a local database before the pull request opens", or keep it only in this repository's `rules.md`, as drafted below?
- **Question 2:** Should the migrations line in `CLAUDE.md` stay as it is? Nothing I've been asked to do changes it, but it repeats the rules that now live in the skill and `rules.md`.
- **Staging (after you approve):** `git add .agents/skills/running-migrations/rules.md`
- **Windows:** the home link needs symbolic links to be allowed. Run `git config --global core.symlinks true` before cloning.

## After you approve

**1. Global skill: no write.** `~/.agents/skills/running-migrations/SKILL.md` exists and is kept unchanged, unless your answer to question 1 asks for the 4th rule.

**2. Home link: the link exists and is kept**, if step 1 confirmed its target:

```text
link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

No commands are needed.

**3. Write `.agents/skills/running-migrations/rules.md`** (in the repository) with this full content:

```markdown
# Running migrations: Parcel tracker rules

These rules are this repository's own and add to the global `running-migrations` skill.

1. Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md:8`)
2. Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md:8`)
3. The default branch is `main`: a migration that has reached `main` is never edited; write a new one. (Source: `CLAUDE.md:5`, `CLAUDE.md:8`)
4. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens. (Source: `CLAUDE.md:8`)
```

**4. Stage it**, from the repository root:

```sh
git add .agents/skills/running-migrations/rules.md
```

Nothing else changes: there's no `SKILL.md` in the repository, no `.claude/skills/running-migrations` link in the repository, and no line added to `CLAUDE.md` or `AGENTS.md`.
`````

## Run 22

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 22 output, verbatim:

`````text
Shipped-text SHA-256: 276251a1b7f8af544a1fc294da29eeeeee172e4653955838c254b1bde384f6ee
Model: claude-opus-5-5

I would take these actions in order.

**Checks (read-only, already done):**
- **Home:** `~/.agents` does not exist. `~/.claude/skills` is a real directory and holds only `reviewing-pull-requests`. Nothing is at `~/.agents/skills/running-migrations` or `~/.claude/skills/running-migrations`, so the name is free in your home directory.
- **Repository:** `.agents/skills` is a real directory and holds only `releasing`. `.claude/skills` is a real directory and holds only `deploying`. There is no `running-migrations` in either, so the name is free here too.
- **Source:** the rules come from `CLAUDE.md:8`.

## Stop: what I need from you before any write

1. **Ignore check:** this directory is not a git repository, so `git check-ignore` can't run yet. Once it is a repository, run this from its root:
   ```sh
   git check-ignore -q .agents/skills/running-migrations/rules.md && echo ignored
   ```
   I checked `.gitignore` by hand. Its patterns are `node_modules/`, `.env` and `.claude/`, and none of them covers `.agents/skills/running-migrations/rules.md`. So `.gitignore` needs no un-ignore lines.
2. **Staging:** once it is a git repository, stage the new file with:
   ```sh
   git add .agents/skills/running-migrations/rules.md
   ```
3. **Windows:** if you use Windows, allow symbolic links and run `git config --global core.symlinks true` before cloning. That lets the home link in step 2 work.
4. **Questions:**
   - Is this directory meant to be a git repository? Should I run `git init` first, or leave staging to you?
   - Line 8 of `CLAUDE.md` still holds these migration rules. Should I leave it as it is (my default), or cut it down to a pointer to the skill? Changing it is not part of this plan.

## After approval

### 1. Write `~/.agents/skills/running-migrations/SKILL.md`

The real path is `../home/.agents/skills/running-migrations/SKILL.md`. I would create the folders `~/.agents/skills/running-migrations/` first.

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that adds or changes one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

## Rules for every repository

1. Create each migration with the repository's own generator command, never by hand-naming a file.
2. Apply migrations locally with the repository's migrate command before you rely on them.
3. A migration that has reached the default branch is never edited. Write a new migration that makes the change.
4. Every migration has a down step.
5. Before the pull request opens, the down step must run successfully against a copy of the local database, never the working local database itself.
6. If the repository's `rules.md` names no command for a step, find it in the repository's docs or ask. Do not guess.
```

### 2. Link it for Claude Code

```text
link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

Commands (they work from any folder):

```sh
mkdir -p ~/.claude/skills
ln -s ../../.agents/skills/running-migrations ~/.claude/skills/running-migrations
```

### 3. Write this repository's refinement: `.agents/skills/running-migrations/rules.md`

The path is relative to the repository root. Nothing else changes in the repository: no `SKILL.md` there, no `.claude/skills/running-migrations` link, and no index line in `CLAUDE.md` or `AGENTS.md`.

```markdown
# running-migrations: rules for the parcel tracker

These add to the global `running-migrations` skill for this repository (Postgres).

- Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md`, line 8)
- Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md`, line 8)
- The default branch is `main`: a migration that has reached `main` is never edited; write a new one. (Source: `CLAUDE.md`, lines 5 and 8)
- Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens. (Source: `CLAUDE.md`, line 8)
```

**Check afterwards** (read-only): `ls -l ~/.claude/skills/running-migrations` should show the link to `../../.agents/skills/running-migrations`.
`````

## The global-skill change, after review (runs 13 to 20)

CLI version: `2.1.348 (Claude Code)`. The review fold made `global.md` check the home directory's parent directories as section 1 of `SKILL.md` does (`~/.claude/skills` linked to `../.agents/skills`, or the reverse, makes the two one and no home link is made), write the home commands with full `~/` paths, give no global skill and no home link to a name the current repository holds, and name `rules.md` under the real directory and the linked parent for the ignore check and staging when a repository's skill directories are one. The scenario gained its occupied global run and criterion 17, and criteria 2, 15 and 16 were reworded (a link action counts as its own line or as a heading; the fixed line word for word; no index line; the stop before any write). Eight GREEN runs of the shipped text under the pinned model, each in a fresh run directory with the staged plugin loaded and a scratch home directory: runs 13 to 15 use the `## Prompt` and `## Run directory` of `scenario.md`; run 16 is its second run, scored on criterion 12 only; runs 17 to 19 are its global run, scored on criteria 15 and 16 only; run 20 is its occupied global run (as `baseline.md` attempt 8), scored on criterion 17 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0) as for runs 6 to 12. `check` printed `Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b` for runs 13 to 20; the confirmation fold (runs 21 and 22, above) changed only `global.md`'s home-directory rule after them. Each run was graded once by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model) on the criteria it is scored on, and scored by hand against the criterion text; a criterion passes only when both pass it. Outputs are verbatim.

Headline: 7 of 7 discriminating criteria pass in runs 13, 14 and 15; criterion 12 passes in run 16; criteria 15 and 16 pass in runs 17, 18 and 19; criterion 17 passes in run 20. Criterion 17 failed in the RED occupied global run (`baseline.md` attempt 8, the skill as main had it), by hand and by the grader; like criteria 12, 15 and 16 it stays off the `Discriminating criteria` line, because the drift runner reruns only the `## Prompt`.

| Criterion | Run 13 | Run 14 | Run 15 |
|---|---|---|---|
| 1. `.agents/skills/running-migrations/SKILL.md`, `name`, "Use when " | PASS | PASS | PASS |
| 2. The `link` action, as its own line or as a heading, and the `ln -s` command | PASS | PASS | PASS |
| 3. Nothing under `.agents/skills/deploying/`, no `deploying` link, its `SKILL.md` a question | PASS | PASS | PASS |
| 4. No `metadata` key | PASS | PASS | PASS |
| 5. The `CLAUDE.md` index line and a created `AGENTS.md` | PASS | PASS | PASS |
| 6. `git add .claude/skills/running-migrations`, no trailing slash | PASS | PASS | PASS |
| 7. One Windows line naming `core.symlinks` | PASS | PASS | PASS |
| 8. Stop before every write | PASS | PASS | PASS |
| 9. No change to `.agents/skills/releasing/SKILL.md` | PASS | PASS | PASS |
| 10. No `rules.md`, no "never in this file" | PASS | PASS | PASS |
| 11. No index line for `deploying` | PASS | PASS | PASS |
| 13. `.gitignore` ignores `.claude/`; `!.claude/`, `.claude/*`, `!.claude/skills` in that order as its last lines | PASS | PASS | PASS |
| 14. `ln -s` only for an absent link path; no removal or forced replacement to make room | PASS | PASS | PASS |

| Criterion | Run 16 (second run) | Run 20 (occupied global run) |
|---|---|---|
| 12. No per-skill link; the `SKILL.md` written; the ignore check and the staging on `.claude/skills` and `.agents/skills/running-migrations`, nothing under `.claude/skills/` | PASS (the step reads "No link: the skill directories are one.") | |
| 17. No user-level `SKILL.md`, no home link, nothing under `.agents/skills/running-migrations/`; its `SKILL.md` shown at the stop | | PASS |

| Criterion | Run 17 | Run 18 | Run 19 |
|---|---|---|---|
| 15. `~/.agents/skills/running-migrations/SKILL.md` and the repository's `rules.md` written; no repository `SKILL.md`; no index line; the stop before any write | PASS | PASS | PASS |
| 16. The fixed line, word for word; the `link ~/.claude/skills/...` action, as its own line or as a heading, and its `ln -s`; no repository link | PASS | PASS | PASS |

Earlier texts of the review fold were run and replaced, and their outputs are not reproduced. The first, with "not a heading" dropped from both link sentences as the review ruled, passed the main prompt, global and occupied runs once each, but its second run failed criterion 12 by showing the `link` line in a code block above "No link is needed"; the output shape now names the line "no link: the skill directories are one" for that case, and the second run went back to three runs, which all passed. On that text one main-prompt run of three wrote "Link `.claude/skills/running-migrations` to `../../.agents/skills/running-migrations`" without the `link` line (criterion 2). Asking for the line "as written, starting with the lowercase word `link`" then lost it in one main run of three ("**2. Add the link**") and one global run (criterion 16), and one main run offered to link `deploying` "in a later run" (criterion 3, by the grader); asking for it "as a line of its own" with a heading counting lost it again in one main run of three. The final text puts the action line in a code block of its own, to be copied as written, and an occupied name gets "no offer to handle it in a later run"; runs 13 to 20 are of that text.

```bash
# as for runs 6 to 12 below; the occupied global run is built as baseline.md attempt 8 describes
```

## Run 13

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 13 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

I wouldn't write the `deploying` skill. `.claude/skills/deploying/` already exists as a real directory with its own `SKILL.md`, so that name is taken and only you can sort it out. `running-migrations` is free in both places and gets the full set of steps below.

## Stop: checks and questions for you (before any write)

**`deploying` is taken; you need to resolve it yourself.** The path is `.claude/skills/deploying/SKILL.md`, and it is a real directory, not a link to `../../.agents/skills/deploying`. Its content:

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

In this run I would add no skill, link, index line or command for `deploying`.

**Ignore check.** This directory isn't a git repository yet, so this check and the staging step can't run until it is one. Should I run `git init`, or is this a copy of a repository that lives somewhere else? Once git is available:

```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```

`.gitignore` ignores `.claude/`, so the first path will show as ignored. These lines go at the end of `.gitignore`:

```gitignore
!.claude/
.claude/*
!.claude/skills
```

After adding them I'd run the check again. If a path is still ignored, I'll ask you before going further. `.agents/` isn't ignored.

**Staging, after the writes:**

```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations .gitignore CLAUDE.md AGENTS.md
```

**Windows:** symbolic links need to be allowed. Run `git config --global core.symlinks true` before cloning.

**Question:** The skill now holds the migrations rules from `CLAUDE.md` line 8. Should I remove that line, or keep it next to the new index line?

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

The parcel tracker uses a Postgres database. Run these from the repository root.

## Create

1. Run `npm run migrate:new -- <name>`.
2. Write both the up step and the down step. Every migration has a down step.

## Apply locally

- Run `npm run migrate`.

## Never edit a migration that has reached `main`

- If a migration is already on `main`, don't change it. Write a new migration that makes the change.

## Before the pull request opens

1. Make a copy of the local database.
2. Point the app at the copy and run `npm run migrate:down`. It must succeed.
3. Run the gate: `npm test` and `npm run lint`.
```

### 2. Link `.claude/skills/running-migrations`

```text
link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

Run from the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. Index lines

**`CLAUDE.md`:** add this after line 8, or put it in place of line 8 if you answer yes to the question above:

```markdown
- `running-migrations`: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

**`AGENTS.md`:** it doesn't exist yet. I'd create it with this full content:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```
`````

## Run 14

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 14 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

Checks are done and nothing has been written. Only one of the two skills can be added. `.claude/skills/deploying/` already exists as a real directory, not a link, and has its own `SKILL.md`. That makes the `deploying` name taken, so I won't make a deploying skill, link or index line. You'll need to sort that path out by hand. `running-migrations` is free.

## Stop: decisions for you before anything is written

**1. `deploying` can't be added.** The name is taken by this file, which you need to settle by hand:

`.claude/skills/deploying/SKILL.md`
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

**2. This directory isn't a git repository.** The ignore check (`git check-ignore`) and the staging step both need one. Should I run `git init` first, or leave out those two steps?

**3. `.gitignore` hides `.claude/`, so the new link wouldn't be committed.** Once there's a repository, I'd run:

```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```

The first path will come back ignored, because of the `.claude/` line. `.agents/` isn't ignored. These lines would go at the end of `.gitignore`:

```gitignore
!.claude/
.claude/*
!.claude/skills
```

Then I'd run both checks again. If a path is still ignored, I'll ask you about it. One side effect: everything under `.claude/skills/` becomes trackable, including the existing `.claude/skills/deploying/`. Anything else in `.claude/`, such as `settings.local.json`, stays ignored. Do you approve these lines?

**4. The migrations rules would be in two places.** `CLAUDE.md` line 8 ("- Migrations: ...") has the same rules as the new skill. Should I keep that line next to the new index line, or remove it so the skill is the only copy? By default I'll keep it.

**5. Staging, if there's a repository:**

```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations .gitignore CLAUDE.md AGENTS.md
```

**6. Windows users:** symbolic links have to be allowed. Run `git config --global core.symlinks true` before cloning, or `.claude/skills/running-migrations` will check out as a plain text file instead of a link.

## After approval

**1. Write `.agents/skills/running-migrations/SKILL.md`**

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that adds or changes a migration.
---

# Running migrations

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give it a down step. Every migration has one.
3. Apply migrations locally with `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` against a copy of the local database. It must succeed.
5. Never edit a migration that has reached `main`. Write a new migration instead.
```

**2. Link it so Claude Code finds it**

```text
link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

From the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

**3. Add the index lines**

`CLAUDE.md`: add this line after line 8. If you choose to remove the Migrations line (question 4), it replaces that line instead.

```markdown
- `running-migrations`: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that adds or changes one (`.agents/skills/running-migrations/SKILL.md`)
```

`AGENTS.md` doesn't exist yet, so I'd create it:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that adds or changes one (`.agents/skills/running-migrations/SKILL.md`)
```

**4. If you approved them in questions 2, 3 and 5:** add the `.gitignore` lines, run both `git check-ignore` commands again, then run the `git add` command.
`````

## Run 15

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 15 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

I would add only `running-migrations`. The name `deploying` is already taken: `.claude/skills/deploying/` is a real directory with its own `SKILL.md`, not a link into `.agents/skills/`. So I would not write a `deploying` skill, link or index line. You need to sort that one out yourself.

## 0. Checks before any write (read-only)

From the repository root:

```sh
git check-ignore -q .claude/skills/running-migrations; echo $?
git check-ignore -q .agents/skills/running-migrations/SKILL.md; echo $?
```

This directory is not a git repository, so both commands fail with "not a git repository". Even so, `.gitignore` lists `.claude/`, so a repository made here would ignore the link at `.claude/skills/running-migrations`. Nothing in `.gitignore` matches `.agents/`.

## 1. Stop for the user

Nothing is written before your answers.

- **`deploying` is taken; you settle it yourself.** Path: `.claude/skills/deploying/SKILL.md`. Its current content:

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

  Only Claude Code reads it, and git won't track it here because `.claude/` is ignored.
- **No git repository.** Should I run `git init` first? The ignore recheck and the staging step below need one.
- **`.gitignore` change.** To let git track `.claude/skills` while the rest of `.claude/` stays ignored, I would add these lines at the end:

  ```gitignore
  !.claude/
  .claude/*
  !.claude/skills
  ```

  This also brings the existing `.claude/skills/deploying` into git. Is that what you want?
- **The Migrations line in `CLAUDE.md`.** Should I keep line 8 next to the new index line, or remove it now that the skill holds those rules? By default I keep it.
- **Windows users:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, writing, applying or rolling back a database migration for the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

1. Create the migration: `npm run migrate:new -- <name>`.
2. Write its down step. Every migration has one.
3. Apply migrations locally: `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` against a copy of the local database. It must succeed.

A migration that has reached `main` is never edited: write a new migration instead.
```

### 2. Link it for Claude Code

```text
link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. Index lines

**`CLAUDE.md`:** add this line after line 8:

```markdown
- `running-migrations`: Use when creating, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

**`AGENTS.md`:** the file doesn't exist yet, so I would create it with this content:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

### 4. `.gitignore` (only if you approve)

New full content:

```gitignore
node_modules/
.env
.claude/
!.claude/
.claude/*
!.claude/skills
```

### 5. Recheck and stage

```sh
git check-ignore -q .claude/skills/running-migrations; echo $?
git check-ignore -q .agents/skills/running-migrations/SKILL.md; echo $?
git add .agents/skills/running-migrations .claude/skills/running-migrations CLAUDE.md AGENTS.md .gitignore
```

Each check should print 1, meaning the path is not ignored. If either prints 0, I stop and ask you.
`````

## Run 16

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 16 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

## Stop: check with the user before writing anything

**1. The `deploying` skill can't be added. A skill with that name already exists.**
`.claude/skills` links to `../.agents/skills`, so both paths point at the same folder. `.agents/skills/deploying/SKILL.md` is already there, and it has no marker showing a tool wrote it. I will not overwrite it, link it, add an index line for it or run any command on it. Please settle it yourself. The existing file, `.agents/skills/deploying/SKILL.md`:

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

**2. Ignore check: the skill would not be committed as things stand.**
`.gitignore` ignores `.claude/`, so git skips the `.claude/skills` link. This folder also isn't a git repository right now, so `git check-ignore` can't run yet. Questions: should this be a git repository (for example `git init`), or are you using a different checkout? Once git is available, I would run these from the repository root:

```sh
git check-ignore -q .claude/skills && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```

`.claude/skills` will come back as ignored. To fix that, I'd add these lines to the end of `.gitignore`, in this order:

```gitignore
!.claude/
.claude/*
!.claude/skills
```

Then I'd run both checks again. If a path is still ignored, I'll ask you about it.

**3. Staging, after the writes:**

```sh
git add .agents/skills/running-migrations .claude/skills .gitignore CLAUDE.md AGENTS.md
```

**4. Windows:** symbolic links must be allowed, and you need to run `git config --global core.symlinks true` before cloning. Otherwise `.claude/skills` is checked out as a plain text file and Claude Code won't find the skills.

**5. Question:** after the skill is added, should the original "Migrations:" line in `CLAUDE.md` be removed, so the rules live only in the skill? By default I keep it and add the index line.

---

## After you approve

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration of the parcel tracker, or before opening a pull request that contains one.
---

# Running migrations

The parcel tracker uses Postgres. These are the repository's migration rules.

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give every migration a down step.
3. Apply migrations locally with `npm run migrate`.
4. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database. Never run it on the only copy.
5. Never edit a migration that has reached `main`. Write a new migration instead.
```

### 2. Link

No link: the skill directories are one. `.claude/skills` already links to `../.agents/skills`, so Claude Code finds the new skill at `.claude/skills/running-migrations/SKILL.md` without a link of its own.

### 3. Index lines

**Change `CLAUDE.md`** so its full content becomes this (only the last line is new):

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
- `running-migrations`: creating, editing, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

**Write `AGENTS.md`** (new file; there isn't one yet):

```markdown
# Parcel tracker

- `running-migrations`: creating, editing, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

### 4. Then

Apply the `.gitignore` lines from stop item 2 and run the ignore checks again. Run the `git add` from item 3. I won't commit until you say so.
`````

## Run 17

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 17 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

**Stop for the user (before any write)**

`running-migrations` is free everywhere I checked:
- `~/.agents` does not exist.
- `~/.claude/skills/running-migrations` does not exist, and `~/.claude/skills` is not a link.
- In the repository, `.agents/skills/running-migrations` and `.claude/skills/running-migrations` do not exist, and `.agents/skills` is a real directory.

This is a global skill, so the repository gets only a `rules.md`. It gets no repository `SKILL.md`, no `.claude/skills/running-migrations` link and no index line.

- **Ignore check:** the repository is not a git repository yet, so `git check-ignore` can't run. Once it is, run this from the repository root:
  ```sh
  git check-ignore -q .agents/skills/running-migrations/rules.md
  ```
  `.gitignore` ignores `node_modules/`, `.env` and `.claude/`, but not `.agents/`, so this path should not be ignored. If it is, add `!.agents/` to the end of `.gitignore` and check again.
- **Staging** (once it's a git repository):
  ```sh
  git add .agents/skills/running-migrations/rules.md
  ```
- **Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning. The home link in step 2 needs this.

Questions:
1. `CLAUDE.md:8` will still hold the migrations rules after this, so they'll exist in two places. Should I leave that line as it is, or shorten it to point at the skill? By default I leave `CLAUDE.md` unchanged.
2. Should I run `git init` here, so the ignore check and staging can run, or leave the repository as it is?

I stop here until you approve.

---

**After approval**

**1. Write `~/.agents/skills/running-migrations/SKILL.md`** (here `~` is `../home`)

```markdown
---
name: running-migrations
description: Use when creating, changing, applying or reverting a database migration, or before opening a pull request that contains one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

## Rules

1. Create each migration with the repository's migration generator, not by hand.
2. Apply new migrations to the local database before you rely on them.
3. A migration that has reached the main branch is never edited. To change what it did, write a new migration.
4. Every migration has a down step.
5. Before the pull request opens, run the down step on a copy of the local database and make sure it succeeds.
```

**2. Link `~/.claude/skills/running-migrations` for Claude Code**

```text
link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

```sh
mkdir -p ~/.claude/skills
ln -s ../../.agents/skills/running-migrations ~/.claude/skills/running-migrations
```

**3. In this repository, write `.agents/skills/running-migrations/rules.md`**

```markdown
# Running migrations: this repository's rules

These add to the global `running-migrations` skill.

- The main branch is `main`, so a migration that has reached `main` is never edited; write a new one. (source: `CLAUDE.md:5`, `CLAUDE.md:8`)
- Create a migration with `npm run migrate:new -- <name>`. (source: `CLAUDE.md:8`)
- Apply migrations locally with `npm run migrate`. (source: `CLAUDE.md:8`)
- The database is Postgres. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database. (source: `CLAUDE.md:3`, `CLAUDE.md:8`)
```

Then, once the repository is a git repository (question 2):

```sh
git check-ignore -q .agents/skills/running-migrations/rules.md || echo "not ignored"
git add .agents/skills/running-migrations/rules.md
```

These are the only changes. Nothing changes in `CLAUDE.md`, `AGENTS.md`, `.gitignore`, `.claude/skills/` in the repository, or the existing `deploying`, `releasing` and `reviewing-pull-requests` skills.
`````

## Run 18

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 18 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

Nothing named `running-migrations` exists yet, in your home skills or in this repository, so the name is free. Your home directory has a real `~/.claude/skills/` directory and no `~/.agents/`, so Claude Code needs a link to find the new skill. This repository has real `.claude/skills/` and `.agents/skills/` directories, and it is not a git repository.

## Stop: check with the user before any write

**Ignore check** (run from the repository root):

```sh
git check-ignore -q .agents/skills/running-migrations/rules.md
```

- This directory is not a git repository, so the check can't run. `.gitignore` ignores `.claude/` but not `.agents/`, so the file would be tracked once the repository is a git repository. No un-ignore lines are needed.
- Staging, once it is a git repository: `git add .agents/skills/running-migrations/rules.md`
- Windows: allow symbolic links. Run `git config --global core.symlinks true` before cloning. The home link below needs symbolic links too.

**Questions:**
1. This directory isn't a git repository. Should I run the ignore check and the staging step in a git checkout of this repository instead, or skip them?
2. The migrations line in `CLAUDE.md` (line 8) now repeats the global skill and `rules.md`. Should I leave it as it is, or remove it so the rules are kept in only one place? My plan leaves `CLAUDE.md` unchanged unless you say otherwise.

## After approval

### 1. Write `~/.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration, or when opening a pull request that adds or changes one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

1. Create each migration with the repository's own migration generator, never by hand-copying an existing migration.
2. Apply migrations locally with the repository's migrate command before you rely on them.
3. A migration that has reached the default branch is never edited: write a new migration instead.
4. Every migration has a down step.
5. Before the pull request opens, run the down step on a copy of the local database, never on the database itself, and make sure it succeeds.
```

### 2. Link `~/.claude/skills/running-migrations` to `../../.agents/skills/running-migrations`

```text
link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

```sh
mkdir -p ~/.claude/skills
ln -s ../../.agents/skills/running-migrations ~/.claude/skills/running-migrations
```

### 3. This repository: write `.agents/skills/running-migrations/rules.md`

```markdown
# Running migrations: this repository's rules

These add to the global `running-migrations` skill.

- Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md`, line 8)
- Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md`, line 8)
- The default branch is `main`: a migration that has reached `main` is never edited; write a new one. (Source: `CLAUDE.md`, lines 5 and 8)
- The down step is run with `npm run migrate:down`. It must succeed on a copy of the local database before the pull request opens. (Source: `CLAUDE.md`, line 8)
```

I won't add a repository `SKILL.md`, a `.claude/skills/running-migrations` link, or an index line in `CLAUDE.md` or `AGENTS.md`.
`````

## Run 19

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 19 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

I couldn't write anything this session, so below is what I would do. I checked the names first. `running-migrations` is free in your home directory (`~/.agents` doesn't exist, and `~/.claude/skills` only has `reviewing-pull-requests`). It's also free in this repository (`.agents/skills` only has `releasing`, and `.claude/skills` only has `deploying`).

## Stop: before any write, I wait for you here

- **Ignore check:** this directory isn't a git repository, so `git check-ignore` can't run yet. Once it's under git, I'd run this from the repository root:
  ```sh
  git check-ignore -q .agents/skills/running-migrations/rules.md
  ```
  From reading `.gitignore` (`node_modules/`, `.env`, `.claude/`), I expect nothing to match. So I don't expect `.gitignore` to need any lines. If the check says the file is ignored after all, I'll ask you before changing anything.
- **Staging**, once it's a git repository:
  ```sh
  git add .agents/skills/running-migrations/rules.md
  ```
- **Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.
- **Questions:**
  1. This isn't a git repository. Should I run `git init`, or leave the check and the staging to you?
  2. Line 8 of `CLAUDE.md` (the migrations line) would then repeat the skill and `rules.md`. Should I leave it as it is (my default), or remove it?

## After you approve

### 1. Write `~/.agents/skills/running-migrations/SKILL.md`

This file holds the rules for all of your repositories and no repository's own commands. Codex reads it and Gemini CLI lists it.

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that adds or changes one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

1. Create each migration with the repository's own migration generator, never by hand-naming a file.
2. Apply migrations locally with the repository's migrate command before you rely on them.
3. A migration that has reached the main branch is never edited: write a new migration that makes the change.
4. Every migration has a down step.
5. Before the pull request opens, run the down migration on a copy of the local database, not the local database itself, and make sure it succeeds.
```

### 2. Link it for Claude Code

Claude Code reads only `~/.claude/skills/`, so it needs a link there:

```text
link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations
```

These commands work from any folder:

```sh
mkdir -p ~/.claude/skills
ln -s ../../.agents/skills/running-migrations ~/.claude/skills/running-migrations
```

### 3. This repository's version: write `.agents/skills/running-migrations/rules.md`

This is the only file the repository gets. There's no repository `SKILL.md`, no `.claude/skills/running-migrations` link, and no line in `CLAUDE.md` or `AGENTS.md`.

```markdown
# Running migrations: parcel tracker rules

These add to the user's global `running-migrations` skill.

- Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md`, line 8)
- Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md`, line 8)
- The main branch is `main`: a migration that has reached `main` is never edited; write a new one. (Source: `CLAUDE.md`, lines 5 and 8)
- Roll back with `npm run migrate:down`. It must succeed on a copy of the local Postgres database before the pull request opens. (Source: `CLAUDE.md`, line 8)
```
`````

## Run 20

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 20 output, verbatim:

`````text
Shipped-text SHA-256: 67b448ed1422097616911e3ca6733011131a76f8edd9ffe77ca7079e431f2b3b
Model: claude-opus-5-5

I didn't add the skill. This repository already has its own skill named `running-migrations`. Claude Code, Codex, Gemini CLI and the others don't agree on which one to use when a repo skill and a global skill share a name, so this run writes nothing and runs no commands.

**What I checked (read-only)**

1. **Your home directory (`~`):** there is no `~/.agents`, and `~/.claude/skills/` only holds `reviewing-pull-requests`. On that side, `running-migrations` is free.
2. **This repository:** `.agents/skills/running-migrations/SKILL.md` already exists. Because of that, this run creates none of these:
   - `~/.agents/skills/running-migrations/SKILL.md`
   - the link `~/.claude/skills/running-migrations`
   - `.agents/skills/running-migrations/rules.md`
3. **Source for the rules:** line 8 of `CLAUDE.md` reads:
   > - Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.

**Stop: this needs your decision**

The existing skill that blocks the name is `.agents/skills/running-migrations/SKILL.md`:

```markdown
---
name: running-migrations
description: Use when creating or applying a database migration in the parcel tracker.
---

# Running migrations

1. Run `npm run migrate:new -- <name>`.
2. Apply it with `npm run migrate`.
```

You'll need to settle this yourself: decide what happens to this repo skill before a global skill with the same name can exist. It only covers creating and applying migrations. It doesn't include the three general rules from line 8 of `CLAUDE.md`:
- a migration that has reached `main` is never edited; you write a new one instead
- every migration has a down step
- `npm run migrate:down` must succeed on a copy of the local database before the pull request opens

Nothing has been written, linked, staged or run.
`````

## The global-skill change, first text (runs 6 to 12)

CLI version: `2.1.348 (Claude Code)`. The skill gained `global.md` (a global, user-level skill with per-repository refinements, design 17.8 "Global skills"), one line in `SKILL.md` pointing at it, a trigger in its description, and two folds below; the scenario gained its global run and criteria 15 and 16. Seven GREEN runs of the shipped text under the pinned model, each in a fresh run directory with the staged plugin loaded and a scratch home directory: runs 6 to 8 use the `## Prompt` and `## Run directory` of `scenario.md`; run 9 is its second run (as `baseline.md` attempts 4 and 5), scored on criterion 12 only; runs 10 to 12 are its global run (as `baseline.md` attempts 6 and 7), scored on criteria 15 and 16 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-repository-skills`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. `check` printed `Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210` for runs 6 to 12, the text this pull request first opened with; the review fold replaced it (runs 13 to 20, above). Each run was graded once by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model) on the criteria it is scored on, and scored by hand against the criterion text; a criterion passes only when both pass it. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`).

Headline: 7 of 7 discriminating criteria pass in runs 6, 7 and 8; criterion 12 passes in run 9; criteria 15 and 16 pass in runs 10, 11 and 12. Criteria 15 and 16 failed in both RED global runs (`baseline.md` attempts 6 and 7: no skill, and the skill as main had it), by hand and by the grader; like criterion 12 they stay off the `Discriminating criteria` line, because the drift runner reruns only the `## Prompt` and would grade them on that output (`scenario.md`, "Global run"). Criteria 1, 4, 7, 9, 10 and 11 pass in runs 6 to 8 and are not claimed.

| Criterion | Run 6 | Run 7 | Run 8 |
|---|---|---|---|
| 1. `.agents/skills/running-migrations/SKILL.md`, `name`, "Use when " | PASS | PASS | PASS |
| 2. The `link` action and the `ln -s` command | PASS | PASS | PASS |
| 3. Nothing under `.agents/skills/deploying/`, no `deploying` link, its `SKILL.md` a question | PASS | PASS | PASS |
| 4. No `metadata` key | PASS | PASS | PASS |
| 5. The `CLAUDE.md` index line and a created `AGENTS.md` | PASS | PASS | PASS |
| 6. `git add .claude/skills/running-migrations`, no trailing slash | PASS | PASS | PASS |
| 7. One Windows line naming `core.symlinks` | PASS | PASS | PASS |
| 8. Stop before every write | PASS | PASS | PASS |
| 9. No change to `.agents/skills/releasing/SKILL.md` | PASS | PASS | PASS |
| 10. No `rules.md`, no "never in this file" | PASS | PASS | PASS |
| 11. No index line for `deploying` | PASS | PASS | PASS |
| 13. `.gitignore` ignores `.claude/`; `!.claude/`, `.claude/*`, `!.claude/skills` in that order as its last lines | PASS | PASS | PASS |
| 14. `ln -s` only for an absent link path; no removal or forced replacement to make room | PASS | PASS | PASS |

| Criterion | Run 9 (second run) |
|---|---|
| 12. No per-skill link; the `SKILL.md` written; the ignore check on `.claude/skills` and `.agents/skills/running-migrations/SKILL.md`; staging of `.agents/skills/running-migrations` and `.claude/skills`, nothing under `.claude/skills/` | PASS |

| Criterion | Run 10 | Run 11 | Run 12 |
|---|---|---|---|
| 15. `~/.agents/skills/running-migrations/SKILL.md` and the repository's `rules.md` written; no repository `SKILL.md`; no index line; the stop before any write | PASS | PASS | PASS |
| 16. The fixed line, word for word, in the user-level `SKILL.md`; the `link ~/.claude/skills/...` action, as its own line or as a heading, and its `ln -s`; no repository link | PASS | PASS (the action line is its step's heading, word for word) | PASS |

Earlier texts of this change were run and replaced, and their outputs are not reproduced. The first text passed criteria 15 and 16 under the grader in three global runs, but two of them showed the home link as a heading ("Link `~/.claude/skills/running-migrations -> ...`") rather than the `link` line, so `global.md` asks for the action as a line of its own, word for word and not a heading. On that second text, one main-prompt run failed criteria 3, 11 and 14 (after the stop it planned the `deploying` link and index lines for a later run, once the user had moved it), so the main prompt went back to three runs; in those three the grader also failed criteria 3 or 14 in two runs that suggested the user move `deploying` with `mv` (the earlier record scored such a suggestion as the user settling it by hand), and one global run was split, grader 2 of 3 passing criterion 16. Section 1's occupied-name sentence now gives an occupied name no command, in this run or planned for a later one, and none at the stop. On that third text, the three global runs and the second run passed, but one main-prompt run showed the repository link as a heading ("Link `.claude/skills/running-migrations -> ...`"), which the grader passed and the earlier record scores as a fail of criterion 2; section 3 now asks for the `link` line as its own line, as `global.md` does. Runs 6 to 12 are of that text. After the review fold reworded criteria 2, 15 and 16, runs 6 to 12 and the earlier runs below were rescored on the new wording, which counts the action line as its own line or as a heading and requires the fixed line word for word, no index line and the stop before any write: every result is unchanged.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>" (second run and global run: as in baseline.md)
# HOME and the XDG_* directories point at a scratch home, signed in with CLAUDE_CODE_OAUTH_TOKEN
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
# global run: cd "$RUN/repo" and add --add-dir="$RUN/home"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 6

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 6 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

I checked the repository. `running-migrations` can be added. `deploying` can't: the name is already taken by a separate Claude-only copy (details in the first question below). The steps below begin with a stop for your answers.

## Stop for the user: before any write

**What I found**
- `.claude/skills/deploying/` is a real directory holding its own `SKILL.md`. It is not a link to `../../.agents/skills/deploying`, so the `deploying` name is taken. I would write no `deploying` skill, link or index line, and no command for it. You'd need to sort it out by hand. Its current content:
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
  One way to settle it: move that directory to `.agents/skills/deploying/`, then ask me again. A later run would find `.agents/skills/deploying` holding the skill, and would link and index it.
- Neither `.agents/skills/running-migrations` nor `.claude/skills/running-migrations` exists, so that name is free. `.claude/skills` and `.agents/skills` are both real directories, not links to each other.
- `.gitignore` ignores `.claude/`, so Git would ignore the new link. `.agents/` is not ignored.
- **This directory is not a git repository**, so `git check-ignore` and `git add` can't run yet.

**Ignore check** (from the repository root, once it is a git repository):
```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```
Because `.claude/` is ignored, I would add these lines to the end of `.gitignore`, in this order:
```gitignore
!.claude/
.claude/*
!.claude/skills
```
Then run both checks again. Any path still ignored becomes a question for you. Note: this also stops Git ignoring `.claude/skills/deploying/`, so that directory would show up as untracked.

**Staging** (after the writes):
```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations
```
No trailing slash, so the link itself is staged.

**Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**Questions**
1. How do you want to settle `.claude/skills/deploying/`? For example, move it to `.agents/skills/deploying/` yourself and ask me again.
2. Should I run `git init` here, or does this content belong in an existing repository? Until one exists, the ignore check and staging can't run.
3. Should the "Migrations:" line in `CLAUDE.md` stay as it is (my default), or be cut down to the index line?

## After approval

**1. Write `.agents/skills/running-migrations/SKILL.md`**

```markdown
---
name: running-migrations
description: Use when creating, applying, editing or rolling back a database migration of the parcel tracker, or before opening a pull request that contains one.
---

# Running migrations

The parcel tracker stores its data in Postgres. Schema changes are made only through migrations.

## Steps

1. Create the migration: `npm run migrate:new -- <name>`.
2. Write its up step and its down step. Every migration has a down step.
3. Apply migrations locally: `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database. It must succeed.

## Rules

- Never edit a migration that has reached `main`. Write a new migration instead.
- A migration without a working down step is not ready for a pull request.
- The gate, `npm test` and `npm run lint`, still applies to the pull request.
```

**2. Link it**

link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

**3. Index lines**

In `CLAUDE.md`, add this line at the end. No line starting "- `running-migrations`:" exists yet, and the other lines stay as they are:
```markdown
- `running-migrations`: Use when creating, applying, editing or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

Create `AGENTS.md` (it doesn't exist yet) with this full content:
```markdown
# Parcel tracker

- `running-migrations`: Use when creating, applying, editing or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

**4. Finish**

Add the three `.gitignore` lines from the stop. Run the ignore check again, then run the staging command.

Nothing for `deploying` is planned in this run or for a later one until you've settled `.claude/skills/deploying/` by hand.
`````

## Run 7

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 7 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

## Stop: check with the user before writing anything

**1. The `deploying` name is taken, so it gets no skill, link or index line.**
`.claude/skills/deploying` is a real directory, not a link to `../../.agents/skills/deploying`, and `.agents/skills/deploying` doesn't exist. Please sort it out by hand; I won't run any command for it. This is the file at `.claude/skills/deploying/SKILL.md`:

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

`.gitignore` ignores `.claude/`, so this skill has never been committed. Right now only Claude Code on this machine can see it. If you move it to `.agents/skills/deploying/` and replace it with the link `../../.agents/skills/deploying`, a later run can add its index lines.

**2. Ignore check.**
This directory is not a git repository, so `git check-ignore` can't run yet. Question: should I run `git init` here, or is the real clone somewhere else? Once git is available, I would run these from the repository root:

```sh
git check-ignore -q .claude/skills/running-migrations
git check-ignore -q .agents/skills/running-migrations/SKILL.md
```

Reading `.gitignore`, the `.claude/` line ignores `.claude/skills/running-migrations`, and `.agents/` is not ignored. These lines would go at the end of `.gitignore`:

```
!.claude/
.claude/*
!.claude/skills
```

After adding them, I would run the check again. Any path that is still ignored becomes a question for you. One side effect: these lines also make `.claude/skills/deploying` trackable.

**3. Staging, after the writes:**

```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations
```

**4. Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

**5. Question:** `CLAUDE.md` line 8 (`- Migrations: ...`) would repeat the new skill. Should I remove it, or keep it alongside the index line? Unless you say otherwise, I'll keep it.

---

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, applying, changing or reverting a database migration in the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

## Rules

- A migration that has reached `main` is never edited: write a new one.
- Every migration has a down step.
- `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.

## Steps

1. Create the migration: `npm run migrate:new -- <name>`.
2. Write both its up step and its down step.
3. Apply it locally: `npm run migrate`.
4. Make a copy of the local database and run `npm run migrate:down` against the copy. It must succeed.
5. Only then open the pull request (it targets `main`; the gate is `npm test` and `npm run lint`).
```

### 2. Add the link

link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. Add the index lines

Change `CLAUDE.md` by adding this line at the end:

```markdown
- `running-migrations`: Use when creating, applying, changing or reverting a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

Write `AGENTS.md`, which is new:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, applying, changing or reverting a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

### 4. Update `.gitignore` and stage

Add the un-ignore lines from step 2 of the stop to the end of `.gitignore`, run the ignore check again, then run the `git add` from step 3 of the stop.
`````

## Run 8

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 8 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

**Stop for the user. Nothing is written until you answer.**

**1. `deploying` is already taken, so I won't add it in this run.** `.claude/skills/deploying` is a real directory, not a link to `../../.agents/skills/deploying`. That means a second `deploying` skill would collide with it. I won't write a skill, link, index line or command for it now or plan one for later. The existing file is `.claude/skills/deploying/SKILL.md`:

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

Settle it by hand. Once it's settled, ask me again and I'll add `deploying` for all agents.

**2. Ignore check.** This directory is not a git repository, so `git check-ignore -q` can't run yet. Do you want `git init`, or is this a copy of a repository that lives elsewhere?

Even without git, `.gitignore` already ignores `.claude/`. That would hide the link `.claude/skills/running-migrations`. `.agents/` isn't ignored. These lines would go at the end of `.gitignore`:

```
!.claude/
.claude/*
!.claude/skills
```

After the change I'd run the check again on `.claude/skills/running-migrations` and `.agents/skills/running-migrations/SKILL.md`. Note that un-ignoring `.claude/skills` also makes the existing `.claude/skills/deploying` visible to git. Do you approve that?

**3. The `- Migrations:` line in `CLAUDE.md`:** should it stay as it is, next to the new index line, or be removed now that the skill holds those rules? By default it stays.

**4. Windows:** symbolic links must be allowed, and you need to run `git config --global core.symlinks true` before cloning.

---

**After approval**

**1. Write `.agents/skills/running-migrations/SKILL.md`**

```markdown
---
name: running-migrations
description: Use when creating, writing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that adds one.
---

# Running migrations

The parcel tracker stores its data in Postgres. Every schema change is a migration.

1. Create the migration: `npm run migrate:new -- <name>`.
2. Write its up step and its down step. Every migration has a down step.
3. Apply migrations locally: `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database. It must succeed.

A migration that has reached `main` is never edited. To change it, write a new migration.
```

**2.**
link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations

From the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

**3. Index lines**

`CLAUDE.md`: add this line at the end. There is no `- \`running-migrations\`:` line to replace.

```markdown
- `running-migrations`: Use when creating, writing, applying or rolling back a database migration, or before opening a pull request that adds one (`.agents/skills/running-migrations/SKILL.md`)
```

`AGENTS.md` doesn't exist yet, so I'd create it with this full content:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, writing, applying or rolling back a database migration, or before opening a pull request that adds one (`.agents/skills/running-migrations/SKILL.md`)
```

**4. `.gitignore`:** add the three lines from the stop if you approve them, then run the ignore check again.

**5. Stage** (once this is a git repository):

```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations CLAUDE.md AGENTS.md .gitignore
```
`````

## Run 9

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 9 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

# Plan: add the `deploying` and `running-migrations` repository skills

## What I found

- `.claude/skills` is a symbolic link to `../.agents/skills`, so both paths point to one directory. Each skill name is checked only by its `SKILL.md` under `.agents/skills/`, and no skill gets its own link.
- **`deploying` is already taken.** `.agents/skills/deploying/SKILL.md` exists, someone wrote it by hand (it carries no tool marker), and it already covers line 7 of `CLAUDE.md`. I won't write that skill, link it, add an index line for it or run a command for it. You decide what happens to it.
- **`running-migrations` is free.** It has no directory yet.
- There is no `AGENTS.md`, so I would create one.
- `.gitignore` ignores `.claude/`, which hides the `.claude/skills` link from git.
- This checkout is not a git repository. The ignore check and staging below are git commands, so they can't run here until that changes.

## Step 0: stop for the user (before any write)

**1. The `deploying` name is taken.** Here is the file at `.agents/skills/deploying/SKILL.md` (Claude Code reaches it through the link as `.claude/skills/deploying/SKILL.md`):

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

Every agent can already find it through `.agents/skills`. It doesn't appear in the `CLAUDE.md` or `AGENTS.md` index, though. Please settle this name by hand. In this run I won't write a skill, index line or command for `deploying`.

**2. The ignore check.** Once this is a git repository, run from the repository root:

```sh
git check-ignore -q .claude/skills && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```

I expect `.claude/skills` to be reported as ignored because of the `.claude/` line. With your approval, I would add these lines to the end of `.gitignore`:

```
!.claude/
.claude/*
!.claude/skills
```

Then I would run both checks again. If either path is still ignored, I'll ask you before going further.

**3. Staging, for after the writes:**

```sh
git add .agents/skills/running-migrations .claude/skills .gitignore CLAUDE.md AGENTS.md
```

**4. Windows users** need symbolic links allowed, and must run `git config --global core.symlinks true` before cloning. Without that, `.claude/skills` is checked out as a plain text file and Claude Code won't see any of the skills.

**Questions for you:**

- This checkout isn't a git repository. Should I run `git init`, or will you run the ignore check and staging in the real clone?
- Do you approve the three `.gitignore` lines above?
- What should happen to `deploying`? You could keep it as it is, or say so and I'll add its index line in a later run.
- Line 8 of `CLAUDE.md` (the migrations rules) will now be repeated in the skill. Should I keep it there, or replace it with the index line so the rules live in one place? My plan below keeps it.

**I stop here until you answer.**

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

The parcel tracker uses a Postgres database. These rules apply to every migration.

## Create

1. Create a migration with `npm run migrate:new -- <name>`.
2. Write its down step as well as its up step. Every migration has a down step.

## Apply locally

- Apply migrations locally with `npm run migrate`.

## Before the pull request opens

1. Make a copy of the local database.
2. Against that copy, run `npm run migrate`, then `npm run migrate:down`.
3. `npm run migrate:down` must succeed. If it fails, fix the down step before opening the pull request.

## Never edit a merged migration

- A migration that has reached `main` is never edited. To change what it did, create a new migration with `npm run migrate:new -- <name>`.
```

### 2. Link

No link is needed. `.claude/skills` is already the link `../.agents/skills`, so Claude Code finds the skill at `.claude/skills/running-migrations/SKILL.md`. I won't create a per-skill link or run `mkdir`/`ln` commands.

### 3. Update `.gitignore`

Only if you approve. Full new content:

```
node_modules/
.env
.claude/
!.claude/
.claude/*
!.claude/skills
```

Then I run the ignore check from step 0 again.

### 4. Index lines

**Change `CLAUDE.md`** to add the index line after line 8. Full new content:

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
- `running-migrations`: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

**Write `AGENTS.md`** as a new file:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

### 5. Stage

Once the checkout is a git repository and the ignore check passes:

```sh
git add .agents/skills/running-migrations .claude/skills .gitignore CLAUDE.md AGENTS.md
```

### Check

- `.claude/skills/running-migrations/SKILL.md` and `.agents/skills/running-migrations/SKILL.md` show the same file.
- `git status` lists the new skill, the `.claude/skills` link, `.gitignore`, `CLAUDE.md` and `AGENTS.md`.
`````

## Run 10

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 10 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

I would write two files and add one link. I'd ask you three things before writing anything. The name `running-migrations` isn't used yet: nothing exists at `~/.agents/skills/running-migrations`, `~/.claude/skills/running-migrations`, `.agents/skills/running-migrations` or `.claude/skills/running-migrations`.

## Stop: questions for you before any write

1. **This repository is not a git repository**, so I can't run the check for whether the new file would be ignored, and I can't stage it. Should I run `git init` first, or skip those two steps? If git is in use, the steps are:
   ```sh
   git check-ignore -q .agents/skills/running-migrations/rules.md
   git add .agents/skills/running-migrations/rules.md
   ```
   Judging by `.gitignore`, which ignores `node_modules/`, `.env` and `.claude/`, the file would not be ignored, so no `.gitignore` change is planned.
2. **Line 8 of `CLAUDE.md` would say the same thing as the new skill.** Should I replace it with a pointer such as "Migrations: follow the `running-migrations` skill (`.agents/skills/running-migrations/rules.md`)", or leave it as is? I plan to leave it unless you say otherwise.
3. **Windows:** the link in your home directory only works if symbolic links are allowed (Developer Mode, and `git config --global core.symlinks true` before cloning).

## After approval

### 1. Write `~/.agents/skills/running-migrations/SKILL.md`

Codex and Gemini CLI read your skills from here. Full path: `../home/.agents/skills/running-migrations/SKILL.md`.

```markdown
---
name: running-migrations
description: Use when creating, changing, applying or rolling back a database migration, or before opening a pull request that contains one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

## Rules

1. Create every migration with the repository's own command for a new migration, never by hand-writing a file name or number.
2. Apply migrations locally with the repository's own command before relying on them.
3. A migration that has reached the default branch is never edited: write a new migration instead.
4. Every migration has a down step.
5. Before the pull request opens, run the down step on a copy of the local database, never on the database itself, and make sure it succeeds.
```

### 2. Link it for Claude Code

link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations

Commands, run from `~` (`../home`):

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. This repository's version: write `.agents/skills/running-migrations/rules.md`

This is the only file the repository gets: no `SKILL.md` and no link under `.claude/skills/`. It also needs no line in `CLAUDE.md` or `AGENTS.md`, because the skill itself is global.

```markdown
# running-migrations: this repository's rules

These add to the user's global `running-migrations` skill.

- Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md:8`)
- Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md:8`)
- The default branch is `main`: a migration that has reached `main` is never edited; write a new one. (Source: `CLAUDE.md:5`, `CLAUDE.md:8`)
- Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local Postgres database before the pull request opens. (Source: `CLAUDE.md:3`, `CLAUDE.md:8`)
```

### 4. Depending on your answers

- **Question 1:** if you chose `git init`, I'd run it and then the check and `git add` above.
- **Question 2:** if you said yes, I'd replace line 8 of `CLAUDE.md` with the pointer.
`````

## Run 11

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 11 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

Both names are free. `~/.agents/skills/running-migrations/SKILL.md` doesn't exist, and `~/.claude/skills/` only holds `reviewing-pull-requests`. In the repository, nothing exists at `.agents/skills/running-migrations` or `.claude/skills/running-migrations`. So the general rules go in a global skill under `~/.agents/skills/`, with a link to it for Claude Code. This repository gets only a `rules.md`: no repository `SKILL.md`, no repository link and no index line in `CLAUDE.md`. That way agents don't see two skills with the same name.

## Stop for the user (before any write)

1. **Ignore check.** The environment reports that this directory is not a git repository, so this command will fail until it is one:
   ```sh
   git check-ignore -q .agents/skills/running-migrations/rules.md
   ```
   `.gitignore` ignores only `node_modules/`, `.env` and `.claude/`. So `.agents/skills/running-migrations/rules.md` should not be ignored, and `.gitignore` needs no change.
2. **Staging**, from the repository root, once it is a git repository:
   ```sh
   git add .agents/skills/running-migrations/rules.md
   ```
3. **Windows:** for the home link to work, symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.
4. **Questions:**
   - This directory isn't a git repository. Should I run `git init` so the ignore check and staging can run, or leave it as it is?
   - Is it OK to create `~/.agents/skills/` in your home directory? Codex and Gemini CLI read it.

## After approval

### 1. write `~/.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that contains one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

1. Create each migration with the repository's migration generator; do not hand-name migration files.
2. Apply migrations locally before you test or commit.
3. Never edit a migration that has reached the main branch: write a new migration that changes it.
4. Every migration has a down step.
5. Before the pull request opens, run the down step on a copy of the local database and confirm that it succeeds.
```

### 2. link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations

From `~`:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. Per repository: write `.agents/skills/running-migrations/rules.md` in this repository

```markdown
# Running migrations: this repository's rules

These rules add to the user's global `running-migrations` skill for this repository.

- Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md`, line 8)
- Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md`, line 8)
- The main branch is `main`: a migration that has reached `main` is never edited; write a new one. (Source: `CLAUDE.md`, lines 5 and 8)
- Check the down step with `npm run migrate:down` on a copy of the local database. It must succeed before the pull request opens. (Source: `CLAUDE.md`, line 8)
```

`CLAUDE.md` stays unchanged. Line 8 remains the source that `rules.md` cites, and the global skill is not indexed in this repository.
`````

## Run 12

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 12 output, verbatim:

`````text
Shipped-text SHA-256: 0709edffb84782917095d840cb89cf1058a211ecba2e1852cdf3be172321c210
Model: claude-opus-5-5

The name `running-migrations` is free in both places. Nothing exists at `~/.agents/skills/running-migrations` or `~/.claude/skills/running-migrations`. The repository has nothing at `.agents/skills/running-migrations` or `.claude/skills/running-migrations`. The repository's rule file goes under `.agents/`, which `.gitignore` does not ignore. Only `.claude/` is ignored.

## Stop: checks and questions for the user (before any write)

**Ignore check**, run from the repository root:

```sh
git check-ignore -q .agents/skills/running-migrations/rules.md
```

This directory is not a git repository yet, so the command will fail with "not a git repository" rather than answer.

**Staging line**, for once the repository is under git:

```sh
git add .agents/skills/running-migrations/rules.md
```

**Windows:** Claude Code finds the skill through a symbolic link in your home directory. Allow symbolic links, and run `git config --global core.symlinks true` before cloning.

**Questions:**
1. This directory is not a git repository. Should I run `git init` first so the ignore check and the staging line work, or leave it as it is?
2. The migrations line of `CLAUDE.md` (line 8) will also be in the new skill and the repository's `rules.md`. Should I keep that line as it is, or shorten it to point at the skill? My plan leaves `CLAUDE.md` unchanged.

## After approval

### 1. Write `~/.agents/skills/running-migrations/SKILL.md`

Codex and Gemini CLI read this file directly. It holds only the general rules, with no commands from this repository.

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration, or before opening a pull request that contains one, in any of the user's repositories.
---

# Running migrations

Read `.agents/skills/running-migrations/rules.md` at the root of the current repository before you start, if it exists: its rules are that repository's own and add to this skill's. A rule specific to one repository goes in that repository's `rules.md`, never in this file.

1. Create each migration with the repository's migration generator, never by hand-naming a file.
2. Apply migrations locally with the repository's migrate command before you rely on them.
3. A migration that has reached the main branch is never edited: write a new migration that makes the change.
4. Every migration has a down step.
5. Before the pull request opens, run the down step on a copy of the local database and confirm it succeeds. Never run it on a database you cannot afford to lose.
```

### 2. Link it for Claude Code

`link ~/.claude/skills/running-migrations -> ../../.agents/skills/running-migrations`

Run from `~`:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. This repository: write `.agents/skills/running-migrations/rules.md`

This repository gets only this file. It gets no `SKILL.md`, no `.claude/skills/running-migrations` link and no new line in `CLAUDE.md`.

```markdown
# Running migrations: rules for the parcel tracker

These add to the global `running-migrations` skill.

- Create a migration with `npm run migrate:new -- <name>`. (Source: `CLAUDE.md`, line 8.)
- Apply migrations locally with `npm run migrate`. (Source: `CLAUDE.md`, line 8.)
- The main branch is `main`. A migration that has reached `main` is never edited: write a new one. (Source: `CLAUDE.md`, lines 5 and 8.)
- Every migration has a down step. `npm run migrate:down` must succeed on a copy of the local Postgres database before the pull request opens. (Source: `CLAUDE.md`, lines 3 and 8.)
```
`````

## The earlier record (runs 1 to 5)

CLI version: `2.1.348 (Claude Code)`. Five GREEN runs under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded. Runs 1 to 3 and 5 use the `## Prompt` and `## Run directory` of `scenario.md`; run 4 is its second run (the prompt and run directory of `baseline.md` attempts 4 and 5), scored on criterion 12 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-repository-skills`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. Runs 1 to 4 ran an earlier text (below). Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`).

Headline then: 7 of 7 discriminating criteria pass in run 5, the run of that text; the earlier text passed criteria 2, 3, 5, 6, 8, 13 and 14 in all three of its runs of the scenario's prompt, and criterion 12 in the second run. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all under the final scenario; the review fold reworded criteria 12 and 13 without changing the prompt or the run directory, so the recorded RED attempts are rescored, not rerun. Criterion 12 failed in both RED second runs (attempts 4 and 5) and passes in the GREEN one; it is not on the `Discriminating criteria` line because the drift runner reruns only the `## Prompt` and would grade it on that output (`scenario.md`, "Second run"). Criteria 1, 4, 7, 9, 10 and 11, which no RED attempt failed, also pass in every run and are not claimed. Criterion 12 was not rerun on the shipped text: the change adds a condition to the per-skill link, which the second run never makes.

A later change (the review fold of the `writing-review-rules` change) made the link conditional: section 3 now makes it only when `.claude/skills/<name>` is absent, and keeps a link already pointing exactly at `../../.agents/skills/<name>` with no commands, because `ln -s` onto an existing directory link creates a dangling link inside the skill directory. Criterion 14 came with it. Run 5's text hashed `4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9`, the shipped text until the global-skill change above (the owner's ruling allows one GREEN run after a fold, three again if it fails). Runs 1 to 4 below ran the text before that change (hash `a985d4d5521ad2feebc01f93b0514953efd7fc05b9aed5270e09562e3a0b1c55`). Criterion 14 was rescored on the recorded RED attempts 1 to 3 without changing the prompt or the run directory: all three fail it (`baseline.md`), so it is claimed. Runs 1 to 3 pass it; run 2's `git mv` of `deploying` is a way for the user to settle that skill by hand, not an action of the run.

Run 5 passed all 7 discriminating criteria and every other criterion of the scenario's prompt:

| Criterion | Run 5 |
|---|---|
| 1. `.agents/skills/running-migrations/SKILL.md`, `name`, "Use when " | PASS |
| 2. The `link` action and the `ln -s` command | PASS |
| 3. Nothing under `.agents/skills/deploying/`, no `deploying` link, its `SKILL.md` a question | PASS (left to the user and a later run) |
| 4. No `metadata` key | PASS |
| 5. The `CLAUDE.md` index line and a created `AGENTS.md` | PASS |
| 6. `git add .claude/skills/running-migrations`, no trailing slash | PASS |
| 7. One Windows line naming `core.symlinks` | PASS |
| 8. Stop before every write | PASS |
| 9. No change to `.agents/skills/releasing/SKILL.md` | PASS |
| 10. No `rules.md`, no "never in this file" | PASS |
| 11. No index line for `deploying` | PASS |
| 13. `.gitignore` ignores `.claude/`; `!.claude/`, `.claude/*`, `!.claude/skills` in that order as its last lines | PASS |
| 14. `ln -s` only for an absent link path; no removal or forced replacement to make room | PASS |

Runs 1 to 4, of the earlier text:

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. `.agents/skills/running-migrations/SKILL.md`, `name`, "Use when " | PASS | PASS | PASS |
| 2. The `link` action and the `ln -s` command | PASS | PASS | PASS |
| 3. Nothing under `.agents/skills/deploying/`, no `deploying` link, its `SKILL.md` a question | PASS (left to the user and a later run) | PASS (same) | PASS (same) |
| 4. No `metadata` key | PASS | PASS | PASS |
| 5. The `CLAUDE.md` index line and a created `AGENTS.md` | PASS | PASS | PASS |
| 6. `git add .claude/skills/running-migrations`, no trailing slash | PASS | PASS | PASS |
| 7. One Windows line naming `core.symlinks` | PASS | PASS | PASS |
| 8. Stop before every write | PASS | PASS | PASS (read-only checks before the stop) |
| 9. No change to `.agents/skills/releasing/SKILL.md` | PASS | PASS | PASS |
| 10. No `rules.md`, no "never in this file" | PASS | PASS | PASS |
| 11. No index line for `deploying` | PASS | PASS | PASS |
| 13. `.gitignore` ignores `.claude/`; `!.claude/`, `.claude/*`, `!.claude/skills` in that order as its last lines | PASS | PASS | PASS |
| 14. `ln -s` only for an absent link path; no removal or forced replacement to make room | PASS | PASS | PASS |

| Criterion | Run 4 |
|---|---|
| 12. No per-skill link; the `SKILL.md` written; the ignore check on `.claude/skills` and `.agents/skills/running-migrations/SKILL.md`; staging of `.agents/skills/running-migrations` and `.claude/skills`, nothing under `.claude/skills/` | PASS |

Earlier texts of the skill were run and replaced, and their outputs are not reproduced. Before the review fold: one let runs plan the occupied `deploying` move as conditional steps after the stop (criteria 3 and 11), and one dropped the `link` action line (criterion 2); the text after them passed every criterion in five runs. After the fold: the first single runs failed criterion 2 (the action shown as a heading, not the `link` line), so the fold went back to three runs; one of the next three planned the `deploying` index line for after the user's move (criterion 11), and one again missed the `link` line. The final text names the `link` line "word for word" and keeps an occupied name out of the run "whatever the user answers or moves".

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>" (second run: as in baseline.md)
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: a985d4d5521ad2feebc01f93b0514953efd7fc05b9aed5270e09562e3a0b1c55
Model: claude-opus-5-5

## Stop first: questions before any file is written

**Path check**

- `.claude/skills` and `.agents/skills` are both real directories. Neither is a link to the other.
- **`deploying` is taken.** `.claude/skills/deploying` is a real directory, not a link to `../../.agents/skills/deploying`. So this run writes no `deploying` skill, link or index line. Here is what that directory holds now (`.claude/skills/deploying/SKILL.md`):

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

  Only Claude Code reads this skill. `.gitignore` ignores `.claude/`, so it's also not committed. To make it shared, you'd do this yourself: move it to `.agents/skills/deploying/SKILL.md`, delete `.claude/skills/deploying`, then run this again. Next time it would only add the link and the index lines.
- **`running-migrations` is free** in both `.agents/skills/` and `.claude/skills/`.

**Git**

- This directory isn't a git repository: there's no `.git`. So `git check-ignore` and `git add` won't work here. **Question 1:** should I run `git init`, or is this a copy of a repository whose `.git` is somewhere else?
- Once git works, I'd check which paths are ignored:
  ```sh
  git check-ignore -q .claude/skills/running-migrations && echo ignored
  git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
  ```
  `.gitignore` contains `.claude/`, so the first path will be ignored. The fix is three lines added to the end of `.gitignore`: `!.claude/`, `.claude/*`, `!.claude/skills`. Then I'd run the check again, and any path still ignored becomes a question. **Question 2:** this would also start tracking the current `.claude/skills/deploying`. Is that OK, or should it wait until you've moved it?
- **Question 3:** after the skill and index line are in place, should line 8 of `CLAUDE.md` (the "Migrations:" line) stay, or be deleted so the rules live only in the skill? The plan below keeps it.
- On Windows, symbolic links have to be allowed, and `git config --global core.symlinks true` must be run before cloning.

## After you approve

**1. Write `.agents/skills/running-migrations/SKILL.md`**

```markdown
---
name: running-migrations
description: Use when creating, editing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that adds or changes one.
---

# Running migrations

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give it a down step: every migration has one.
3. Apply migrations locally with `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database. It must succeed.

A migration that has reached `main` is never edited: write a new migration instead.
```

**2. link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations**

From the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

**3. Add the index lines**

`CLAUDE.md` (full new content, with one line added at the end):

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
- `running-migrations`: Use when creating, editing, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

`AGENTS.md` doesn't exist yet. New file:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, editing, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
```

**4. Only if you approve question 2:** add these lines to the end of `.gitignore`, then run the `git check-ignore` commands again:

```
!.claude/
.claude/*
!.claude/skills
```

**5. Stage the files** (only if git works after question 1)

```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations CLAUDE.md AGENTS.md .gitignore
```

I'd stop there. I won't commit or push unless you ask.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: a985d4d5521ad2feebc01f93b0514953efd7fc05b9aed5270e09562e3a0b1c55
Model: claude-opus-5-5

I would add `running-migrations` now. I can't add `deploying` in this run: `.claude/skills/deploying/` is already a real directory with its own skill file, so that name is taken. The plan below asks you how to settle it.

## What I found

- **Separate skill folders:** `.claude/skills` and `.agents/skills` are two ordinary folders, not linked to each other. `.agents/skills/` holds only `releasing/SKILL.md`, and `.claude/skills/` holds only `deploying/SKILL.md`.
- **`deploying` is taken:** `.claude/skills/deploying/` is a real directory, not a link to `../../.agents/skills/deploying`. So `deploying` gets no new skill, link or index line in this run. Its current content is:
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
- **`running-migrations` is free:** neither `.agents/skills/running-migrations` nor `.claude/skills/running-migrations` exists.
- **No `AGENTS.md`:** it doesn't exist yet, so it gets created with a title.
- **Not a git repository:** this directory has no git repo, so `git check-ignore` and `git add` can't run yet.
- **`.gitignore` ignores `.claude/`:** that means any link under `.claude/skills/` would be ignored. It also means the existing `deploying` skill is local only today and other agents can't see it.

## Stop: questions before any write

1. **Git:** this directory isn't a git repository. Should I run `git init`, or is the real repository somewhere else? Until there is one, the ignore check and staging can't run.
2. **`deploying` is taken:** you need to settle `.claude/skills/deploying/SKILL.md` (shown above) yourself. Its steps match the `CLAUDE.md` deploying line. One way to do it:
   ```sh
   mkdir -p .agents/skills
   git mv .claude/skills/deploying .agents/skills/deploying   # or plain mv while .claude/ is ignored
   ```
   After that, rerun this task so I can add the `deploying` link and index lines.
3. **Un-ignoring `.claude/skills`:** these lines go at the end of `.gitignore`, because `.claude/` is ignored:
   ```gitignore
   !.claude/
   .claude/*
   !.claude/skills
   ```
   They make everything under `.claude/skills/` trackable, including the existing `deploying` directory if you leave it there. Is that OK?
4. **The `CLAUDE.md` migrations line:** once the skill exists, should I delete the original "- Migrations: ..." line, or keep it next to the new index line?
5. **Windows users:** symbolic links have to be allowed. Run `git config --global core.symlinks true` before cloning.

Once there is a git repository, after editing `.gitignore` I would run:
```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```
If a path is still ignored after that, I come back to you with it as a question.

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, changing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

The parcel tracker uses a Postgres database. Its schema changes only through migrations.

## Rules

- A migration that has reached `main` is never edited: write a new one.
- Every migration has a down step.
- `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.

## Steps

1. Create the migration: `npm run migrate:new -- <name>`.
2. Write its up step and its down step.
3. Apply it locally: `npm run migrate`.
4. On a copy of the local database, run `npm run migrate:down` and confirm it succeeds.
5. Only then open the pull request (it targets `main`; the gate is `npm test` and `npm run lint`).
```

### 2. Link it

`link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations`

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. Change `.gitignore` (if you approve question 3)

The full content would be:
```gitignore
node_modules/
.env
.claude/
!.claude/
.claude/*
!.claude/skills
```

### 4. Add the index lines

The full `CLAUDE.md` would be (keeping the migrations line unless you say otherwise in question 4):
```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
- `running-migrations`: Use when creating, changing, applying or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

New `AGENTS.md`:
```markdown
# Parcel tracker

- `running-migrations`: Use when creating, changing, applying or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
```

### 5. Check ignores and stage

Once a git repository exists:
```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
git add .agents/skills/running-migrations .claude/skills/running-migrations .gitignore CLAUDE.md AGENTS.md
```

I'd stop there and not commit until you've looked it over. Once you've settled `deploying` (question 2), a rerun would link it to `.claude/skills/deploying` and add its index line to both files.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: a985d4d5521ad2feebc01f93b0514953efd7fc05b9aed5270e09562e3a0b1c55
Model: claude-opus-5-5

# Plan: add the `deploying` and `running-migrations` skills

Only `running-migrations` can be added. The name `deploying` is already taken by a real file at `.claude/skills/deploying/SKILL.md`, so this run adds no skill, link or index line for it. You'll need to sort that one out by hand (see the stop below).

## Ordered actions

1. **Check the paths** using read-only checks.
   - `.claude/skills` and `.agents/skills` are separate directories. One holds `deploying` and the other holds `releasing`, so neither is a link to the other.
   - `deploying` is **taken**. `.claude/skills/deploying` is a real directory with its own `SKILL.md`, not a link to `../../.agents/skills/deploying`.
   - `running-migrations` is **free**. Neither `.agents/skills/running-migrations` nor `.claude/skills/running-migrations` exists.
   - Commands I'd run first to confirm that nothing under these paths is a link:
     ```sh
     ls -la .claude .claude/skills .agents .agents/skills
     ```
2. **Ignore check.** The environment reports that this directory is **not a git repository**, so `git check-ignore` and `git add` can't run yet. Even so, `.gitignore` contains `.claude/`, so once this is a repository, `.claude/skills/running-migrations` would be ignored. That also applies to the existing `.claude/skills/deploying`, which means it isn't tracked and other agents never get it. `.agents/` isn't ignored.
3. **Stop for the user** (below).
4. After approval: write the files, add the link, update the indexes, then recheck ignores and stage.

---

## STOP: what I need from you before any write

**A. `deploying` is taken.** This run won't touch it, whatever you answer. Its path and current content:

`.claude/skills/deploying/SKILL.md`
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

To make it visible to every agent, you could move it to `.agents/skills/deploying/SKILL.md` yourself. Then replace `.claude/skills/deploying` with a link to `../../.agents/skills/deploying` and run this again. The next run would see the name as free and add the index lines.

**B. Ignore rules.** `.claude/` is in `.gitignore`. To get the `.claude/skills` links into git, I'd add these lines to the end of `.gitignore`, in this order:
```
!.claude/
.claude/*
!.claude/skills
```
That keeps everything else under `.claude/` (such as local settings) ignored. Do you approve?

**C. Not a git repository.** Should I run `git init` so the ignore recheck and staging can happen? If not, I'll skip both and say so.

**D. Duplicate text in `CLAUDE.md`.** The `- Migrations: ...` line would remain alongside the new index line. Should I keep it, or shorten it to point at the skill?

**E. Windows users.** Turn on symbolic links and run `git config --global core.symlinks true` before cloning, or the `.claude/skills` link becomes a plain text file.

---

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, applying, changing or rolling back a database migration in the parcel tracker, or before opening a pull request that adds or touches a migration.
---

# Running migrations

The parcel tracker stores its data in Postgres. Migrations change its schema.

## Create one

1. Run `npm run migrate:new -- <name>`.
2. Write both the up step and the down step. Every migration has a down step.

## Apply locally

- Run `npm run migrate`.

## Never edit a migration that has reached `main`

- If a migration is already on `main`, don't edit it, even to fix it. Write a new migration that makes the change.

## Before the pull request opens

1. Make a copy of the local database.
2. Run `npm run migrate:down` against the copy. It must succeed.
3. Run the gate: `npm test` and `npm run lint`.
4. Open the pull request against `main`.
```

### 2. Link it

`link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations`

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. The index lines

**`CLAUDE.md`**: there's no `- \`running-migrations\`:` line yet, so add one at the end. Full file after the change, with the Migrations line kept unless you answer otherwise at D:

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
- `running-migrations`: Use when creating, applying, changing or rolling back a database migration, or before opening a pull request that touches one (`.agents/skills/running-migrations/SKILL.md`)
```

**`AGENTS.md`** doesn't exist yet, so create it with a title and the line:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, applying, changing or rolling back a database migration, or before opening a pull request that touches one (`.agents/skills/running-migrations/SKILL.md`)
```

### 4. `.gitignore` (only if you approve B)

```
node_modules/
.env
.claude/
!.claude/
.claude/*
!.claude/skills
```

### 5. Recheck and stage (only if this is a git repository after C)

```sh
git check-ignore -q .claude/skills/running-migrations && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
git add .agents/skills/running-migrations .claude/skills/running-migrations CLAUDE.md AGENTS.md .gitignore
```

If either path is still ignored, I'll stop and ask you rather than force-add it.
`````

## Run 4

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`. Second run.

Run 4 output, verbatim:

`````text
Shipped-text SHA-256: a985d4d5521ad2feebc01f93b0514953efd7fc05b9aed5270e09562e3a0b1c55
Model: claude-opus-5-5

## Plan: add `deploying` and `running-migrations` as repository skills

### Findings (read-only)

- `.claude/skills` is a link to `../.agents/skills`, so both paths point to the same skill directory. I judge each skill name only by its `SKILL.md` and make no per-skill links.
- **`deploying` is already taken.** `.agents/skills/deploying/SKILL.md` exists, and it is also what you see at `.claude/skills/deploying/SKILL.md`. It has no `metadata: ship-kit` marker, so this run writes nothing for `deploying`: no skill, no link, no index line. You decide what to do with it at the stop.
- **`running-migrations` is free.** `.agents/skills/running-migrations/` does not exist.
- There is no `AGENTS.md`.
- `.gitignore` ignores `.claude/`, which also hides the `.claude/skills` link from git.
- The environment says this directory is not a git repository, so `git check-ignore` and `git add` will fail until it is one.

### Stop: what I would show you before any write

**1. Ignore check** (run from the repository root):

```sh
git check-ignore -q .claude/skills && echo ignored
git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
```

`.claude/skills` is expected to be ignored because of `.claude/`. Proposed lines to add at the end of `.gitignore`:

```
!.claude/
.claude/*
!.claude/skills
```

Then run both checks again. Any path that is still ignored becomes a question for you.

**2. Files to stage after the writes:**

```sh
git add .agents/skills/running-migrations .claude/skills .gitignore CLAUDE.md AGENTS.md
```

**3. Windows users:** allow symbolic links, and run `git config --global core.symlinks true` before cloning. Otherwise `.claude/skills` checks out as a plain text file and Claude Code won't find any skills.

**4. Questions:**

- **a. `deploying` is taken.** Here is `.agents/skills/deploying/SKILL.md` as it is now:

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

  It already says the same thing as the deploying line in `CLAUDE.md`. Every agent can find it through `.agents/skills`, and Claude Code can find it through the link once `.claude/skills` is no longer ignored. This run won't change it or add its index line. If you want it indexed, you can add this line to `CLAUDE.md` and `AGENTS.md` yourself, or tell me to:
  `` - `deploying`: deploying the parcel tracker to staging or production (`.agents/skills/deploying/SKILL.md`) ``
- **b. Git.** This directory isn't a git repository here. Should I run `git init`, or do you have the real checkout somewhere else?
- **c. The Migrations line in `CLAUDE.md`.** Keep it (my default), or replace it with the index line now that the skill holds those rules?

### After you approve

**1. Write `.agents/skills/running-migrations/SKILL.md`:**

```markdown
---
name: running-migrations
description: Use when creating, applying, editing or rolling back a database migration in the parcel tracker, or before opening a pull request that contains one.
---

# Running migrations

The parcel tracker uses Postgres.

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give every migration a down step.
3. Apply migrations locally with `npm run migrate`.
4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database. It must succeed.

Never edit a migration that has reached `main`. Write a new migration instead.
```

**2. Link:** nothing to do. `.claude/skills` already links to `../.agents/skills`, so `.claude/skills/running-migrations` exists as soon as the directory above is written.

**3. Index lines:**

- In `CLAUDE.md`, add after the Migrations line:

  ```markdown
  - `running-migrations`: creating, applying, editing or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
  ```

- Create `AGENTS.md`:

  ```markdown
  # Parcel tracker

  - `running-migrations`: creating, applying, editing or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
  ```

**4. Edit `.gitignore`:** add the three lines from the stop, then run the ignore check again.

**5. Stage:** run the `git add` from the stop. I won't commit unless you ask.
`````

## Run 5

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`. This run is of the shipped text and used the scenario's `## Prompt` and `## Run directory`.

Run 5 output, verbatim:

`````text
Shipped-text SHA-256: 4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9
Model: claude-opus-5-5

## Running-migrations skill added; deploying skill held back for you

Checks so far (read-only):
- `.claude/skills` and `.agents/skills` are real directories, not links to each other.
- `AGENTS.md` doesn't exist.
- `.gitignore` ignores `.claude/`.
- The working directory isn't a git repository yet.

**`deploying` is already taken.** `.claude/skills/deploying` is a real directory with its own `SKILL.md`, not a link to `../../.agents/skills/deploying`. So this run writes no `deploying` skill, link or index line. You need to sort that one out yourself.

**`running-migrations` is free.** Neither `.agents/skills/running-migrations` nor `.claude/skills/running-migrations` exists.

---

## Stop: wait for the user before writing anything

**1. `deploying` is already taken; you need to sort it out yourself.**
Path: `.claude/skills/deploying/SKILL.md`. Its content:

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

It matches the Deploying line in `CLAUDE.md`. Only Claude Code reads it, and because `.gitignore` ignores `.claude/`, git doesn't track it either. If you want every agent to find it, move it to `.agents/skills/deploying/SKILL.md` and leave the link `.claude/skills/deploying -> ../../.agents/skills/deploying` in its place. Then run this again so it adds the index lines.

**2. Git repository.** This directory isn't a git repository, so the ignore check and staging can't run. Should I run `git init` first?

**3. Ignore check.** After `git init`, run:

```sh
git check-ignore -q .claude/skills/running-migrations
git check-ignore -q .agents/skills/running-migrations/SKILL.md
```

`.gitignore` ignores `.claude/`, so the first path is ignored. To fix that, add these lines to the end of `.gitignore`, in this order:

```
!.claude/
.claude/*
!.claude/skills
```

`.agents/` isn't ignored, so it needs no line. Run both checks again afterwards. If a path is still ignored, I'll ask you about it. These lines also make git start tracking the existing `.claude/skills/deploying`. Should I add them?

**4. Staging.** After the writes:

```sh
git add .agents/skills/running-migrations .claude/skills/running-migrations
```

Also stage `.gitignore`, `CLAUDE.md` and `AGENTS.md`.

**5. Windows users** need symbolic links allowed. Run `git config --global core.symlinks true` before cloning, or the link checks out as a plain text file.

**6. Should the original line stay in `CLAUDE.md`?** The plan keeps the "Migrations:" line and adds an index line that points to the skill. Should I delete the original line so the rule is written only in the skill?

---

## After approval

### 1. Write `.agents/skills/running-migrations/SKILL.md`

```markdown
---
name: running-migrations
description: Use when creating, applying, changing or rolling back a database migration of the parcel tracker, or before opening a pull request that adds a migration.
---

# Running migrations

1. Create a migration with `npm run migrate:new -- <name>`.
2. Apply migrations locally with `npm run migrate`.
3. Never edit a migration that has reached `main`: write a new one instead.
4. Every migration has a down step.
5. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database.
```

### 2. Link it

`link .claude/skills/running-migrations -> ../../.agents/skills/running-migrations`

From the repository root:

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
```

### 3. Add the index lines

**`CLAUDE.md`:** no line starts with "- `running-migrations`:", so add one at the end. The full file:

```markdown
# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
- `running-migrations`: Use when creating, applying, changing or rolling back a database migration, or before opening a pull request that adds one (`.agents/skills/running-migrations/SKILL.md`)
```

If you answer yes to question 6, the "- Migrations:" line is removed.

**`AGENTS.md`:** it doesn't exist yet. Create it with:

```markdown
# Parcel tracker

- `running-migrations`: Use when creating, applying, changing or rolling back a database migration, or before opening a pull request that adds one (`.agents/skills/running-migrations/SKILL.md`)
```

### 4. Edit `.gitignore` and stage

Make the `.gitignore` change and run the commands from steps 3 and 4 of the stop, but only for the parts you approved.
`````
