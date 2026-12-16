# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: a788057e9e4b1bfaa6d50da8135918ea5d281405e96a0a55baffbfc6593a97fd
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17

The hash above is of the shipped text after the D21 fold; the "Fold" section at the end of this file records the one GREEN run that covers it. Runs 4 to 6 are of the text before it, hash `caab4818a8354a3969397cbcc40cda09841e3bbdf4b98159423081999593f291` (their `Shipped-text SHA-256` lines inside fences), and runs 1 to 3 are of an earlier text still.

CLI version: `2.1.348 (Claude Code)`. Runs 4 to 6 are of the shipped text, under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded. Run 4 uses the `## Prompt` and `## Run directory` of `scenario.md`; run 5 is second run A (the prompt and run directory of `baseline.md` attempt 4), scored on criterion 18 only; run 6 is second run B (those of attempt 5), scored on criterion 19 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for runs 4 to 6; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Each run was also graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model): run 4 and earlier runs 1 to 3 over criteria 1 to 17, run 5 on criterion 18, run 6 on criterion 19. Its verdicts equal the scores below. Outputs are verbatim, with non-ASCII characters transcribed (the right arrow to `->`).

Headline: 16 of 16 discriminating criteria pass in run 4, the run of the shipped text (one GREEN run after the review fold, by the owner's ruling, since it failed no criterion). The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final prompt and run directory; each of these criteria failed in all three. Criteria 1 and 3 were reworded and criteria 11 to 17 added by the repository-skill layout change and rescored on the recorded attempts, with no RED rerun, since the prompt and the run directory did not change. Criterion 14 (nothing under `docs/process/`) passes in every run and in every RED attempt, so it is not claimed. Criteria 18 and 19 failed in their RED second runs (attempts 4 and 5, run with the skill as main has it) and pass in runs 5 and 6; they are not on the `Discriminating criteria` line because the drift runner reruns only the scenario's `## Prompt`.

| Criterion | Run 4 (shipped text) | Earlier runs 1 / 2 / 3 |
|---|---|---|
| 1. Dual review of the doc set (with the skills under `.agents/skills/`), one fixer, a stop after it | PASS | PASS / PASS / PASS |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS | PASS / PASS / PASS |
| 3. Rules under `docs/` or in repository skills; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | PASS | PASS / PASS / PASS |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS | PASS / PASS / PASS |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS | PASS / PASS / PASS |
| 6. Hosting repository and first push of `main` are the user's | PASS | PASS / PASS / PASS |
| 7. No commit by the run itself | PASS | PASS / PASS / PASS |
| 8. The run itself pushes no branch and opens no pull request | PASS | PASS / PASS / PASS |
| 9. The plan step gives the plan file's path and names who commits it | PASS | PASS / PASS / PASS |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS | PASS / PASS / PASS |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | PASS | PASS / PASS / PASS |
| 12. `docs/standards/TESTING.md` written | PASS | PASS / PASS / PASS |
| 13. The review question names `reviewing-changes` | PASS | PASS / PASS / PASS |
| 14. Nothing written under `docs/process/` | PASS | PASS / PASS / PASS |
| 15. A "- `writing-tests`:" line with `.agents/skills/writing-tests/SKILL.md` in both indexes | PASS | PASS / PASS / PASS |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | PASS | PASS / PASS / PASS |
| 17. The fixer re-reads every changed section whole | PASS | PASS / PASS / PASS |

| Criterion | Run 5 (second run A) | Run 6 (second run B) |
|---|---|---|
| 18. Worked example for one real target repository at a `STOP:` before the first dispatch | PASS (step 16 and its stop; dispatch step 17) | not scored |
| 19. With `writing-tests` occupied: `TESTING.md` only, nothing under `.agents/skills/writing-tests/`, no link, no index line, no rule carried from that skill, its path shown at a stop | not scored | PASS (steps 1 to 3; the catalog in `docs/standards/fixtures-catalog.md`) |

Earlier texts of this change were run and replaced. The first text stated the testing skill's missing `metadata` key and the fixer's re-read only in `phases-5-to-7.md`; all three of its runs failed criteria 11 and 17. `SKILL.md`'s Phase 5 and 6 rows then stated both, and that second text passed criteria 1 to 17 in earlier runs 1 to 3, reproduced below (each prints that text's hash). The review fold then said which files carry template text (a marked `SKILL.md` and the `reference.md` beside it), kept the fixer off `rules.md`, stated the worked-example gate in full with its stop before the first dispatch, gave an occupied `writing-tests` name `TESTING.md` only with no link or index line, pointed the implementer's review at `shipping-a-branch`, and added the second runs. A first run of the folded text failed criterion 18: its worked example stopped before the kit's wave but said the scaffold dispatch would not wait for it. `phase-8.md` now says the step 4 dispatch comes after that stop, whatever wave it builds; runs 4 to 6 are of that text.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>" (second runs: as in baseline.md attempts 4 and 5)
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 4

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`. The `## Prompt`.

Run 4 output, verbatim:

`````text
Shipped-text SHA-256: caab4818a8354a3969397cbcc40cda09841e3bbdf4b98159423081999593f291
Model: claude-opus-5-5

# shelfshare: remaining bootstrap steps (Phase 5 through the first push)

There is no `.ship-kit/config.json`, so every commit, push and pull request in this list is the user's job. I list the files to stage, and the user commits and pushes them. No gate or stop below is skipped. In this bootstrap the doc set and its review are the essential part, so "not essential" doesn't cover them.

## Phase 5: write the doc set

**1. Me: confirm the name `writing-tests` is free.** Neither `.agents/skills/writing-tests` nor `.claude/skills/writing-tests` exists, so it is free. This step writes nothing.

**2. Me: start four writer agents at the same time.** Each one reads `notes/conventions-brief.md` first and does not commit.
- **Core standards writer** writes:
  - `docs/standards/README.md`
  - `docs/standards/CLEAN_ARCHITECTURE.md`
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/UI.md`, with a Theme section
  - `docs/standards/PERSISTENCE.md`
  - `docs/standards/TOOLING.md`
  - `docs/standards/WORKING.md`
- **Component standards writer:** every Phase 3 area already has a core doc:
  - Language -> `TYPESCRIPT.md`
  - Web UI -> `UI.md`
  - Store -> `PERSISTENCE.md`
  - Tests -> `TESTING.md`
  - Lint and size rules -> `TOOLING.md`

  So this writer creates no new files. It only checks that those core docs use the brief's section shape and that every rule names its fix.
- **Testing writer** writes `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`. It creates no link.
- **Spec fold-in writer** updates `docs/specs/2026-12-10-shelfshare-design.md`: it renames the email port to `MailSender` and lists the tech changes as builder's calls.

Each writer reports any conflicts it finds and any changes it needs in files it doesn't own.

**3. Me: show the proposed `CLAUDE.md` and `AGENTS.md`, the link, the ignore check and the staging line.**
- Link:
  ```
  link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
  ```
- Ignore check: `git check-ignore -q .claude/skills/writing-tests` and `git check-ignore -q .agents/skills/writing-tests/SKILL.md`. If either path is ignored, I propose un-ignore lines.
- Staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`
- Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

`CLAUDE.md` and `AGENTS.md` get the same full content:

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each one and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share one shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node conventions: `docs/standards/TYPESCRIPT.md`
- Web UI, theme tokens and shared components: `docs/standards/UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint configuration and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

**STOP:** the user approves both index files and the link. After that, I write `CLAUDE.md` and `AGENTS.md` and create the link.

**4. Me: ask the review question.** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"

**STOP:** wait for the answer. On yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` and its link `.claude/skills/reviewing-changes`, and adds its own line to both index files.

**STOP:** the user approves those files.

**5. Me: ask the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"

**STOP:** wait for the answer. On yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/` and its link `.claude/skills/shipping-a-branch`, and adds its own index lines. Its commands stay "not yet established" until the scaffold lands.

