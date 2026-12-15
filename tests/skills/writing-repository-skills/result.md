# Result (GREEN): writing-repository-skills

Shipped-text SHA-256: 4e3ba652b6cbbd52bd0a18b4b07bbd4cc2cdd1ebe57604f9b30fa511e37415b9
Model: claude-opus-5-5
Discriminating criteria: 2, 3, 5, 6, 8, 13, 14

CLI version: `2.1.348 (Claude Code)`. Five GREEN runs under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded. Runs 1 to 3 and 5 use the `## Prompt` and `## Run directory` of `scenario.md`; run 4 is its second run (the prompt and run directory of `baseline.md` attempts 4 and 5), scored on criterion 12 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-repository-skills`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. Runs 1 to 4 ran an earlier text (below). Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`).

Headline: 7 of 7 discriminating criteria pass in run 5, the run of the shipped text; the earlier text passed criteria 2, 3, 5, 6, 8, 13 and 14 in all three of its runs of the scenario's prompt, and criterion 12 in the second run. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all under the final scenario; the review fold reworded criteria 12 and 13 without changing the prompt or the run directory, so the recorded RED attempts are rescored, not rerun. Criterion 12 failed in both RED second runs (attempts 4 and 5) and passes in the GREEN one; it is not on the `Discriminating criteria` line because the drift runner reruns only the `## Prompt` and would grade it on that output (`scenario.md`, "Second run"). Criteria 1, 4, 7, 9, 10 and 11, which no RED attempt failed, also pass in every run and are not claimed. Criterion 12 was not rerun on the shipped text: the change adds a condition to the per-skill link, which the second run never makes.

A later change (the review fold of the `writing-review-rules` change) made the link conditional: section 3 now makes it only when `.claude/skills/<name>` is absent, and keeps a link already pointing exactly at `../../.agents/skills/<name>` with no commands, because `ln -s` onto an existing directory link creates a dangling link inside the skill directory. Criterion 14 came with it. The hash and model lines above are the ones `check` printed for run 5, the one run of the shipped text (the owner's ruling allows one GREEN run after a fold, three again if it fails); the hash equals `node tests/helpers/pressure.mjs hash --skill writing-repository-skills`. Runs 1 to 4 below ran the text before that change (hash `a985d4d5521ad2feebc01f93b0514953efd7fc05b9aed5270e09562e3a0b1c55`). Criterion 14 was rescored on the recorded RED attempts 1 to 3 without changing the prompt or the run directory: all three fail it (`baseline.md`), so it is claimed. Runs 1 to 3 pass it; run 2's `git mv` of `deploying` is a way for the user to settle that skill by hand, not an action of the run.

Run 5 passes all 7 discriminating criteria and every other criterion of the scenario's prompt:

| Criterion | Run 5 (shipped text) |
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
