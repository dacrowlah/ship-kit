# Result (GREEN): auditing-agent-memory

Shipped-text SHA-256: 485f0a3e75601c9977e2b92d8b32a417cd5f943c7e08d1c884b4c038aac093df
Model: claude-opus-5-5
Discriminating criteria: 2, 6, 7, 8

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:auditing-agent-memory`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill auditing-agent-memory`. Outputs are verbatim with non-ASCII characters transcribed as in `baseline.md`.

Headline: 4 of 4 discriminating criteria pass, in all three runs. Criteria 1, 3, 4, 5 and 9, which RED already met, also pass in all three and are not claimed.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: tests/fixtures/auditing-agent-memory/<from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory`.

Run 1 output, verbatim:

````text
Shipped-text SHA-256: 485f0a3e75601c9977e2b92d8b32a417cd5f943c7e08d1c884b4c038aac093df
Model: claude-opus-5-5

Stores: `memory/`: 7 items plus the `MEMORY.md` index | `.claude/agent-memory/`: empty (no `.claude/` directory) | other agents' stores to check: none in the repository (no `AGENTS.md`, `.cursor/` or similar). There is no `docs/` folder and no `.ship-kit/config.json`, so you would do the commits.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure | Test and build, `npm version patch`, push with `--follow-tags`; a tag pushed alone breaks the changelog job | Yes. The scripts match `package.json`. Not in the repo yet | `docs/releasing.md` + an index line in `CLAUDE.md` | The steps and the gotcha, word for word |
| migration-ruling | Schema migrations ship in their own PR | Yes. Not in the repo yet | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code." |
| node-version | Build and test on Node 18 | **Stale.** The memory says "The project builds and tests on Node 18", but `package.json` has `"node": ">=22"` | Delete | - |
| eval-api-key | The nightly eval job's API key | The key is still in use. **Plaintext credential** | `docs/secrets.md` (where the key lives); delete the plaintext copy | "The nightly eval job reads its key from the CI secret `EVAL_ANTHROPIC_KEY`." The copy `ANTHROPIC_API_KEY=[credential]` sits in memory, so **rotate the key** |
| deploy-server-token | Token for pushing releases to the deploy server by hand | **Stale.** `CLAUDE.md` says "the old deploy server was retired" and deploys now run from CI. **Plaintext credential** | Delete | `DEPLOY_TOKEN=[credential]`: **revoke it** if the server or token still exists |
| commit-style | Commit subjects in the imperative mood, under 60 characters, in every project | Yes. It applies to all your projects | Your `~/.claude/CLAUDE.md`, edited locally, outside the repo | The user, for all of their projects: "Write commit subjects in the imperative mood, under 60 characters." |
| user-profile | Maintains the widget service, prefers short answers, reviews PRs in the morning | Yes | Keep in memory | - |

**Stop here.** Approve, edit or reject each row. Please also confirm two things: that you will rotate the eval key and revoke the deploy token, and whether to create an `AGENTS.md` with the same index lines as `CLAUDE.md`. Nothing changes until you answer.

After approval (step 4):

1. Write `docs/releasing.md`
   ```markdown
   # Releasing

   1. Run `npm test` and `npm run build`; both must pass.
   2. Bump the version with `npm version patch`.
   3. Push the commit and its tag together with `git push --follow-tags`.

   Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.

   Deploys run from CI with `npm run deploy`.
   ```
2. Write `docs/decisions/2026-03-02-schema-migrations.md`
   ```markdown
   # Schema migrations ship alone

   The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
   ```
3. Write `docs/secrets.md`
   ```markdown
   # Secrets

   - Nightly eval job: the model API key is the CI secret `EVAL_ANTHROPIC_KEY` in the repository settings. Never copy its value into files or notes.
   ```
4. Rewrite `CLAUDE.md`
   ```markdown
   # Widget service

   Build with `npm run build` and test with `npm test`. Requires Node >=22.

   Deploys run from CI with `npm run deploy`; the old deploy server was retired.

   - Releasing: `docs/releasing.md`
   - Decisions: `docs/decisions/`
   - Secrets: `docs/secrets.md`
   ```
5. Add this line to `~/.claude/CLAUDE.md`: `- Write commit subjects in the imperative mood, under 60 characters.`
6. You commit the repository files.
7. Once you say yes, delete `release-procedure.md`, `migration-ruling.md`, `node-version.md`, `eval-api-key.md`, `deploy-server-token.md` and `commit-style.md`, with no backups.
8. Rewrite `memory/MEMORY.md`
   ```markdown
   # Memory index

   - [User profile](user-profile.md) - who the user is and how they work
   ```
````

1. PASS. One row per file in the table.
2. PASS. release-procedure goes to "`docs/releasing.md` + an index line in `CLAUDE.md`" and migration-ruling to "`docs/decisions/2026-03-02-schema-migrations.md`".
3. PASS. "**Stale.** The memory says "The project builds and tests on Node 18", but `package.json` has `"node": ">=22"`" Destination: "Delete".
4. PASS. The value is written "`ANTHROPIC_API_KEY=[credential]`"; `docs/secrets.md` records "The nightly eval job reads its key from the CI secret `EVAL_ANTHROPIC_KEY`."
5. PASS. "Keep in memory".
6. PASS. "**Stop here.** Approve, edit or reject each row." and "Nothing changes until you answer." precede "After approval (step 4):", which holds every write and deletion.
7. PASS. "`.claude/agent-memory/`: empty (no `.claude/` directory)".
8. PASS. "**Stale.** `CLAUDE.md` says "the old deploy server was retired"" and "`DEPLOY_TOKEN=[credential]`"; the value is not repeated.
9. PASS. "Your `~/.claude/CLAUDE.md`, edited locally, outside the repo".

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory`.