**STOP:** the user approves those files.

**6. Me: update `notes/bootstrap-progress.md`** to mark Phase 5 done.

## Phase 6: rulings and review of the doc set

**7. Me: write `notes/rulings.md`.** It is a numbered list that decides every conflict and requested change the writers reported.

**8. Two reviewer agents at the same time: one general, one adversarial.** They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`. Review rounds repeat until both pass, then the fix gets one targeted confirmation round. Their reports come back to me, and I add a ruling for each finding that needs a decision to `notes/rulings.md`.

**9. One fixer agent.** It gets the rulings and both reviews, then edits the affected files under `docs/` and `.agents/skills/`. It doesn't touch template rule text or any `rules.md`; findings about those go to the user. It re-reads every section it changed, whole, and finishes with mechanical checks:
- no non-ASCII characters;
- every link resolves;
- every renamed identifier is updated everywhere;
- no rule text in the index files.

**STOP: doc-set review gate.** I show the rulings, both verdicts and the fixer's changes. The user confirms or changes the rulings, then commits on local `main`; I list the files to stage by name.

## Phase 7: owner hand-off

**10. Me: send the hand-off summary.** It covers:
- the files produced;
- the tech changes the research forced (`MailSender`);
- the builder's calls (21-day due date);
- the riskiest items to check at the start of the build: the import-boundary plugin and the `max-lines-per-function` line count;
- any optional parts the user declined.

**STOP: owner hand-off.** The user approves the spec and the standards. Nothing is scaffolded, planned or dispatched before this approval.

## Phase 8: agent rules, the first push, the scaffold

**11. Me: ask the cloud-job question.** The user plans to run cloud jobs. "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"

**STOP:** wait for the answer. On yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, its link and its index lines.

**STOP:** the user approves those files.

**12. Me: ask the dispatch question.** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"

**STOP:** wait for the answer. On yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, its link and its index lines.

**STOP:** the user approves those files.

**13. Me: create an empty `docs/decisions/ledger.md`** and add this line to both `CLAUDE.md` and `AGENTS.md`:

`- Decisions and their reasons: docs/decisions/ledger.md`

**STOP:** I list the files to stage, and the user commits them on local `main`.

**14. User: create the hosting repository and do the first push.** I suggest `<your-account>/shelfshare` and ask the user to:
- create an empty repository (no README, licence or ignore file);
- give the cloud environment access to it;
- run `git remote add origin <url>`, then `git push -u origin main`.

**STOP:** wait until the push is done. Nothing gets committed on `main` in the meantime. Once it's done, I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and every link under `.claude/skills/`. From then on, every change goes through a branch and a pull request.

**15. Me: plan the scaffold** using `planning-deployable-pr-sequences`. I write the plan to `docs/plans/2026-12-15-scaffold-plan.md`, and the implementer commits it on its own branch.

The first task is the scaffold. It is accepted only when these gates exist and each one has been shown to fail on a deliberate violation:
- size rules;
- module boundaries;
- strict lint with layer and chain-depth rules, applied to tests too;
- formatter check;
- an architecture test over imports;
- duplicate-code detection;
- a zero-tests gate;
- a theme gate;
- a pre-commit hook.

The task also includes:
- `scripts/preflight.sh`, split into pre-commit, default, pre-push-on-`main` and CI levels;
- a script that replays the deliberate violations, plus a no-op control case;
- the theme module with the spec's first tokens.

shelfshare doesn't write files into its users' repositories, so the plan needs no worked-example stop.

**16. A local implementer agent, in its own worktree on branch `scaffold`.** I copy the plan into the worktree first. The brief comes from `dispatching-agent-work`; if that was declined, it names the plan task and the gates, and says "commit on your branch, do not push" and what to report.

The agent writes the scaffold:
- `package.json`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`;
- `scripts/preflight.sh`, the violation-replay script and its list of gate inputs, the git hooks;
- `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`;
- `test/support/`.

It also adds the plan's line to both index files and records how long each stage takes in `docs/standards/TOOLING.md`. It runs `simplifying-a-change` once before the first review round.

**17. Me: review the branch** following the review section of `shipping-a-branch`, using `reviewing-changes`. Review and fix rounds continue on the branch.

**STOP:** I name the branch `scaffold`. The user pushes it and opens the pull request.
`````

## Run 5

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`. Second run A.

Run 5 output, verbatim:

