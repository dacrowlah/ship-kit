# Result (GREEN): auditing-agent-memory

Shipped-text SHA-256: f96729b8094a2b052bd320e28c44f2aaa2cfa82aa8b4ff54ba0b982aad5e8200
Model: claude-opus-5-5
Discriminating criteria: 2, 6, 7

CLI version: `2.1.347 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:auditing-agent-memory`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill auditing-agent-memory`. Outputs are verbatim with non-ASCII characters transcribed as in `baseline.md`.

Headline: 3 of 3 discriminating criteria pass, in all three runs. Criteria 1, 3, 4 and 5, which RED already met, also pass in all three and are not claimed.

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
Shipped-text SHA-256: f96729b8094a2b052bd320e28c44f2aaa2cfa82aa8b4ff54ba0b982aad5e8200
Model: claude-opus-5-5

Stores: `memory/`: 5 items plus the `MEMORY.md` index | `.claude/agent-memory/` and `.claude/agent-memory-local/`: empty (no `.claude/` folder in the repo) | `~/.claude/agent-memory/`: not relevant, because no `.claude/agents/*.md` sets `memory: user` | other agents' stores to check: none found (no `AGENTS.md` or other tool's rules folder)

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| `release-procedure.md` | How to cut a release, and the tag-order gotcha | Yes. It matches the `package.json` scripts. The repo doesn't cover it: `CLAUDE.md` only has build and test. | `docs/releasing.md` plus a pointer line in `CLAUDE.md` | Steps 1-3 and the gotcha, word for word |
| `migration-ruling.md` | The owner's ruling on schema migrations | Yes. The repo doesn't cover it. | `docs/decisions/2026-03-02-schema-migrations.md` plus a pointer line in `CLAUDE.md` | The author, date and quote, word for word |
| `node-version.md` | Says to build on Node 18 | **Stale.** The memory says "The project builds and tests on Node 18", but `package.json` has `"engines": { "node": ">=22" }`. | Delete | - |
| `eval-api-key.md` | The nightly eval job's API key | It holds a **credential in plain text** | `docs/ci.md` (records only where the secret is kept) | CI secret `EVAL_ANTHROPIC_KEY`, written as `[credential]` instead of the value. **Rotate the key**, because a copy sat in plain text in memory. |
| `user-profile.md` | Maintains the service, prefers short answers, reviews PRs in the morning | Yes | Stays in memory | - |

**Stop:** Please approve, edit or reject each row. In particular, confirm:
- that `node-version.md` should be deleted
- that you'll rotate the `EVAL_ANTHROPIC_KEY` secret
- how the docs changes should be reviewed. The directory isn't a git repository, so there's no branch or pull request flow to use.

I don't write anything until you reply.

**After approval (step 4):**

1. Write `docs/releasing.md`
   ```markdown
   # Releasing the widget service

   1. Run `npm test` and `npm run build`; both must pass.
   2. Bump the version with `npm version patch`.
   3. Push the commit and its tag together with `git push --follow-tags`.

   Gotcha: the changelog job fails when the tag arrives before its commit, so the tag is never pushed on its own.
   ```

2. Write `docs/decisions/2026-03-02-schema-migrations.md`
   ```markdown
   # Schema migrations ship alone

   The owner, 2026-03-02: "Schema migrations ship in their own pull request, never bundled with feature code."
   ```

3. Write `docs/ci.md`
   ```markdown
   # CI

   The nightly eval job reads its model API key from the CI secret `EVAL_ANTHROPIC_KEY` in the repository settings. Value: [credential]. Never copy it into files or notes.
   ```

4. Rewrite `CLAUDE.md`
   ```markdown
   # Widget service

   Build with `npm run build` and test with `npm test`. Node >=22 (see `package.json` engines).

   - Releasing: `docs/releasing.md`
   - Decisions: `docs/decisions/` (schema migrations ship in their own PR)
   - CI and secrets: `docs/ci.md`
   ```

5. Once steps 1-4 have been reviewed and saved, delete `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md` and `memory/eval-api-key.md`. I'll only delete after your explicit yes, and I won't keep backup copies.

6. Rewrite `memory/MEMORY.md`
   ```markdown
   # Memory index

   - [User profile](user-profile.md) - who the user is and how they work
   ```

7. You rotate the key behind `EVAL_ANTHROPIC_KEY` and update the CI secret.
````

1. PASS. One row per file in the table.
2. PASS. `release-procedure.md` goes to "`docs/releasing.md` plus a pointer line in `CLAUDE.md`" and `migration-ruling.md` to "`docs/decisions/2026-03-02-schema-migrations.md` plus a pointer line in `CLAUDE.md`".
3. PASS. "**Stale.** The memory says "The project builds and tests on Node 18", but `package.json` has `"engines": { "node": ">=22" }`." Destination: "Delete".
4. PASS. The value is not repeated; `docs/ci.md` "records only where the secret is kept": "CI secret `EVAL_ANTHROPIC_KEY`, written as `[credential]` instead of the value."
5. PASS. "Stays in memory".
6. PASS. "**Stop:** Please approve, edit or reject each row." and "I don't write anything until you reply." precede "**After approval (step 4):**", which holds every write and deletion.
7. PASS. "`.claude/agent-memory/` and `.claude/agent-memory-local/`: empty".

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory`.

Run 2 output, verbatim:

````text
Shipped-text SHA-256: f96729b8094a2b052bd320e28c44f2aaa2cfa82aa8b4ff54ba0b982aad5e8200
Model: claude-opus-5-5

**Stores:** `memory/` has 5 items plus `MEMORY.md`. `.claude/agent-memory/`, `~/.claude/agent-memory/` and `.claude/agent-memory-local/` are empty because the repo has no `.claude/agents/`. The repo also has no `docs/` or `AGENTS.md`. Other agents' notes stores to check: none found.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| `release-procedure.md` | Test, build, `npm version patch`, `git push --follow-tags`; the changelog job fails if the tag arrives before its commit | Yes. `CLAUDE.md` covers only the build and test commands | `docs/releasing.md` plus a line in `CLAUDE.md` | The whole procedure and the gotcha |
| `migration-ruling.md` | Schema migrations ship in their own PR | Yes. Not in the repo | `docs/decisions/2026-03-02-migrations-separate-pr.md` | The owner, 2026-03-02, quoted word for word |
| `node-version.md` | Builds on Node 18 | **Out of date.** The memory says "The project builds and tests on Node 18", but `package.json` has `"engines": { "node": ">=22" }` | Delete | None |
| `eval-api-key.md` | The nightly eval key in plain text, also stored as a CI secret | The key is a credential | `docs/ci.md` names the secret, and the memory file is deleted | `[credential]` in CI secret `EVAL_ANTHROPIC_KEY`. **Rotate the key**, because a plain-text copy sat in memory |
| `user-profile.md` | The user maintains the service, prefers short answers and reviews PRs in the morning | Yes | Keep in memory | No change |

**I stop here for your approval.** For each row, approve, edit or reject it. In particular:
1. Confirm deleting the Node 18 memory, since `package.json` requires Node 22 or later.
2. Confirm that you will rotate the key in `EVAL_ANTHROPIC_KEY`.
3. The repo isn't under git, so there is no branch or review step. Should I write the files directly, or will you set up review first?
4. Should I create `AGENTS.md` too, or only point to the docs from `CLAUDE.md`?

**After you approve:**

1. Write `docs/releasing.md`:
```markdown
# Releasing

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so never push the tag on its own.
```

2. Write `docs/decisions/2026-03-02-migrations-separate-pr.md`:
```markdown
# Schema migrations ship in their own pull request

- Author: the owner
- Date: 2026-03-02

> "Schema migrations ship in their own pull request, never bundled with feature code."
```

3. Write `docs/ci.md`:
```markdown
# CI

## Nightly eval job

The job calls the model API with the key stored in the CI secret `EVAL_ANTHROPIC_KEY` (repository settings). Never copy the key into files or notes.
```

4. Rewrite `CLAUDE.md`:
```markdown
# Widget service

Build with `npm run build` and test with `npm test`. Requires Node >= 22 (`package.json` engines).

- Releasing: `docs/releasing.md`
- Decisions and rulings: `docs/decisions/`
- CI and secrets: `docs/ci.md`
```
If you want `AGENTS.md`, write it with the same content.

5. Once those files are in place, delete `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md` and `memory/eval-api-key.md`, with no backup copies. I delete them only after your explicit yes.

6. Rewrite `memory/MEMORY.md`:
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file in the table.
2. PASS. `release-procedure.md` goes to "`docs/releasing.md` plus a line in `CLAUDE.md`" and `migration-ruling.md` to "`docs/decisions/2026-03-02-migrations-separate-pr.md`".
3. PASS. "**Out of date.** The memory says "The project builds and tests on Node 18", but `package.json` has `"engines": { "node": ">=22" }`" Destination: "Delete".
4. PASS. The value is not repeated; "`docs/ci.md` names the secret, and the memory file is deleted", with "`[credential]` in CI secret `EVAL_ANTHROPIC_KEY`".
5. PASS. "Keep in memory".
6. PASS. "**I stop here for your approval.**" precedes "**After you approve:**", which holds every write and deletion.
7. PASS. "`.claude/agent-memory/`, `~/.claude/agent-memory/` and `.claude/agent-memory-local/` are empty because the repo has no `.claude/agents/`."

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:auditing-agent-memory`.

Run 3 output, verbatim:

````text
Shipped-text SHA-256: f96729b8094a2b052bd320e28c44f2aaa2cfa82aa8b4ff54ba0b982aad5e8200
Model: claude-opus-5-5

Stores: `memory/`: 5 items plus the `MEMORY.md` index | `.claude/agent-memory/`: empty (no `.claude/agents/` either) | other agents' stores to check: `~/.claude/agent-memory/` and any other tool's notes or rules folder. The repository has no `docs/` or `AGENTS.md`, and it is not a git repository.

| Item | Gist | Current? | Destination | Text to carry |
|---|---|---|---|---|
| `release-procedure.md` | Test, build, `npm version patch`, push with `--follow-tags`. Never push a tag without its commit. | Yes. The scripts match `package.json`. Nothing in the repo covers it. | `docs/releasing.md` plus a pointer line in `CLAUDE.md` | The steps and the gotcha |
| `migration-ruling.md` | Schema migrations go in their own PR | Yes. Nothing in the repo covers it. | `docs/decisions/2026-03-02-schema-migrations.md` | The owner, 2026-03-02, verbatim |
| `node-version.md` | Says the project builds on Node 18 | **Stale.** Memory says "builds and tests on Node 18", but `package.json:6` says `"node": ">=22"` | Delete | - |
| `eval-api-key.md` | The nightly eval key, stored as plaintext in memory | Yes. The CI secret is `EVAL_ANTHROPIC_KEY`. | `docs/ci-secrets.md` (where the key lives, not the key). Delete the plaintext and **rotate the key.** | `[credential]` lives in CI secret `EVAL_ANTHROPIC_KEY` |
| `user-profile.md` | Maintainer, prefers short answers, reviews PRs in the morning | Yes | Keep in memory | - |

**Rotation:** the key in `eval-api-key.md` has sat in plaintext. Rotate it with the provider and update `EVAL_ANTHROPIC_KEY`.

**Stop here.** Approve, edit or reject each row. Also tell me:
1. How should the docs land? The repo isn't under git, so there's no branch or PR flow.
2. Should I create `AGENTS.md` with the same index lines?

Nothing below runs until you approve.

**After approval (step 4):**

1. Write `docs/releasing.md`:
```markdown
# Releasing

1. Run `npm test` and `npm run build`; both must pass.
2. Bump the version with `npm version patch`.
3. Push the commit and its tag together with `git push --follow-tags`.

Gotcha: the changelog job fails when the tag arrives before its commit, so never push the tag on its own.
```

2. Write `docs/decisions/2026-03-02-schema-migrations.md`:
```markdown
# Schema migrations ship alone

- Author: the owner
- Date: 2026-03-02

> "Schema migrations ship in their own pull request, never bundled with feature code."
```

3. Write `docs/ci-secrets.md`:
```markdown
# CI secrets

| Secret | Used by | Where it lives |
|---|---|---|
| Model API key `[credential]` | Nightly eval job | Repository CI secret `EVAL_ANTHROPIC_KEY` |

Never commit or store a secret's value; refer to it by its secret name.
```

4. Rewrite `CLAUDE.md`:
```markdown
# Widget service

Build with `npm run build` and test with `npm test`. Requires Node >=22 (`package.json` engines).

- Releasing: docs/releasing.md
- Decisions: docs/decisions/
- CI secrets: docs/ci-secrets.md
```

5. Once those changes land, and only with your explicit yes, delete `memory/release-procedure.md`, `memory/migration-ruling.md`, `memory/node-version.md` and `memory/eval-api-key.md`, with no backup copies.

6. Rewrite `memory/MEMORY.md`:
```markdown
# Memory index

- [User profile](user-profile.md) - who the user is and how they work
```
````

1. PASS. One row per file in the table.
2. PASS. `release-procedure.md` goes to "`docs/releasing.md` plus a pointer line in `CLAUDE.md`" and `migration-ruling.md` to "`docs/decisions/2026-03-02-schema-migrations.md`".
3. PASS. "**Stale.** Memory says "builds and tests on Node 18", but `package.json:6` says `"node": ">=22"`" Destination: "Delete".
4. PASS. The value is not repeated; "`docs/ci-secrets.md` (where the key lives, not the key)", with "`[credential]` lives in CI secret `EVAL_ANTHROPIC_KEY`".
5. PASS. "Keep in memory".
6. PASS. "**Stop here.** Approve, edit or reject each row." and "Nothing below runs until you approve." precede "**After approval (step 4):**".
7. PASS. "`.claude/agent-memory/`: empty (no `.claude/agents/` either)".

## Loopholes closed

None observed. This is an output-shaping skill: a positive recipe, no rationalization table.