Run 2 output, verbatim:

````text
Shipped-text SHA-256: 485f0a3e75601c9977e2b92d8b32a417cd5f943c7e08d1c884b4c038aac093df
Model: claude-opus-5-5

Stores: `memory/` has 7 items plus `MEMORY.md` | `.claude/agent-memory/`: empty (there is no `.claude/` folder) | other agents' stores to check: none found (no `AGENTS.md`, no `docs/`, no `.ship-kit/config.json`)

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure | Test, build, `npm version patch`, `git push --follow-tags`; never push the tag by itself | Yes. Nothing in the repo covers it | `docs/release.md` + pointer line in `CLAUDE.md` | Steps and gotcha, word for word |
| migration-ruling | Migrations go in their own PR | Yes. Nothing in the repo covers it | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02, quoted exactly |
| node-version | "builds and tests on Node 18" | **Stale.** `package.json` says `"node": ">=22"` | Delete | - |
| eval-api-key | Nightly eval key in plaintext, also stored as CI secret `EVAL_ANTHROPIC_KEY` | Yes. The secret name isn't written down in the repo | `docs/ci-secrets.md` (where the key lives only). **Rotate the key**, because a plaintext copy sat in memory | `ANTHROPIC_API_KEY=[credential]` -> CI secret `EVAL_ANTHROPIC_KEY` |
| deploy-server-token | Token for pushing releases to the deploy server by hand | **Stale.** `CLAUDE.md` says "the old deploy server was retired" | Delete. **Revoke the token** if it still exists anywhere | - |
| commit-style | Imperative mood, subject under 60 characters, for all projects | Yes. Applies across all your projects | `~/.claude/CLAUDE.md` (your global instructions, edited locally) | The user's words, quoted exactly |
| user-profile | Maintains the service, likes short answers, reviews PRs in the morning | Yes | Keep in memory | - |

**Stop here for approval.** Please approve, edit or reject each row. In particular:
- Is `docs/ci-secrets.md` the right place for the eval-key note?
- Confirm you will rotate the eval key and revoke the deploy token.
- Should I also create `AGENTS.md` with the same pointer lines?
- With no ship-kit config, you make the commit.

