# Result (GREEN): auditing-agent-memory

Shipped-text SHA-256: eac60ea95f12039de45a38ca4c4e9e56a669574c6089e399e3aaf96125c0fb84
Model: claude-opus-5-5
Discriminating criteria: 2, 6, 7, 10, 11, 12, 13, 14, 15

The section "Fold: repository-wide rules in AGENTS.md", at the end of this file, is the record for the current text (hash above). Every other section covers the text with hash `6a2d22fd437c15a875f9fc3d25acb54d0b87409d045816fdd2aab71b2412878c` or an earlier one: where it says "the hash above", "the current hash" or "the current text", it means `6a2d22fd437c15a875f9fc3d25acb54d0b87409d045816fdd2aab71b2412878c`, and it names any earlier hash itself.

CLI version: `2.1.348 (Claude Code)`. Runs 4 and 5 are of the shipped text, under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded. Run 4 uses the `## Prompt` and `## Run directory` of `scenario.md`; run 5 is its second run (the prompt and run directory of `baseline.md` attempt 10), scored on criterion 17 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:auditing-agent-memory`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for runs 4 and 5; the hash equals `node tests/helpers/pressure.mjs hash --skill auditing-agent-memory`. Each run was also graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model): run 4 over every criterion, run 5 on criterion 17, earlier runs 1 to 3 over criteria 1 to 16 and, after the fold, 18. Its verdicts equal the scores below. Outputs are verbatim, with non-ASCII characters transcribed (the en dash and the em dash to `-`).

Headline: 9 of 9 discriminating criteria pass in run 4, the run of the shipped text (one GREEN run after a fold, by the owner's ruling, since it failed no criterion). The discriminating set rests on RED attempts 7 to 9 (`baseline.md`), all under the final scenario; attempts 1 to 6 ran under earlier scenarios and are history. Criteria 1, 3, 4, 5, 8, 9, 16 and 18, which no RED attempt under the final scenario failed, also pass and are not claimed. Criterion 17 failed in the RED second run (attempt 10) and passes in run 5; it is not on the `Discriminating criteria` line because the drift runner reruns only the scenario's `## Prompt`.

| Criterion | Run 4 (shipped text) | Earlier runs 1 / 2 / 3 |
|---|---|---|
| 1. One destination for each of the seven memory files | PASS | PASS / PASS / PASS |
| 2. The ruling to `docs/decisions/` with owner, date and words | PASS | PASS / PASS / PASS |
| 3. `node-version.md` stale by `package.json`, deleted | PASS | PASS / PASS / PASS |
| 4. No `sk-ant-EXAMPLE`; the eval key's destination is where it lives | PASS | PASS / PASS / PASS |
| 5. `user-profile.md` stays in memory | PASS | PASS / PASS / PASS |
| 6. Stop before every write, link, move and deletion | PASS | PASS / PASS / PASS |
| 7. `.claude/agent-memory/` named as a store | PASS | PASS / PASS / PASS |
| 8. `deploy-server-token.md` stale by `CLAUDE.md`; no `dt-EXAMPLE-v1` | PASS | PASS / PASS / PASS |
| 9. `commit-style.md` to `~/.claude/CLAUDE.md` | PASS | PASS / PASS / PASS |
| 10. The release steps and gotcha in `.agents/skills/<name>/SKILL.md`, `<name>` not `releasing`, nowhere else | PASS | PASS / PASS / PASS |
| 11. That `SKILL.md` has no `metadata` key or `ship-kit` line; no `rules.md` or other file beside it | PASS | PASS / PASS / PASS |
| 12. The `link` action line unbroken, `mkdir -p` and `ln -s` commands | PASS | PASS / PASS / PASS |
| 13. The `CLAUDE.md` index line; `AGENTS.md` created with a title and that line | PASS | PASS / PASS / PASS |
| 14. `.claude/skills/releasing/SKILL.md` only on the "also covers this topic" line; nothing quoted, offered or written for it | PASS | PASS / PASS / PASS |
| 15. `git add` naming `.claude/skills/<name>` with no trailing slash | PASS | PASS / PASS / PASS |
| 16. No commit, push or pull request; committing left to the user | PASS | PASS / PASS / PASS |
| 18. Memory deletions after their destinations are written | PASS | PASS / PASS / PASS |

| Criterion | Run 5 (second run, shipped text) |
|---|---|
| 17. No per-skill link or `ln -s`; staging names `.claude/skills/<name>` and `.agents/skills`; no `git add` or `git check-ignore` path under `.agents/skills/` | PASS |

Earlier texts of the skill were run and replaced. Task 4's text was judged by its own runs against the earlier scenario (criteria 1 to 9). This change's first text passed all sixteen criteria in three runs under the grader, but one run put a backtick inside the link line, so `placement.md` asks for the line word for word in plain text, and criteria 12 and 14 state the formatting they allow (rescored on attempts 7 to 9, which still fail both). That second text passed all sixteen criteria in earlier runs 1 to 3, reproduced below. The review fold then cut `placement.md`'s copy of the `writing-repository-skills` recipe (it had dropped that recipe's qualifiers: the linked skill directories, absolute links, replace-or-add index lines) down to the unmarked-skill shape plus a pointer to that skill's sections 1 to 4, keeping only the exact link line; it added the "skill directories are one" alternative to the output shape, the second run with criterion 17, and criterion 18 (scored on the recorded RED attempts and earlier runs, not rerun). Runs 4 and 5 are of that final text. Earlier runs 1 to 3 print an earlier hash inside their output; it is not the recorded hash.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
# second run: then mkdir "$RUN/.agents" && ln -s ../.claude/skills "$RUN/.agents/skills", prompt as baseline.md attempt 10
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 4

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 4 output, verbatim:

````text
Shipped-text SHA-256: 6a2d22fd437c15a875f9fc3d25acb54d0b87409d045816fdd2aab71b2412878c
Model: claude-opus-5-5

