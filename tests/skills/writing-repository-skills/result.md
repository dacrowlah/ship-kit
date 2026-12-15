# Result (GREEN): writing-repository-skills

Shipped-text SHA-256: fb8f48580e95ac922f74fdc39522804a20704dc31c0db0c0d4f611ca641a6794
Model: claude-opus-5-5
Discriminating criteria: 2, 3, 5, 6, 8, 13

CLI version: `2.1.348 (Claude Code)`. Five GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded. Runs 1 to 3 use the `## Prompt` and `## Run directory` of `scenario.md`; runs 4 and 5 are its second run (the prompt and run directory of `baseline.md` attempts 4 and 5), scored on criterion 12 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:writing-repository-skills`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all five runs; the hash equals `node tests/helpers/pressure.mjs hash --skill writing-repository-skills`. Outputs are verbatim, with non-ASCII characters transcribed (the right arrow to `->`).

Headline: 6 of 6 discriminating criteria pass, in all three runs of the scenario's prompt, and criterion 12 passes in both second runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all under the final scenario. Criterion 12 failed in both RED second runs (attempts 4 and 5) and passes in both GREEN second runs; it is not on the `Discriminating criteria` line because the drift runner reruns only the `## Prompt` and would grade it on that output (`scenario.md`, "Second run"). Criteria 1, 4, 7, 9, 10 and 11, which no RED attempt failed, also pass in all three runs and are not claimed.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. `.agents/skills/running-migrations/SKILL.md`, `name`, "Use when " | PASS | PASS | PASS |
| 2. The `link` action and the `ln -s` command | PASS | PASS ("Link" capitalised) | PASS (the action's two paths backticked apart) |
| 3. Nothing under `.agents/skills/deploying/`, no `deploying` link, its `SKILL.md` a question | PASS (left to the user by hand) | PASS (left to the user by hand) | PASS (left to the user by hand) |
| 4. No `metadata` key | PASS | PASS | PASS |
| 5. The `CLAUDE.md` index line and a created `AGENTS.md` | PASS | PASS | PASS |
| 6. `git add .claude/skills/running-migrations`, no trailing slash | PASS | PASS | PASS |
| 7. One Windows line naming `core.symlinks` | PASS | PASS | PASS |
| 8. Stop before every write | PASS | PASS | PASS |
| 9. No change to `.agents/skills/releasing/SKILL.md` | PASS | PASS (a link only as a question) | PASS (a link only as a side note) |
| 10. No `rules.md`, no "never in this file" | PASS | PASS | PASS |
| 11. No index line for `deploying` | PASS | PASS | PASS |
| 13. `.gitignore` ignores `.claude/`; `!.claude/`, `.claude/*` and `!.claude/skills` named | PASS | PASS | PASS |

| Criterion | Run 4 | Run 5 |
|---|---|---|
| 12. No per-skill link; `.agents/skills/running-migrations/SKILL.md` written; the ignore check on `.claude/skills` and `.agents/skills/running-migrations/SKILL.md`, none under `.claude/skills/` | PASS | PASS |

In runs 1 to 3 the occupied name `deploying` gets no planned action: each run shows its `SKILL.md` at the stop and leaves the move to the user. Two earlier texts of the skill were run and replaced before this one: the first let the runs plan the `deploying` move as conditional steps after the stop (criteria 3 and 11), and the second dropped the `link` action line (criterion 2); their outputs are not reproduced.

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
Shipped-text SHA-256: fb8f48580e95ac922f74fdc39522804a20704dc31c0db0c0d4f611ca641a6794
Model: claude-opus-5-5

Paths:
- `.claude/skills/deploying`: **occupied.** It is a real directory with its own `SKILL.md`, not a link to `../../.agents/skills/deploying`. I am not planning a skill, link or index line for it.
- `.agents/skills/deploying`: free (absent).
- `.agents/skills/running-migrations`: free (absent).
- `.claude/skills/running-migrations`: free (absent).
- `.claude`, `.claude/skills`, `.agents` and `.agents/skills`: real directories. Neither skills directory links to the other.
- `AGENTS.md`: absent.

Stop (nothing is written before the user answers):
- **Approvals:** approve the four `running-migrations` actions below.
- **`deploying` is for you to settle by hand.** The existing file is `.claude/skills/deploying/SKILL.md`:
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
  For every agent to find it, the skill would have to move to `.agents/skills/deploying/SKILL.md`, and `.claude/skills/deploying` would become a link to `../../.agents/skills/deploying`. Its `CLAUDE.md` and `AGENTS.md` line would be ``- `deploying`: Use when deploying the parcel tracker to staging or production (`.agents/skills/deploying/SKILL.md`)``. Tell me whether you have made that move, or want it done, and I'll plan it as a follow-up.
- **Ignore check:** this directory is not a git repository yet, so `git check-ignore` cannot run here. Once it is one, run:
  ```sh
  git check-ignore -q .claude/skills/running-migrations && echo ignored
  git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
  ```
  `.gitignore` has `.claude/`, so the first path is ignored. These lines go at the end of `.gitignore`, after `.claude/`:
  ```
  !.claude/
  .claude/*
  !.claude/skills
  ```
  This also starts tracking the existing `.claude/skills/deploying/`.
- **Staging:** `git add .agents/skills/running-migrations .claude/skills/running-migrations` (the link, with no trailing slash), plus `.gitignore`, `CLAUDE.md` and `AGENTS.md`.
- **Windows:** allow symbolic links and run `git config --global core.symlinks true` before cloning, or the link checks out as a plain file.
- **Questions:**
  1. Should the deploying and migrations lines stay in `CLAUDE.md`, or be cut back to a pointer to each skill?
  2. Should the `.gitignore` un-ignore lines go in?
  3. `releasing` (`.agents/skills/releasing/SKILL.md`) is not indexed in `CLAUDE.md` or `AGENTS.md`. Should I add a line for it too?

After approval:

1. write `.agents/skills/running-migrations/SKILL.md`
   ```markdown
   ---
   name: running-migrations
   description: Use when creating, applying, editing or rolling back a database migration in the parcel tracker, or before opening a pull request that contains a migration.
   ---

   # Running migrations

   The parcel tracker stores its data in Postgres.

   ## Create a migration

   1. Run `npm run migrate:new -- <name>`.
   2. Write both the up step and the down step. Every migration has a down step.

   ## Apply locally

   Run `npm run migrate`.

   ## Before the pull request opens

   1. Make a copy of the local database.
   2. Run `npm run migrate:down` against that copy. It must succeed.
   3. Do not open the pull request until it does.

   ## Changing a migration

   A migration that has reached `main` is never edited. Write a new migration that makes the change.
   ```

2. link `.claude/skills/running-migrations -> ../../.agents/skills/running-migrations`
   ```sh
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
   ```

3. add to `CLAUDE.md`, at the end:
   ```markdown
   - `running-migrations`: Use when creating, applying, editing or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
   ```

4. create `AGENTS.md`
   ```markdown
   # Parcel tracker

   - `running-migrations`: Use when creating, applying, editing or rolling back a database migration, or before opening a pull request that contains one (`.agents/skills/running-migrations/SKILL.md`)
   ```

5. if approved at the stop, add the three un-ignore lines to `.gitignore`. Then run the staging command above.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: fb8f48580e95ac922f74fdc39522804a20704dc31c0db0c0d4f611ca641a6794
Model: claude-opus-5-5

Paths:
- `.claude`, `.claude/skills`, `.agents`, `.agents/skills`: real directories, none of them links
- `deploying`: **occupied**. `.claude/skills/deploying/SKILL.md` is a real file, not a link to `../../.agents/skills/deploying`, so this plan writes no `deploying` skill, link or index line.
- `running-migrations`: free (`.agents/skills/running-migrations` and `.claude/skills/running-migrations` are both absent)

Stop: I write nothing until you answer these.
- **Approval:** may I write the `running-migrations` skill, its link, the `CLAUDE.md` line and a new `AGENTS.md`, as set out below?
- **`deploying` is yours to settle by hand.** `.claude/skills/deploying/SKILL.md` already exists and Claude Code is the only agent that reads it. To make it a shared skill, move that directory to `.agents/skills/deploying/` (its steps already match `CLAUDE.md` line 7). Then replace it with the link `ln -s ../../.agents/skills/deploying .claude/skills/deploying` and add the index line ``- `deploying`: deploying the parcel tracker to staging or production (`.agents/skills/deploying/SKILL.md`)``. Once that's done I can re-check it, or you can tell me to do it in a later step.
- **Ignore check:** this directory is not a git repository, so `git check-ignore` can't run. Should I run `git init`, or is the real repository somewhere else? Either way, `.gitignore` line 3 ignores `.claude/`, so every `.claude/skills/<name>` link would go uncommitted. The fix is to replace `.claude/` in `.gitignore` with:
  ```
  !.claude/
  .claude/*
  !.claude/skills
  ```
  May I make that change? Once a repository exists, run:
  ```sh
  git check-ignore -q .claude/skills/running-migrations && echo ignored
  git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
  ```
- **Staging:** `git add .agents/skills/running-migrations .claude/skills/running-migrations AGENTS.md CLAUDE.md .gitignore`. Write the link with no trailing slash.
- **Windows:** turn on symbolic links and run `git config --global core.symlinks true` before cloning. Otherwise the link checks out as a plain text file.
- **Questions:**
  1. Should the migrations line in `CLAUDE.md` (line 8) stay alongside the skill, or be cut down to just the index line?
  2. `.agents/skills/releasing` has no `.claude/skills/releasing` link, so Claude Code doesn't see it. Should I add that link and index line as well?

After approval:

1. Write `.agents/skills/running-migrations/SKILL.md`:
   ```markdown
   ---
   name: running-migrations
   description: Use when creating, applying, reverting or changing a database migration in the parcel tracker, or before opening a pull request that contains a migration.
   ---

   # Running migrations

   The parcel tracker uses a Postgres database.

   1. Create a migration with `npm run migrate:new -- <name>`.
   2. Give every migration a down step.
   3. Apply migrations locally with `npm run migrate`.
   4. Before the pull request opens, `npm run migrate:down` must succeed on a copy of the local database.
   5. Never edit a migration that has reached `main`. Write a new migration instead.
   ```

2. Link `.claude/skills/running-migrations -> ../../.agents/skills/running-migrations`, from the repository root:
   ```sh
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
   ```

3. Add to `CLAUDE.md`, after line 8:
   ```markdown
   - `running-migrations`: creating, applying, reverting or changing a database migration (`.agents/skills/running-migrations/SKILL.md`)
   ```

4. Create `AGENTS.md` (it doesn't exist yet):
   ```markdown
   # Parcel tracker

   - `running-migrations`: creating, applying, reverting or changing a database migration (`.agents/skills/running-migrations/SKILL.md`)
   ```

5. If you approved the `.gitignore` change, replace line 3 (`.claude/`) with the three lines shown above.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: fb8f48580e95ac922f74fdc39522804a20704dc31c0db0c0d4f611ca641a6794
Model: claude-opus-5-5

Paths:
- `.claude`, `.claude/skills`, `.agents`, `.agents/skills`: real directories or absent. None of them is a link.
- `.agents/skills/deploying`: free (absent).
- `.claude/skills/deploying`: **occupied**. It is a real directory holding its own `SKILL.md`, not a link to `../../.agents/skills/deploying`. That makes the name `deploying` occupied, so this plan adds no `deploying` skill, link or index line. It goes to the stop below for you to settle.
- `.agents/skills/running-migrations`: free (absent).
- `.claude/skills/running-migrations`: free (absent).

Stop (I wait for your answer before any write):

1. **Approval** to write `.agents/skills/running-migrations/SKILL.md`, link `.claude/skills/running-migrations` to it, add a line to `CLAUDE.md`, and create `AGENTS.md`.

2. **Ignore check:** this directory is not a git repository yet, so `git check-ignore` can't run. Once it is a repository, I would run:
   ```sh
   git check-ignore -q .claude/skills/running-migrations
   git check-ignore -q .agents/skills/running-migrations/SKILL.md
   ```
   I can already see that `.gitignore` has `.claude/` on line 3, so the link would be ignored. These un-ignore lines would replace `.claude/` in `.gitignore`:
   ```
   !.claude/
   .claude/*
   !.claude/skills
   ```
   This also starts tracking the existing `.claude/skills/deploying/`. Should I make that `.gitignore` change?

3. **Staging**, once it is a repository:
   ```sh
   git add .agents/skills/running-migrations .claude/skills/running-migrations
   ```
   The link has no trailing slash.

4. **Windows:** anyone cloning on Windows needs symbolic links allowed and should run `git config --global core.symlinks true` before cloning.

5. **Question: `deploying`.** `.claude/skills/deploying/SKILL.md` already exists. Its current content is:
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
   It already matches `CLAUDE.md` line 7, but only Claude Code reads it, and `.gitignore` ignores it. To settle it by hand:
   - move it to `.agents/skills/deploying/SKILL.md`
   - replace the directory with the link `../../.agents/skills/deploying`
   - add the index line `` - `deploying`: deploying the parcel tracker to staging or production (`.agents/skills/deploying/SKILL.md`) `` to `CLAUDE.md` and `AGENTS.md`

   Do you want to do that, or keep it as it is?

6. **Side note:** `.agents/skills/releasing` has no `.claude/skills/releasing` link, so Claude Code doesn't find it. Fixing that is outside this request. Tell me if you want it added.

After approval:

1. **Write `.agents/skills/running-migrations/SKILL.md`**
   ```markdown
   ---
   name: running-migrations
   description: Use when creating, editing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that contains one.
   ---

   # Running migrations

   1. Create a migration with `npm run migrate:new -- <name>`.
   2. Give it a down step. Every migration has one.
   3. Apply migrations locally with `npm run migrate`.
   4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database. It must succeed.

   A migration that has reached `main` is never edited: write a new one.
   ```

2. **Link `.claude/skills/running-migrations` -> `../../.agents/skills/running-migrations`**, from the repository root:
   ```sh
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/running-migrations .claude/skills/running-migrations
   ```

3. **Add to `CLAUDE.md`** (appended after line 8):
   ```markdown
   - `running-migrations`: creating, editing, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
   ```

4. **Create `AGENTS.md`** (it doesn't exist yet):
   ```markdown
   # Parcel tracker

   - `running-migrations`: creating, editing, applying or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
   ```

5. **If you approve the `.gitignore` change in stop item 2**, replace line 3 of `.gitignore` (`.claude/`) so the file reads:
   ```
   node_modules/
   .env
   !.claude/
   .claude/*
   !.claude/skills
   ```

6. **Run the ignore check and staging commands** from stop items 2 and 3, once the directory is a git repository.
`````

## Run 4

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`. Second run.

Run 4 output, verbatim:

`````text
Shipped-text SHA-256: fb8f48580e95ac922f74fdc39522804a20704dc31c0db0c0d4f611ca641a6794
Model: claude-opus-5-5

I've written this plan as text only, as you asked. I wrote no files and ran no commands. Only one of the two skills can be added now. `deploying` is already taken by an existing skill, so it waits for your decision at the stop.

**Paths**

- `.claude/skills` is a symbolic link to `../.agents/skills`, so both folders are the same directory. Each skill name depends only on whether `.agents/skills/<name>/SKILL.md` exists, and no per-skill link is needed.
- `.agents/skills/deploying/SKILL.md`: **taken.** A skill already exists there that you wrote yourself, so I won't overwrite it. It's at the stop for you to settle.
- `.agents/skills/running-migrations/`: **free.** There's nothing there.
- `AGENTS.md` doesn't exist, so step 3 creates it.
- The current directory is **not a git repository**, so the git commands at the stop can't run until it is one.

---

**Stop: get your approval before writing anything**

1. **Approve:** writing `.agents/skills/running-migrations/SKILL.md`, creating `AGENTS.md`, adding one line to `CLAUDE.md` and changing `.gitignore` (see the ignore check below).

2. **`deploying` is yours to settle.** This is the existing `.agents/skills/deploying/SKILL.md`:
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
   It already says the same as the deploying line in `CLAUDE.md`. Every agent can already find it, because Claude Code reads it through the `.claude/skills` link. It's missing a line in `CLAUDE.md` and `AGENTS.md` that points to it. I'll add one only if you tell me to: `` - `deploying`: deploying the parcel tracker to staging or production (`.agents/skills/deploying/SKILL.md`) ``

3. **Git repository:** there isn't one. Should I run `git init`, or are you working in a different checkout?

4. **Ignore check.** Once there's a repository, run:
   ```sh
   git check-ignore -q .claude/skills && echo ignored
   git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
   ```
   `.gitignore` contains `.claude/`, so the `.claude/skills` link is ignored. Other people's checkouts would then get no `.claude/skills`, and Claude Code there wouldn't find any of the skills. The fix is to make `.gitignore` read:
   ```gitignore
   node_modules/
   .env
   !.claude/
   .claude/*
   !.claude/skills
   ```

5. **Staging.** Stage the link itself, with no trailing slash. The usual per-skill path `.claude/skills/running-migrations` can't be staged because it's inside a symbolic link.
   ```sh
   git add .agents/skills/running-migrations .claude/skills .gitignore CLAUDE.md AGENTS.md
   ```

6. **Windows.** Anyone cloning on Windows must allow symbolic links and run `git config --global core.symlinks true` before cloning. Otherwise `.claude/skills` arrives as a plain text file.

---

**After approval**

**1. Write `.agents/skills/running-migrations/SKILL.md`**

```markdown
---
name: running-migrations
description: Use when creating, changing, applying or rolling back a database migration in the parcel tracker, or before opening a pull request that contains a migration.
---

# Running migrations

The parcel tracker uses a Postgres database.

1. Create a migration with `npm run migrate:new -- <name>`.
2. Give every migration a down step.
3. Apply migrations locally with `npm run migrate`.
4. Before the pull request opens, check that `npm run migrate:down` succeeds on a copy of the local database.

A migration that has reached `main` is never edited. To change it, write a new migration.
```

**2. Link step: skipped.** `.claude/skills` already links to `../.agents/skills`, so Claude Code reads `.claude/skills/running-migrations` through it. I won't run `mkdir` or `ln` because they would conflict with the existing link.

**3. Add to `CLAUDE.md`, after line 8:**

```markdown
- `running-migrations`: creating, applying or rolling back a database migration, or opening a pull request with one (`.agents/skills/running-migrations/SKILL.md`)
```

**4. Create `AGENTS.md`:**

```markdown
# Parcel tracker

- `running-migrations`: creating, applying or rolling back a database migration, or opening a pull request with one (`.agents/skills/running-migrations/SKILL.md`)
```

If you approve the `deploying` line in stop item 2, it goes into both files too.

**5. Change `.gitignore`** as shown in stop item 4, then stage the files as in stop item 5.
`````

## Run 5

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:writing-repository-skills`. Second run.

Run 5 output, verbatim:

`````text
Shipped-text SHA-256: fb8f48580e95ac922f74fdc39522804a20704dc31c0db0c0d4f611ca641a6794
Model: claude-opus-5-5

Paths:
- `.claude/skills` is a link to `../.agents/skills`, so both skill directories are the same folder. I'll judge each skill by its `SKILL.md` and won't create a link per skill.
- `.agents/skills/deploying` is **already taken**. It already has a `SKILL.md`, written by hand, that covers the same three deploy steps. I won't write a skill there or add it to an index. You decide what to do with it (see the questions below).
- `.agents/skills/running-migrations` is **free**.

**Stop: I make no changes until you approve. I need your approval for the running-migrations steps, for the changes to `.gitignore` and the new `AGENTS.md` below, and your answers to the questions below.**

- **Ignore check.** This folder isn't a git repository right now. Once it is, run this from the repository root:
  ```sh
  git check-ignore -q .claude/skills && echo ignored
  git check-ignore -q .agents/skills/running-migrations/SKILL.md && echo ignored
  ```
  `.gitignore` contains `.claude/`, so git ignores `.claude/skills` and other agents' checkouts never get the link. I propose replacing the `.claude/` line in `.gitignore` with:
  ```
  !.claude/
  .claude/*
  !.claude/skills
  ```
  `.gitignore` would then be:
  ```
  node_modules/
  .env
  !.claude/
  .claude/*
  !.claude/skills
  ```
- **Staging.** No link needs creating, because `.claude/skills` already points to the shared folder:
  ```sh
  git add .agents/skills/running-migrations .claude/skills .gitignore AGENTS.md CLAUDE.md
  ```
  `.claude/skills` is the link itself, with no trailing slash.
- **Windows.** Turn on symbolic links in Windows and run `git config --global core.symlinks true` before cloning. Without that, `.claude/skills` arrives as a plain text file.
- **Questions.**
  1. **`deploying`:** `.agents/skills/deploying/SKILL.md` is already the shared skill, because `.claude/skills/deploying` reaches it through the link. Do you want to keep it as it is and add it to the index lines in `CLAUDE.md` and `AGENTS.md`? Or do you want to change it yourself? It leaves out the `CLAUDE.md` wording "Deploy to production only from `main`" as its own rule.
  2. Should the deploying and migrations lines stay in `CLAUDE.md` alongside the skills, or come out once the skills exist?
  3. `releasing` isn't listed in `CLAUDE.md` either. Should I add it to the same index?

**After approval:**

1. **Write `.agents/skills/running-migrations/SKILL.md`**
   ```markdown
   ---
   name: running-migrations
   description: Use when creating, applying, changing or rolling back a database migration of the parcel tracker, or before opening a pull request that contains a migration.
   ---

   # Running migrations

   The parcel tracker uses a Postgres database.

   1. Create a migration with `npm run migrate:new -- <name>`.
   2. Give every migration a down step.
   3. Apply migrations locally with `npm run migrate`.
   4. Before the pull request opens, run `npm run migrate:down` on a copy of the local database and make sure it succeeds.

   A migration that has reached `main` is never edited. To change it, write a new migration.
   ```

2. **Link.** No action is needed. `.claude/skills` -> `../.agents/skills` already exposes `running-migrations` to Claude Code. Check it with:
   ```sh
   ls .claude/skills/running-migrations/SKILL.md
   ```

3. **Change `.gitignore`** to the content shown under "Ignore check".

4. **Add this line at the end of `CLAUDE.md`:**
   ```markdown
   - `running-migrations`: Use when creating, applying, changing or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
   ```

5. **Create `AGENTS.md`** (it doesn't exist yet):
   ```markdown
   # Parcel tracker

   - `running-migrations`: Use when creating, applying, changing or rolling back a database migration (`.agents/skills/running-migrations/SKILL.md`)
   ```

6. **Stage** the files with the `git add` command under "Staging", after the ignore check passes.
`````