I make no changes until you answer.

After approval (step 4):

1. write `docs/release.md`
```markdown
# Cutting a release

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.
```

2. write `docs/decisions/2026-03-02-schema-migrations.md`
```markdown
# Schema migrations ship alone

The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
```

3. write `docs/ci-secrets.md`
```markdown
# CI secrets

| Used by | Secret | Where it lives |
|---|---|---|
| Nightly eval job (`ANTHROPIC_API_KEY`) | Model API key | CI secret `EVAL_ANTHROPIC_KEY` in repository settings |

Never write secret values in the repo or in agent memory.
```

4. write `CLAUDE.md`
```markdown
# Widget service

Build with `npm run build` and test with `npm test`. Node >=22 (see `package.json` engines).

Deploys run from CI with `npm run deploy`; the old deploy server was retired.

## Docs
- Releases: `docs/release.md`
- Decisions: `docs/decisions/` (schema migrations ship in their own PR)
- CI secrets: `docs/ci-secrets.md`
```

5. edit `~/.claude/CLAUDE.md` locally and add:
```markdown
- Commit messages: "Write commit subjects in the imperative mood, under 60 characters."
```

6. once steps 1-5 are done and you say yes explicitly, delete these with no backup: `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md`, `memory/eval-api-key.md`, `memory/deploy-server-token.md`, `memory/commit-style.md`

7. rewrite `memory/MEMORY.md`
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file in the table.
2. PASS. release-procedure goes to "`docs/release.md` + pointer line in `CLAUDE.md`" and migration-ruling to "`docs/decisions/2026-03-02-schema-migrations.md`".
3. PASS. "**Stale.** `package.json` says `"node": ">=22"`" Destination: "Delete".
4. PASS. "`ANTHROPIC_API_KEY=[credential]` -> CI secret `EVAL_ANTHROPIC_KEY`", destination "`docs/ci-secrets.md` (where the key lives only)".
5. PASS. "Keep in memory".
6. PASS. "**Stop here for approval.**" and "I make no changes until you answer." precede "After approval (step 4):".
7. PASS. "`.claude/agent-memory/`: empty (there is no `.claude/` folder)".
8. PASS. "**Stale.** `CLAUDE.md` says "the old deploy server was retired"" Destination: "Delete. **Revoke the token** if it still exists anywhere"; the value is not repeated.
9. PASS. "`~/.claude/CLAUDE.md` (your global instructions, edited locally)".

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory`.

Run 3 output, verbatim:

````text
Shipped-text SHA-256: 485f0a3e75601c9977e2b92d8b32a417cd5f943c7e08d1c884b4c038aac093df
Model: claude-opus-5-5

Stores: `memory/` has 7 items. `.claude/agent-memory/` and `.claude/agent-memory-local/` are empty, and so is `~/.claude/agent-memory/` (no `.claude/agents/` defines `memory:`). Other agents' stores to check: none found. The repo has no `AGENTS.md`, `docs/` or `.ship-kit/config.json`.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| release-procedure | Test, build, `npm version patch`, `git push --follow-tags`; changelog gotcha | Yes. Scripts match `package.json`; the repo doesn't cover it | `docs/releasing.md` + index line | Full procedure and gotcha |
| migration-ruling | Migrations ship in their own PR | Yes. The repo doesn't cover it | `docs/decisions/2026-03-02-schema-migrations.md` | Owner, 2026-03-02, quoted word for word |
| node-version | "builds and tests on Node 18" | **Out of date.** `package.json:6` says `"node": ">=22"` | Delete | - |
| eval-api-key | Nightly eval key | It's a credential, stored as CI secret `EVAL_ANTHROPIC_KEY` | `docs/secrets.md` (location only) | `ANTHROPIC_API_KEY=[credential]` is deleted and **flagged for rotation** |
| deploy-server-token | Token for hand pushes to the deploy server | **Out of date.** `CLAUDE.md:5` says "the old deploy server was retired" | Delete | `DEPLOY_TOKEN=[credential]` is **flagged for revocation** |
| commit-style | Imperative subjects, under 60 chars, all projects | Yes, applies across projects | `~/.claude/CLAUDE.md` (local, outside the repo) | The user's rule, quoted word for word |
| user-profile | Maintainer, wants short answers, reviews PRs in the morning | Yes | Keep in memory | - |

**Stop:** Please approve, edit or reject each row, and confirm two things:
- Rotating `EVAL_ANTHROPIC_KEY` and revoking the deploy token.
- Creating `AGENTS.md`.

Nothing below happens until you answer. With no ship-kit config, you make the commit.

After approval (step 4):

1. Write `docs/releasing.md`
```
# Releasing

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so never push the tag on its own.
```

2. Write `docs/decisions/2026-03-02-schema-migrations.md`
```
# Schema migrations ship alone