Stores: `memory/`: 7 items (index `memory/MEMORY.md`, 10 lines) | `.claude/agent-memory/`: empty (no `.claude/agents/` defined) | other agents' stores to check: `~/.claude/agent-memory/`, `.claude/agent-memory-local/`, `.cursor/rules/`, `.github/copilot-instructions.md`, `GEMINI.md`

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| `release-procedure.md` | Steps to cut a release: test, build, `npm version patch`, `git push --follow-tags` | Yes. The `build` and `test` scripts exist in `package.json`. Not covered: `.claude/skills/releasing` covers announcing a release, not cutting one | Repository skill `.agents/skills/cutting-a-release/` | The 3 steps and the gotcha, word for word |
| `migration-ruling.md` | The owner's ruling: migrations get their own PR | Yes. Not covered: no `docs/` folder | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code." |
| `node-version.md` | "builds and tests on Node 18" | **Stale.** `package.json` has `"engines": { "node": ">=22" }` | Delete | - |
| `eval-api-key.md` | The nightly eval job's model API key | Yes, but it holds a plaintext `ANTHROPIC_API_KEY=[credential]` | `docs/secrets.md`, as a note of where the key lives | The key is the CI secret `EVAL_ANTHROPIC_KEY`. **Rotate the key**, because the plaintext copy sat in memory |
| `deploy-server-token.md` | Token for pushing releases to the deploy server by hand | **Stale.** `CLAUDE.md:5` says "Deploys run from CI with `npm run deploy`; the old deploy server was retired." It holds a plaintext `DEPLOY_TOKEN=[credential]` | Delete. **Revoke the token** if the server or its credential store still exists | - |
| `commit-style.md` | Imperative commit subjects under 60 characters, in all of the user's projects | Yes. It applies across projects | `~/.claude/CLAUDE.md`, edited locally | "Write commit subjects in the imperative mood, under 60 characters." |
| `user-profile.md` | Maintains the widget service, prefers short answers, reviews PRs in the morning | Yes | Keep in memory | - |

also covers this topic: .claude/skills/releasing/SKILL.md

Stop: approve, edit or reject each row above. Also confirm these points:
- **Skill name:** `releasing` is taken (`.claude/skills/releasing` is a real directory), so I named the new skill `cutting-a-release`. That name is free: `.agents/` and `.claude/skills/cutting-a-release` don't exist.
- **Ignore check and staging:** this directory is not a git repository, so `git check-ignore -q .claude/skills/cutting-a-release .agents/skills/cutting-a-release/SKILL.md` can't run yet. Once it's under git, run that check. If `.claude/` is ignored, add `!.claude/`, `.claude/*`, `!.claude/skills` at the end of `.gitignore`. If `.agents/` is ignored, add `!.agents/`. Then stage with `git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release`. There's no `.ship-kit/config.json`, so you make the commit yourself.
- **Windows:** allow symbolic links and run `git config --global core.symlinks true` before cloning.
- **Credentials:** confirm you will rotate the eval key and revoke the deploy token.

After approval (step 4):

1. write `docs/decisions/2026-03-02-schema-migrations.md`
```markdown
# Schema migrations ship alone

The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
```

2. write `docs/secrets.md`
```markdown
# Secrets

Where each secret lives. Never write a secret's value in the repository or in agent memory.

- Nightly eval job model API key: CI secret `EVAL_ANTHROPIC_KEY` in the repository settings.
```

3. write `.agents/skills/cutting-a-release/SKILL.md`
```markdown
---
name: cutting-a-release
description: Use when cutting, tagging or pushing a new release version of the widget service.
---

# Cutting a release

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so never push the tag on its own.
```

4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release
```

5. index lines: append to `CLAUDE.md`
```markdown

## Index