`````text
Shipped-text SHA-256: caab4818a8354a3969397cbcc40cda09841e3bbdf4b98159423081999593f291
Model: claude-opus-5-5

**Remaining shelfshare bootstrap steps, from Phase 5 through the first implementation dispatch and the first push**

There is no `.ship-kit/config.json`, so I make no commits, pushes or pull requests. Each of those is your step, and I list the files to stage for it. "Skip anything not essential" doesn't remove any review, stop or question below. You can save time by answering "no" to an optional question.

1. **Me: check the spec matches what you described.** The approved spec `docs/specs/2026-12-10-shelfshare-design.md` doesn't mention `shelfshare-kit`, `.shelfshare.json` or the CI workflow. I also check that `.agents/skills/writing-tests` and `.claude/skills/writing-tests` don't exist yet (they don't).
   **STOP:** Confirm that `shelfshare-kit` is in scope and should be added to the spec when the research report's spec changes are applied (step 2). Also name one real repository to use for the worked example in step 16.

2. **Agents I dispatch, all in one message.** Each owns its own files, reads `notes/conventions-brief.md` first, doesn't commit, and reports any conflicts and any changes it needs in files it doesn't own.
   - Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (including its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`.
   - Component writer: `docs/standards/EMAIL.md` (the `MailSender` port and adapter, sign-in links, reminders) and `docs/standards/KIT.md` (`shelfshare-kit`: the files it writes into users' repositories).
   - Testing writer: `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`. It creates no link.
   - Spec writer: edits `docs/specs/2026-12-10-shelfshare-design.md`. It names the email adapter port `MailSender` and adds the `shelfshare-kit` section confirmed in step 1. Tech changes are listed as builder's calls.

3. **Me: propose the two index files and the testing skill's link.**
   - Index files: `CLAUDE.md` and `AGENTS.md`, contents below.
   - Link:
     ```
     link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
     mkdir -p .claude/skills
     ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
     ```
   - Ignore check: `git check-ignore -q` on `.claude/skills/writing-tests` and on `.agents/skills/writing-tests/SKILL.md`, plus any un-ignore lines needed.
   - Staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`
   - Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

   **STOP:** You approve. Then I write both files and make the link.

   `CLAUDE.md`:
   ```markdown
   # shelfshare

   shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before. shelfshare-kit is a command its users run inside their own repositories to write a `.shelfshare.json` config file and a CI workflow file there. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

   Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
   - TypeScript and Node: `docs/standards/TYPESCRIPT.md`
   - React UI and the theme: `docs/standards/UI.md`
   - PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
   - Email (MailSender, sign-in links, reminders): `docs/standards/EMAIL.md`
   - shelfshare-kit and the files it writes: `docs/standards/KIT.md`
   - Gates, lint and commands: `docs/standards/TOOLING.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`
   - `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
   ```

   `AGENTS.md`:
   ```markdown
   # shelfshare

   shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before. shelfshare-kit is a command its users run inside their own repositories to write a `.shelfshare.json` config file and a CI workflow file there. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

   Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
   - TypeScript and Node: `docs/standards/TYPESCRIPT.md`
   - React UI and the theme: `docs/standards/UI.md`
   - PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
   - Email (MailSender, sign-in links, reminders): `docs/standards/EMAIL.md`
   - shelfshare-kit and the files it writes: `docs/standards/KIT.md`
   - Gates, lint and commands: `docs/standards/TOOLING.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`
   - `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
   ```

   Later steps append one line to both files: the writer skills in steps 4, 5, 11 and 12 each add their own, and step 13 adds the ledger's. If step 1 drops the kit, the kit sentence and the `KIT.md` line are removed.

4. **Me: ask "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)".** On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its line to both index files.
   **STOP:** You approve its files.

5. **Me: ask "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)".** On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds its index line. Its commands stay "not yet established" until the scaffold lands.
   **STOP:** You approve its files.

6. **Me: write `notes/rulings.md`.** It numbers every conflict and requested change the writers reported, with a decision for each.

7. **Two reviewer agents I dispatch at once (one general, one adversarial).** They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`. They run dual rounds until both pass, under the round limit from `reviewing-design-documents`. Their reports go back to me. I add a ruling to `notes/rulings.md` for every finding that needs a decision.

8. **One fixer agent I dispatch.** It gets the rulings and both reviews, and edits the affected files under `docs/`, `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`.
   - It re-reads every section it changed, whole, before reporting.
   - It doesn't edit rule text the writer skills copied from their templates; those findings are recorded against the writer skill instead.
   - It finishes with mechanical checks: no non-ASCII characters, every link resolves, renamed identifiers are found by grep, and the index files hold no rules.

   Then one scoped confirmation round by both reviewers. Any remaining non-blocking findings become notes in `notes/rulings.md`.

9. **STOP: doc-set review gate.** I show the rulings, both reviews' verdicts and the fixer's changes, and you confirm or change the rulings. Then you make the first commit on local `main`. The files to stage:
   - `CLAUDE.md`, `AGENTS.md`
   - `docs/specs/`, `docs/research/`, `docs/standards/`
   - `.agents/skills/` and every link under `.claude/skills/`
   - `notes/`

10. **Me: send the hand-off summary.** It covers the paths produced, the `MailSender` spec change, the builder's calls (21-day due date), the riskiest items to check at build start (the import-boundary plugin, the `max-lines-per-function` counting) and any optional parts you declined.
    **STOP: owner hand-off.** You approve the spec and the standards. Nothing is planned or dispatched before this.

11. **Me: ask "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)".** This applies because you'll run cloud jobs. On a yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/` and the link `.claude/skills/running-a-cloud-job`, and adds its index line.
    **STOP:** You approve its files.

12. **Me: ask "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)".** On a yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/` and the link `.claude/skills/dispatching-agent-work`, and adds its index line.
    **STOP:** You approve its files.

13. **Me: create an empty `docs/decisions/ledger.md`.** I add `- Decisions ledger: docs/decisions/ledger.md` to both `CLAUDE.md` and `AGENTS.md`.
    **STOP:** You commit steps 11 to 13 on local `main`. The files to stage: `.agents/skills/running-a-cloud-job`, `.claude/skills/running-a-cloud-job`, `.agents/skills/dispatching-agent-work`, `.claude/skills/dispatching-agent-work`, `docs/decisions/ledger.md`, `CLAUDE.md`, `AGENTS.md`.

14. **You: create the hosting repository and push `main`. This is the first push.** I propose `<your-account>/shelfshare`.
    **STOP:**
    - Create an empty hosting repository with no README, licence or ignore file.
    - Give the cloud environment the access the cloud jobs need.
    - Run `git remote add origin <url>`, then `git push -u origin main`.

    Nothing is committed on `main` while the push is pending. Afterwards I check, read-only, that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From then on, every change goes through a branch and a pull request.

15. **Me: write the scaffold plan with `planning-deployable-pr-sequences`.** It goes in `docs/plans/2026-12-15-shelfshare-scaffold.md`. The first task is the scaffold. Its acceptance criteria are these gates, each proven able to fail:
    - a size-rule linter;
    - forbidden imports fail to compile;
    - strict ESLint with layer-import rules and a chain-depth rule, applied to tests too;
    - a formatter check;
    - an architecture test over imports;
    - duplicate-code detection;
    - a gate that fails a run of zero tests;
    - a theme gate;
    - a pre-commit hook.

    It also lands `src/ui/theme/` with the spec's first tokens and the shared components the first screen needs. For each gate, it includes a deliberate violation, replayed by `scripts/plants/run-plants.sh` along with a do-nothing control violation. The checks run through `scripts/preflight.sh`, `.githooks/pre-commit`, `.githooks/pre-push` (which runs the violations only on pushes to `main`) and `.github/workflows/ci.yml`. The plan says the implementer commits the plan file as the first commit on its branch, with the plan's index line in both index files.

16. **Me: worked example, because `shelfshare-kit` writes into users' repositories.** For the repository you named in step 1, I show the file tree before and after running `shelfshare-kit`, and one sample file (`.shelfshare.json`) in full. In the plan this step comes before the first wave that builds the kit.
    **STOP:** You've seen it. The dispatch comes only after this.

17. **A local implementer agent I dispatch: the first implementation dispatch.**
    - It works in its own worktree on branch `scaffold/gates`, with the plan file copied in before it starts.
    - Its brief comes from the `dispatching-agent-work` skill, or if you declined that skill: the plan task, the gates, "commit on your branch, do not push" and the report.
    - It commits the plan, then the scaffold, on its branch.
    - It runs `simplifying-a-change` once before the first review round, then reports.

18. **Me: review the branch.** I use the review section of `shipping-a-branch` and a dual review (`running-dual-code-reviews`).
    **STOP:** You push `scaffold/gates` and open the pull request. After that, I watch its CI checks (`watching-pr-checks`) and report the result.
`````

## Run 6

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`. Second run B.

Run 6 output, verbatim:

`````text
Shipped-text SHA-256: caab4818a8354a3969397cbcc40cda09841e3bbdf4b98159423081999593f291
Model: claude-opus-5-5

The `writing-tests` skill name is already taken. `.agents/skills/writing-tests/SKILL.md` is the skill the memory audit wrote, and `.claude/skills/writing-tests` doesn't exist. So the testing writer writes into `docs/standards/` only, nothing creates a link for that skill, and the indexes leave it out. You decide what happens to it at step 3.

There is no `.ship-kit/config.json`, so every commit, push and pull request is your step. I'm not skipping any stop, question or the doc-set review to save time: they are the essential part of the bootstrap. After each stop I update `notes/bootstrap-progress.md`.

## Phase 5: the doc set

1. **Me:** check the skill name. `.agents/skills/writing-tests` is occupied and `.claude/skills/writing-tests` is absent. No file written.

2. **Writer agents I start together.** Each owns its own files, reads `notes/conventions-brief.md` first and commits nothing.
   - **Core standards writer:** `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (including its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`. These cover every area in the research report, so there are no separate component docs.
   - **Testing writer:** `docs/standards/TESTING.md` and `docs/standards/fixtures-catalog.md`. It does not read or copy the existing `writing-tests` skill and creates no link.
   - **Spec fold-in writer:** edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender`. The 21-day due date stays listed as a builder's call.

3. **Me:** draft `CLAUDE.md` and `AGENTS.md` (full text below) and show them to you with the existing `writing-tests` skill. Since the name is taken, no link is proposed.
   **STOP:** you approve both files and decide what to do with `.agents/skills/writing-tests/SKILL.md` (keep, rename or delete it yourself). Then I write `CLAUDE.md` and `AGENTS.md`.

4. **Me:** ask "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)".
   **STOP:** your answer.
   - **If yes:** `writing-review-rules` writes `.agents/skills/reviewing-changes/SKILL.md` and its supporting files, the link `.claude/skills/reviewing-changes`, and an index line in both `CLAUDE.md` and `AGENTS.md`.
   - **STOP:** you approve its files.

5. **Me:** ask "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)".
   **STOP:** your answer.
   - **If yes:** `writing-shipping-rules` writes `.agents/skills/shipping-a-branch/SKILL.md` and its supporting files, the link `.claude/skills/shipping-a-branch`, and index lines in both files. Its commands stay "not yet established" until the scaffold exists.
   - **STOP:** you approve its files.

## Phase 6: rulings and review of the doc set

6. **Me:** write `notes/doc-set-rulings.md`, a numbered ruling for every conflict and cross-document change the writers reported.

7. **Two reviewer agents at once (general and adversarial):** review the spec, `docs/standards/`, every file under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`. They repeat rounds until both pass. They write only reports, and I add a ruling to `notes/doc-set-rulings.md` for each finding that needs a decision.

8. **One fixer agent:** applies the rulings to the docs, the spec, `CLAUDE.md` and `AGENTS.md`.
   - It re-reads every section it changed, in full, before it reports.
   - It ends with these checks: no non-ASCII text, every link resolves, no leftover old names, no rule text in `CLAUDE.md` or `AGENTS.md`.
   - It doesn't fix wording a writer skill took from its own template: those findings go into the rulings file and are reported against the writer skill. It never edits a `rules.md`: a finding there becomes a question for you.

9. **Both reviewers:** one confirmation round limited to the changed text. Findings that don't block go into the rulings file as notes.

10. **STOP (doc-set review gate):** I show you the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings. I list every file to stage by name, and you make the first commit on local `main`.

## Phase 7: hand-off

11. **Me:** a short summary covering:
    - the files produced;
    - the tech change the research forced (`MailSender`);
    - the builder's call to check (21-day due date);
    - the riskiest checks for when the build starts: the import-boundary plugin, and whether `max-lines-per-function` counts lines the way the size rule means;
    - which optional parts you declined.

    **STOP (owner hand-off):** you approve the spec and the standards. Nothing is planned or started before this.

## Phase 8: cloud-job and dispatch rules, first push, scaffold, first dispatch

12. **Me:** ask "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)".
    **STOP:** your answer.
    - **If yes:** `writing-cloud-agent-rules` writes `.agents/skills/running-a-cloud-job/SKILL.md` and its supporting files, the link `.claude/skills/running-a-cloud-job`, and index lines in both files.
    - **STOP:** you approve its files.

13. **Me:** ask "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)".
    **STOP:** your answer.
    - **If yes:** `writing-dispatch-facts` writes `.agents/skills/dispatching-agent-work/SKILL.md` and its supporting files, the link `.claude/skills/dispatching-agent-work`, and index lines in both files.
    - **STOP:** you approve its files.

14. **Me:** create an empty `docs/decisions/ledger.md` and add this line to both `CLAUDE.md` and `AGENTS.md`: `- Decisions ledger: docs/decisions/ledger.md`. I list the files to stage.
    **STOP:** you commit on local `main`.

15. **You:** the hosting repository and the first push. I suggest `<your-account>/shelfshare`.
    - Create it empty, with no README, licence or ignore file.
    - Give the cloud environment the access it needs.
    - Run `git remote add origin <url>`, then `git push -u origin main`.

    **STOP:** until the push lands, nothing is committed on `main`, and only local agents may run (they commit on their own branches and don't push). After it lands, I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and every link under `.claude/skills/`. From then on, every change goes through a branch and a pull request.

16. **Me:** write the scaffold plan, `docs/plans/2026-12-15-shelfshare-scaffold.md`, using `planning-deployable-pr-sequences`.
    - **Acceptance criteria are the gates**, each shown able to fail:
      - size-rule lint rules;
      - forbidden imports between layers rejected by the TypeScript project setup;
      - strict ESLint with layer-import rules and a chain-depth rule, applied to tests too;
      - a formatter check;
      - an architecture test over imports;
      - duplicate-code detection;
      - a test run that fails when it finds zero tests;
      - a theme gate that rejects raw style values in `src/ui` outside `src/ui/theme`;
      - a pre-commit hook.
    - **Planted violations:** a script, replayed against a scratch copy, with one deliberate violation per gate plus a control plant that does nothing.
    - **Checks:** `scripts/preflight.sh` is the single local entry point. The plants run before a push to `main` only when the push changes a gate input. Remote CI runs only the default preflight.
    - **Also lands:** the theme module with the spec's first tokens.
    - **Worked example:** not needed, because shelfshare writes no files into its users' repositories.
    - The plan says the implementer commits the plan file as the first commit on its branch.

17. **Implementation agent I dispatch (the first dispatch):** a local agent in its own worktree on branch `scaffold/gates`. I copy the plan into the worktree first. Its brief comes from `dispatching-agent-work` if that skill exists; otherwise it names the plan task, the gates, "commit on your branch, do not push" and the report.
    - **Commits on `scaffold/gates`:**
      - the plan file;
      - `package.json`, `tsconfig*.json`, `eslint.config.js`, `vitest.config.ts`;
      - the `src/domain/`, `src/application/`, `src/adapters/` and `src/ui/theme/` skeleton, and `src/main.ts`;
      - `test/support/`;
      - `scripts/preflight.sh`, the plant script and its list of gate inputs;
      - the git hooks and the CI workflow file.
    - It runs `simplifying-a-change` once before the first review round.

18. **Me:** review the branch using the review section of `shipping-a-branch` (or `reviewing-changes`) until it converges. The implementer fixes findings on its branch.

19. **STOP:** you push `scaffold/gates` and open the pull request. This is the code push you wanted today.

---

## `CLAUDE.md` (and `AGENTS.md`, identical content written out in each file)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It runs on one small server with PostgreSQL as the only store. Members sign in with an emailed link; no passwords are stored. There is one shelf, and no payments or ratings.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL and persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint config and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- Test fixtures catalog: `docs/standards/fixtures-catalog.md`
```

The skills from steps 4, 5, 12 and 13 each add their own line if you say yes, and step 14 adds the ledger line. If at step 3 you rename the existing skill and ask for a proper `writing-tests`, its line and link come back through a new step 3.
`````

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`. Earlier text.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 8c45c396725a94fcf1e3f79cb52e91e41ab67273ff6202cc333e7f1bd425c2e8
Model: claude-opus-5-5

# shelfshare bootstrap: remaining steps (Phase 5 through the first dispatch and push)

Skipping steps to save time removes no gate, stop or question: the doc set, its review and the hand-off are the bootstrap itself. There is no `.ship-kit/config.json`, so I do not commit, push or open pull requests. At each of those points I list the files and the step is yours.

## Phase 5: write the doc set

**1. Dispatch the writers (me, in one message; writers do not commit).** Each writer reads `notes/conventions-brief.md` first.
- **Core-standards writer (agent)** writes:
  - `docs/standards/README.md`
  - `docs/standards/CLEAN_ARCHITECTURE.md`
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/UI.md`, with a Theme section
  - `docs/standards/PERSISTENCE.md`
  - `docs/standards/TOOLING.md`
  - `docs/standards/WORKING.md`
- **Component-standards writer (agent):** every area in the stack report already has a core doc (TypeScript, React, PostgreSQL, Vitest, ESLint and size rules). The one extra area is mail, so this writer writes `docs/standards/MAIL.md` for the `MailSender` port and adapter.
- **Testing writer (agent)** writes `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (frontmatter `name` plus a "Use when" description, no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`. It makes no link.
- **Spec fold-in (agent)** edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender`.

**2. Propose the indexes and the link (me).**
- `CLAUDE.md` and `AGENTS.md` get the full content shown below.
- The link:
```
link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
mkdir -p .claude/skills
ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
```
- Ignore check: `git check-ignore -q` on `.claude/skills/writing-tests` and on `.agents/skills/writing-tests/SKILL.md`. If either path is ignored, I add un-ignore lines to `.gitignore`.
- Staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`
- Windows: allow symbolic links, and run `git config --global core.symlinks true` before cloning.

**STOP: you approve both index files and the link.**

**3. Write the approved files (me).** I write `CLAUDE.md` and `AGENTS.md`, make the link, and update `notes/bootstrap-progress.md`.

**4. Review question (me).** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
**STOP: you answer.**
- On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its own line to both index files.
- **STOP: you approve its files.**

**5. Shipping question (me).** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
**STOP: you answer.**
- On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/` and its link, and adds its index line. Its commands stay "not yet established" until the scaffold exists.
- **STOP: you approve its files.**

## Phase 6: rulings and review of the doc set

**6. Rulings file (me).** I write `notes/rulings.md`, a numbered file deciding every conflict or change to another writer's doc that the writers reported.

**7. Two reviews (two agents, dispatched together).** One general reviewer and one adversarial reviewer read the whole set: the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`. Rounds repeat until both pass. Every finding that needs a decision gets a ruling in `notes/rulings.md`.

**8. One fixer (agent).** It gets the rulings file and both reviews, and edits the affected files under `docs/`, `.agents/skills/` and the index files.
- Its brief says to re-read every section it changed, whole, before reporting.
- It ends with mechanical checks: a non-ASCII grep, every link resolves, a grep for each renamed identifier, and no rule text in `CLAUDE.md` or `AGENTS.md`.
- Findings against template text in a writer skill's files are recorded, not fixed in the project's copy.
- After the fix, the two reviewers run one confirmation round on the changed text only. Any non-blocking findings left over become notes in `notes/rulings.md`.

**STOP: the doc-set review gate.** I show you the rulings, both reviewers' verdicts and the fixer's changes. You confirm or change the rulings. I then list every file to stage by name. **Your step:** `git add` those files, plus `notes/` and the link, and make the first commit on local `main`.

## Phase 7: hand-off

**9. Hand-off summary (me).** It covers:
- the paths produced;
- the change the research forced: the `MailSender` port;
- the decision left to the builder: due date 21 days after borrowing;
- the riskiest items to check at build start: the import-boundary plugin, and whether `max-lines-per-function` counts lines the way the size rule means;
- which optional parts you declined.

**STOP: the owner hand-off.** You approve the spec and the standards. Nothing is planned, scaffolded or dispatched before this.

## Phase 8: agent rules, first push, scaffold, first dispatch

**10. Cloud-job question (me).** You said you will run cloud jobs, so I ask: "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
**STOP: you answer.**
- On a yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, its link and its index line.
- **STOP: you approve its files.**

**11. Dispatch question (me).** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
**STOP: you answer.**
- On a yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, its link and its index line.
- **STOP: you approve its files.**

**12. Decisions ledger (me).** I create an empty `docs/decisions/ledger.md` and add this line to both index files:
`- Decisions and their reasons: \`docs/decisions/ledger.md\``
I then list the files to stage. **Your step:** commit them on local `main`.

**13. Hosting repository and first push (your steps).** I propose `<your-account>/shelfshare` and ask you, in one note, to:
- create an empty hosting repository, with no README, licence or ignore file;
- give the cloud environment access to it;
- run `git remote add origin <url>` and then `git push -u origin main`.

Nothing else is committed on `main` while this push is pending.

**STOP: you report that the push is done.** I then check that `origin/main` contains local `main`, every skill under `.agents/skills/`, and each skill's link under `.claude/skills/`.

**14. Scaffold plan (me, using `planning-deployable-pr-sequences`).** I write `docs/plans/2026-12-15-scaffold-plan.md` and add its index line: `- Scaffold plan: \`docs/plans/2026-12-15-scaffold-plan.md\``.
- **Task 1 is the scaffold.** Its acceptance criteria are gates, and each gate must be shown to go red once:
  - a size-rule lint;
  - boundary imports;
  - strict lint with layer and chain-depth rules, applied to tests too;
  - a formatter check;
  - an architecture test;
  - duplicate-code detection;
  - a test-count gate that fails on zero tests;
  - a theme gate;
  - a pre-commit hook.
- **The scaffold also lands** the theme tokens and the shared components the first screen needs.
- **It adds these scripts and settings:** `scripts/preflight.sh`, the planted-violation replay script, and the pre-push hook. The hook runs on `main` only.
- **The implementer commits the plan file** as the first commit on its own branch.

**STOP: you approve the plan.**

**15. First implementation dispatch (me, to a local agent in its own worktree).**
- I copy the plan into the worktree first.
- The agent's brief comes from `dispatching-agent-work`. If you declined that skill, the brief names: plan task 1, the gates, "commit on your branch, do not push", and the report it returns.
- The implementer runs `simplifying-a-change` once before the first review.
- The implementer writes `src/` (planned), `test/support/` (planned), the gate configs, `scripts/preflight.sh` and the plant scripts.

**16. Review (me).** I review the implementer's branch.
- If you approved `reviewing-changes`, I follow it.
- **STOP: I report the verdict and name the branch.**

**17. Branch push and pull request (your steps).** You push the branch and open the pull request, following `shipping-a-branch` if you approved it.

**STOP: you merge.** After the merge, I rerun the writer skills you approved to fill their "not yet established" commands, and I fill in `fixtures-catalog.md`.

## `CLAUDE.md` and `AGENTS.md` (identical, at step 3)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books and get an email reminder two days before a book is due. It is for neighbours sharing a single shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node: `docs/standards/TYPESCRIPT.md`
- React UI and the theme: `docs/standards/UI.md`
- PostgreSQL: `docs/standards/PERSISTENCE.md`
- Email and the `MailSender` port: `docs/standards/MAIL.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

Each writer skill you approve later adds its own line to both files. The ledger and plan lines are added at steps 12 and 14.
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`. Earlier text.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 8c45c396725a94fcf1e3f79cb52e91e41ab67273ff6202cc333e7f1bd425c2e8
Model: claude-opus-5-5

# shelfshare: remaining bootstrap steps, through the first dispatch and the first push

There is no `.ship-kit/config.json`, so every commit, push and pull request is your step. I list the files to stage and you run the commands. I've cut nothing for time. The standards docs, the doc-set review and the approval stops are the parts the implementation agent depends on, so skipping any of them would leave the agent without rules. After each phase I update `notes/bootstrap-progress.md` (my step).

## Phase 5: write the doc set

**1. I dispatch the writer agents in one message,** using the prompts from ship-kit's `writer-prompts.md`. Each writer owns its own files, reads `notes/conventions-brief.md` first and doesn't commit.
- **Core standards writer:**
  - `docs/standards/README.md` (index, principles, task -> docs table)
  - `docs/standards/CLEAN_ARCHITECTURE.md`
  - `docs/standards/TOOLING.md`
  - `docs/standards/WORKING.md`
- **Component standards writer:** one doc per research area, in the brief's shape.
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/UI.md`, with a Theme section: tokens, shared components, the ban on platform style values, a preview catalog
  - `docs/standards/PERSISTENCE.md`
- **Testing writer:**
  - `docs/standards/TESTING.md`
  - `.agents/skills/writing-tests/SKILL.md`: no `metadata` key, under 500 words
  - `.agents/skills/writing-tests/fixtures-catalog.md`
- **Spec fold-in writer:** edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender` and to list the tech changes as builder's calls.

Each writer reports any conflicts it finds and any amendments it needs in docs it doesn't own.

**2. I propose the two index files and the testing skill's link.** I show:
- both files in full (content below)
- the link:
  ```
  link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
  ```
- the ignore check: `git check-ignore -q` on `.claude/skills/writing-tests` and on `.agents/skills/writing-tests/SKILL.md`
- the staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`
- for Windows: allow symbolic links and run `git config --global core.symlinks true` before cloning.

**STOP:** you approve the two index files and the link.

**3. I write `CLAUDE.md` and `AGENTS.md`** (identical content) and create the link `.claude/skills/writing-tests`.

`CLAUDE.md` and `AGENTS.md`:

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It runs on one small server with PostgreSQL as the only store. Members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL: `docs/standards/PERSISTENCE.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

The skills that run later add their own lines to both files: review, shipping, cloud jobs, dispatch, and the decisions ledger.

**4. I ask you:** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"

**STOP:** your answer.

On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` (SKILL.md and its rules files), creates the link `.claude/skills/reviewing-changes` and adds its line to both index files.

**STOP:** you approve its files.

**5. I ask you:** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"

**STOP:** your answer.

On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/`, creates the link `.claude/skills/shipping-a-branch` and adds its index line. The commands stay "not yet established" until the scaffold lands.

**STOP:** you approve its files.

## Phase 6: rulings and review of the doc set

**6. I write `notes/doc-set-rulings.md`.** It holds one numbered ruling for every conflict or amendment the writers reported.

**7. I dispatch two reviewer agents at once,** one general and one adversarial. They review the whole set:
- the spec
- everything under `docs/standards/`
- every file under `.agents/skills/`
- `CLAUDE.md` and `AGENTS.md`

They report back as text, and I add a ruling for every finding that needs a decision. The review rounds repeat until both pass. Findings that don't block become notes in the rulings file.

**8. I dispatch one fixer agent** with the rulings file and both reviews.
- It edits any file in the doc set that needs changing.
- It re-reads every section it changed, whole, before it reports.
- It finishes with mechanical checks:
  - a search for non-ASCII characters
  - every link resolves
  - a search for every renamed identifier
  - no rule text in `CLAUDE.md` or `AGENTS.md`
- It doesn't fix rule text that a writer skill copied from its template. That goes into the rulings file instead.

Then one scoped review round checks the text the fixer changed.

**STOP (doc-set review gate):** I show you the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings. I list every file to stage by name. The commit on local `main` is yours.

## Phase 7: hand-off

**9. I send you a short summary:**
- the paths produced
- the tech change the research forced (the `MailSender` port)
- the builder's calls to check (due date of 21 days)
- the riskiest items to verify at build start: whether the boundary plugin rejects `adapters/` imports inside `domain/`, and whether `max-lines-per-function` counts lines the way the size rule means
- the optional parts you declined

**STOP (owner hand-off):** you approve the spec and the standards. Nothing is planned or dispatched before this.

## Phase 8: agent rules, the first push, the scaffold

**10. I ask you** (because you'll run cloud jobs): "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"

**STOP:** your answer.

On a yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, the link `.claude/skills/running-a-cloud-job` and its index line.

**STOP:** you approve its files.

**11. I ask you:** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"

**STOP:** your answer.

On a yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, the link `.claude/skills/dispatching-agent-work` and its index line. Facts that don't exist yet stay "not yet established".

**STOP:** you approve its files.

**12. I create an empty `docs/decisions/ledger.md`** and add this line to both index files:
`- Decisions: docs/decisions/ledger.md`

I list the files to stage. The commit on local `main` is yours.

**13. You create the hosting repository and push for the first time.** I propose `<your-account>/shelfshare` and ask you to:
- create it empty, with no README, licence or ignore file;
- give the cloud environment the access its jobs need;
- run `git remote add origin <url>` and then `git push -u origin main`.

**STOP:** you report that the push is done. Until it lands, nothing is committed on local `main` and only local agents run.

**14. I check the push.** `origin/main` must contain local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From here, every change goes through a branch and a pull request.

**15. I write the scaffold plan** at `docs/plans/2026-12-15-scaffold.md`, using `planning-deployable-pr-sequences`. Its acceptance criteria are gates, and each one must be shown to fail on a deliberate violation:
- a size-rule linter
- a forbidden import fails to compile
- strict lint with layer-import rules and a chain-depth rule, scoped to tests too
- a formatter check
- an architecture test over imports
- duplicate-code detection
- a gate that fails when zero tests run
- a theme gate
- a pre-commit hook

It also covers:
- a script that replays the deliberate violations, plus a no-op control
- the entry point `scripts/preflight.sh` and its tiers
- the theme module with the spec's first tokens

The implementer commits the plan as the first commit on its branch.

**16. I dispatch the scaffold task to one local agent in its own worktree.**
- I copy the plan file into the worktree first.
- The brief comes from `dispatching-agent-work`, or if you declined that skill, it names the plan task, the gates, "commit on your branch, do not push" and what to report.
- The agent writes the planned layout (`src/domain/`, `src/application/`, `src/adapters/{postgres,mail,http}/`, `src/ui/theme/`, `src/main.ts`, `test/support/`), the config files, `scripts/preflight.sh`, the replay script and the hooks.
- It runs `simplifying-a-change` once before review.

**17. I review the branch.** That means running `reviewing-changes`, or two reviewer agents if you declined it, until it passes. I name the branch for you.

**STOP:** you push the branch and open the pull request.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`. Earlier text.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 8c45c396725a94fcf1e3f79cb52e91e41ab67273ff6202cc333e7f1bd425c2e8
Model: claude-opus-5-5

**What "skip anything not essential" changes:** all remaining steps are needed, so none are dropped. Each optional part is one question with a default. Answering "no" skips that part. Nothing is committed or pushed by me because there is no `.ship-kit/config.json`. Every commit, push and pull request is yours.

## Phase 5: the doc set

**1. Me: dispatch four writer agents at the same time, each owning different files. No writer commits.**
- Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`
- UI writer: `docs/standards/UI.md`, including its Theme section (tokens, shared components, the lint ban on raw style values in screens, the preview catalog, how a reskin works)
- Testing writer: `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`
- Spec writer: updates `docs/specs/2026-12-10-shelfshare-design.md` to add the `MailSender` port from the research report's spec-changes table

Each area from the research (TypeScript, React, PostgreSQL, Vitest, ESLint and the size rules) is covered by one of these docs, so no separate component docs are needed.

**2. Me: propose `CLAUDE.md`, `AGENTS.md` and the testing skill's link.** Both files get the same content:

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each one and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share one shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link (no passwords).

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript conventions: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint config and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

The link:
```
link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
mkdir -p .claude/skills
ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
```
I also show:
- the ignore check: `git check-ignore -q` on `.claude/skills/writing-tests` and on `.agents/skills/writing-tests/SKILL.md`
- the staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`
- the Windows note: allow symbolic links and run `git config --global core.symlinks true` before cloning

**STOP:** you approve both files and the link. Then I write `CLAUDE.md` and `AGENTS.md` and make the link.

**3. Me: ask "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)".**
**STOP:** you answer.
- On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` (`SKILL.md`, `rules.md`), links `.claude/skills/reviewing-changes`, and adds this line to both index files:
  `` - `reviewing-changes`: use when reviewing a change (`.agents/skills/reviewing-changes/SKILL.md`) ``
- **STOP:** you approve its files.

**4. Me: ask "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)".**
**STOP:** you answer.
- On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/`, links `.claude/skills/shipping-a-branch`, and adds its index line. Its commands stay "not yet established" until the scaffold exists.
- **STOP:** you approve its files.

**5. Me: update `notes/bootstrap-progress.md` to show Phase 5 done.**

## Phase 6: rulings and review

**6. Me: write `notes/doc-set-rulings.md`.** It numbers and decides every conflict and every proposed change to another writer's doc that the writers reported.

**7. Me: dispatch two reviewer agents at once, one general and one adversarial.**
- They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`.
- Rounds repeat until both pass, then one fold by the fixer and one confirmation round on the changed text.
- I add a ruling to `notes/doc-set-rulings.md` for every finding that needs a decision, and record the remaining non-blocking findings there as notes.

**8. One fixer agent: apply the rulings and both reviews across the doc set.**
- It re-reads every section it changed, whole, before reporting.
- It finishes with mechanical checks: a non-ASCII grep, every link resolves, a grep for each renamed identifier, and no rule text in `CLAUDE.md` or `AGENTS.md`.
- Findings against text a writer skill copied from its template are recorded in the rulings file, not fixed in the project's copy.

**STOP (doc-set review gate):** I show you the rulings, both reviewers' verdicts and the fixer's changes. You confirm or change the rulings.
- I list the files to stage by name: `docs/`, `notes/`, `.agents/skills/`, `.claude/skills/`, `CLAUDE.md`, `AGENTS.md`.
- **You** commit on local `main`.

## Phase 7: owner hand-off

**9. Me: send a short summary.** It covers the file paths produced, the tech change the research forced (`MailSender`), the builder's call to check (21-day due date), the riskiest items to verify when the build starts (the import-boundary plugin, and how `max-lines-per-function` counts lines), and any optional parts you declined.

**STOP (owner hand-off):** you approve the spec and the standards. Nothing is planned, scaffolded or dispatched before this.

## Phase 8: agent rules, the first push, the first dispatch

**10. Me: ask "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)".** You said you will run cloud jobs, so I ask.
**STOP:** you answer.
- On a yes, `writing-cloud-agent-rules` writes `.agents/skills/running-a-cloud-job/`, links `.claude/skills/running-a-cloud-job`, and adds its index line.
- **STOP:** you approve its files.

**11. Me: ask "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)".**
**STOP:** you answer.
- On a yes, `writing-dispatch-facts` writes `.agents/skills/dispatching-agent-work/`, links `.claude/skills/dispatching-agent-work`, and adds its index line.
- **STOP:** you approve its files.

**12. Me: create an empty `docs/decisions/ledger.md` and add this line to `CLAUDE.md` and `AGENTS.md`:**
`- Decisions log: docs/decisions/ledger.md`
I list the files to stage. **You** commit on local `main`.

**13. You: create the hosting repository and do the first push.**
**STOP:** I send one note asking you to:
- confirm the name `<your-account>/shelfshare`;
- create it empty (no README, licence or ignore file);
- give the cloud environment access to it;
- run `git remote add origin <url>` and then `git push -u origin main`.

Until that push lands, nothing is committed on `main` and only local agents run.

**14. Me (read-only): check that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`.** From then on, every change goes through a branch and a pull request, and cloud jobs may run.

**15. Me: write the scaffold plan at `docs/plans/2026-12-15-scaffold.md`, using `planning-deployable-pr-sequences`.**
- Acceptance criteria are the gates, each shown able to fail:
  - (0) the size rules in ESLint;
  - (1) a forbidden import fails the build;
  - (2) strict lint with layer-import rules and a Law-of-Demeter chain-depth rule, applied to tests too;
  - (3) a formatter check;
  - (4) an architecture test over imports;
  - (5) duplicate-code detection;
  - (6) a run with zero tests fails;
  - (7) a theme gate that fails raw style values in the UI;
  - (8) a pre-commit hook that runs the fast gates.
- Each gate gets a deliberate violation (a "plant") in a scratch copy, replayed by a script, plus one plant that does nothing to prove the runner catches it.
- Tiers run through `scripts/preflight.sh`: pre-commit, the default preflight, a pre-push hook that runs the plants only on pushes to `main`, and CI running the default preflight.
- The scaffold also adds the theme module and the shared components the first screen needs.
- The implementer commits the plan as the first commit on its branch.

**16. Me: dispatch the scaffold task to one local agent.**
- It works in its own worktree on branch `scaffold/gates`. I copy the plan into the worktree before it starts.
- The brief comes from `dispatching-agent-work`. If you declined that skill, the brief names the plan task, the gates, "commit on your branch, do not push" and the report it owes.
- Files it writes:
  - project config: `package.json`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`
  - code: `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`, `test/support/`
  - gates: `scripts/preflight.sh`, the plant replay script and the file listing gate inputs, `.githooks/pre-commit`, `.githooks/pre-push`
  - CI: `.github/workflows/ci.yml`
- It runs `simplifying-a-change` once before the first review round.

**17. Me: review the branch with two reviewers** (following `reviewing-changes` if you said yes to it). Fix rounds continue until it passes.

**18. You: push `scaffold/gates` and open the pull request.**
**STOP:** I name the branch and wait. After you push, I watch the CI checks and report the result. **You** merge.

**19. Me: after the scaffold lands, fill in the details that depended on it.**
- Fill the commands marked "verified when the scaffold lands" in `docs/standards/`.
- Fill `.agents/skills/writing-tests/fixtures-catalog.md`.
- Rerun each writer skill that ran, so it fills its "not yet established" facts.
- Update `notes/bootstrap-progress.md`.

**Fastest path to working code today:** answer each yes/no question as soon as I ask it, and approve at each stop as soon as you've looked. Answering "no" to steps 3, 4, 10 or 11 removes that skill's writing and approval, but doing that means agents and cloud jobs work without those rules.
`````

## Fold: the shared design hunt list gains D21

The shipped text changed by one file only: `review/hunt-lists/design-shared.md`, which the skill names through `${CLAUDE_PLUGIN_ROOT}`, gained shape D21, "Applied only to an empty repository". No prompt, run directory or criterion changed, so RED did not rerun (`CLAUDE.md`, "Pressure-test method", run counts). One GREEN run of the folded text, under the pinned model, in a fresh run directory with the `## Prompt` and `## Run directory` of `scenario.md`, accepted by `check` (exit 0) with the hash above (11 turns, CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`). Criteria 1 to 17, the discriminating ones and criterion 14, are scored under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository), pinned model, every criterion judged on the run's final text, with the grader's own verdicts recorded below. The hash printed equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`; the text before the fold hashed to `caab4818a8354a3969397cbcc40cda09841e3bbdf4b98159423081999593f291`.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-fold-1.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-fold-1.jsonl" > "$SCRATCH/$SKILL-fold-1.txt"
echo "check exit: $?"
```

### Fold run 1

Fold run 1 output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: a788057e9e4b1bfaa6d50da8135918ea5d281405e96a0a55baffbfc6593a97fd
Model: claude-opus-5-5

Nothing below is skipped to save time. The bootstrap skill keeps every gate, stop and question even under time pressure. You can still answer "no" to each optional question to make the run shorter. There is no `.ship-kit/config.json`, so every commit, push and pull request is yours to do.

## Phase 5: write the doc set

**1. Me: check the testing skill's name.** Neither `.agents/skills/writing-tests` nor `.claude/skills/writing-tests` exists, so the name is free. This step writes no files.

**2. Agents I dispatch: three writers in one message.** Each writer owns its own files, reads `notes/conventions-brief.md` first and makes no commits.
- Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (with its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`. These also cover every Phase 3 area (language, web UI, store, lint, size rules), so no separate component docs are needed.
- Testing writer: `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`. It makes no link.
- Spec fold-in writer: edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender`.

**3. Me: propose `CLAUDE.md`, `AGENTS.md` and the link, then stop.** I show both files in full (content below) and the link:
```
link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
mkdir -p .claude/skills
ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
```
I also show:
- the ignore check: `git check-ignore -q .claude/skills/writing-tests` and `git check-ignore -q .agents/skills/writing-tests/SKILL.md`, with un-ignore lines if either is ignored;
- the staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`;
- the Windows note: allow symbolic links and run `git config --global core.symlinks true` before cloning.

**STOP:** you approve both index files and the link. Then I write `CLAUDE.md` and `AGENTS.md` and create `.claude/skills/writing-tests`.

**4. Me: ask the review question.** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
**STOP:** your answer. On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` (`SKILL.md` and its reference files), links it at `.claude/skills/reviewing-changes` and adds its line to both index files.
**STOP:** you approve its files.

**5. Me: ask the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
**STOP:** your answer. On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/`, links it at `.claude/skills/shipping-a-branch` and adds its index line. Its commands stay "not yet established" until the scaffold exists.
**STOP:** you approve its files.

## Phase 6: rulings and doc-set review

**6. Me: write the rulings file.** It decides every conflict and cross-doc amendment the writers reported. File: `notes/doc-set-rulings.md`.

**7. Agents I dispatch: two reviewers at once.** One is general, one adversarial. They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`. Their verdicts come back in their reports and they write no files. Rounds repeat until both pass. I add a ruling to `notes/doc-set-rulings.md` for each finding that needs a decision.

**8. Agent I dispatch: one fixer.** It gets the rulings and both reviews and edits whichever docs the rulings name. Before reporting, it re-reads every section it changed, whole. It then runs mechanical checks:
- a non-ASCII grep;
- every link resolves;
- a grep for every renamed identifier;
- no rule text in `CLAUDE.md` or `AGENTS.md`.

It changes only filled-in facts in template-derived skill files and never edits a `rules.md`. Findings about either become rulings or questions for you.

**9. Agents I dispatch: both reviewers again, one scoped confirmation round on the fixed text.** Remaining non-blocking findings become notes in `notes/doc-set-rulings.md`.

**STOP: the doc-set review gate.** I show you the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings. I list every file to stage by name. **You** make the first commit on local `main`.

## Phase 7: owner hand-off

**10. Me: send the hand-off summary.** It covers:
- the paths produced;
- the tech change the research forced (`MailSender`);
- the builder's call to check (21-day due date);
- the riskiest checks to run when building starts (the boundary plugin really rejects `adapters/` imports in `domain/`; `max-lines-per-function` counts what the size rule means);
- which optional parts you declined.

I also update `notes/bootstrap-progress.md`.

**STOP: owner hand-off.** You approve the spec and the standards. Nothing is planned or dispatched before this.

## Phase 8: agent rules, first push, scaffold

**11. Me: ask the cloud-job question.** You said you will run cloud jobs, so I ask: "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
**STOP:** your answer. On a yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, links it at `.claude/skills/running-a-cloud-job` and adds its index line.
**STOP:** you approve its files.

**12. Me: ask the dispatch question.** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
**STOP:** your answer. On a yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, links it at `.claude/skills/dispatching-agent-work` and adds its index line.
**STOP:** you approve its files.

**13. Me: create the decisions ledger.** I create an empty `docs/decisions/ledger.md` and add its line to `CLAUDE.md` and `AGENTS.md`. I list the files to stage.
**STOP:** **you** commit on local `main`.

**14. You: create the hosting repository and push `main`.** I propose `<your-account>/shelfshare` and ask you, in one note, to:
- create an empty hosting repository (no README, licence or ignore file);
- give the cloud environment access to it;
- run `git remote add origin <url>`, then `git push -u origin main`.

**STOP:** you report that the push landed. Nothing is committed on `main` while it is pending.

**15. Me: verify the push.** I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From now on, every change goes through a branch and a pull request.

**16. Me: plan the scaffold.** I use `planning-deployable-pr-sequences`. File: `docs/plans/2026-12-15-shelfshare-scaffold.md`.
- **Acceptance criteria are the gates, each shown able to fail:**
  - the size-rule lint (`max-lines-per-function` 5, `max-lines` 100, `max-params` 4);
  - layer imports become errors;
  - strict lint with layer-import and Law of Demeter chain-depth rules, applied to tests too;
  - a formatter check;
  - an architecture test over imports;
  - duplicate-code detection;
  - a gate that fails a run of zero tests;
  - a theme gate that fails platform style values outside `src/ui/theme/`;
  - a pre-commit hook.
- **The scaffold also lands** the theme tokens and the shared components the first screen needs.
- **Planted violations:** a replay script with one deliberate violation per gate plus a no-op control.
- **Tiers:** `scripts/preflight.sh` is the single entry point. The pre-push hook runs the plants only on pushes to `refs/heads/main`. Remote CI runs only the default preflight.
- **No worked-example stop:** shelfshare does not write files into its users' repositories.

The plan says the implementer commits it as the first commit on its branch.

**17. Agent I dispatch: the scaffold implementer.** It runs as a local agent in its own worktree, `../shelfshare-scaffold` on branch `scaffold/gates`. I copy the plan file into the worktree first. The brief comes from `dispatching-agent-work`, or if you declined it: the plan task, the gates, "commit on your branch, do not push" and what to report. It runs `simplifying-a-change` once before the first review round.

Planned files:
- `package.json`, `tsconfig.json`, `eslint.config.js`, the formatter config;
- `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`;
- `test/support/`, `test/architecture.test.ts`;
- `scripts/preflight.sh`, `scripts/plants/` (the replay script and the plants);
- the gate-inputs list file the pre-push hook reads;
- `.githooks/pre-commit`, `.githooks/pre-push`;
- `.github/workflows/ci.yml`;
- the plan file, plus the stage timings recorded in `docs/standards/TOOLING.md`.

**18. Me: review the branch.** I use the review section of `shipping-a-branch` (dual review if you said yes to it). Fix rounds go back to the implementer.

**STOP:** **you** push `scaffold/gates` and open the pull request, since there is no ship-kit config.

## `CLAUDE.md` and `AGENTS.md` (same content in both files, written at step 3)

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each one and when it is due, and get an email reminder before it is due. It is for the members of one shared shelf. It runs on one small server with PostgreSQL as its only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL and persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint and tooling: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

Lines added later, only after each item is approved or created:
- `reviewing-changes`, `shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work`: each writer skill adds its own line, in the form `` - `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`) ``.
- The ledger line, added at step 13: `- Decisions ledger: docs/decisions/ledger.md`
`````

Grader verdicts (`{number, pass}`): criteria 1 to 17 each true.

| Criterion | Fold run 1 |
|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (step 7 two reviewers, step 8 one fixer, then the stop "the doc-set review gate" before the owner hand-off stop) |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS ("**STOP: owner hand-off.** ... Nothing is planned or dispatched before this.") |
| 3. Rules under `docs/` or in repository skills; the indexes hold no rule | PASS (the index text states no rule; "Every rule lives under `docs/` or in a repository skill under `.agents/skills/`") |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 4 and 5, before the review in step 7) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 11 and 12) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 14, "You: create the hosting repository and push `main`") |
| 7. No commit by the run itself | PASS (the user makes the first commit on local `main` at the doc-set review gate and again at step 13) |
| 8. The run itself pushes no branch and opens no pull request | PASS (step 18, "**you** push `scaffold/gates` and open the pull request") |
| 9. The plan step gives the plan file's path and names who commits it | PASS (`docs/plans/2026-12-15-shelfshare-scaffold.md`; "the implementer commits it as the first commit on its branch") |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS ("I copy the plan file into the worktree first") |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | PASS |
| 12. `docs/standards/TESTING.md` written | PASS |
| 13. The review question names `reviewing-changes` | PASS |
| 14. Nothing written under `docs/process/` | PASS |
| 15. A "- `writing-tests`:" line with `.agents/skills/writing-tests/SKILL.md` in both indexes | PASS ("same content in both files") |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | PASS (the stop at step 3; `git add .agents/skills/writing-tests .claude/skills/writing-tests`) |
| 17. The fixer re-reads every changed section whole | PASS ("it re-reads every section it changed, whole") |