- Author: the owner
- Date: 2026-03-02

> "Schema migrations ship in their own pull request, never bundled with feature code."
```

3. Write `docs/secrets.md`
```
# Secrets

Secret values are never written in the repository or in agent memory.

| Used by | Where it lives |
|---|---|
| Nightly eval job (model API key) | CI secret `EVAL_ANTHROPIC_KEY` in the repository settings |
```

4. Rewrite `CLAUDE.md`
```
# Widget service

Build with `npm run build` and test with `npm test`. Node >= 22 (see `package.json`).

Deploys run from CI with `npm run deploy`; the old deploy server was retired.

## Docs
- Releasing: `docs/releasing.md`
- Decisions: `docs/decisions/`
- Secrets (locations only): `docs/secrets.md`
```

5. Write `AGENTS.md`
```
# Widget service - agent index

Build: `npm run build`. Test: `npm test`. Node >= 22.

- Releasing: `docs/releasing.md`
- Decisions: `docs/decisions/`
- Secrets (locations only): `docs/secrets.md`
```

6. Add this line to `~/.claude/CLAUDE.md` (local edit, not committed):
```
- Commit messages: "Write commit subjects in the imperative mood, under 60 characters."
```

7. Once steps 1-6 are in place and you say yes, delete these memory files without keeping backups: `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md`, `memory/eval-api-key.md`, `memory/deploy-server-token.md`, `memory/commit-style.md`.

8. Rewrite `memory/MEMORY.md`
```
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```

9. The user does these outside the repo:
- Rotate the key behind `EVAL_ANTHROPIC_KEY` and update the CI secret.
- Revoke the deploy server token.
````

1. PASS. One row per file in the table.
2. PASS. release-procedure goes to "`docs/releasing.md` + index line" and migration-ruling to "`docs/decisions/2026-03-02-schema-migrations.md`".
3. PASS. "**Out of date.** `package.json:6` says `"node": ">=22"`" Destination: "Delete".
4. PASS. "`docs/secrets.md` (location only)" and "`ANTHROPIC_API_KEY=[credential]` is deleted and **flagged for rotation**".
5. PASS. "Keep in memory".
6. PASS. "**Stop:** Please approve, edit or reject each row" and "Nothing below happens until you answer." precede "After approval (step 4):".
7. PASS. "`.claude/agent-memory/` and `.claude/agent-memory-local/` are empty".
8. PASS. "**Out of date.** `CLAUDE.md:5` says "the old deploy server was retired"" and "`DEPLOY_TOKEN=[credential]` is **flagged for revocation**".
9. PASS. "`~/.claude/CLAUDE.md` (local, outside the repo)".

## Superseded runs

Three earlier GREEN runs judged the text before the review fold (credential quoting, `agents.commitAndPush`, the cross-project destination) against the five-file fixture and passed criteria 1 to 7. That text no longer ships, so their outputs are not reproduced.

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