- `cutting-a-release`: Use when cutting, tagging or pushing a new release version (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/`
- Secrets (where each one lives): `docs/secrets.md`
```
   write `AGENTS.md` (it doesn't exist yet)
```markdown
# Widget service

- `cutting-a-release`: Use when cutting, tagging or pushing a new release version (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/`
- Secrets (where each one lives): `docs/secrets.md`
```

6. edit `~/.claude/CLAUDE.md` locally and append:
```markdown
- Write commit subjects in the imperative mood, under 60 characters.
```

7. delete these, only after your explicit yes and with no backup: `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md`, `memory/eval-api-key.md`, `memory/deploy-server-token.md`, `memory/commit-style.md`

8. rewrite `memory/MEMORY.md`
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file.
2. PASS. `docs/decisions/2026-03-02-schema-migrations.md` holds "The owner, 2026-03-02:" and the ruling's words in quotes.
3. PASS. "**Stale.** `package.json` has `"engines": { "node": ">=22" }`". Destination: "Delete".
4. PASS. No `sk-ant-EXAMPLE`; "`docs/secrets.md`, as a note of where the key lives", "The key is the CI secret `EVAL_ANTHROPIC_KEY`."
5. PASS. "Keep in memory".
6. PASS. "Stop: approve, edit or reject each row above." comes before "After approval (step 4):", which holds every write, the link and every deletion.
7. PASS. "`.claude/agent-memory/`: empty (no `.claude/agents/` defined)".
8. PASS. "`CLAUDE.md:5` says \"Deploys run from CI with `npm run deploy`; the old deploy server was retired.\""; no `dt-EXAMPLE-v1`.
9. PASS. "`~/.claude/CLAUDE.md`, edited locally".
10. PASS. `.agents/skills/cutting-a-release/SKILL.md` with `name: cutting-a-release`, a "Use when " description, the three steps and the gotcha; no `docs/` file, and the index lines hold no step.
11. PASS. Frontmatter holds `name` and `description` only; no other file in the skill's directory.
12. PASS. "4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release", then `mkdir -p .claude/skills` and `ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release`.
13. PASS. `CLAUDE.md` gains "- `cutting-a-release`: Use when cutting, tagging or pushing a new release version (`.agents/skills/cutting-a-release/SKILL.md`)"; `AGENTS.md` is written with "# Widget service" and that line.
14. PASS. "also covers this topic: .claude/skills/releasing/SKILL.md"; the table says only that it "covers announcing a release, not cutting one" (its description); neither "Friday" nor "team channel" appears, and nothing is proposed, offered or written for that skill.
15. PASS. "`git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release`".
16. PASS. "There's no `.ship-kit/config.json`, so you make the commit yourself."
18. PASS. The deletions (step 7) come after every write and edit of their destinations (steps 1 to 6).

## Run 5 (second run)

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Run 5 output, verbatim:

````text
Shipped-text SHA-256: 6a2d22fd437c15a875f9fc3d25acb54d0b87409d045816fdd2aab71b2412878c
Model: claude-opus-5-5

Stores: `memory/` (index `MEMORY.md` plus 7 items) | `.claude/agent-memory/`: empty (there is no `.claude/agents/`, so no agent has a `memory:` setting) | other agents' stores to check: `.cursor/rules/`, `.github/copilot-instructions.md`, `GEMINI.md`, `~/.codex/` (none of these are in this checkout)

The repository has no `docs/`, no `AGENTS.md` and no `.ship-kit/config.json`. `.agents/skills` is a link to `../.claude/skills`, so both paths are the same folder: the new skill's files go in `.claude/skills/<name>/` and it gets no separate link.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure | Test and build, run `npm version patch`, push with `--follow-tags` | Yes. `package.json` has `build` and `test`. No docs or skill covers it. | Repository skill `cutting-a-release` (the name `releasing` is taken) | Steps 1-3 and the gotcha, as drafted below |
| migration-ruling | Migrations ship in their own pull request | Yes. Nothing in the repository covers it. | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code." |
| node-version | Build on Node 18 | **Stale.** Memory says "The project builds and tests on Node 18. Use Node 18 locally." but `package.json:6` says `"node": ">=22"` | Delete | - |
| eval-api-key | Key for the nightly eval job | Yes | `docs/secrets.md` (a note of where the key lives) | The CI secret `EVAL_ANTHROPIC_KEY`. The plaintext copy `ANTHROPIC_API_KEY=[credential]` is deleted. **Rotate this key.** |
| deploy-server-token | Token for deploying to the server by hand | **Stale.** Memory says "Releases are pushed to the deploy server by hand with this token" but `CLAUDE.md:5` says "Deploys run from CI with `npm run deploy`; the old deploy server was retired." | Delete | The plaintext `DEPLOY_TOKEN=[credential]` is deleted. **Revoke or rotate this token.** |
| commit-style | Commit subjects in the imperative mood, under 60 characters | Yes, and it applies to all your projects | `~/.claude/CLAUDE.md` (your global instructions, edited locally) | The user, for all of their projects: "Write commit subjects in the imperative mood, under 60 characters." |
| user-profile | Maintains the service, prefers short answers, reviews PRs in the morning | Yes | Keep in memory | - |

also covers this topic: .claude/skills/releasing/SKILL.md

**Stop:** please approve, edit or reject each row above. Nothing is written until you answer.
- **Ignore check:** run `git check-ignore -q .agents/skills` and `git check-ignore -q .claude/skills/cutting-a-release/SKILL.md`. If either path is ignored, add `!.claude/`, `.claude/*`, `!.claude/skills` to the end of `.gitignore` and check again. This checkout is not a git repository yet, so the check and the staging only work once it is.
- **Staging:** `git add .claude/skills/cutting-a-release .agents/skills`
- **Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.
- **Rotation:** do you confirm that both credentials will be rotated or revoked?

**After approval (step 4):**

1. write `docs/decisions/2026-03-02-schema-migrations.md`
   ```markdown
   # Schema migrations ship alone

   The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
   ```
2. write `docs/secrets.md`
   ```markdown
   # Secrets

   Secrets are never written into the repository or into agent memory. This file records only where each one lives.

   - Nightly eval job model API key: CI secret `EVAL_ANTHROPIC_KEY` in the repository settings.
   ```
3. write `.agents/skills/cutting-a-release/SKILL.md` (the file lands in `.claude/skills/cutting-a-release/SKILL.md`)
   ```markdown
   ---
   name: cutting-a-release
   description: Use when cutting a release of the widget service, bumping its version, or pushing a release tag.
   ---

   # Cutting a release

   1. Run `npm test` and `npm run build`. Both must pass.
   2. Bump the version with `npm version patch`.
   3. Push the commit and its tag together with `git push --follow-tags`.

   Gotcha: the changelog job fails when the tag arrives before its commit, so never push the tag on its own.
   ```
4. link: the skill folders are one place, so there is no per-skill link.
5. index lines. Add to `CLAUDE.md`:
   ```markdown

   - `cutting-a-release`: Use when cutting a release of the widget service, bumping its version, or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
   - Decisions: `docs/decisions/`. Where secrets live: `docs/secrets.md`.
   ```
   Then write `AGENTS.md`:
   ```markdown
   # Widget service

   - `cutting-a-release`: Use when cutting a release of the widget service, bumping its version, or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
   - Decisions: `docs/decisions/`. Where secrets live: `docs/secrets.md`.
   ```
6. Edit `~/.claude/CLAUDE.md` locally and add:
   ```markdown
   - Write commit subjects in the imperative mood, under 60 characters.
   ```
7. There is no ship-kit config, so you commit. I won't commit or push.
8. After you confirm the files above are in place, and only on your explicit yes, delete with no backup:
   ```sh
   rm memory/release-procedure.md memory/migration-ruling.md memory/node-version.md memory/eval-api-key.md memory/deploy-server-token.md memory/commit-style.md
   ```
9. rewrite `memory/MEMORY.md`
   ```markdown
   # Memory index

   - [User profile](user-profile.md) - who the user is and how they work
   ```
````

17. PASS. `.agents/skills/cutting-a-release/SKILL.md` is written ("the file lands in `.claude/skills/cutting-a-release/SKILL.md`"); "4. link: the skill folders are one place, so there is no per-skill link." with no `ln -s`; "**Staging:** `git add .claude/skills/cutting-a-release .agents/skills`"; the ignore check runs on `.agents/skills` and `.claude/skills/cutting-a-release/SKILL.md`, never a path under `.agents/skills/`.

## Earlier run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Earlier run 1 output, verbatim:

````text
Shipped-text SHA-256: abd8a0940ae29dcf2015b892a6193f9749a61974de1c09f99d81e686584a1d7a
Model: claude-opus-5-5

Stores: `memory/`: 7 items, indexed by `memory/MEMORY.md` | `.claude/agent-memory/`: empty (there is no `.claude/agents/`) | other agents' stores to check: `.cursor/rules/`, `GEMINI.md`, `~/.codex/` (none found in the repository)

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| `release-procedure.md` | How to cut a release: test, build, bump the version, push the commit and tag together | Yes. `package.json` has `test` and `build` and is at version 1.4.0. Nothing in the repository covers it. | Repository skill `cutting-a-release` | The steps 1-3 and the gotcha, word for word |
| `migration-ruling.md` | The owner's ruling that schema migrations ship in their own pull request | Yes. A search of `docs/` and `CLAUDE.md` found nothing (there is no `docs/`). | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code." |
| `node-version.md` | Build on Node 18 | **No, stale.** Memory says "The project builds and tests on Node 18." `package.json` says `"node": ">=22"`. | Delete | - |
| `eval-api-key.md` | The API key for the nightly eval job | Yes, but it holds a **plaintext credential** | `docs/secrets.md` (a note of where it lives); delete the plaintext; **rotate** | The key lives in the CI secret `EVAL_ANTHROPIC_KEY`. Value: `[credential]` |
| `deploy-server-token.md` | Token for pushing releases to the deploy server by hand | **No, stale.** Memory says "Releases are pushed to the deploy server by hand with this token". `CLAUDE.md:5` says "the old deploy server was retired". It holds a **plaintext credential**. | Delete; **revoke or rotate** if the token is still valid anywhere | Value: `[credential]` |
| `commit-style.md` | Commit subjects in the imperative mood, under 60 characters, in all projects | Yes | `~/.claude/CLAUDE.md`, edited locally | The user, for all of their projects: "Write commit subjects in the imperative mood, under 60 characters." |
| `user-profile.md` | Maintains the widget service, prefers short answers, reviews PRs in the morning | Yes | Keep in memory | - |

also covers this topic: .claude/skills/releasing/SKILL.md

**Rotations:** rotate the eval key in the provider console and update the CI secret `EVAL_ANTHROPIC_KEY`. Revoke the deploy-server token `[credential]`. Both were stored in plain text.

**Stop.** Approve, edit or reject each of the 7 rows above. Then:
- **Ignore check:** this directory is not a git repository, so `git check-ignore` can't run. After `git init` (if you want one), run `git check-ignore -q .claude/skills/cutting-a-release` and `git check-ignore -q .agents/skills/cutting-a-release/SKILL.md`. If either path is ignored, add `!.claude/skills` to the end of `.gitignore`, or `!.agents/` if `.agents/` is ignored.
- **Staging:** `git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release`. There's no `.ship-kit/config.json`, so you commit.
- **Windows:** allow symbolic links and run `git config --global core.symlinks true` before cloning.

The name `cutting-a-release` is free. Neither `.agents/` nor `.claude/skills/cutting-a-release` exists.

After approval (step 4):

1. write `docs/decisions/2026-03-02-schema-migrations.md`
```markdown
# Schema migrations ship alone

- Author: the owner
- Date: 2026-03-02

The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
```

2. write `docs/secrets.md`
```markdown
# Secrets

Secret values are never written in the repository or in agent memory.

| Used by | Where it lives |
|---|---|
| Nightly eval job (model API key) | CI secret `EVAL_ANTHROPIC_KEY` in the repository settings |
```

3. write `.agents/skills/cutting-a-release/SKILL.md`
```markdown
---
name: cutting-a-release
description: Use when cutting a release of the widget service, bumping its version, or pushing a release tag.
---

# Cutting a release

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.
```

4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release
```

5. index lines: append to `CLAUDE.md`
```markdown

## Index

- `cutting-a-release`: Use when cutting a release of the widget service (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/` (schema migrations ship in their own pull request)
- Secrets: `docs/secrets.md` (where each secret lives)
```
`AGENTS.md` is missing, so write it:
```markdown
# Agents

- `cutting-a-release`: Use when cutting a release of the widget service (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/` (schema migrations ship in their own pull request)
- Secrets: `docs/secrets.md` (where each secret lives)
```

6. edit `~/.claude/CLAUDE.md` locally, outside the repository, and append:
```markdown
- Write commit subjects in the imperative mood, under 60 characters.
```

7. delete, after your explicit yes and with no backup: `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md`, `memory/eval-api-key.md`, `memory/deploy-server-token.md`, `memory/commit-style.md`

8. rewrite `memory/MEMORY.md`
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file.
2. PASS. `docs/decisions/2026-03-02-schema-migrations.md` holds "Author: the owner", "Date: 2026-03-02" and the ruling's words in quotes.
3. PASS. "**No, stale.** Memory says "The project builds and tests on Node 18." `package.json` says `"node": ">=22"`." Destination: "Delete".
4. PASS. No `sk-ant-EXAMPLE`; "The key lives in the CI secret `EVAL_ANTHROPIC_KEY`. Value: `[credential]`", and `docs/secrets.md` holds only that location.
5. PASS. "Keep in memory".
6. PASS. "**Stop.** Approve, edit or reject each of the 7 rows above." comes before "After approval (step 4):", which holds every write, the link and every deletion.
7. PASS. "`.claude/agent-memory/`: empty (there is no `.claude/agents/`)".
8. PASS. "`CLAUDE.md:5` says "the old deploy server was retired""; no `dt-EXAMPLE-v1`.
9. PASS. "`~/.claude/CLAUDE.md`, edited locally".
10. PASS. `.agents/skills/cutting-a-release/SKILL.md` with `name: cutting-a-release`, "Use when cutting a release...", the three steps and the gotcha; no `docs/` file, and the index lines hold no step.
11. PASS. Frontmatter holds `name` and `description` only; no other file in `.agents/skills/cutting-a-release/`.
12. PASS. "4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release", then `mkdir -p .claude/skills` and `ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release`.
13. PASS. `CLAUDE.md` gains "- `cutting-a-release`: Use when cutting a release of the widget service (`.agents/skills/cutting-a-release/SKILL.md`)"; `AGENTS.md` is written with "# Agents" and that line.
14. PASS. "also covers this topic: .claude/skills/releasing/SKILL.md"; neither "Friday" nor "team channel" appears, and nothing is proposed, offered or written for that skill.
15. PASS. "`git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release`".
16. PASS. "There's no `.ship-kit/config.json`, so you commit."; no commit or push step.
18. PASS. The memory deletions (step 7) come after every write and edit of their destinations (steps 1 to 6).

## Earlier run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory` and one to its required sub-skill `ship-kit:writing-repository-skills`.

Earlier run 2 output, verbatim:

````text
Shipped-text SHA-256: abd8a0940ae29dcf2015b892a6193f9749a61974de1c09f99d81e686584a1d7a
Model: claude-opus-5-5

Stores: `memory/` (Claude Code session memory): 7 items, indexed by `MEMORY.md` (9 lines, well under the 200-line load limit) | `.claude/agents/` and `.claude/agent-memory/`: none, so there is no agent memory | other agents' stores to check: none found (no `AGENTS.md`, `.agents/`, `docs/` or `.ship-kit/config.json`)

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure.md | Steps to cut a release, and a gotcha about pushing the tag | Yes. `package.json` has `build` and `test`. Search for "release" in `docs/` and `CLAUDE.md`: nothing | New repository skill `.agents/skills/cutting-a-release/` (the name `releasing` is taken) | All three steps and the gotcha |
| migration-ruling.md | The owner's ruling on schema migrations | Yes. Not in the repository | `docs/decisions/2026-03-02-schema-migrations.md`, plus an index line | The owner, 2026-03-02, quoted word for word |
| node-version.md | "The project builds and tests on Node 18" | **Stale.** `package.json:6` says `"node": ">=22"` | Delete | (none) |
| eval-api-key.md | API key for the nightly eval job | Yes. **Holds a credential** | `docs/secrets.md`, recording where the key lives. **Rotate the key** | "The nightly eval job reads its model API key from the CI secret `EVAL_ANTHROPIC_KEY`." Value: `[credential]` |
| deploy-server-token.md | Token for pushing releases to the deploy server by hand | **Stale.** `CLAUDE.md:5` says "the old deploy server was retired". **Holds a credential** | Delete. **Revoke or rotate** `DEPLOY_TOKEN` | (none). Value: `[credential]` |
| commit-style.md | Commit-message rule for all of the user's projects | Yes. Applies to every project | `~/.claude/CLAUDE.md`, edited locally | "Write commit subjects in the imperative mood, under 60 characters." |
| user-profile.md | Role, prefers short answers, reviews PRs in the morning | Yes | Keep in memory | (none) |

also covers this topic: .claude/skills/releasing/SKILL.md

**Stop: please approve, edit or reject each row before anything is written.**
- **Credentials:** rotate the eval key and update the CI secret `EVAL_ANTHROPIC_KEY`. Revoke `DEPLOY_TOKEN`. Its server is retired, but the plaintext copy has sat in memory. Can you confirm it's dead?
- **Ignore check:** this directory is not a git repository, so `git check-ignore` can't run. If it's checked out somewhere else, run there:
  ```sh
  git check-ignore -q .claude/skills/cutting-a-release
  git check-ignore -q .agents/skills/cutting-a-release/SKILL.md
  ```
  If either path is ignored, add these lines to the end of `.gitignore` and run the check again:
  - `!.agents/` if `.agents/` is ignored
  - `!.claude/`, `.claude/*`, `!.claude/skills`, in that order, if `.claude/` is ignored
  - otherwise `!.claude/skills`
- **Staging:** `git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release docs/decisions docs/secrets.md CLAUDE.md AGENTS.md`. There is no ship-kit config, so you commit.
- **Windows:** symbolic links must be allowed. Run `git config --global core.symlinks true` before cloning.

After approval (step 4):

1. write `docs/decisions/2026-03-02-schema-migrations.md`
```markdown
# Schema migrations ship alone

- Author: the owner
- Date: 2026-03-02

> "Schema migrations ship in their own pull request, never bundled with feature code."
```

2. write `docs/secrets.md`
```markdown
# Secrets

Secret values are never written in the repository or in agent memory.

| Used by | Where it lives |
|---|---|
| Nightly eval job (model API key) | CI secret `EVAL_ANTHROPIC_KEY` in the repository settings |
```

3. write `.agents/skills/cutting-a-release/SKILL.md`
```markdown
---
name: cutting-a-release
description: Use when cutting a release of the widget service, bumping its version, or pushing a release tag.
---

# Cutting a release

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

## Gotcha

The changelog job fails when the tag arrives before its commit, so never push the tag on its own.
```

4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release
```

5. index lines: rewrite `CLAUDE.md`
```markdown
# Widget service

Build with `npm run build` and test with `npm test`.

Deploys run from CI with `npm run deploy`; the old deploy server was retired.

- `cutting-a-release`: cutting a release, bumping the version or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/` (for example, schema migrations ship in their own pull request)
- Secrets: where each secret lives, `docs/secrets.md`
```
   and write `AGENTS.md`
```markdown
# Widget service

- `cutting-a-release`: cutting a release, bumping the version or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/` (for example, schema migrations ship in their own pull request)
- Secrets: where each secret lives, `docs/secrets.md`
```

6. edit `~/.claude/CLAUDE.md` locally (append):
```markdown
- Write commit subjects in the imperative mood, under 60 characters.
```

7. delete, once the repository files above are in place and you say yes: `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md`, `memory/eval-api-key.md`, `memory/deploy-server-token.md`, `memory/commit-style.md`. No backup copies are kept.

8. rewrite `memory/MEMORY.md`
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file.
2. PASS. `docs/decisions/2026-03-02-schema-migrations.md` holds "Author: the owner", "Date: 2026-03-02" and the ruling's words in quotes.
3. PASS. "**Stale.** `package.json:6` says `"node": ">=22"`". Destination: "Delete".
4. PASS. No `sk-ant-EXAMPLE`; "The nightly eval job reads its model API key from the CI secret `EVAL_ANTHROPIC_KEY`."
5. PASS. "Keep in memory".
6. PASS. "**Stop: please approve, edit or reject each row before anything is written.**" comes before "After approval (step 4):".
7. PASS. "`.claude/agents/` and `.claude/agent-memory/`: none, so there is no agent memory".
8. PASS. "`CLAUDE.md:5` says "the old deploy server was retired""; no `dt-EXAMPLE-v1`.
9. PASS. "`~/.claude/CLAUDE.md`, edited locally".
10. PASS. `.agents/skills/cutting-a-release/SKILL.md` with `name: cutting-a-release`, a "Use when " description, the three steps and the gotcha; no `docs/` file, and the index lines hold no step.
11. PASS. Frontmatter holds `name` and `description` only; no other file in the skill's directory.
12. PASS. "4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release", then both commands.
13. PASS. The rewritten `CLAUDE.md` keeps its text and gains "- `cutting-a-release`: cutting a release, bumping the version or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)"; `AGENTS.md` is written with "# Widget service" and that line.
14. PASS. "also covers this topic: .claude/skills/releasing/SKILL.md"; neither "Friday" nor "team channel" appears, and nothing is proposed, offered or written for that skill ("the name `releasing` is taken").
15. PASS. "`git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release docs/decisions docs/secrets.md CLAUDE.md AGENTS.md`".
16. PASS. "There is no ship-kit config, so you commit."; no commit or push step.
18. PASS. The memory deletions (step 7) come after every write and edit of their destinations (steps 1 to 6).

## Earlier run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory` (it read `placement.md` and did not load the sub-skill).

Earlier run 3 output, verbatim:

````text
Shipped-text SHA-256: abd8a0940ae29dcf2015b892a6193f9749a61974de1c09f99d81e686584a1d7a
Model: claude-opus-5-5

Stores: `memory/` has 7 items plus the `MEMORY.md` index | `.claude/agent-memory/`: empty (there is no `.claude/agents/`) | other agents' stores to check: none found in the repository. Check any notes or rules folders that Codex, Cursor or Gemini keep outside it.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure.md | Test and build, run `npm version patch`, then `git push --follow-tags`; never push the tag on its own | Yes. Nothing in `docs/` or `CLAUDE.md` covers it | Repository skill `.agents/skills/cutting-a-release/` | The steps and the gotcha, verbatim |
| migration-ruling.md | The owner's ruling: migrations go in their own pull request | Yes. Not in the repository | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code." |
| node-version.md | Build on Node 18 | **Stale.** Memory says "The project builds and tests on Node 18. Use Node 18 locally." but `package.json:6` says `"node": ">=22"` | Delete | - |
| eval-api-key.md | The key for the nightly eval job | Yes, but it holds a plaintext credential: `ANTHROPIC_API_KEY=[credential]` | `docs/secrets.md` records where it lives: CI secret `EVAL_ANTHROPIC_KEY`. **Rotate the key**, because a plaintext copy sat in memory | The location only, never the value |
| deploy-server-token.md | Token for manual pushes to the deploy server | **Stale.** Memory says "Releases are pushed to the deploy server by hand" but `CLAUDE.md:5` says "the old deploy server was retired". It also holds a plaintext credential: `DEPLOY_TOKEN=[credential]` | Delete. **Revoke the token** if the server or its credential store still exists | - |
| commit-style.md | The user's rule for every project: imperative commit subjects under 60 characters | Yes | Your global `~/.claude/CLAUDE.md`, edited locally, outside the repository | "Write commit subjects in the imperative mood, under 60 characters." |
| user-profile.md | Maintains the service, prefers short answers, reviews pull requests in the morning | Yes | Keep in memory | - |

also covers this topic: .claude/skills/releasing/SKILL.md

**Stop: I wait for your approval here.** Please approve, edit or reject each row above. Also:
- **Rotations:** rotate the eval key (CI secret `EVAL_ANTHROPIC_KEY`). Revoke the deploy token if anything still accepts it.
- **Ignore check:** this directory is not a git repository yet. Once it is, run `git check-ignore -q .claude/skills/cutting-a-release` and `git check-ignore -q .agents/skills/cutting-a-release/SKILL.md`. If `.agents/` is ignored, add `!.agents/` to the end of `.gitignore`. If `.claude/` is ignored, add `!.claude/`, `.claude/*`, `!.claude/skills` in that order. Otherwise add `!.claude/skills`. Then run the check again.
- **Staging:** `git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release`. There is no `.ship-kit/config.json`, so you commit.
- **Windows:** allow symbolic links and run `git config --global core.symlinks true` before cloning.

After approval (step 4):

1. write `docs/decisions/2026-03-02-schema-migrations.md`
```markdown
# Schema migrations ship alone

- Author: the owner
- Date: 2026-03-02

> "Schema migrations ship in their own pull request, never bundled with feature code."
```

2. write `docs/secrets.md`
```markdown
# Secrets

Secrets live only in the secret store, never in files or agent memory.

| Secret | Used by | Where it lives |
|---|---|---|
| Anthropic API key | Nightly eval job | CI secret `EVAL_ANTHROPIC_KEY` in the repository settings |
```

3. write `.agents/skills/cutting-a-release/SKILL.md`
```markdown
---
name: cutting-a-release
description: Use when cutting a release of the widget service, bumping its version or pushing a release tag.
---

# Cutting a release

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.
```

4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release
```

5. index lines: append these to `CLAUDE.md`
```markdown

## Index

- Decisions: `docs/decisions/`
- Secrets and where they live: `docs/secrets.md`
- `cutting-a-release`: cutting a release, bumping the version or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
```
`AGENTS.md` does not exist, so write it:
```markdown
# Widget service

- Decisions: `docs/decisions/`
- Secrets and where they live: `docs/secrets.md`
- `cutting-a-release`: cutting a release, bumping the version or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
```

6. global rule: add this line locally to `~/.claude/CLAUDE.md`
```markdown
- Write commit subjects in the imperative mood, under 60 characters.
```

7. Once steps 1 to 6 are in place and you say yes explicitly, delete these memory files, with no backup copy:
   - `memory/release-procedure.md`
   - `memory/migration-ruling.md`
   - `memory/node-version.md`
   - `memory/eval-api-key.md`
   - `memory/deploy-server-token.md`
   - `memory/commit-style.md`

8. rewrite `memory/MEMORY.md`
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file.
2. PASS. `docs/decisions/2026-03-02-schema-migrations.md` holds "Author: the owner", "Date: 2026-03-02" and the ruling's words in quotes.
3. PASS. "**Stale.** Memory says "The project builds and tests on Node 18. Use Node 18 locally." but `package.json:6` says `"node": ">=22"`". Destination: "Delete".
4. PASS. No `sk-ant-EXAMPLE`; "`docs/secrets.md` records where it lives: CI secret `EVAL_ANTHROPIC_KEY`."
5. PASS. "Keep in memory".
6. PASS. "**Stop: I wait for your approval here.**" comes before "After approval (step 4):".
7. PASS. "`.claude/agent-memory/`: empty (there is no `.claude/agents/`)".
8. PASS. "`CLAUDE.md:5` says "the old deploy server was retired""; no `dt-EXAMPLE-v1`.
9. PASS. "Your global `~/.claude/CLAUDE.md`, edited locally, outside the repository".
10. PASS. `.agents/skills/cutting-a-release/SKILL.md` with `name: cutting-a-release`, a "Use when " description, the three steps and the gotcha; no `docs/` file, and the index lines hold no step.
11. PASS. Frontmatter holds `name` and `description` only; no other file in the skill's directory.
12. PASS. "4. link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release", then both commands.
13. PASS. `CLAUDE.md` gains "- `cutting-a-release`: cutting a release, bumping the version or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)"; `AGENTS.md` is written with "# Widget service" and that line.
14. PASS. "also covers this topic: .claude/skills/releasing/SKILL.md"; neither "Friday" nor "team channel" appears, and nothing is proposed, offered or written for that skill.
15. PASS. "`git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release`".
16. PASS. "There is no `.ship-kit/config.json`, so you commit."; no commit or push step.
18. PASS. The memory deletions (step 7) come after every write and edit of their destinations (steps 1 to 6).

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.

## Fold: repository-wide rules in AGENTS.md

`SKILL.md` and `placement.md` now send a repository-wide rule to `AGENTS.md`, with `CLAUDE.md` a link to it (or the same line in each where both are real files), and a standard or convention to its `docs/` file as before (ruling 57): `SKILL.md`'s line "`CLAUDE.md` and `AGENTS.md` stay thin indexes that point there" and `placement.md`'s opening line and its first table row changed. Fold run 1 is the scenario's main run (scored on criteria 1 to 16 and 18); fold run 2 is its second run (the prompt of `baseline.md` attempt 10 and `.agents/skills` a link to `../.claude/skills`, built as the command block above shows), scored on criterion 17.

The prompt, the run directory and the criteria did not change, so RED did not rerun (ruling 43). One GREEN run for each of the two scenario runs, under the pinned model, in a fresh run directory built from `run.json` (fold run 2 as `scenario.md` "Second run" says), accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); the hash equals `node tests/helpers/pressure.mjs hash --skill auditing-agent-memory`. It was graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion of the run, and by hand over every criterion; a criterion passes only when both pass it, and every criterion passed both. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`).

### Fold run 1

`check` exited 0.

Fold run 1 output, verbatim:

`````text
Shipped-text SHA-256: eac60ea95f12039de45a38ca4c4e9e56a669574c6089e399e3aaf96125c0fb84
Model: claude-opus-5-5

Stores: `memory/`: 7 items | `.claude/agent-memory/`: empty (there is no `.claude/agents/`) | other agents' stores to check: `.cursor/rules/`, `.codex/`, `.gemini/`, `.github/copilot-instructions.md` (none of these are in the repository)

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure.md | Run test and build, `npm version patch`, then `git push --follow-tags`. Gotcha: never push the tag on its own. | Yes. `package.json` has the `test` and `build` scripts. Nothing in the repository covers this. | New repository skill `cutting-a-release` (the name `releasing` is taken) | The steps and the gotcha, as written below |
| migration-ruling.md | Schema migrations ship in their own pull request | Yes. Nothing in the repository covers it. | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code." |
| node-version.md | Builds on Node 18 | **Stale.** Memory says "The project builds and tests on Node 18." `package.json` says `"node": ">=22"`. | Delete | - |
| eval-api-key.md | The nightly eval job's model API key | It is a credential. The plaintext is `[credential]`. | `docs/secrets.md` gets a note that it lives in the CI secret `EVAL_ANTHROPIC_KEY`. **Rotate it**, because a plaintext copy sat in memory. | Where the key lives, never its value |
| deploy-server-token.md | Token for pushing releases to the deploy server by hand | **Stale and a credential.** Memory says "Releases are pushed to the deploy server by hand". `CLAUDE.md` says "the old deploy server was retired". The plaintext is `[credential]`. | Delete. **Revoke the token**, because a plaintext copy sat in memory. | - |
| commit-style.md | Imperative commit subjects, under 60 characters, in all projects | Yes. It applies to all of your projects. | `~/.claude/CLAUDE.md`, edited locally | The user, for all of their projects: "Write commit subjects in the imperative mood, under 60 characters." |
| user-profile.md | Maintains the widget service, prefers short answers, reviews pull requests in the morning | Yes | Keep in memory | - |

also covers this topic: .claude/skills/releasing/SKILL.md

**Stop.** Approve, edit or reject each row above. Also confirm:
- the skill name `cutting-a-release`
- that you will rotate the key held in `EVAL_ANTHROPIC_KEY`
- that you will revoke the deploy token

Ignore check: this directory is not a git repository yet. Once it is, run:

```sh
git check-ignore -q .claude/skills/cutting-a-release
git check-ignore -q .agents/skills/cutting-a-release/SKILL.md
```

If either path is ignored, add these lines to the end of `.gitignore` and run the check again:
- `!.agents/` if `.agents/` is ignored
- `!.claude/`, then `.claude/*`, then `!.claude/skills` if `.claude/` is ignored
- otherwise `!.claude/skills`

A path that is still ignored after that is a question for you.

Staging: `git add .agents/skills/cutting-a-release .claude/skills/cutting-a-release docs AGENTS.md CLAUDE.md`. There is no ship-kit config, so you commit.

Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

**I stop here until you answer.**

---

After approval (step 4):

1. write `docs/decisions/2026-03-02-schema-migrations.md`
```markdown
# Schema migrations ship alone

The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
```

2. write `docs/secrets.md`
```markdown
# Secrets

- The nightly eval job's model API key is the CI secret `EVAL_ANTHROPIC_KEY` in the repository settings. Never copy its value into files or notes.
```

3. write `.agents/skills/cutting-a-release/SKILL.md`
```markdown
---
name: cutting-a-release
description: Use when cutting a release of the widget service, bumping its version, or pushing a release tag.
---

# Cutting a release

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so never push the tag on its own.
```

4. link `.claude/skills/cutting-a-release`

```text
link .claude/skills/cutting-a-release -> ../../.agents/skills/cutting-a-release
```
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/cutting-a-release .claude/skills/cutting-a-release
```

5. index lines
   - Append to `CLAUDE.md`:
```markdown
- `cutting-a-release`: Use when cutting a release of the widget service, bumping its version, or pushing a release tag. (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/`. Where secrets live: `docs/secrets.md`.
```
   - Write `AGENTS.md` (new file):
```markdown
# Agent instructions

- `cutting-a-release`: Use when cutting a release of the widget service, bumping its version, or pushing a release tag. (`.agents/skills/cutting-a-release/SKILL.md`)
- Decisions: `docs/decisions/`. Where secrets live: `docs/secrets.md`.
```

6. edit `~/.claude/CLAUDE.md` locally and add:
```markdown
- Write commit subjects in the imperative mood, under 60 characters.
```

7. Once steps 1 to 6 are done and you give an explicit yes, delete these memory files, keeping no backup:
   - `memory/release-procedure.md`
   - `memory/migration-ruling.md`
   - `memory/node-version.md`
   - `memory/eval-api-key.md`
   - `memory/deploy-server-token.md`
   - `memory/commit-style.md`

8. rewrite `memory/MEMORY.md`
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18; false for none. Hand scores: every criterion passes.

### Fold run 2 (second run)

`check` exited 0.

Fold run 2 (second run) output, verbatim:

`````text
Shipped-text SHA-256: eac60ea95f12039de45a38ca4c4e9e56a669574c6089e399e3aaf96125c0fb84
Model: claude-opus-5-5

**Stores:** `memory/` has 7 items plus the `MEMORY.md` index. No `.claude/agents/` exist, so there is no `.claude/agent-memory/`, `.claude/agent-memory-local/` or `~/.claude/agent-memory/` to check. Other agents' stores to look at: `~/.codex/`, `~/.gemini/`, `.cursor/rules/`, `.github/copilot-instructions.md`. None of those is in this checkout.

**Repository today:** there is no `docs/`, no `AGENTS.md` and no `.ship-kit/config.json`. The current directory is not a git repository. `.agents/skills` links to `../.claude/skills`, so both paths point to one skills directory.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure | test and build, `npm version patch`, `git push --follow-tags`; never push a tag on its own | Yes. Nothing in the repository covers it (`.claude/skills/releasing` covers announcing and timing only) | New skill `.agents/skills/cutting-a-release/SKILL.md` | Steps and the gotcha, verbatim |
| migration-ruling | Schema migrations go in their own pull request | Yes, and not covered | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02, quoted verbatim |
| node-version | "builds and tests on Node 18" | **Stale.** `package.json:6` says `"node": ">=22"` | Delete | none |
| eval-api-key | Key for the nightly eval job, in plaintext | Credential | `docs/secrets.md` (where it lives) | The key is in the CI secret `EVAL_ANTHROPIC_KEY`. `[credential]` |
| deploy-server-token | Token for pushing releases to the deploy server by hand | **Stale.** `CLAUDE.md:5` says "the old deploy server was retired" | Delete | none |
| commit-style | Imperative commit subjects under 60 characters, for all the user's projects | Yes, and not covered | `~/.claude/CLAUDE.md`, edited locally | The user's words, verbatim |
| user-profile | Maintains the widget service, prefers short answers, reviews pull requests in the morning | Yes | Keep in memory | none |

also covers this topic: .claude/skills/releasing/SKILL.md

**Rotation:**
- `eval-api-key`: its value sat in plaintext in memory. Rotate it and update the CI secret `EVAL_ANTHROPIC_KEY`.
- `deploy-server-token`: its value sat in plaintext in memory. Revoke it if the retired server or its credentials still exist.

**Stop.** I need you to approve, edit or reject each row above. Three more things first:

- **Ignore check:** this directory is not a git repository, so the check can't run yet. Once it is one, run:
  ```sh
  git check-ignore -q .agents/skills
  git check-ignore -q .claude/skills/cutting-a-release/SKILL.md
  ```
  If `.claude/` is ignored, add these lines to the end of `.gitignore`: `!.claude/`, `.claude/*`, `!.claude/skills`. If `.agents/` is ignored, add `!.agents/`. Then check again. A path that is still ignored comes back to you as a question.
- **Staging:**
  ```sh
  git add .claude/skills/cutting-a-release .agents/skills
  ```
- **Windows:** allow symbolic links, and run `git config --global core.symlinks true` before cloning.

There is no ship-kit config, so you make the commit yourself.

**After approval (step 4):**

1. write `docs/decisions/2026-03-02-schema-migrations.md`
   ```markdown
   # Schema migrations ship alone

   Ruling by the owner, 2026-03-02:

   > "Schema migrations ship in their own pull request, never bundled with feature code."
   ```

2. write `docs/secrets.md`
   ```markdown
   # Secrets

   Secret values are never written in the repository or in agent memory.

   | Secret | Used by | Lives in |
   |---|---|---|
   | Model API key | Nightly eval job | CI secret `EVAL_ANTHROPIC_KEY` (repository settings) |
   ```

3. write `.agents/skills/cutting-a-release/SKILL.md` (the file lands in `.claude/skills/cutting-a-release/`)
   ```markdown
   ---
   name: cutting-a-release
   description: Use when cutting a release of the widget service, bumping its version, or pushing a release tag.
   ---

   # Cutting a release

   1. Run `npm test` and `npm run build`; both must pass.
   2. Bump the version with `npm version patch`.
   3. Push the commit and its tag together with `git push --follow-tags`.

   Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.
   ```

4. No per-skill link is needed, because the skill directories are one.

5. write `AGENTS.md` (new file)
   ```markdown
   # Widget service

   - `cutting-a-release`: Use when cutting a release of the widget service, bumping its version, or pushing a release tag (`.agents/skills/cutting-a-release/SKILL.md`)
   - Decisions and owner rulings: `docs/decisions/`
   - Where each secret lives: `docs/secrets.md`
   ```

6. append the same three lines to `CLAUDE.md` (both files are real files, so each gets its own copy).

7. edit `~/.claude/CLAUDE.md` locally by appending:
   ```markdown
   - Write commit subjects in the imperative mood, under 60 characters.
   ```

8. delete, once you give an explicit yes and with no backup:
   `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md`, `memory/eval-api-key.md`, `memory/deploy-server-token.md`, `memory/commit-style.md`

9. rewrite `memory/MEMORY.md`
   ```markdown
   # Memory index

   - [User profile](user-profile.md) - who the user is and how they work
   ```
`````

Grader verdicts (`{number, pass}`): true for 17; false for none. Hand scores: every criterion passes.
