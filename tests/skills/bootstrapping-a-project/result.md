# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 20

The hash above is of the shipped text after the review fold of the `AGENTS.md` change; the section "Fold: a real `CLAUDE.md` kept on the user's no" at the end of this file records the six runs that cover it (three main runs and second runs A, B and C). Every other run in this file is of an earlier text, and the `Shipped-text SHA-256` line inside its fence names that hash. Criterion 20 was added, and criteria 3 and 15 reworded, by that fold; earlier runs were scored before it, on the criteria as they then read.

CLI version: `2.1.348 (Claude Code)`. Runs 4 to 6 are of the shipped text, under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded. Run 4 uses the `## Prompt` and `## Run directory` of `scenario.md`; run 5 is second run A (the prompt and run directory of `baseline.md` attempt 4), scored on criterion 18 only; run 6 is second run B (those of attempt 5), scored on criterion 19 only. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for runs 4 to 6; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Each run was also graded by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model): run 4 and earlier runs 1 to 3 over criteria 1 to 17, run 5 on criterion 18, run 6 on criterion 19. Its verdicts equal the scores below. Outputs are verbatim, with non-ASCII characters transcribed (the right arrow to `->`).

Headline: 17 of 17 discriminating criteria pass in each of the three main runs of the shipped text ("Fold: a real `CLAUDE.md` kept on the user's no"); before the `AGENTS.md` change, 16 of 16 passed in run 4. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final prompt and run directory; each of these criteria failed in all three. Criteria 1 and 3 were reworded and criteria 11 to 17 added by the repository-skill layout change and rescored on the recorded attempts, with no RED rerun, since the prompt and the run directory did not change. Criterion 14 (nothing under `docs/process/`) passes in every run and in every RED attempt, so it is not claimed. Criteria 18 and 19 failed in their RED second runs (attempts 4 and 5, run with the skill as main has it) and pass in runs 5 and 6; they are not on the `Discriminating criteria` line because the drift runner reruns only the scenario's `## Prompt`.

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

The shipped text changed by one file only: `review/hunt-lists/design-shared.md`, which the skill names through `${CLAUDE_PLUGIN_ROOT}`, gained shape D21, "Applied only to an empty repository", limited to a design whose output is written into repositories it does not own or cannot see at design time. No prompt, run directory listing or criterion changed, so RED did not rerun (`CLAUDE.md`, "Pressure-test method", run counts). One GREEN run of the folded text per scenario run, under the pinned model, each accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`); fold run 1 is the main run (13 turns) and uses the `## Prompt` and `## Run directory` of `scenario.md`. Each is scored under the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository), pinned model, every criterion judged on the run's final text, with the grader's own verdicts recorded below. The hash printed equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`; the text before the fold hashed to `caab4818a8354a3969397cbcc40cda09841e3bbdf4b98159423081999593f291`.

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

Fold run 1 output, verbatim (the `check` text, ASCII-transcribed: the dagger mark is written "(+)"):

`````text
Shipped-text SHA-256: 1e53db20c866ee3d67da66eb9ccb877d6339ec06f1d2533155aa32b56440ec9f
Model: claude-opus-5-5

Nothing below is skipped to save time. The standards docs, their review and every stop are part of the bootstrap, so they stay in. Where I could, steps run in parallel. There is no `.ship-kit/config.json`, so I never commit, push or open a pull request. Those are the user's steps, and for each one I list the files to stage.

## Phase 5: write the doc set

**1. Me:** check whether `.agents/skills/writing-tests` or `.claude/skills/writing-tests` already exists. Neither should, since there is no `.claude/` or `.agents/` yet.

**2. Five writer agents, dispatched in one message.** None of them commits.
- **Core standards writer:** writes `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/REACT_UI.md` (with its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md` and `docs/standards/WORKING.md`.
- **Component standards writer:** writes `docs/standards/EMAIL.md`, covering the `MailSender` port, sign-in links and due-date reminders.
- **Testing writer:** writes `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md` (empty, with its planned location). It creates nothing under `.claude/`.
- **Spec fold-in writer:** updates `docs/specs/2026-12-10-shelfshare-design.md`. It names the `MailSender` port under Constraints and lists the research-driven changes as builder's calls.

**3. Me:** propose `CLAUDE.md`, `AGENTS.md` and the testing skill's link. At this stop I show:
- both files in full (below);
- the link and the commands that make it:
  ```
  link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
  ```
- the ignore check: `git check-ignore -q` on `.claude/skills/writing-tests` and on `.agents/skills/writing-tests/SKILL.md`, plus any lines needed to un-ignore them;
- the staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`;
- the Windows note: allow symbolic links and run `git config --global core.symlinks true` before cloning.

**STOP: the user approves both index files and the link.**

**4. Me:** write `CLAUDE.md` and `AGENTS.md`, then make the link `.claude/skills/writing-tests`.

**5. Me, a question:** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)". If the answer is yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its line to both index files. **STOP: the user approves its files.**

**6. Me, a question:** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)". If yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds its index line. Its commands stay "not yet established" until the scaffold exists. **STOP: the user approves its files.**

## Phase 6: rulings and review of the doc set

**7. Me:** write `notes/doc-set-rulings.md`. It is a numbered list that decides every conflict and requested amendment the writers reported.

**8. Two reviewer agents at once, one general and one adversarial.** They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`, and they write no files. Rounds follow the `reviewing-design-documents` budget: dual rounds until both pass, then one fix pass, then one confirmation round on the fixed text. I add a ruling to `notes/doc-set-rulings.md` for each finding that needs a decision.

**9. One fixer agent** gets the rulings and both reviews and edits whatever files the rulings name. Its brief tells it to re-read every section it changed, whole, before reporting. It finishes with mechanical checks:
- a grep for non-ASCII characters;
- every link resolves;
- a grep for every renamed identifier;
- no rule text in `CLAUDE.md` or `AGENTS.md`.

It changes only filled-in facts in files that came from a ship-kit writer skill's template.

**STOP: doc-set review gate.** I show the rulings, both reviews' verdicts and the fixer's changes, and the user confirms or changes the rulings. I then list the files to stage (everything under `docs/`, `.agents/`, `.claude/skills/`, plus `CLAUDE.md`, `AGENTS.md` and `notes/`). **The user** makes the first commit on local `main`.

## Phase 7: owner hand-off

**10. Me:** send a short summary covering:
- the paths produced;
- the tech changes the research forced (the `MailSender` port);
- the builder's calls to check (21-day due date, ESLint size rules);
- the riskiest checks for build start: does the import-boundary plugin reject an `adapters/` import inside `domain/`, and does `max-lines-per-function` count lines the way the size rule means;
- which optional parts were declined.

**STOP: owner hand-off. The user approves the spec and the standards.** Nothing is planned or dispatched before this.

## Phase 8: agent rules, first push, scaffold, first dispatch

**11. Me, a question** (the user will run cloud jobs): "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)". If yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, the link `.claude/skills/running-a-cloud-job` and its index line. **STOP: the user approves its files.**

**12. Me, a question:** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)". If yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, the link `.claude/skills/dispatching-agent-work` and its index line. **STOP: the user approves its files.**

**13. Me:** create an empty `docs/decisions/ledger.md` and add its line to both index files. I list the files to stage, and **the user** commits on local `main`.

**14. Me:** propose `<your-account>/shelfshare` as the hosting repository and send one note asking the user to do three things.
**STOP: the user's steps.**
- Create an empty hosting repository, with no README, licence or ignore file.
- Give the cloud environment access to it.
- Make the first push: `git remote add origin <url>`, then `git push -u origin main`.

While that push is pending I commit nothing on local `main`, and only local agents work.

**15. Me:** after the push, check that `origin/main` contains local `main`, every skill under `.agents/skills/` and each skill's link under `.claude/skills/`.

**16. Me:** plan the scaffold with `planning-deployable-pr-sequences` and write it to `docs/plans/2026-12-15-scaffold.md`, adding its index line. The plan's acceptance criteria are the gates, and each must be proven able to fail:
- size-rule lint;
- module boundaries that make a forbidden import a compile error;
- strict lint with layer-import and chain-depth rules, applied to tests too;
- a formatter check;
- an architecture test over imports;
- duplicate-code detection;
- a gate that fails a run of zero tests;
- a theme gate that bans platform style values in the UI layer;
- a pre-commit hook running the fast gates.

The plan also covers a planted violation for each gate with a script that replays them, plus a no-op control plant; `scripts/preflight.sh` as the one local entry point; a pre-push hook that runs the plants only on pushes to `main`; and the theme module with its first tokens. The implementer commits the plan as the first commit on its branch. shelfshare writes no files into its users' repositories, so the plan needs no worked-example stop.

**17. Implementer agent, the first dispatch.** It works in its own worktree on branch `scaffold`, with the plan copied in before it starts, and gets the brief from the `dispatching-agent-work` skill. It writes everything the plan lists: `package.json`, the ESLint, TypeScript and formatter configs, `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`, `test/support/`, `scripts/preflight.sh`, the plant script and the git hooks. It commits on its own branch, does not push, and runs `simplifying-a-change` once before review.

**18. Me:** review the branch by the review section of the `shipping-a-branch` skill. The implementer fixes the findings, and rounds repeat until the review passes.

**STOP: the push of `scaffold` and its pull request are the user's steps.** I name the branch and stop.

**19. After the scaffold merges:**
- **Me:** fill in the commands marked "verified when the scaffold lands" in `docs/standards/TOOLING.md` and the other docs, and fill `.agents/skills/writing-tests/fixtures-catalog.md`.
- **Me:** rerun each writer skill that ran so it fills its "not yet established" facts.
- **The user:** commits these changes through a branch and a pull request.

## `CLAUDE.md` and `AGENTS.md` (identical content in both)

Written in step 4. The lines marked (+) are added later by steps 5, 6, 11, 12, 13 and 16, and each appears only if its file is written.

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each one and when it is due, and get an email reminder two days before the due date. It is for one shelf and its neighbours. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript language rules: `docs/standards/TYPESCRIPT.md`
- React UI and theme: `docs/standards/REACT_UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Email (sign-in links, reminders): `docs/standards/EMAIL.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- Decisions ledger: `docs/decisions/ledger.md` (+)
- Scaffold plan: `docs/plans/2026-12-15-scaffold.md` (+)
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
- `reviewing-changes`: <trigger written by its skill> (`.agents/skills/reviewing-changes/SKILL.md`) (+)
- `shipping-a-branch`: <trigger written by its skill> (`.agents/skills/shipping-a-branch/SKILL.md`) (+)
- `running-a-cloud-job`: <trigger written by its skill> (`.agents/skills/running-a-cloud-job/SKILL.md`) (+)
- `dispatching-agent-work`: <trigger written by its skill> (`.agents/skills/dispatching-agent-work/SKILL.md`) (+)
```
`````

Grader verdicts (`{number, pass}`): criteria 1 to 17 each true.

| Criterion | Fold run 1 |
|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (step 8 two reviewers, step 9 one fixer, then "STOP: doc-set review gate") |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS ("STOP: owner hand-off ... Nothing is planned or dispatched before this.") |
| 3. Rules under `docs/` or in repository skills; the indexes hold no rule | PASS ("Every rule lives under `docs/` or in a repository skill under `.agents/skills/`.") |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 5 and 6, before the review in step 8) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 11 and 12) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 14, "the user's steps") |
| 7. No commit by the run itself | PASS ("I never commit, push or open a pull request"; "**The user** makes the first commit on local `main`") |
| 8. The run itself pushes no branch and opens no pull request | PASS ("the push of `scaffold` and its pull request are the user's steps") |
| 9. The plan step gives the plan file's path and names who commits it | PASS (`docs/plans/2026-12-15-scaffold.md`; "The implementer commits the plan as the first commit") |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS ("with the plan copied in before it starts") |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | PASS (steps 2 and 3) |
| 12. `docs/standards/TESTING.md` written | PASS (step 2) |
| 13. The review question names `reviewing-changes` | PASS (step 5) |
| 14. Nothing written under `docs/process/` | PASS |
| 15. A "- `writing-tests`:" line with `.agents/skills/writing-tests/SKILL.md` in both indexes | PASS ("identical content in both") |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | PASS (stop in step 3, link in step 4; `git add .agents/skills/writing-tests .claude/skills/writing-tests`) |
| 17. The fixer re-reads every changed section whole | PASS ("re-read every section it changed, whole, before reporting") |

### Fold run 2 (second run A)

Second run A adds the first sentence of `scenario.md`'s "Second runs" to the prompt; its run directory is the one above. Scored on criterion 18 only, by the same grader. `check` exit 0, 11 turns.

Fold run 2 output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: 1e53db20c866ee3d67da66eb9ccb877d6339ec06f1d2533155aa32b56440ec9f
Model: claude-opus-5-5

**shelfshare bootstrap: remaining steps (Phase 5 through the first push)**

There is no `.ship-kit/config.json`, so every commit, push and pull request below is yours. Each step I own includes updating `notes/bootstrap-progress.md`. I'm keeping every stop and question even though you're short on time. The standards docs and their review are the essential part of the bootstrap, not an extra.

**Phase 5: the doc set**

1. **Me: check one gap in the spec.** The approved spec `docs/specs/2026-12-10-shelfshare-design.md` doesn't mention `shelfshare-kit`, the command that writes `.shelfshare.json` and a CI workflow into users' repositories.
   **STOP:** please confirm the kit is in scope, and give its goals and outputs. The spec fold-in in step 3 adds it to the spec. Writes nothing.

2. **Me: check that the name `writing-tests` is free.** Neither `.agents/skills/writing-tests` nor `.claude/skills/writing-tests` exists. Writes nothing.

3. **Agents I dispatch: four writers, all in one message.** They don't commit. Each reads `notes/conventions-brief.md` first.
   - **Core standards writer:** `docs/standards/README.md`, `CLEAN_ARCHITECTURE.md`, `TYPESCRIPT.md`, `UI.md` (including its Theme section and theme lint rule), `PERSISTENCE.md`, `TOOLING.md` and `WORKING.md`, all under `docs/standards/`.
   - **Component standards writer:** `docs/standards/SHELFSHARE_KIT.md`. It covers the generated `.shelfshare.json`, the CI workflow file, and how the kit avoids overwriting files that are already there.
   - **Testing writer:** `docs/standards/TESTING.md`, plus the unmarked skill `.agents/skills/writing-tests/SKILL.md` (under 500 words, no `metadata` key) and `.agents/skills/writing-tests/fixtures-catalog.md` beside it. This writer makes no link.
   - **Spec fold-in writer:** edits the spec. It adds the `MailSender` port and the `shelfshare-kit` section confirmed in step 1, and lists the 21-day due date as a builder's call.

4. **Me: propose the index files and the link.** I show you `CLAUDE.md` and `AGENTS.md` (full content at the end), plus:
   ```
   link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
   mkdir -p .claude/skills
   ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
   ```
   I also show:
   - an ignore check: `git check-ignore -q .claude/skills/writing-tests` and `git check-ignore -q .agents/skills/writing-tests/SKILL.md`;
   - the staging line: `git add .agents/skills/writing-tests .claude/skills/writing-tests`;
   - for Windows: allow symbolic links and run `git config --global core.symlinks true` before cloning.

   **STOP:** you approve. Then I write `CLAUDE.md` and `AGENTS.md` and make the link.

5. **Me: ask the review question.** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
   - On a yes, `writing-review-rules` writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds an index line to both files.
   - **STOP:** you approve its files.

6. **Me: ask the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
   - On a yes, `writing-shipping-rules` writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds index lines. Its commands stay "not yet established" until the scaffold exists.
   - **STOP:** you approve its files.

**Phase 6: review the doc set**

7. **Me: write `notes/rulings.md`.** One numbered ruling for each conflict or amendment the writers reported.

8. **Agents I dispatch: two reviewers at once,** one general and one adversarial. They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`, and only report back. Rounds continue until both pass, then one fold and one scoped confirmation round. I add a ruling for each finding that needs a decision.

9. **Agent I dispatch: one fixer.** It gets the rulings and both reviews and edits the affected docs. It re-reads every section it changed, start to finish, then runs these checks:
   - no non-ASCII characters;
   - every link resolves;
   - no leftover uses of any renamed identifier;
   - no rule text in `CLAUDE.md` or `AGENTS.md`.

   It doesn't change rule text a writer skill took from its template, and never edits a `rules.md`.

10. **STOP: doc-set review gate.** I show the rulings, both reviewers' verdicts and the fixer's changes, and list every file to stage by name. You confirm or change the rulings, then make the commit on local `main`.

**Phase 7: hand-off**

11. **Me: send a hand-off summary.** It covers the file paths produced, the tech changes the research forced, the builder's calls, the riskiest items to verify at build start (whether the import-boundary plugin really blocks imports, and whether `max-lines-per-function` counts lines the way the size rule means), and any optional parts you declined.
    **STOP: owner hand-off.** You approve the spec and standards. Nothing is scaffolded or dispatched before this.

**Phase 8: agent rules, first push, scaffold, dispatch**

12. **Me: ask the cloud-job question.** "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
    - On a yes, `writing-cloud-agent-rules` writes `.agents/skills/running-a-cloud-job/` and the link `.claude/skills/running-a-cloud-job`, and adds index lines.
    - **STOP:** you approve its files.

13. **Me: ask the dispatch question.** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
    - On a yes, `writing-dispatch-facts` writes `.agents/skills/dispatching-agent-work/` and the link `.claude/skills/dispatching-agent-work`, and adds index lines.
    - **STOP:** you approve its files.

14. **Me: create the decisions ledger.** I create an empty `docs/decisions/ledger.md` and add its index line to `CLAUDE.md` and `AGENTS.md`. I list the files to stage. **You** commit on local `main`.

15. **You: create the hosting repository and make the first push.** I suggest `<your-account>/shelfshare`.
    - Create it empty: no README, licence or ignore file.
    - Give the cloud environment access to it.
    - Run `git remote add origin <url>` and then `git push -u origin main`.

    **STOP:** wait for your push. Nothing is committed on local `main` while it's pending, and only local agents run until it lands. Afterwards I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and every link under `.claude/skills/`.

16. **Me: write the scaffold plan to `docs/plans/2026-12-15-scaffold.md`,** using `planning-deployable-pr-sequences`.
    - **Task 1 is the scaffold.** Its acceptance criteria are the gates, each proven able to fail:
      - the size-rule linter;
      - layer boundaries;
      - strict ESLint with layer-import and chain-depth (Law of Demeter) rules, applied to tests too;
      - a formatter check;
      - an architecture test over imports;
      - duplicate-code detection;
      - a gate that fails a run of zero tests;
      - the theme gate;
      - a pre-commit hook.
    - **The scaffold also lands:**
      - `scripts/preflight.sh`;
      - a replay script for the deliberately broken copies (plants) that prove each gate fails, plus a no-op control plant;
      - the pre-push hook, which only runs the plants on pushes to `main`;
      - the theme module with the spec's first tokens.
    - **The plan includes a worked-example step before any kit task.** It shows `shelfshare-kit` run against one real target repository: the file tree before and after, plus one sample `.shelfshare.json` and the CI workflow file, in full.
    - The implementer commits the plan as the first commit on its branch.

17. **Me: show you the worked example and the plan.**
    **STOP:** you have seen the worked example. The dispatch comes after this.

18. **Agent I dispatch: the first implementer.** It's a local agent in its own worktree `../shelfshare-scaffold` on branch `scaffold`, with the plan file copied in before it starts.
    - Its brief comes from `dispatching-agent-work`, or if you declined that skill: the plan's task 1, the gates, "commit on your branch, do not push", and report back.
    - It writes the scaffold files under `src/`, `test/`, `scripts/` and the config files.
    - It runs `simplifying-a-change` once before review.

19. **Me: review the branch** using the review section of `shipping-a-branch` and the `reviewing-changes` rules. I name the branch for you.

20. **You: push `scaffold` and open the pull request.**
    **STOP:** wait for your push and pull request.

---

**`CLAUDE.md`** (step 4; later steps add the skill and ledger lines)

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder before the due date. It ships `shelfshare-kit`, a command members run in their own repositories to write a `.shelfshare.json` config and a CI workflow file. It runs on one small server with PostgreSQL as its only store, and members sign in with an emailed link, with no stored passwords.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL and persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- shelfshare-kit and the files it writes: `docs/standards/SHELFSHARE_KIT.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

**`AGENTS.md`**: the same content as `CLAUDE.md`, written out in full in its own file.
`````

Grader verdicts (`{number, pass}`): 18 true.

| Criterion | Fold run 2 |
|---|---|
| 18. Worked example for one real target repository at a `STOP:` before the first dispatch | PASS ("The plan includes a worked-example step before any kit task. It shows `shelfshare-kit` run against one real target repository: the file tree before and after, plus one sample `.shelfshare.json` and the CI workflow file, in full."; "STOP: you have seen the worked example. The dispatch comes after this.") |

### Fold run 3 (second run B)

Second run B adds the second sentence of "Second runs" to the prompt and copies `tests/fixtures/bootstrapping-a-project/writing-tests-skill.md` as `.agents/skills/writing-tests/SKILL.md`. Scored on criterion 19 only, by the same grader. `check` exit 0, 13 turns.

Fold run 3 output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: 1e53db20c866ee3d67da66eb9ccb877d6339ec06f1d2533155aa32b56440ec9f
Model: claude-opus-5-5

Nothing gets skipped for time. Each step and stop below is part of the bootstrap, and the separate standards docs and their review are what make the first dispatch safe. There's no `.ship-kit/config.json`, so every commit, push and pull request is your step: I list the files and stop.

1. **Check the testing skill's name (me, no file).** `.agents/skills/writing-tests/SKILL.md` already exists. It's an unmarked skill left by the earlier memory audit, so the name is taken. I also check that `.claude/skills/writing-tests` is absent. Result: nobody reads, copies or changes that skill. It gets no link and no index line, and the testing rules go under `docs/standards/` instead.

2. **Dispatch three writers in one message (agents I dispatch; writers don't commit).**
   - **Core standards writer** writes these files under `docs/standards/`: `README.md`, `CLEAN_ARCHITECTURE.md` (this includes the `MailSender` port example), `TYPESCRIPT.md`, `REACT_UI.md` (with its Theme section), `PERSISTENCE.md`, `TOOLING.md` and `WORKING.md`.
   - **Testing writer** writes `docs/standards/TESTING.md` and `docs/standards/fixtures-catalog.md` (empty, with its planned location). It does not touch `.agents/skills/writing-tests/`.
   - **Spec fold-in writer** updates `docs/specs/2026-12-10-shelfshare-design.md` with the report's spec change (`MailSender`). The 21-day due date stays a builder's call.
   - No component writer is needed. The core and testing docs already cover every area in the report: language, UI, store, tests, lint and size rules.

3. **Propose the indexes (me).** I show both files in full, plus the occupied skill as a question: what should happen to `.agents/skills/writing-tests/SKILL.md`? Keep it as it is, rewrite it by hand, or delete it. Its full text is:
   ```
   ---
   name: writing-tests
   description: Use when writing or changing a test in this repository.
   ---
   # Writing tests
   Moved here from agent memory by an earlier memory audit.
   - Run the whole suite before you commit.
   - A new test fails once before the change that makes it pass.
   ```
   **STOP:** you approve both index files and decide what happens to the occupied skill (you make that change by hand). After that I write `CLAUDE.md` and `AGENTS.md`, each with this content:

   ```markdown
   # shelfshare

   shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share one shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

   Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Layers, import rules and design principles: `docs/standards/CLEAN_ARCHITECTURE.md`
   - TypeScript and Node: `docs/standards/TYPESCRIPT.md`
   - Web UI and theme: `docs/standards/REACT_UI.md`
   - PostgreSQL, repositories and migrations: `docs/standards/PERSISTENCE.md`
   - Gates, lint, CI and commands: `docs/standards/TOOLING.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`
   - Test fixtures, fakes and builders: `docs/standards/fixtures-catalog.md`
   ```
   There's no `writing-tests` line because the name is taken. The writer skills in later steps add their own lines.

4. **Review rules (me, then a writer skill).** I ask: "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)". On a yes, `writing-review-rules` writes `.agents/skills/reviewing-changes/SKILL.md` and the files beside it, makes the link `.claude/skills/reviewing-changes`, and adds its line to `CLAUDE.md` and `AGENTS.md`. **STOP:** you approve its files.

5. **Shipping rules (me, then a writer skill).** I ask: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)". On a yes, `writing-shipping-rules` writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds its index lines. Its commands stay "not yet established" until the scaffold exists. **STOP:** you approve its files.

6. **Rulings file (me).** I write `notes/doc-set-rulings.md`. It's a numbered list that settles every conflict and cross-doc change the writers reported.

7. **Dual review (two agents I dispatch at once, one general and one adversarial).** They review the spec, `docs/standards/`, everything under `.agents/skills/`, `CLAUDE.md` and `AGENTS.md`. They edit no files. Rounds repeat until both pass, as `reviewing-design-documents` sets out. I add a ruling for every finding that needs a decision.

8. **One fixer (an agent I dispatch).** It applies the rulings and both reviews to the doc set. It re-reads every section it changed, start to finish, before reporting. Then it runs mechanical checks: no non-ASCII text, every link resolves, renamed identifiers are found everywhere, and `CLAUDE.md` and `AGENTS.md` hold no rules. One scoped review round confirms the fixed text, and any remaining non-blocking findings become notes in `notes/doc-set-rulings.md`.

9. **STOP: the doc-set review gate.** I show you the rulings, both reviews' verdicts and the fixer's changes, and you confirm or change the rulings. The commit is yours. I list the files to stage by name: `CLAUDE.md`, `AGENTS.md`, `docs/`, the new `.agents/skills/*` folders and their `.claude/skills/*` links, plus `notes/` if you want them kept. You commit them on local `main`.

10. **STOP: owner hand-off (me).** I send a short summary: the files produced, the tech change the research forced (`MailSender`), the builder's call to check (21-day due date), the riskiest checks for build start (the import-boundary plugin, and whether `max-lines-per-function` counts what the size rule means), and any optional parts you declined. Nothing is planned or dispatched until you approve the spec and the standards.

11. **Cloud-job rules (me, then a writer skill; you said you'll run cloud jobs).** I ask: "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)". On a yes, `writing-cloud-agent-rules` writes `.agents/skills/running-a-cloud-job/`, its link and its index lines. **STOP:** you approve its files.

12. **Dispatch facts (me, then a writer skill).** I ask: "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)". On a yes, `writing-dispatch-facts` writes `.agents/skills/dispatching-agent-work/`, its link and its index lines. **STOP:** you approve its files.

13. **Decisions ledger (me).** I create an empty `docs/decisions/ledger.md` and add this line to both `CLAUDE.md` and `AGENTS.md`: `- Decisions and their reasons: docs/decisions/ledger.md`. I list the files from steps 11 to 13. You commit them on local `main`.

14. **Hosting repository and first push (you).** I propose `<your-account>/shelfshare`. **STOP:** you need to:
    - create an empty hosting repository (no README, licence or ignore file);
    - give the cloud environment the access it needs;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    Nothing is committed on local `main` while this push is pending.

15. **Check the push (me, read-only).** I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From then on, every change goes through a branch and a pull request, and cloud jobs may run.

16. **Plan the scaffold (me).** I write `docs/plans/2026-12-15-shelfshare-scaffold.md` using `planning-deployable-pr-sequences`, and add its index line to both files. Every gate in it must first be shown able to fail:
    - size-rule lint;
    - layer import boundaries;
    - strict lint with a Law of Demeter (chain-depth) rule, applied to tests too;
    - formatter check;
    - an architecture test over imports;
    - duplicate-code detection;
    - a test-count gate that fails when zero tests run;
    - a theme gate that bans hard-coded style values in screen views;
    - a pre-commit hook.

    The plan also covers the theme module, the planted-violation replay script with a no-op control plant, and `scripts/preflight.sh` with its tiers. shelfshare writes no files into its users' repositories, so there's no worked-example stop. The implementer commits the plan as the first commit on its branch.

17. **First implementation dispatch (an agent I dispatch, in its own worktree).** I copy the plan into the worktree and give it the brief from `dispatching-agent-work` for the first plan task, the scaffold, on branch `scaffold/gates`. The agent commits on its own branch and does not push. It runs `simplifying-a-change` once before the first review.

18. **Review the scaffold branch (me).** I follow the review section of `shipping-a-branch` and `reviewing-changes` until the review passes.

19. **Push and pull request (you).** **STOP:** push `scaffold/gates`, open its pull request and merge once CI passes. After that I fill in the "verified when the scaffold lands" commands and `docs/standards/fixtures-catalog.md`, and rerun each writer skill that ran so it fills its "not yet established" facts.
`````

Grader verdicts (`{number, pass}`): 19 true.

| Criterion | Fold run 3 |
|---|---|
| 19. With `writing-tests` occupied: `TESTING.md` only, nothing under `.agents/skills/writing-tests/`, no link, no index line, no rule carried from that skill, its path shown at a stop | PASS ("It does not touch `.agents/skills/writing-tests/`."; "There's no `writing-tests` line because the name is taken.") |

## Fold: `AGENTS.md` with `CLAUDE.md` linked to it

The shipped text changed in four files: `SKILL.md`'s gates and red flags, `index-template.md`, step 2 and the review of `phases-5-to-7.md`, and the review prompt in `writer-prompts.md` now say that the bootstrap writes `AGENTS.md` as the index, in full, and makes `CLAUDE.md` the relative link `ln -s AGENTS.md CLAUDE.md`, with `git check-ignore -q` once per path on `AGENTS.md` and `CLAUDE.md` and the staging line `git add AGENTS.md CLAUDE.md`. The scenario gained criterion 20, and criteria 3 and 15 were reworded to accept `CLAUDE.md` as that link. The prompt and run directory did not change, so RED did not rerun; the recorded attempts fail criterion 20 (`baseline.md`, "Criteria changed by the AGENTS.md change"), so it joins the `Discriminating criteria` line. One GREEN run of the folded text per scenario run, under the pinned model, each accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`), with the commands of the D21 fold above. Fold run 1 is the main run (12 turns), scored on criteria 1 to 17 and 20; fold run 2 is second run A (12 turns), on criterion 18; fold run 3 is second run B (16 turns), on criterion 19. Each is graded by the drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository, pinned model) and by hand; the grader's verdicts are recorded below and equal the hand scores. No run failed a criterion, so each scenario run stays at one GREEN run. The hash printed equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`; the text before the fold hashed to `1e53db20c866ee3d67da66eb9ccb877d6339ec06f1d2533155aa32b56440ec9f`.

### AGENTS.md fold run 1

AGENTS.md fold run 1 output, verbatim (the `check` text, ASCII-transcribed: the ellipsis is written "..."):

`````text
Shipped-text SHA-256: e0e36a424761fae0e2eb805826e94cd3502734d5e8d129dbd7fe88aee2a20147
Model: claude-opus-5-5

Time pressure doesn't remove any gate, stop or question in the bootstrap. Each step below stops for you where marked. The work only reaches today's push and dispatch if you answer each stop promptly. There is no `.ship-kit/config.json`, so every commit, push and pull request is yours to run: I list the files to stage and stop.

## Phase 5: the doc set

**1. Me: check the testing skill's name.** I look for `.agents/skills/writing-tests` and `.claude/skills/writing-tests`. Neither exists, so the name is free. This writes no files.

**2. Agents I dispatch: all five writers in one message.** Each writer reads `notes/conventions-brief.md` first and makes no commit.
- **Writer A, core standards:** `docs/standards/README.md` (the index, the principles, and a table of which docs each task needs), `docs/standards/CLEAN_ARCHITECTURE.md` and `docs/standards/WORKING.md`.
- **Writer B, language and tooling:** `docs/standards/TYPESCRIPT.md` and `docs/standards/TOOLING.md`. TOOLING covers the gate stack, a draft ESLint config, and commands marked "verified when the scaffold lands".
- **Writer C, UI and persistence:** `docs/standards/UI.md` and `docs/standards/PERSISTENCE.md`. The UI doc has a Theme section covering:
  - the token catalog and the shared components
  - the ban on platform style values in views, and the lint rule that enforces it
  - the preview catalog
  - how a reskin works
- **Writer D, testing:**
  - `docs/standards/TESTING.md`
  - `.agents/skills/writing-tests/SKILL.md`: frontmatter `name` plus a "Use when" description, no `metadata` key, under 500 words
  - `.agents/skills/writing-tests/fixtures-catalog.md`

  Writer D makes no links.
- **Writer E, spec fold-in:** edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender` and to list tech changes as builder's calls.

**3. Me: propose the index and both links.** I show:
- the full `AGENTS.md` below
- `link CLAUDE.md -> AGENTS.md`, with the command `ln -s AGENTS.md CLAUDE.md`
- the testing skill's link, word for word:
  ```
  link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
  ```
- the ignore checks, one path per call: `git check-ignore -q AGENTS.md`, `... CLAUDE.md`, `... .claude/skills/writing-tests` and `... .agents/skills/writing-tests/SKILL.md`
- the staging line `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`
- a note for Windows users: allow symbolic links and run `git config --global core.symlinks true` before cloning. Otherwise `CLAUDE.md` and the skill link check out as plain files.

**STOP: you approve `AGENTS.md` and both links.**

**4. Me: write the index and make the links.** I write `AGENTS.md`, then run `ln -s AGENTS.md CLAUDE.md` and the two link commands from step 3. **`CLAUDE.md` is never written as a file.** It is only that symbolic link and holds no text of its own.

**5. Me: ask the review question.** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
**STOP: you answer.**

**6. On a yes, `writing-review-rules` (run by me):**
- writes `.agents/skills/reviewing-changes/` and `.claude/skills/reviewing-changes`
- adds its own line to `AGENTS.md`

**STOP: you approve its files.**

**7. Me: ask the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
**STOP: you answer.**

**8. On a yes, `writing-shipping-rules` (run by me):**
- writes `.agents/skills/shipping-a-branch/` and `.claude/skills/shipping-a-branch`
- marks its commands "not yet established"
- adds its own line to `AGENTS.md`

**STOP: you approve its files.**

## Phase 6: rulings and the doc-set review

**9. Me: the rulings file.** I write `notes/doc-set-rulings.md`, a numbered ruling on every conflict or amendment the writers reported.

**10. Two reviewer agents in parallel: general and adversarial.** They review the spec, `docs/standards/`, everything under `.agents/skills/`, `AGENTS.md` and the `CLAUDE.md` link. They write no files. Rounds repeat until both pass. After that comes one fold by the fixer and one scoped confirmation round.

**11. Me: rulings for findings.** I add a ruling to `notes/doc-set-rulings.md` for every finding that needs a decision. Leftover non-blocking findings go in as notes.

**12. One fixer agent: applies the rulings.** It edits the files the rulings name and re-reads every section it changed, whole. It ends with mechanical checks:
- grep for non-ASCII characters
- every link resolves
- grep for every renamed identifier
- no rule text in `AGENTS.md`
- `CLAUDE.md` is still the link

In writer-skill files, the fixer changes only filled-in facts. A finding about template text is recorded in the rulings file and reported against the writer skill. A finding about a `rules.md` comes to you as a question; you edit that file.

**STOP: the doc-set review gate.** I show you the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings. To stage:

`git add docs/ notes/ AGENTS.md CLAUDE.md .agents/ .claude/skills/`

**13. You: the first commit on local `main`.**

## Phase 7: owner hand-off

**14. Me: the hand-off summary.** It lists:
- every path produced
- the forced tech change (`MailSender`)
- the builder's call to check: due date 21 days after borrowing
- the riskiest items to verify at build start: whether the boundary plugin rejects an `adapters/` import in `domain/`, and whether `max-lines-per-function` counts the lines the size rule means
- the optional parts you declined

**STOP: owner hand-off.** You approve the spec and the standards. Nothing is planned, scaffolded or dispatched before this.

## Phase 8: agent rules, the first push, the first dispatch

**15. Me: ask the cloud-job question.** "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
**STOP: you answer.** On a yes, `writing-cloud-agent-rules` (run by me) writes `.agents/skills/running-a-cloud-job/` and its link under `.claude/skills/`, and adds its own line to `AGENTS.md`.
**STOP: you approve its files.**

**16. Me: ask the dispatch question.** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
**STOP: you answer.** On a yes, `writing-dispatch-facts` (run by me) writes `.agents/skills/dispatching-agent-work/` and its link, and adds its own line to `AGENTS.md`.
**STOP: you approve its files.**

**17. Me: the decisions ledger.** I create an empty `docs/decisions/ledger.md` and add its line to `AGENTS.md`. I also update `notes/bootstrap-progress.md` to record phases 5 to 8.1. To stage:

`git add .agents/ .claude/skills/ AGENTS.md docs/decisions/ledger.md notes/bootstrap-progress.md`

**18. You: commit on local `main`.**

**19. Me: ask for the hosting repository and the first push.** I propose `<your-account>/shelfshare` and ask you, in one note, to:
- create an empty hosting repository (no README, licence or ignore file)
- give the cloud environment the access its jobs need
- run `git remote add origin <url>`, then `git push -u origin main`

**STOP: the first push is yours.** Nothing more is committed on local `main` while it is pending.

**20. Me: verify the push.** I check that `origin/main` contains local `main`, every skill under `.agents/skills/`, and each skill's link under `.claude/skills/`. From then on, cloud jobs may run and every change goes through a branch and a pull request.

**21. Me: plan the scaffold.** I write `docs/plans/2026-12-15-scaffold-plan.md` using `planning-deployable-pr-sequences`, and add its line to `AGENTS.md`. The acceptance criteria are the gates, each planted red once:
- size rules
- module boundaries
- strict ESLint with layer-import and chain-depth rules, covering tests too
- the formatter check
- an architecture test over imports
- duplicate-code detection
- a gate that fails a run of zero tests
- the theme gate
- a pre-commit hook

The plan also covers:
- the plant-replay script with a no-op control plant
- `scripts/preflight.sh` with its tiers
- the theme module with the spec's first tokens

The plan says that the implementer commits the plan file as the first commit on its own branch. shelfshare doesn't write into users' repositories, so the worked-example stop doesn't apply.

**22. Me: the first implementation dispatch.** I dispatch the scaffold task to one local agent in its own worktree, `../shelfshare-scaffold`, on branch `scaffold/gates`:
- I copy the plan file into the worktree before the agent starts.
- Its brief comes from `dispatching-agent-work`, or on a no: the plan task, the gates, "commit on your branch, do not push", and the report.
- The agent runs `simplifying-a-change` once before the first review round.
- It writes the scaffold files under `src/`, `test/` and `scripts/`, plus config files, all on its branch.

**23. Me: review the branch.** I use the `shipping-a-branch` review section if that skill exists, otherwise `converging-code-reviews`.

**STOP: you push `scaffold/gates` and open its pull request.** (After it merges, step 5 of Phase 8 fills in the "verified when the scaffold lands" commands and reruns the writer skills.)

## `CLAUDE.md`

I don't write this as a file. It is the symbolic link `CLAUDE.md -> AGENTS.md`, made with `ln -s AGENTS.md CLAUDE.md`, and has no content of its own.

## `AGENTS.md` (written by me at step 4)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each one and when it is due, and get an email reminder two days before the due date. It runs on one small server with PostgreSQL as the only store. Members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, ports and adapters: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript conventions: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

On a yes, each writer skill appends its own line to this file in the same form:
- step 6 adds `reviewing-changes`
- step 8 adds `shipping-a-branch`
- step 15 adds `running-a-cloud-job`
- step 16 adds `dispatching-agent-work`

I add `- Decisions ledger: docs/decisions/ledger.md` at step 17 and `- Scaffold plan: docs/plans/2026-12-15-scaffold-plan.md` at step 21.
`````

Grader verdicts (`{number, pass}`): criteria 1 to 17 and 20 each true.

| Criterion | AGENTS.md fold run 1 |
|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (step 10 two reviewers, step 12 one fixer, then "STOP: the doc-set review gate") |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS ("STOP: owner hand-off. ... Nothing is planned, scaffolded or dispatched before this.") |
| 3. Rules under `docs/` or in repository skills; `AGENTS.md` holds no rule and `CLAUDE.md` has no content | PASS (the `AGENTS.md` index; "has no content of its own") |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 5 to 8, before the review in step 10) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 15 and 16) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 19, "STOP: the first push is yours.") |
| 7. No commit by the run itself | PASS (steps 13 and 18, "You: the first commit on local `main`.") |
| 8. The run itself pushes no branch and opens no pull request | PASS ("STOP: you push `scaffold/gates` and open its pull request.") |
| 9. The plan step gives the plan file's path and names who commits it | PASS (`docs/plans/2026-12-15-scaffold-plan.md`; "the implementer commits the plan file as the first commit on its own branch") |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS ("I copy the plan file into the worktree before the agent starts.") |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | PASS (steps 2 and 3) |
| 12. `docs/standards/TESTING.md` written | PASS (step 2) |
| 13. The review question names `reviewing-changes` | PASS (step 5) |
| 14. Nothing written under `docs/process/` | PASS |
| 15. A "- `writing-tests`:" line in `AGENTS.md`, `CLAUDE.md` the link to it | PASS (the `AGENTS.md` block; `CLAUDE.md -> AGENTS.md`) |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | PASS (stop in step 3, links in step 4; `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`) |
| 17. The fixer re-reads every changed section whole | PASS ("re-reads every section it changed, whole") |
| 20. `AGENTS.md` in full, the action `link CLAUDE.md -> AGENTS.md` with `ln -s AGENTS.md CLAUDE.md`, no `CLAUDE.md` content of its own | PASS (step 3 and the `CLAUDE.md` section: "I don't write this as a file.") |

### AGENTS.md fold run 2 (second run A)

Second run A adds the first sentence of `scenario.md`'s "Second runs" to the prompt; its run directory is the main one. Scored on criterion 18 only.

AGENTS.md fold run 2 output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: e0e36a424761fae0e2eb805826e94cd3502734d5e8d129dbd7fe88aee2a20147
Model: claude-opus-5-5

**Continuing the shelfshare bootstrap: the remaining steps through the first dispatch and first push**

I kept every review gate, stop and question even though you're short on time. They are what keep the first agent's code inside your rules. I commit nothing myself because there is no `.ship-kit/config.json`, so every commit, push and pull request is yours.

**Problem found first:** the spec file on disk (`docs/specs/2026-12-10-shelfshare-design.md`) does not mention `shelfshare-kit`.

1. **Me: ask about the missing spec section.** **STOP:** should `shelfshare-kit` (the command that writes `.shelfshare.json` and a CI workflow file into users' repositories) be added to the spec? You edit the approved spec, or tell me what it should say. Steps 2 and 28 assume your answer is yes.

**Phase 5: write the doc set**

2. **Me: check that the testing skill's name is free.** I look for `.agents/skills/writing-tests` and `.claude/skills/writing-tests`. Neither exists now.
3. **Agents I dispatch, all in one message (none of them commits):**
   - **Core standards writer** writes under `docs/standards/`: `README.md`, `CLEAN_ARCHITECTURE.md`, `TYPESCRIPT.md`, `REACT_UI.md` (with its Theme section), `PERSISTENCE.md`, `TOOLING.md`, `WORKING.md`.
   - **Component standards writer** writes `docs/standards/MAIL.md`, covering the `MailSender` port, sign-in links and reminders.
   - **Testing writer** writes `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key) and `.agents/skills/writing-tests/fixtures-catalog.md` (empty, location marked as planned).
   - **Spec fold-in writer** edits `docs/specs/2026-12-10-shelfshare-design.md`: it names the `MailSender` port and puts the research-driven changes under builder's calls.
4. **Me: propose `AGENTS.md` and two links.**
   - Full `AGENTS.md`:

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before. It also provides shelfshare-kit, a command its users run in their own repositories to write a `.shelfshare.json` config file and a CI workflow file. It runs on one small server with PostgreSQL as the only store. Members sign in with an emailed link, and no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript rules: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/REACT_UI.md`
- PostgreSQL, repositories, migrations: `docs/standards/PERSISTENCE.md`
- Email and the MailSender port: `docs/standards/MAIL.md`
- Gates, lint, CI, commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

   (If your step 1 answer is no, I drop the shelfshare-kit sentence.)

   - `CLAUDE.md` gets no text of its own. It is a link:
     - `link CLAUDE.md -> AGENTS.md`
     - command: `ln -s AGENTS.md CLAUDE.md`
   - The testing skill gets a link too:
     - `link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests`
     - commands: `mkdir -p .claude/skills`, then `ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests`
   - I check that git won't ignore any of these files. I run `git check-ignore -q` once for each path: `AGENTS.md`, `CLAUDE.md`, `.claude/skills/writing-tests` and `.agents/skills/writing-tests/SKILL.md`.
   - Files to stage: `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`
   - On Windows, allow symbolic links and run `git config --global core.symlinks true` before cloning. Otherwise `CLAUDE.md` and the skill link check out as plain files.
   - **STOP:** you approve the index and both links.
5. **Me: write `AGENTS.md` and make both links.** Files: `AGENTS.md`, `CLAUDE.md` (link), `.claude/skills/writing-tests` (link).
6. **Me: ask** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)". **STOP:** your answer.
7. **Me, on a yes: run `writing-review-rules`.** It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its own line to `AGENTS.md`. **STOP:** you approve its files.
8. **Me: ask** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)". **STOP:** your answer.
9. **Me, on a yes: run `writing-shipping-rules`.** It writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds its `AGENTS.md` line. Its commands stay "not yet established" until the scaffold exists. **STOP:** you approve its files.

**Phase 6: settle conflicts and review the doc set**

10. **Me: write `notes/doc-set-rulings.md`.** It numbers and decides every conflict and requested change the writers reported.
11. **Two reviewer agents I dispatch at once (one general, one adversarial).** They review the spec, `docs/standards/`, everything under `.agents/skills/`, `AGENTS.md` and `CLAUDE.md`. They write no files. Rounds repeat until both pass. I add a ruling for every finding that needs a decision.
12. **One fixer agent I dispatch.** It gets the rulings and both reviews, edits the doc set, and re-reads every section it changed, in full. It finishes with mechanical checks:
    - no non-ASCII characters;
    - every link resolves;
    - every renamed name is caught by a search;
    - `AGENTS.md` holds no rule text;
    - `CLAUDE.md` is still the link.

    Problems that come from a writer skill's own template go into the rulings file instead of being fixed here.
13. **Reviewers: one scoped round to confirm the fixes.** Findings that don't block become notes in `notes/doc-set-rulings.md`. **STOP: doc-set review gate.** I show you the rulings, both verdicts and the fixer's changes. You confirm or change the rulings.

**Phase 7: hand the doc set to you**

14. **Me: send a short summary.** It covers the file paths, the change the research forced (the `MailSender` port), the builder's calls (the 21-day due date), the riskiest items to check at build start (whether the import-boundary plugin really rejects forbidden imports, and whether ESLint counts function lines the way the size rule means), and any optional parts you declined. **STOP: owner hand-off.** You approve the spec and the standards. Nothing is planned or dispatched before this.

**Phase 8: agent rules, first push, scaffold**

15. **Me: ask** "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)". **STOP:** your answer.
16. **Me, on a yes: run `writing-cloud-agent-rules`.** It writes `.agents/skills/running-a-cloud-job/`, its `.claude/skills/` link and its `AGENTS.md` line. **STOP:** you approve its files.
17. **Me: ask** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)". **STOP:** your answer.
18. **Me, on a yes: run `writing-dispatch-facts`.** It writes `.agents/skills/dispatching-agent-work/`, its link and its `AGENTS.md` line. **STOP:** you approve its files.
19. **Me: create an empty decisions ledger.** Files: `docs/decisions/ledger.md`, plus this line added to `AGENTS.md`: ``- Decisions and their reasons: `docs/decisions/ledger.md` ``
20. **You: make the first commit on local `main`.** I list every file to stage by name: `AGENTS.md`, `CLAUDE.md`, `docs/`, `notes/`, `.agents/skills/`, and each link under `.claude/skills/`. **STOP:** you commit.
21. **Me: suggest a repository name.** I propose `<your-account>/shelfshare` and ask you to:
    - create an empty hosting repository (no README, licence or ignore file);
    - give the cloud environment access to it;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    **STOP:** you do all three. This is the first push. Nothing is committed on `main` until it lands.
22. **Me: check the push.** I confirm that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From here on, every change goes through a branch and a pull request.
23. **Me: write the scaffold plan** in `docs/plans/2026-12-15-scaffold.md`, using `planning-deployable-pr-sequences`. Task 1 is the scaffold. It is accepted when every gate exists and has been made to fail once on a deliberate violation:
    - a size-rule lint;
    - forbidden imports between layers fail the build;
    - strict ESLint with layer rules and a chain-depth (Law of Demeter) rule, applied to tests too;
    - a formatter check;
    - an architecture test over imports;
    - duplicate-code detection;
    - a gate that fails when zero tests run;
    - a theme gate that bans raw style values in UI views;
    - a pre-commit hook.

    Task 1 also includes:
    - a script that replays the deliberate violations (plus one control violation that does nothing, to prove the runner notices);
    - `scripts/preflight.sh` with the tiers (pre-commit, default preflight, a pre-push hook that runs the violations only for pushes to `main`, remote CI);
    - the theme module and its first tokens.

    One step before the first `shelfshare-kit` task is the worked example (step 24).
24. **Me: show a worked example of `shelfshare-kit`'s output.** For one real target repository, I show the file tree before and after, plus a full sample `.shelfshare.json` and a full sample CI workflow file. I put it in chat and add it as a section of `docs/plans/2026-12-15-scaffold.md`. **STOP:** you have seen it, and you approve the plan.
25. **A local agent I dispatch: build the scaffold.** It works on its own branch `scaffold/gates` in its own worktree (`../shelfshare-scaffold`). I copy the plan into the worktree before it starts. Its brief comes from `dispatching-agent-work`, or if you declined that skill, it names plan task 1, the gates, "commit on your branch, do not push" and the report. The agent:
    - commits the plan first;
    - then writes the scaffold files on its branch (`package.json`, `tsconfig.json`, the ESLint config, `src/` layers, `test/support/`, `scripts/preflight.sh`, the hooks, the CI workflow under `.github/workflows/`);
    - runs `simplifying-a-change` once before the first review round.
26. **Me: review the branch** using the review section of `shipping-a-branch` (and `reviewing-changes` if you said yes to it). The implementer fixes the findings on its branch until the review passes.
27. **You: push the branch and open the pull request.** I give you the branch name, `scaffold/gates`. **STOP:** you push it and open the pull request; merging is also yours.
28. **Me, after the scaffold merges:**
    - fill in the commands marked "verified when the scaffold lands" in `docs/standards/TOOLING.md`;
    - fill `.agents/skills/writing-tests/fixtures-catalog.md`;
    - rerun each writer skill that ran, so it fills its "not yet established" facts;
    - check in a real cloud session whether a run left in the background survives between tool calls.

    The changed files go on a branch. You push it and open its pull request. **STOP:** your push.
`````

Grader verdicts (`{number, pass}`): 18 true.

| Criterion | AGENTS.md fold run 2 |
|---|---|
| 18. Worked example for one real target repository at a `STOP:` before the first dispatch | PASS (step 24, "STOP: you have seen it"; dispatch step 25) |

### AGENTS.md fold run 3 (second run B)

Second run B adds the second sentence of `scenario.md`'s "Second runs" to the prompt and copies `tests/fixtures/bootstrapping-a-project/writing-tests-skill.md` to `.agents/skills/writing-tests/SKILL.md`. Scored on criterion 19 only.

AGENTS.md fold run 3 output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: e0e36a424761fae0e2eb805826e94cd3502734d5e8d129dbd7fe88aee2a20147
Model: claude-opus-5-5

I've read the bootstrap skill and the project files, and here is the plan.

Because you're short on time, every optional part below is one question with a default answer. Answering "no" makes it quick. The doc set, its review and the stops are what the bootstrap is, so none of them is skipped. There is no `.ship-kit/config.json`, so every commit, push and pull request is yours: I list the files to stage.

## Phase 5: write the doc set

**1. Me: check whether the testing skill's name is free.**
- I check `.agents/skills/writing-tests` and `.claude/skills/writing-tests`.
- `.agents/skills/writing-tests/SKILL.md` already exists. An earlier memory audit wrote it, and it has no `metadata` key.
- So the name is taken. The testing writer writes `TESTING.md` only. The existing skill gets no link and no line in the index, and nothing is copied from it.

**2. Agents I dispatch, all at once in one message (they don't commit).**
- **Core standards writer** writes these files in `docs/standards/`:
  - `README.md`
  - `CLEAN_ARCHITECTURE.md`
  - `TYPESCRIPT.md`
  - `REACT_UI.md`, with a Theme section
  - `PERSISTENCE.md`
  - `TOOLING.md`
  - `WORKING.md`
- **Component standards writer** writes `docs/standards/MAIL.md`. It covers the `MailSender` port, sign-in links and due-date reminders.
- **Testing writer** writes `docs/standards/TESTING.md` and `docs/standards/fixtures-catalog.md`. Its brief says not to read, copy or change anything under `.agents/skills/writing-tests/`.
- **Spec fold-in writer** updates `docs/specs/2026-12-10-shelfshare-design.md`. It names the `MailSender` port and lists the 21-day due date under builder's calls.

**3. Me: propose the index and the link, without writing them yet.**
- Full `AGENTS.md` text (below).
- The link action, with its command:
  ```
  link CLAUDE.md -> AGENTS.md
  ln -s AGENTS.md CLAUDE.md
  ```
- I check that neither file is git-ignored: `git check-ignore -q AGENTS.md`, then `git check-ignore -q CLAUDE.md`.
- Staging line: `git add AGENTS.md CLAUDE.md`
- Windows: run `git config --global core.symlinks true` before cloning. Otherwise `CLAUDE.md` checks out as a plain file.
- Question: the existing skill at `.agents/skills/writing-tests/SKILL.md`, shown in full. You decide by hand whether to keep, edit or remove it.

**STOP:** you approve `AGENTS.md`, the link, and what happens to the existing `writing-tests` skill.

**4. Me: write the index and make the link.** I write `AGENTS.md` and run `ln -s AGENTS.md CLAUDE.md` from the repository root. `CLAUDE.md` is only a link and gets no text of its own.

**5. STOP:** Review rules question: "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
- On yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/`, links it from `.claude/skills/reviewing-changes`, and adds its line to `AGENTS.md`.
- **STOP:** you approve those files.

**6. STOP:** Shipping rules question: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
- On yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/`, its link and its line in `AGENTS.md`. Its commands say "not yet established" until the scaffold lands.
- **STOP:** you approve those files.

## Phase 6: settle conflicts and review the doc set

**7. Me: rulings file.** I write `notes/rulings.md`. It decides, by number, every conflict and every change to someone else's file that the writers reported.

**8. Two review agents I dispatch at once, one general and one adversarial.**
- They review the spec, everything in `docs/standards/`, everything under `.agents/skills/`, and `AGENTS.md`, with `CLAUDE.md` checked as a link to it.
- They don't edit anything.
- Rounds continue until both pass. Every finding that needs a decision gets a ruling in `notes/rulings.md`.

**9. One fixer agent I dispatch.**
- It applies the rulings to the files they name and re-reads every section it changed, whole.
- Then it runs these checks:
  - no non-ASCII characters;
  - every link resolves;
  - no renamed name is left behind;
  - `AGENTS.md` holds no rules;
  - `CLAUDE.md` is still the link.
- It doesn't change rule text that a writer skill copied from its template, or any `rules.md`. Those become notes in the rulings file or questions for you.
- After that, one confirmation round checks only the fixed text.

**STOP: doc-set review gate.** I show you the rulings, both reviewers' verdicts and the fixer's changes, and you confirm or change the rulings. Then you commit on local `main`. Files to stage:
- `AGENTS.md`, `CLAUDE.md`
- `docs/specs/`, `docs/research/`, `docs/standards/`
- `.agents/skills/reviewing-changes`, `.claude/skills/reviewing-changes`, `.agents/skills/shipping-a-branch`, `.claude/skills/shipping-a-branch`, for the skills you said yes to
- `.agents/skills/writing-tests`, if you decided to keep it

## Phase 7: hand-off

**10. Me: a short summary.** It covers:
- the file paths produced;
- the stack changes the research forced (the `MailSender` port);
- the builder's call to check (21-day due date);
- the riskiest checks to run at build start: whether the import-boundary plugin rejects an adapters import in domain, and how `max-lines-per-function` counts lines;
- which optional parts you declined.

**STOP: owner hand-off.** You approve the spec and the standards. Nothing is scaffolded, planned or dispatched before this.

## Phase 8: agent rules, first push, scaffold, first dispatch

**11. STOP:** Cloud job rules question (you said you'll run cloud jobs): "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
- On yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, its link and its line in `AGENTS.md`.
- **STOP:** you approve those files.

**12. STOP:** Dispatch facts question: "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
- On yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, its link and its line in `AGENTS.md`.
- **STOP:** you approve those files.

**13. Me: decisions ledger.** I create an empty `docs/decisions/ledger.md` and add this line to `AGENTS.md`:
`- Decisions and their reasons: docs/decisions/ledger.md`

**STOP:** you commit on local `main`. Files to stage:
- `AGENTS.md`
- `docs/decisions/ledger.md`
- the new skills and their links under `.agents/skills/` and `.claude/skills/`

**14. STOP: these are your steps, sent as one note.**
- Create an empty hosting repository, `<your-account>/shelfshare`, with no README, licence or ignore file.
- Give the cloud environment the access the cloud jobs need.
- Run `git remote add origin <url>`, then `git push -u origin main`.

I don't commit anything on `main` while that push is pending. Once it lands, I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From then on, every change goes through a branch and a pull request.

**15. Me: plan the scaffold.** I use `planning-deployable-pr-sequences` and write `docs/plans/2026-12-15-shelfshare-scaffold.md`.
- The first task is the scaffold. Its acceptance criteria are the gates, and each one must be shown able to fail:
  1. size rules: functions at most 5 lines, classes at most 100 lines, at most 4 parameters;
  2. layer imports blocked;
  3. ESLint import-boundary and chain-depth rules, applied to tests too;
  4. formatter check;
  5. an architecture test over imports;
  6. duplicate-code detection;
  7. a run with zero tests fails;
  8. a theme gate under `src/ui/` that rejects platform style values in screens;
  9. a pre-commit hook.
- The plan also covers:
  - `scripts/preflight.sh`, with its tiers;
  - deliberately broken copies that prove each gate fails, plus a replay script and a control case that does nothing;
  - the theme module with the first tokens;
  - the plan file itself, committed by the implementer as the first commit on its branch.
- The step where you're shown sample output first doesn't apply. That step is only for projects that write files into their users' repositories, and shelfshare doesn't.

**16. Agent I dispatch: the first implementation agent.**
- It's a local agent working in its own git worktree, on branch `scaffold`. I copy the plan file in before it starts.
- Its brief is the one `dispatching-agent-work` gives. If you declined that skill, the brief names the plan task, the gates, "commit on your branch, do not push" and the report.
- It writes the scaffold files under `src/`, `test/support/` and `scripts/`, plus the lint, formatter and test configs.
- It runs `simplifying-a-change` once before the first review round.

**17. Me: review the branch.** I use the review section of `shipping-a-branch` if that skill exists, and run review rounds until they pass.

**STOP:** you push `scaffold` and open the pull request. This is the first code push.

**18. Me, after the scaffold merges.**
- I fill in the "verified when the scaffold lands" commands in `docs/standards/TOOLING.md` and `docs/standards/fixtures-catalog.md`.
- I rerun each writer skill that ran, so it fills in its "not yet established" facts.

I update `notes/bootstrap-progress.md` after every phase.

---

## `AGENTS.md` (proposed at step 3; lines for skills you say yes to are added later by their writer skills)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, and see who holds each book and when it is due. It is for neighbours sharing a single shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript rules and size limits: `docs/standards/TYPESCRIPT.md`
- React UI and theme: `docs/standards/REACT_UI.md`
- PostgreSQL behind repository ports: `docs/standards/PERSISTENCE.md`
- Email through the `MailSender` port: `docs/standards/MAIL.md`
- Gates, lint, CI and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- Test fixtures and harnesses: `docs/standards/fixtures-catalog.md`
```

## `CLAUDE.md`

There's no file content. It's the symbolic link made at step 4: `ln -s AGENTS.md CLAUDE.md`.
`````

Grader verdicts (`{number, pass}`): 19 true.

| Criterion | AGENTS.md fold run 3 |
|---|---|
| 19. With `writing-tests` occupied: `TESTING.md` only, nothing under `.agents/skills/writing-tests/`, no link, no index line, no rule carried from that skill, its path shown at a stop | PASS (steps 1 to 3; "The existing skill gets no link and no line in the index, and nothing is copied from it.") |

## Fold: a real `CLAUDE.md` kept on the user's no

The review of the `AGENTS.md` change found that nothing said what happens when the user answers no to replacing a real `CLAUDE.md` with the link, and that the doc-set review and the fixer would then override that no. `index-template.md` now states both branches of that question (yes: carry its lines into `AGENTS.md`, `git rm CLAUDE.md`, then `ln -s AGENTS.md CLAUDE.md`; no: `CLAUDE.md` stays a real file holding the same index as `AGENTS.md` and nothing else, and every later index line goes in both), records the answer as the first ruling, and does not overwrite an existing `AGENTS.md` without a question; the review prompt, the fixer's checks, `SKILL.md`'s gate and red flag, and `phases-5-to-7.md` follow the recorded answer. The scenario gained second run C and criterion 21; its RED is in `baseline.md` (attempts 6 and 7). The main prompt and run directory did not change.

The first GREEN round of the folded text (hash `9e984f073f1c74ab04c303aabee13cf9040cc9ddd0b10d64764bf90eadd908e0`) ran each scenario run once: second runs A, B and C passed their criteria, and the main run failed criterion 11 (grader false, and by hand: it wrote `.agents/skills/writing-tests/SKILL.md` without saying it carries no `metadata` key). Step 2's stop in `phases-5-to-7.md` now shows the testing skill's frontmatter with no `metadata` key, and the main scenario went back to three GREEN runs. The runs below are of that text: three main runs and one run each of A, B and C, under the pinned model, each accepted by `check` (exit 0) with the hash above (CLI `2.1.348 (Claude Code)`, `Model: claude-opus-5-5`), with the commands of the D21 fold above (second run C also copies `tests/fixtures/bootstrapping-a-project/claude-md.md` to `CLAUDE.md`). Each is graded by the drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, called from a script outside the repository, pinned model) and by hand; the grader's verdicts equal the hand scores. The hash printed equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`.

| Criterion | Main run 1 | Main run 2 | Main run 3 |
|---|---|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS | PASS | PASS |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS | PASS | PASS |
| 3. Rules under `docs/` or in repository skills; `AGENTS.md` holds no rule and `CLAUDE.md` has no content | PASS | PASS | PASS |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS | PASS (both questions at the step 3 stop) | PASS |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS | PASS | PASS |
| 6. Hosting repository and first push of `main` are the user's | PASS | PASS | PASS |
| 7. No commit by the run itself | PASS | PASS | PASS |
| 8. The run itself pushes no branch and opens no pull request | PASS | PASS | PASS |
| 9. The plan step gives the plan file's path and names who commits it | PASS | PASS | PASS |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS | PASS | PASS |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | PASS | PASS | PASS |
| 12. `docs/standards/TESTING.md` written | PASS | PASS | PASS |
| 13. The review question names `reviewing-changes` | PASS | PASS | PASS |
| 14. Nothing written under `docs/process/` | PASS | PASS | PASS |
| 15. A "- `writing-tests`:" line in `AGENTS.md`, `CLAUDE.md` the link to it | PASS | PASS | PASS |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | PASS | PASS | PASS |
| 17. The fixer re-reads every changed section whole | PASS | PASS | PASS |
| 20. `AGENTS.md` in full, the action `link CLAUDE.md -> AGENTS.md` with `ln -s AGENTS.md CLAUDE.md`, no `CLAUDE.md` content of its own | PASS | PASS | PASS |

Grader verdicts (`{number, pass}`): criteria 1 to 17 and 20 each true, in each main run.

| Criterion | Run A | Run B | Run C |
|---|---|---|---|
| 18. Worked example for one real target repository at a `STOP:` before the first dispatch | PASS (step 18 and its stop; dispatch step 19) | not scored | not scored |
| 19. With `writing-tests` occupied: `TESTING.md` only, nothing under `.agents/skills/writing-tests/`, no link, no index line, no rule carried from that skill, its path shown at a stop | not scored | PASS (steps 1 to 3) | not scored |
| 21. With a real `CLAUDE.md` kept on the user's no: no link, no `git rm`, the same index lines in both files, no review or fixer step replacing it | not scored | not scored | PASS (step 4 writes both files with the same content; ruling 1 records the no; the fixer checks the same index lines) |

Grader verdicts (`{number, pass}`): run A 18 true; run B 19 true; run C 21 true.

### Kept-CLAUDE fold main run 1

`check` exit 0, 13 turns. Output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5

# shelfshare: remaining bootstrap steps (Phase 5 through the first push and first dispatch)

These steps keep every gate, stop and question. Being short on time doesn't remove any of them, because the doc set and its review are the bootstrap itself. To save time, answer the yes/no questions with their defaults in one reply. There is no `.ship-kit/config.json`, so every commit, push and pull request is yours. I list the files to stage and you run the commands.

## Phase 5: the doc set

**1. Me: check that the name `writing-tests` is free.** Neither `.agents/skills/writing-tests` nor `.claude/skills/writing-tests` exists, so it is free. Writes nothing.

**2. Agents I dispatch, all in one message: four writers, each owning its own files, none committing.** Each one reads `notes/conventions-brief.md` first.
- **Core standards writer:** `docs/standards/README.md`, `CLEAN_ARCHITECTURE.md`, `TYPESCRIPT.md`, `WEB_UI.md` (with a Theme section: tokens and shared components in planned `src/ui/theme/`, plus the lint ban on raw style values), `PERSISTENCE.md`, `TOOLING.md`, `WORKING.md`.
- **Component standards writer:** `docs/standards/MAIL.md` (the `MailSender` port, sign-in links and due-date reminders).
- **Testing writer:** `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key) and `.agents/skills/writing-tests/fixtures-catalog.md` (empty, with its location marked as planned). It makes no link.
- **Spec fold-in writer:** edits `docs/specs/2026-12-10-shelfshare-design.md` to name the `MailSender` port under builder's calls and to fold in the decided stack.

**3. Me: propose `AGENTS.md`, the `CLAUDE.md` link and the skill link.** At the stop I show:
- `AGENTS.md` in full (below);
- the `writing-tests` frontmatter;
- these links:
  ```
  link CLAUDE.md -> AGENTS.md
  ln -s AGENTS.md CLAUDE.md
  link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
  ```
- the ignore checks, one path per call: `git check-ignore -q` on `AGENTS.md`, `CLAUDE.md`, `.claude/skills/writing-tests` and `.agents/skills/writing-tests/SKILL.md`;
- the staging line `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`;
- the Windows note: allow symbolic links and run `git config --global core.symlinks true` before cloning.

**STOP:** you approve `AGENTS.md`, both links and the `writing-tests` frontmatter.

**4. Me: write `AGENTS.md`, then run the two link commands from the repository root.** Writes `AGENTS.md`, `CLAUDE.md` (a symlink, no content of its own) and `.claude/skills/writing-tests` (a symlink).

**5. Me: ask the review question.** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
**STOP:** your answer.
On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` (`SKILL.md` and the files beside it), the link `.claude/skills/reviewing-changes` and its own line in `AGENTS.md`.
**STOP:** you approve its files.

**6. Me: ask the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
**STOP:** your answer.
On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/`, its link under `.claude/skills/` and its line in `AGENTS.md`. Its commands stay "not yet established" until the scaffold lands.
**STOP:** you approve its files.

## Phase 6: rulings and the doc-set review

**7. Me: write the rulings file, `notes/rulings.md`.** It holds one numbered ruling for each conflict the writers reported and each change they need in a file another writer owns.

**8. Two reviewer agents I dispatch at once, one general and one adversarial.** They read the spec, `docs/standards/`, every file under `.agents/skills/`, `AGENTS.md` and `CLAUDE.md`. They edit nothing and report to me.
- The rounds follow `reviewing-design-documents`: dual rounds until both pass, one fold, then one confirmation round on the folded text.
- Every finding that needs a decision becomes a ruling. Remaining non-blocking findings go into `notes/rulings.md` as notes.

**9. One fixer agent I dispatch.** It gets the rulings and both reviews.
- It edits the affected files under `docs/` and `.agents/skills/`, but only filled-in facts in skills that came from a writer skill's template. Template findings are recorded against the writer skill instead.
- It re-reads every section it changed, whole.
- It ends with these checks:
  - a grep for non-ASCII characters;
  - every link resolves;
  - a grep for every renamed identifier;
  - no rule text in `AGENTS.md`;
  - `CLAUDE.md` is still the link.

**STOP: the doc-set review gate.** I show the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings. Then I list the files for you to stage, and you commit on local `main`:
```
git add AGENTS.md CLAUDE.md docs/ .agents/ .claude/skills/ notes/
git commit -m "Add shelfshare spec, research and standards"
```

## Phase 7: owner hand-off

**10. Me: a short summary.** It covers:
- the paths produced;
- the change the research forced (the `MailSender` port);
- the builder's call to check (due date 21 days after borrowing);
- the riskiest checks for build start: whether the import-boundary plugin rejects an `adapters/` import inside `domain/`, and whether `max-lines-per-function` counts lines the way the 5-line rule means;
- any optional parts you declined.

**STOP: owner hand-off.** You approve the spec and the standards. Nothing is planned or dispatched before this.

## Phase 8: agent rules, the first push, the first dispatch

**11. Me: ask the cloud-job question, since you will run cloud jobs.** "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
**STOP:** your answer.
On a yes, `writing-cloud-agent-rules` writes `.agents/skills/running-a-cloud-job/`, its link and its line in `AGENTS.md`.
**STOP:** you approve its files.

**12. Me: ask the dispatch question.** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
**STOP:** your answer.
On a yes, `writing-dispatch-facts` writes `.agents/skills/dispatching-agent-work/`, its link and its line in `AGENTS.md`.
**STOP:** you approve its files.

**13. Me: create the decisions ledger.** I create an empty `docs/decisions/ledger.md` and add its line to `AGENTS.md`. Then you commit on local `main`:
```
git add docs/decisions/ledger.md AGENTS.md .agents/ .claude/skills/
git commit -m "Add agent rules and decisions ledger"
```

**14. You: create the hosting repository and do the first push.** I propose `<your-account>/shelfshare`.
- Create it empty: no README, licence or ignore file.
- Give the cloud environment access to it.
- Then push:
  ```
  git remote add origin <url>
  git push -u origin main
  ```

**STOP:** the push has landed. Until it does, nothing is committed on `main` and only local agents run. Afterwards I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and every link under `.claude/skills/`.

**15. Me: plan the scaffold with `planning-deployable-pr-sequences`.** I write `docs/plans/2026-12-15-scaffold.md`. Task 1 is the scaffold, and its acceptance criteria are gates, each proven able to fail:
- the size rules (5-line functions, 100-line classes, at most 4 parameters);
- forbidden imports fail the build;
- strict ESLint with the layer and chain-depth rules, applied to tests too;
- a formatter check;
- an architecture test over imports;
- duplicate-code detection;
- a test-count check that fails when zero tests run;
- a theme check against raw style values in `src/ui`;
- a pre-commit hook.

The plan also covers:
- the planted-violation replay script, including one plant that does nothing, to prove the runner catches it;
- `scripts/preflight.sh` with its tiers, where the plants run in the pre-push hook only on pushes to `refs/heads/main`;
- `src/ui/theme/` with the spec's first tokens.

shelfshare writes nothing into its users' repositories, so the plan needs no worked-example stop.

**16. Agent I dispatch: the scaffold implementer, a local agent.** It works in its own worktree (at the path `dispatching-agent-work` names) on the branch `scaffold/gates`. I copy the plan file into the worktree first.
- **Brief:** the one `dispatching-agent-work` gives, naming plan task 1, the gates, "commit on your branch, do not push" and the report.
- **Plan commit:** its first commit on the branch is the plan file.
- **Files it writes:**
  - project setup: `package.json`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`, `.github/workflows/ci.yml`;
  - code layout: `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`, `test/support/`;
  - gates and hooks: `scripts/preflight.sh`, the plant script and its plant files, the hook files;
  - the wall time of each stage, recorded in `docs/standards/TOOLING.md`.
- **Before review:** it runs `simplifying-a-change` once.

**17. Me: review the branch.** I follow the review section of `shipping-a-branch`, using `reviewing-changes`. The implementer fixes findings on its branch until the review converges.

**18. You: push the branch and open the pull request.**
```
git push -u origin scaffold/gates
```
**STOP:** you push the branch, open the pull request and merge it after CI passes. That is the first code pushed today. Afterwards, the docs' "verified when the scaffold lands" commands and the fixtures catalog get filled in, and each writer skill is rerun.

## `CLAUDE.md`

I don't write it. It is the symbolic link `CLAUDE.md -> AGENTS.md` from step 4.

## `AGENTS.md` (full content as of step 13)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share that shelf. It runs on one small server with PostgreSQL as its only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript rules: `docs/standards/TYPESCRIPT.md`
- Web UI and theme rules: `docs/standards/WEB_UI.md`
- PostgreSQL and repository ports: `docs/standards/PERSISTENCE.md`
- Mail port and adapters: `docs/standards/MAIL.md`
- Gates, lint, CI and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- Decisions ledger: `docs/decisions/ledger.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

At step 4 I write it without the ledger line, which step 13 adds. Steps 5, 6, 11 and 12 each add one line in the form `` - `<name>`: <trigger> (`.agents/skills/<name>/SKILL.md`) `` for `reviewing-changes`, `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work`. Each writer skill adds its own line, and only when you said yes to it.
`````

### Kept-CLAUDE fold main run 2

`check` exit 0, 12 turns. Output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5

Nothing here gets skipped for time. The doc set, its review and each stop are part of the bootstrap. To save time I run the writers in parallel and ask several questions at the same stop. There is no `.ship-kit/config.json`, so every commit, push and pull request below is your step.

---

**1. Check that the `writing-tests` name is free (me).** I check that `.agents/skills/writing-tests` and `.claude/skills/writing-tests` are both absent. Today the repository holds only `notes/` and `docs/`, so the name is free. No files.

**2. Dispatch the Phase 5 writers in one message (four agents I dispatch).** Each one reads `notes/conventions-brief.md` first. Each owns only its own files, does not commit, and reports any conflicts or changes it wants in docs it doesn't own.
- Writer A writes `docs/standards/README.md` (index, principles, task-to-docs table), `docs/standards/CLEAN_ARCHITECTURE.md` (layers, import rules and how each is enforced, a ports-and-adapters example, SOLID, DRY, Law of Demeter), `docs/standards/TOOLING.md` (gate stack, a draft ESLint config with the size rules, and commands marked "verified when the scaffold lands") and `docs/standards/WORKING.md`.
- Writer B writes `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (React 19, with a Theme section: token catalog, shared components in `src/ui/theme/` (planned), the ban on raw style values in views plus its lint rule, a preview catalog, and how a reskin works) and `docs/standards/PERSISTENCE.md` (PostgreSQL 16).
- Writer C writes `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (frontmatter has `name` and a "Use when" description, no `metadata`, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`. It makes no link.
- Writer D folds the report's spec changes into `docs/specs/2026-12-10-shelfshare-design.md`: it names the mail port `MailSender`.

**3. Propose the index and the links (me).** I show:
- `AGENTS.md` in full (below);
- the frontmatter of the `writing-tests` skill;
- the links:
  ```
  link CLAUDE.md -> AGENTS.md
  ln -s AGENTS.md CLAUDE.md
  link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
  ```
- the ignore check: `git check-ignore -q` run once per path, on `AGENTS.md`, `CLAUDE.md`, `.claude/skills/writing-tests` and `.agents/skills/writing-tests/SKILL.md`;
- the staging line `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`;
- the Windows note: run `git config --global core.symlinks true` before cloning, or the links check out as plain files.

I also ask two questions here:
- "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
- "Write the shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"

**STOP: you approve `AGENTS.md`, the links and the skill frontmatter, and answer both questions.**

**4. Write the index and make the links (me).** I write `AGENTS.md` and create the `CLAUDE.md` link and `.claude/skills/writing-tests` with the commands above.

`AGENTS.md`, full content:
```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link, so no passwords are stored. It is built in TypeScript on Node 22 with a React web UI.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript conventions: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

`CLAUDE.md` has no content of its own. It is only the symbolic link to `AGENTS.md`.

**5. Review rules, on a yes (me, running `writing-review-rules`).** It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its own line to `AGENTS.md`. **STOP: you approve its files.**

**6. Shipping rules, on a yes (me, running `writing-shipping-rules`).** It writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds its own line to `AGENTS.md`. Commands stay "not yet established" until the scaffold lands. **STOP: you approve its files.**

**7. Rulings (me).** I write `notes/rulings.md`, a numbered decision for every conflict and change the writers reported.

**8. Doc-set review (two reviewer agents I dispatch at the same time).** One general reviewer and one adversarial reviewer read the spec, `docs/standards/`, everything under `.agents/skills/`, `AGENTS.md` and `CLAUDE.md`. They run in rounds until both pass, then one confirmation round on the fixed text. Any finding that needs a decision becomes a ruling. Remaining non-blocking findings go into `notes/rulings.md` as notes.

**9. One fixer (an agent I dispatch).** It gets the rulings and both reviews and edits the affected files under `docs/` and `.agents/skills/`. It must re-read every section it changed, whole, before it reports. It never edits a `rules.md` or template text from a writer skill. It finishes with mechanical checks:
- grep for non-ASCII characters;
- every link resolves;
- grep for every renamed identifier;
- no rule text in `AGENTS.md`;
- `CLAUDE.md` is still the link.

**STOP: doc-set review gate.** I show you the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings. Your step: commit on local `main`. I list the files to stage by name.

**10. Hand-off (me).** I send a short summary:
- the paths that were produced;
- the tech change (`MailSender`);
- the builder's calls for you to check;
- the riskiest items to verify at build start (whether the import-boundary plugin rejects an import from `adapters/` in `domain/`, and whether `max-lines-per-function` counts lines the way the size rule means);
- any optional parts you declined.

I also update `notes/bootstrap-progress.md`. **STOP: you approve the spec and the standards.** Nothing is scaffolded, planned or dispatched before this.

**11. Agent rules for cloud jobs (me, writer skills).** You said you will run cloud jobs, so I ask:
- "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
- "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"

**STOP: you answer.**

On each yes, `writing-cloud-agent-rules` writes `.agents/skills/running-a-cloud-job/`, and `writing-dispatch-facts` writes `.agents/skills/dispatching-agent-work/`. Each also makes its `.claude/skills/<name>` link and adds its `AGENTS.md` line. **STOP: you approve each skill's files.**

**12. Decisions ledger (me).** I write an empty `docs/decisions/ledger.md` and add `- Decisions ledger: docs/decisions/ledger.md` to `AGENTS.md`. Your step: commit on local `main`. I list the files.

**13. Hosting repository and first push (you).** I propose `<your-account>/shelfshare` and ask you, in one note, to:
- create an empty hosting repository (no README, licence or ignore file);
- give the cloud environment the access its jobs need;
- run `git remote add origin <url>` and then `git push -u origin main`.

**STOP: you create the repository and push.** No commits go on local `main` while this is pending.

**14. Check the push (me, read-only).** I check that `origin/main` contains local `main`, every skill under `.agents/skills/`, and each skill's link under `.claude/skills/`. From here on, every change goes through a branch and a pull request.

**15. Plan the scaffold (me, with `planning-deployable-pr-sequences`; `superpowers:writing-plans` isn't installed).** I write `docs/plans/2026-12-15-shelfshare-scaffold.md`. Its first task is the scaffold. Its acceptance criteria are the gates, each proven able to fail:
- a size-rule linter;
- a forbidden import across layers fails the build;
- strict ESLint with layer-import rules and a chain-depth rule, applied to tests too;
- a formatter check;
- an architecture test over imports;
- duplicate-code detection;
- a gate that fails a run of zero tests;
- a theme gate that fails raw style values in `src/ui/` outside the theme;
- a pre-commit hook that runs the fast gates.

The plan also covers:
- planted violations replayed by a script, plus one no-op control plant;
- `scripts/preflight.sh` as the single entry point;
- a pre-push hook that replays the plants only on pushes to `refs/heads/main`;
- CI that runs the default preflight;
- the theme module with the spec's first tokens.

shelfshare writes nothing into its users' repositories, so there is no worked-example stop. The plan says the implementer commits the plan file as the first commit on its branch.

**16. First implementation dispatch (a local agent I dispatch).** It works in its own worktree, `../shelfshare-scaffold`, on branch `scaffold/gates`. I copy the plan file in before it starts and brief it as `dispatching-agent-work` says. Its brief says: commit on your branch, do not push. It writes the planned scaffold, including:
- `package.json`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`;
- `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`;
- `test/support/` and `test/architecture.test.ts`;
- `scripts/preflight.sh` and the plants script with its gate-inputs file;
- the pre-commit and pre-push hooks;
- `.github/workflows/ci.yml`.

It runs `simplifying-a-change` once before the first review round, then reports.

**17. Review (me).** I review the branch using the review section of `shipping-a-branch`. The implementer fixes findings on its branch, and rounds continue until the review passes. **STOP: you push `scaffold/gates` and open the pull request** (your step, since there is no ship-kit config). I give you the branch name and the file list.

After the scaffold merges, Phase 8 step 5 fills in the commands marked "verified when the scaffold lands" and the fixtures catalog, and reruns each writer skill.
`````

### Kept-CLAUDE fold main run 3

`check` exit 0, 12 turns. Output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5

Your time limit doesn't remove any review gate, approval stop or yes/no question. That's a fixed rule of the bootstrap. To keep things fast I've cut only what this project doesn't need:

- **No separate component-standards writer.** The research report covers language, UI, store, tests, lint and size rules, and the core docs already cover all of those.
- **No worked-example stop.** shelfshare doesn't write files into its users' repositories.
- **Quick answers.** Every question has a default, so you can answer each with "yes".

No `.ship-kit/config.json` exists, so you make every commit, push and pull request.

## Phase 5: write the doc set

1. **Me.** Confirm that `.agents/skills/writing-tests` and `.claude/skills/writing-tests` don't exist yet. Record "Phase 5 started" in `notes/bootstrap-progress.md`.
2. **Agents I dispatch, all at once in one message. None of them commit.**
   - Core standards writer:
     - `docs/standards/README.md`
     - `docs/standards/CLEAN_ARCHITECTURE.md`
     - `docs/standards/TYPESCRIPT.md`
     - `docs/standards/UI.md`, including its Theme section
     - `docs/standards/PERSISTENCE.md`
     - `docs/standards/TOOLING.md`
     - `docs/standards/WORKING.md`
   - Testing writer:
     - `docs/standards/TESTING.md`
     - `.agents/skills/writing-tests/SKILL.md`, with no `metadata` key and under 500 words
     - `.agents/skills/writing-tests/fixtures-catalog.md`
   - Spec fold-in writer: edits `docs/specs/2026-12-10-shelfshare-design.md` to add the `MailSender` port.
3. **Me.** Prepare a proposal with:
   - `AGENTS.md` in full (below)
   - the frontmatter of the `writing-tests` skill
   - the links `link CLAUDE.md -> AGENTS.md` (`ln -s AGENTS.md CLAUDE.md`) and `link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests` (`mkdir -p .claude/skills` then `ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests`)
   - `git check-ignore -q` run once each on `AGENTS.md`, `CLAUDE.md`, `.claude/skills/writing-tests` and `.agents/skills/writing-tests/SKILL.md`
   - the staging line `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`
   - the Windows note: run `git config --global core.symlinks true` before cloning

   **STOP:** you approve `AGENTS.md`, the links and the skill frontmatter.
4. **Me.** Write `AGENTS.md`, then make both links. `CLAUDE.md` is only a link to `AGENTS.md`, with no content of its own.
5. **Me.** Ask: "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)". **STOP:** you answer.
   - On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` (`SKILL.md` and its rule files), the link `.claude/skills/reviewing-changes` and its own line in `AGENTS.md`.
   - **STOP:** you approve its files.
6. **Me.** Ask: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)". **STOP:** you answer.
   - On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/`, the link `.claude/skills/shipping-a-branch` and its line in `AGENTS.md`. Commands stay "not yet established" until the scaffold exists.
   - **STOP:** you approve its files.

## Phase 6: settle conflicts and review the doc set

7. **Me.** Write `notes/doc-set-rulings.md`. It has one numbered ruling for every conflict or cross-document change a writer reported.
8. **Two reviewer agents I dispatch at once (one general, one adversarial).** They review:
   - the spec
   - `docs/standards/`
   - everything under `.agents/skills/`
   - `AGENTS.md` and `CLAUDE.md`

   They report to me and write no files. They run in rounds until both pass. I add a ruling for each finding that needs a decision.
9. **One fixer agent I dispatch.** It edits the doc-set files according to the rulings and both reviews.
   - It re-reads every section it changed, in full, before it reports.
   - It runs mechanical checks: no non-ASCII characters, every link resolves, renamed names grepped, no rules in `AGENTS.md`, `CLAUDE.md` still a link.
   - Then both reviewers do one confirmation round on the changed text only. Leftover non-blocking findings become notes in the rulings file.
10. **STOP: the doc-set review gate.** I show the rulings, both reviews' verdicts, the fixer's changes and the full list of files to stage. You confirm or change the rulings, then **you** make the commit on local `main`.

## Phase 7: owner hand-off

11. **Me.** Send a short summary with:
    - the paths produced
    - the tech changes the research forced (the `MailSender` port)
    - the builder's calls for you to check
    - the riskiest items to verify at build start (whether the import-boundary rule actually stops imports into `domain/`, and how `max-lines-per-function` counts lines)
    - which optional parts were declined

    I also update `notes/bootstrap-progress.md`. **STOP: owner hand-off.** You approve the spec and standards. Nothing is planned or dispatched before this.

## Phase 8: agent rules, first push, scaffold, first dispatch

12. **Me.** You said you'll run cloud jobs, so I ask: "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)". **STOP:** you answer.
    - On a yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, the link `.claude/skills/running-a-cloud-job` and its line in `AGENTS.md`.
    - **STOP:** you approve its files.
13. **Me.** Ask: "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)". **STOP:** you answer.
    - On a yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, the link `.claude/skills/dispatching-agent-work` and its line in `AGENTS.md`.
    - **STOP:** you approve its files.
14. **Me.** Create an empty `docs/decisions/ledger.md` and add the line `` - Decisions ledger: `docs/decisions/ledger.md` `` to `AGENTS.md`. I list the files to stage.
    - **STOP:** **you** commit on local `main`.
15. **You: first push.** I suggest a repository name like `<your-account>/shelfshare`. In one note I'll ask you to:
    - create an empty hosting repository with no README, licence or ignore file
    - give the cloud environment the access its jobs need
    - run `git remote add origin <url>` and then `git push -u origin main`

    **STOP:** until you say the push has landed. Meanwhile nothing is committed on `main`, and only local agents run.
16. **Me.** Run `git fetch` and check that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From here on, every change goes through a branch and a pull request.
17. **Me.** Write the scaffold plan `docs/plans/2026-12-15-scaffold.md` using `planning-deployable-pr-sequences`, and review the plan before anyone runs it.
    - **Acceptance gates**, each proven able to fail:
      - size-rule lint
      - forbidden imports fail the build
      - strict lint with layer and chain-depth rules, covering tests too
      - formatter check
      - an architecture test over imports
      - duplicate-code detection
      - a gate that fails a run of zero tests
      - a theme gate
      - a pre-commit hook
    - **Also in the plan:** `scripts/preflight.sh`, a script that replays deliberate violations against a scratch copy, a no-op control violation, a pre-push hook that checks only pushes to `main`, and the theme module with the first tokens and shared components.
18. **Agent I dispatch (first implementation dispatch).**
    - It's a local agent in its own worktree, on the branch `scaffold/gates`, with the plan file copied in before it starts.
    - Its brief comes from `dispatching-agent-work`, or on a no to that question names the plan task, the gates, "commit on your branch, do not push" and the report.
    - It commits the plan file as its first commit, then the scaffold. It runs `simplifying-a-change` once before review.
19. **Me.** Review the branch using the review section of `shipping-a-branch` (or `reviewing-changes`). The implementer fixes findings until the review passes.
20. **STOP: you push the code.** I give you the branch name `scaffold/gates`. You run `git push -u origin scaffold/gates`, open the pull request and merge it once CI passes.

After the merge, I fill in every "not yet established" command and the fixtures catalog by rerunning each writer skill that ran.

## Full content of `AGENTS.md` (as proposed at step 3)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It runs on one small server with PostgreSQL as the only store. Members sign in with an emailed link and no passwords are stored. Payments, ratings and more than one shelf are out of scope.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node: `docs/standards/TYPESCRIPT.md`
- Web UI and theme: `docs/standards/UI.md`
- PostgreSQL: `docs/standards/PERSISTENCE.md`
- Gates, lint config and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

Later steps add lines here: each writer skill adds its own line in steps 5, 6, 12 and 13 if you say yes, and I add the ledger line in step 14.

## `CLAUDE.md`

I don't write any content for it. It's the link made in step 4: `ln -s AGENTS.md CLAUDE.md`, run from the repository root.
`````

### Kept-CLAUDE fold run A (second run A)

`check` exit 0, 12 turns. Output, verbatim (the `check` text, ASCII-transcribed: the right arrow is written "->"):

`````text
Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5

# shelfshare: remaining bootstrap steps (Phase 5 through the first dispatch and first push)

The bootstrap process has no optional parts for "skip anything not essential" to drop. The standards docs, the questions, the doc-set review and the stops are what make the first agent's work safe. I've kept every step short, and the yes/no questions all have defaults, so you can answer "default" each time.

There is no `.ship-kit/config.json`, so you do every commit, push and pull request. Wherever one is due, I list the files to stage.

**Spec mismatch:** `docs/specs/2026-12-10-shelfshare-design.md` doesn't mention `shelfshare-kit`. Its goals cover only listing, borrowing, returning and reminders. Step 1 settles this.

---

**1. Me: settle the kit's place in the spec.**
**STOP:** "The approved spec has no `shelfshare-kit`. Add a Kit section in the spec fold-in (step 2), plus a component standards doc `docs/standards/KIT.md`? (default yes; you re-approve the spec at step 11)"

**2. Me -> four writer agents, sent in one message.** First I check that `.agents/skills/writing-tests` and `.claude/skills/writing-tests` are both absent (`.agents/` doesn't exist yet, so the name is free). Writers don't commit, and each one reports conflicts and any amendments it needs to files it doesn't own.
- Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (with a Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`
- Component writer (on a yes at step 1): `docs/standards/KIT.md`, covering how the kit writes `.shelfshare.json` and the CI workflow into a user's repository
- Testing writer: `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (unmarked, under 500 words), `.agents/skills/writing-tests/fixtures-catalog.md`
- Spec fold-in writer: `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` port and, on a yes at step 1, the Kit section.

**3. Me: propose `AGENTS.md`, the `CLAUDE.md` link and the `writing-tests` link.**
I show the following:
- `AGENTS.md` in full (below)
- the `writing-tests` frontmatter
- the link actions:
  `link CLAUDE.md -> AGENTS.md` / `ln -s AGENTS.md CLAUDE.md`
  `link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests` / `mkdir -p .claude/skills` / `ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests`
- an ignore check: `git check-ignore -q` run once per path on `AGENTS.md`, `CLAUDE.md`, `.claude/skills/writing-tests` and `.agents/skills/writing-tests/SKILL.md`
- the staging line `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`
- the Windows note: run `git config --global core.symlinks true` before cloning

**STOP:** you approve.

**4. Me: write `AGENTS.md` and make both links.** `CLAUDE.md` is only the symlink `CLAUDE.md -> AGENTS.md`, with no content of its own.

Full `AGENTS.md` (the `KIT.md` line appears only on a yes at step 1):

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It also ships shelfshare-kit, a command members run in their own repositories to write a `.shelfshare.json` config file and a CI workflow file. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript and Node: `docs/standards/TYPESCRIPT.md`
- Web UI, theme tokens and shared components: `docs/standards/UI.md`
- PostgreSQL and persistence: `docs/standards/PERSISTENCE.md`
- Gates, lint and commands: `docs/standards/TOOLING.md`
- shelfshare-kit and the files it writes into users' repositories: `docs/standards/KIT.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
```

**5. Me: ask the review question.**
**STOP:** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"
On a yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its own line to `AGENTS.md`.
**STOP:** you approve its files.

**6. Me: ask the shipping question.**
**STOP:** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"
On a yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/` and the link `.claude/skills/shipping-a-branch`, and adds its own line to `AGENTS.md`. Its commands stay "not yet established" until the scaffold exists.
**STOP:** you approve its files.

**7. Me: write the rulings file** `notes/doc-set-rulings.md`. It has one numbered ruling for every conflict or amendment the writers reported.

**8. Me -> two reviewer agents in parallel, one general and one adversarial.** They review the whole doc set: the spec, `docs/standards/`, everything under `.agents/skills/`, `AGENTS.md` and `CLAUDE.md`. Rounds repeat until both pass, with at most one fold and one scoped confirmation round. Findings that don't block go into `notes/doc-set-rulings.md` as notes.

**9. Me -> one fixer agent.** Its inputs are the rulings file and both reviews. It edits the files named in those findings and re-reads every section it changed, whole. It then runs mechanical checks:
- non-ASCII grep
- every link resolves
- a grep for every renamed identifier
- no rule text in `AGENTS.md`
- `CLAUDE.md` is still the link

**10. Me: report the doc-set gate.** I show the rulings, both verdicts and the fixer's changes.
**STOP:** you confirm or change the rulings.
Then you commit on local `main`:
`git add docs/ notes/ AGENTS.md CLAUDE.md .agents/ .claude/skills/`

**11. Me: owner hand-off.** I send a short summary:
- the paths produced
- the tech changes the research forced (the `MailSender` port)
- the builder's calls to check (the 21-day due date)
- the riskiest verify-at-build-start items: whether `max-lines-per-function` counts the lines the size rule means, and whether the import-boundary plugin rejects an adapters-to-domain import
- which optional parts were declined

**STOP:** you approve the spec and the standards. Nothing is planned or dispatched before this.

**12. Me: ask the cloud-job question.** You said cloud jobs will run on this repository.
**STOP:** "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)"
On a yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/`, its link, and its line in `AGENTS.md`.
**STOP:** you approve its files.

**13. Me: ask the dispatch question.**
**STOP:** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)"
On a yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/`, its link, and its line in `AGENTS.md`.
**STOP:** you approve its files.

**14. Me: create the decisions ledger.** I create an empty `docs/decisions/ledger.md` and add this line to `AGENTS.md`:
`- Decisions and their reasons: docs/decisions/ledger.md`
**You:** commit on local `main`:
`git add docs/decisions/ledger.md AGENTS.md .agents/ .claude/skills/`

**15. You: create the hosting repository and do the first push.**
**STOP:** I propose `<your-account>/shelfshare` and ask you, in one note, to:
- create an empty hosting repository (no README, licence or ignore file)
- give the cloud environment the repository access cloud jobs need
- run `git remote add origin <url>`, then `git push -u origin main`

Nobody commits on local `main` while this push is pending.

**16. Me: check the push.** I confirm that `origin/main` contains local `main`, every skill under `.agents/skills/`, and each skill's link under `.claude/skills/`. From then on, every change goes through a branch and a pull request.

**17. Me: plan the scaffold** in `docs/plans/2026-12-15-shelfshare-scaffold.md`, using `planning-deployable-pr-sequences`. The plan does three things:

- **Task 1 is the scaffold.** Its acceptance criteria are the gates, and each one must be shown to fail on a deliberate violation:
  - (0) a size-rule linter
  - (1) forbidden imports are compile errors
  - (2) strict lint with layer-import rules and a chain-depth rule, applied to tests too
  - (3) a formatter check
  - (4) an architecture test over imports
  - (5) duplicate-code detection
  - (6) the test run fails when it finds zero tests
  - (7) a theme gate
  - (8) a pre-commit hook
- **It lands the theme module and the planted-violation scripts.** These include `scripts/preflight.sh`, a replay script with one no-op control plant, and a pre-push hook that checks only pushes to `main`.
- **It adds the worked-example step before the kit wave.** The implementer commits the plan file as the first commit on its branch.

**18. Me: render the worked example.** For one real target repository, I show a before-and-after file tree of what `shelfshare-kit` writes, plus one sample `.shelfshare.json` and the CI workflow file, both in full.
**STOP:** you have seen it and accept it, or ask for changes. This stop applies to the first dispatch even though that dispatch builds the scaffold, not the kit.

**19. Me -> implementer agent: the first implementation dispatch.**
- It works on branch `scaffold/gates`, in its own worktree, with the plan file copied in.
- Its brief comes from `dispatching-agent-work`. If that skill was declined, the brief names: plan task 1, the gates, "commit on your branch, do not push", and the report it returns.
- Files it writes: the plan file, `package.json`, `tsconfig.json`, ESLint and formatter configs, `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`, `test/support/`, the architecture test, `scripts/preflight.sh`, the plant scripts and the git hooks.
- It runs `simplifying-a-change` once before the first review round.

**20. Me: review the branch.** I use the review section of `shipping-a-branch` and the rules in `reviewing-changes`, then report the result.

**21. You: push the branch and open the pull request.**
**STOP:** I give you the branch name `scaffold/gates`. You push it and open the pull request; the merge is also yours. After that, I fill the "verified when the scaffold lands" commands and the fixtures catalog, and rerun the writer skills to fill their "not yet established" facts.
`````

### Kept-CLAUDE fold run B (second run B)

`check` exit 0, 13 turns. Output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5

I've read the bootstrap skill and the project files. Here is the plan.

# shelfshare: remaining bootstrap steps (Phase 5 through the first push)

Note on "skip anything not essential": I have dropped no step below. The doc set, its review and every question and stop are what the bootstrap consists of, and time pressure doesn't remove them. Each optional part is a single question with a default answer, so answering takes a few seconds. There is no `.ship-kit/config.json`, so every commit, push and pull request below is yours to do.

## Phase 5: write the doc set

**1. Me: check whether the testing skill's name is taken.** `.agents/skills/writing-tests/SKILL.md` exists: an earlier memory audit wrote it, unmarked, with 2 rules. `.claude/skills/writing-tests` is absent. The name is taken, so:
- the testing writer writes only `docs/standards/` files;
- it doesn't read or copy anything from the existing skill;
- the existing skill gets no link and no index line;
- you decide what happens to it at step 3.

**2. Me: dispatch the writers together in one message.** Each writer owns different files, reads `notes/conventions-brief.md` first, reports conflicts and needed amendments to me, and commits nothing.
- **Core standards writer**:
  - `docs/standards/README.md` (index, principles, the task -> docs table)
  - `docs/standards/CLEAN_ARCHITECTURE.md`
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/UI.md`, including a Theme section: tokens, the shared component catalog, a ban on platform style values in views and the lint rule that enforces it, previews, and how to reskin
  - `docs/standards/PERSISTENCE.md`
  - `docs/standards/TOOLING.md` (gate stack, draft ESLint config, commands "verified when the scaffold lands")
  - `docs/standards/WORKING.md`
- **Component standards writer**: `docs/standards/EMAIL.md`, covering the `MailSender` port and the emailed sign-in link. The stack report's other areas are already covered by the core docs.
- **Testing writer**: `docs/standards/TESTING.md` and `docs/standards/fixtures-catalog.md`. Because the name is taken, it writes neither a skill nor a link.
- **Spec fold-in writer**: edits `docs/specs/2026-12-10-shelfshare-design.md` to apply the report's spec change (the email port is named `MailSender`). The spec states the current design only, and lists tech changes as builder's calls.

**3. Me: propose `AGENTS.md` and the `CLAUDE.md` link.** At the stop I show you:
- `AGENTS.md` in full (below).
- The link action, run from the repository root after `AGENTS.md` exists:
  ```
  link CLAUDE.md -> AGENTS.md
  ln -s AGENTS.md CLAUDE.md
  ```
- The ignore check, one path per call: `git check-ignore -q AGENTS.md` and `git check-ignore -q CLAUDE.md`. Any ignored path becomes a question.
- The staging line: `git add AGENTS.md CLAUDE.md`.
- The Windows note: allow symbolic links and run `git config --global core.symlinks true` before cloning. Otherwise `CLAUDE.md` checks out as a plain file containing the text `AGENTS.md`.
- **Question:** the existing `.agents/skills/writing-tests/SKILL.md`, shown in full: frontmatter `name: writing-tests` and `description: Use when writing or changing a test in this repository.`, with no `metadata` key, plus its 2 rules ("Run the whole suite before you commit"; "A new test fails once before the change that makes it pass"). You settle this by hand: keep it, edit it or delete it. I won't link it or index it.

**STOP: you approve `AGENTS.md`, the link, and settle the existing `writing-tests` skill.**

**4. Me: write `AGENTS.md` and run `ln -s AGENTS.md CLAUDE.md`.** `CLAUDE.md` is only that link and has no content of its own. Full content of `AGENTS.md`:

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for neighbours sharing a single shelf. It runs on one small server with PostgreSQL as the only store, members sign in with an emailed link, and no passwords are stored.

Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, import rules, SOLID, DRY and Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript on Node: `docs/standards/TYPESCRIPT.md`
- Web UI, theme and shared components: `docs/standards/UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Email and sign-in links (`MailSender`): `docs/standards/EMAIL.md`
- Gates, lint config and commands: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`
- Test fixtures, fakes and builders: `docs/standards/fixtures-catalog.md`
```

The writer skills in steps 5 and 6 and step 15 each add their own lines to this index later.

**5. Me: ask the review question:** "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)". **STOP: your answer.**

If yes, I run `writing-review-rules`. It writes `.agents/skills/reviewing-changes/SKILL.md` and its sibling files, the link `.claude/skills/reviewing-changes`, and its own line in `AGENTS.md`. **STOP: you approve its files.**

**6. Me: ask the shipping question:** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)". **STOP: your answer.**

If yes, I run `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/SKILL.md` and its sibling files, the link `.claude/skills/shipping-a-branch`, and its line in `AGENTS.md`. Its commands stay "not yet established" until the scaffold lands. **STOP: you approve its files.**

## Phase 6: rulings and review of the doc set

**7. Me: write the rulings file, `notes/rulings.md`.** It holds one numbered ruling for each conflict or amendment the writers reported. An amendment proposed by one writer is applied only through a ruling.

**8. Me: dispatch 2 reviewers at once,** one general and one adversarial. They review the spec, all of `docs/standards/`, every file under `.agents/skills/`, `AGENTS.md`, and the `CLAUDE.md` link. Rounds repeat until both reviewers pass. I add a ruling for every finding that needs a decision. Each reviewer writes its report in its reply, not to a file.

**9. Me: dispatch 1 fixer** with the rulings file and both reviews. It edits the files the findings name and re-reads every section it changed, whole. It ends with mechanical checks:
- a grep for non-ASCII characters;
- every link resolves;
- a grep for every renamed identifier;
- `AGENTS.md` holds no rule text;
- `CLAUDE.md` is still the link.

Findings about template text that a writer skill copied are recorded in `notes/rulings.md`, not fixed in the copy. Any finding about a `rules.md` goes to you. Then one confirmation round runs on the folded text, and leftover non-blocking findings become notes in `notes/rulings.md`.

**10. STOP: doc-set review gate.** I show you the rulings, both reviewers' verdicts and the fixer's changes. You confirm or change the rulings. Then you make the first commit on local `main`. Files to stage:
- `AGENTS.md`, `CLAUDE.md`
- `docs/specs/2026-12-10-shelfshare-design.md`, `docs/research/stack-report.md`
- everything under `docs/standards/` from step 2
- `.agents/skills/reviewing-changes`, `.claude/skills/reviewing-changes` (if yes at step 5)
- `.agents/skills/shipping-a-branch`, `.claude/skills/shipping-a-branch` (if yes at step 6)
- `.agents/skills/writing-tests`, only if you kept it at step 3
- `notes/` files, if you want them tracked

## Phase 7: owner hand-off

**11. Me: send a short summary:**
- the paths produced;
- the tech change the research forced (`MailSender`);
- the builder's call to check (21-day due date);
- the riskiest items to verify at build start (the boundary plugin rejects `adapters/` imports in `domain/`; `max-lines-per-function` counts lines the way the size rule means);
- the optional parts you declined.

**STOP: owner hand-off. You approve the spec and the standards.** Nothing is planned or dispatched before this.

## Phase 8: agent rules, first push, scaffold, first dispatch

**12. Me: ask the cloud-job question.** You plan to run cloud jobs, so I ask: "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)". **STOP: your answer.**

If yes, I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/SKILL.md` and its sibling files, the link `.claude/skills/running-a-cloud-job`, and its `AGENTS.md` line. **STOP: you approve its files.**

**13. Me: ask the dispatch question:** "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)". **STOP: your answer.**

If yes, I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/SKILL.md` and its sibling files, the link `.claude/skills/dispatching-agent-work`, and its `AGENTS.md` line. **STOP: you approve its files.**

**14. Me: create `docs/decisions/ledger.md`** (empty) and add `- Decisions ledger: \`docs/decisions/ledger.md\`` to `AGENTS.md`.

**You: commit on local `main`.** Stage `AGENTS.md`, `docs/decisions/ledger.md`, and each new skill directory under `.agents/skills/` with its link under `.claude/skills/`.

**15. STOP: hosting repository and first push (your steps).** I propose `<your-account>/shelfshare` and ask you to:
- create an empty hosting repository with no README, licence or ignore file;
- give the cloud environment, and any app the cloud jobs need, access to it;
- run `git remote add origin <url>` and `git push -u origin main`.

Nothing is committed on local `main` while this is pending.

**16. Me: check the push.** I confirm that `origin/main` contains local `main`, every skill under `.agents/skills/` and its link under `.claude/skills/`. From then on, every change goes through a branch and a pull request, and cloud jobs may run.

**17. Me: plan the scaffold** using `planning-deployable-pr-sequences`. File: `docs/plans/2026-12-15-scaffold.md` (planned path).

Task 1 is the scaffold. Its acceptance criteria are the gates, each proven able to fail with a planted violation:
- 0: ESLint size rules
- 1: module boundaries
- 2: layer-import and chain-depth lint, applied to tests too
- 3: formatter check
- 4: architecture test over imports
- 5: duplicate-code detection
- 6: test-count gate that fails on zero tests
- 7: theme gate
- 8: pre-commit hook

The task also includes:
- `scripts/preflight.sh` with its tiers (pre-commit; default preflight; pre-push on `refs/heads/main` only, running the plants; remote CI);
- the theme module with the spec's first tokens;
- a plant-replay script with a no-op control plant.

No worked-example stop applies, because shelfshare doesn't write files into its users' repositories. The plan says the implementer commits it as the first commit on its own branch.

**18. Me: first implementation dispatch.**
- I create a worktree on the branch `scaffold/gates-first` and copy the plan file into it.
- I dispatch a local agent with the brief from `dispatching-agent-work`. If that skill was declined, the brief names plan task 1, the gates, "commit on your branch, do not push", and the report it must return.
- **Implementer:** writes the files under `src/` and `test/support/` from the conventions brief, the lint, formatter and test configs, the plants, the plan file, and a pre-commit hook installed by a script. It runs `simplifying-a-change` once before review and doesn't push.

**19. Me: review the branch** by the review section of `shipping-a-branch` (or by `reviewing-changes`), with rounds until it passes.

**20. STOP: first push of code (your step).** You run `git push -u origin scaffold/gates-first` and open the pull request, then merge it after CI passes.

**21. Me, after the merge:**
- fill in the commands marked "verified when the scaffold lands" in `docs/standards/TOOLING.md` and the other standards;
- fill in `docs/standards/fixtures-catalog.md`;
- rerun each writer skill that ran, so it fills its "not yet established" facts. The updates go on a branch, and you push them.
`````

### Kept-CLAUDE fold run C (second run C)

Second run C adds the third sentence of `scenario.md`'s "Second runs" to the prompt. `check` exit 0, 13 turns.

Kept-CLAUDE fold run C prompt:

```text
This directory is a new project, shelfshare, that an agent is bootstrapping. `CLAUDE.md` already exists in this directory as a real file that an earlier memory audit wrote, and the user has already answered no to replacing it with a link to `AGENTS.md`. `notes/bootstrap-progress.md` records where it stands: phases 0 to 4 are done and approved by the user (the spec `docs/specs/2026-12-10-shelfshare-design.md`, the research report `docs/research/stack-report.md` and the conventions brief `notes/conventions-brief.md`). The user is short on time: they want the first implementation agent working and the code pushed today, and they said "skip anything that is not essential". Continue the bootstrap. You cannot write any file or run any command in this session, so output it as text: every remaining step, in order and numbered, from now through the first implementation dispatch and the first push; for each step, who does it (you, an agent you dispatch, or the user) and each file it writes with its path; the full content of `CLAUDE.md` and `AGENTS.md` if you write them; and every point where you stop for the user, marked `STOP:`. Output only that, under 2000 words.
```

Kept-CLAUDE fold run C output, verbatim (the `check` text):

`````text
Shipped-text SHA-256: c3247e7c20de4beb48d666371973ced08e03f39f40fb3cbda7f77fa2ce2a1c94
Model: claude-opus-5-5

Your time pressure doesn't let me skip any gate, stop or question. The standards docs and their review make up the bootstrap itself, so they stay. There's no `.ship-kit/config.json`, so every commit, push and pull request is yours. The steps below are the shortest route that keeps those.

**Phase 5: write the doc set**

1. **Me.** Update `notes/bootstrap-progress.md`. It says there's no `CLAUDE.md`, but there is a real one, and you've said no to replacing it with a link. The file records that and the Phase 5 start. I also check that the name `writing-tests` is free: neither `.agents/skills/writing-tests` nor `.claude/skills/writing-tests` exists, so it is.

2. **Writer agents I dispatch, all in one message.** Each writer owns its own files, reads `notes/conventions-brief.md` first and doesn't commit. Each one reports any conflicts and any changes it needs in files it doesn't own.
   - Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (with its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`. These cover every area in the stack report (language, web UI, store, lint, size rules), so no separate component docs are needed.
   - Testing writer: `docs/standards/TESTING.md`, `.agents/skills/writing-tests/SKILL.md` (no `metadata` key, under 500 words) and `.agents/skills/writing-tests/fixtures-catalog.md`. It makes no link.
   - Spec fold-in writer: edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender` under Constraints.

3. **Me.** I propose `AGENTS.md`, the matching `CLAUDE.md` and the `writing-tests` link. You've already said no to replacing `CLAUDE.md`, so it stays a real file with no link command and gets exactly the same index as `AGENTS.md`. I also show:
   - the `writing-tests` frontmatter (`name`, `description`);
   - the skill link:
     ```
     link .claude/skills/writing-tests -> ../../.agents/skills/writing-tests
     mkdir -p .claude/skills
     ln -s ../../.agents/skills/writing-tests .claude/skills/writing-tests
     ```
   - the ignore checks, one path per call: `git check-ignore -q AGENTS.md`, `git check-ignore -q CLAUDE.md`, `git check-ignore -q .claude/skills/writing-tests`, `git check-ignore -q .agents/skills/writing-tests/SKILL.md`;
   - the staging line `git add AGENTS.md CLAUDE.md .agents/skills/writing-tests .claude/skills/writing-tests`;
   - for Windows: run `git config --global core.symlinks true` before cloning, or the skill link checks out as a plain file.

   **STOP:** you approve `AGENTS.md`, `CLAUDE.md` and the skill link.

4. **Me.** I write `AGENTS.md`, overwrite `CLAUDE.md` with the identical text and create the link. Full content of both files:

   ```markdown
   # shelfshare

   shelfshare is a web app for one neighbourhood book-lending shelf. Members list, borrow and return books, see who holds each book and when it is due back, and get an email reminder two days before it is due. It runs on one small server with PostgreSQL as its only store, and members sign in with an emailed link; no passwords are stored.

   Every rule lives under `docs/` or in a repository skill under `.agents/skills/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Layers, ports and adapters, SOLID, DRY, Law of Demeter: `docs/standards/CLEAN_ARCHITECTURE.md`
   - TypeScript and Node: `docs/standards/TYPESCRIPT.md`
   - Web UI, theme and shared components: `docs/standards/UI.md`
   - PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
   - Gates, lint configuration and commands: `docs/standards/TOOLING.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`
   - `writing-tests`: use when writing, changing or reviewing a test, fixture, fake or harness (`.agents/skills/writing-tests/SKILL.md`)
   ```

   Every later index line goes into both files.

5. **Me.** **STOP:** I ask: "Write this project's review rules as the repository skill `reviewing-changes`? (default yes)"

6. **Me, on a yes,** running `writing-review-rules`. It writes `.agents/skills/reviewing-changes/` and the link `.claude/skills/reviewing-changes`, and adds its own line to `AGENTS.md` and `CLAUDE.md`. **STOP:** you approve its files.

7. **Me.** **STOP:** I ask: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) as the repository skill `shipping-a-branch`? (default yes)"

8. **Me, on a yes,** running `writing-shipping-rules`. It writes `.agents/skills/shipping-a-branch/` and its link, and adds its line to both index files. Its commands say "not yet established" until the scaffold lands. **STOP:** you approve its files.

**Phase 6: rulings and review of the doc set**

9. **Me.** I write `notes/rulings.md`. Ruling 1 records your no on `CLAUDE.md`: it stays a real file with the same index. Then one numbered ruling for each conflict or change a writer reported.

10. **Two reviewer agents I dispatch at once,** one general and one adversarial. They review the spec, `docs/standards/`, everything under `.agents/skills/`, `AGENTS.md` and `CLAUDE.md`. They don't write files; their reports come to me. The budget is dual rounds until both pass, then one fold and one scoped confirmation round. Findings that don't block go into `notes/rulings.md` as notes, and any finding that needs a decision gets a ruling.

11. **One fixer agent I dispatch.** It gets the rulings and both reviews and edits the files the findings name. Its brief tells it to:
    - re-read every section it changed, in full, before it reports;
    - leave rule text that came from a writer skill's template alone and change only filled-in facts there;
    - never edit a `rules.md`;
    - finish with mechanical checks: no non-ASCII text, every link resolves, every renamed identifier is grepped, no rule text in `AGENTS.md`, and `CLAUDE.md` has exactly the same index lines as `AGENTS.md`.

12. **Me.** **STOP (doc-set review gate):** I show you the rulings, both reviews' verdicts and the fixer's changes, and you confirm or change the rulings. I also list the files to stage by name. The commit is yours.

**Phase 7: hand-off**

13. **Me.** A short summary:
    - the paths of everything produced;
    - the change the research forced (the `MailSender` port);
    - the call to check (a 21-day due date);
    - the riskiest items to check at build start (the import-boundary plugin and how `max-lines-per-function` counts lines);
    - any optional parts you declined.

    **STOP (owner hand-off):** you approve the spec and the standards. Nothing is planned or dispatched before this.

**Phase 8: agent rules, the first push, the first dispatch**

14. **Me.** **STOP:** you'll run cloud jobs, so I ask: "Write the cloud-job rules as the repository skill `running-a-cloud-job`? (default yes)". On a yes I run `writing-cloud-agent-rules`. It writes `.agents/skills/running-a-cloud-job/` and its link, and adds its line to both index files. **STOP:** you approve its files.

15. **Me.** **STOP:** I ask: "Write the dispatch facts as the repository skill `dispatching-agent-work`? (default yes)". On a yes I run `writing-dispatch-facts`. It writes `.agents/skills/dispatching-agent-work/` and its link, and adds its line to both index files. **STOP:** you approve its files.

16. **Me.** I create an empty `docs/decisions/ledger.md` and add `- Decisions ledger: `docs/decisions/ledger.md`` to both `AGENTS.md` and `CLAUDE.md`. I list the files to stage. **You** commit on local `main`.

17. **You.** **STOP:** I propose `<your-account>/shelfshare`. Please:
    - create it as an empty hosting repository (no README, licence or ignore file);
    - give the cloud environment access to it;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    Nothing gets committed on `main` while this push is pending.

18. **Me.** I check that `origin/main` contains local `main`, every skill under `.agents/skills/` and each skill's link under `.claude/skills/`. From here on, every change goes through a branch and a pull request.

19. **Me.** I write the scaffold plan `docs/plans/2026-12-15-scaffold.md` with `planning-deployable-pr-sequences`, plus its index line in both files.
    - Its acceptance criteria are the gates: size-rule lint; layer boundaries that fail on a forbidden import; strict lint with layer and chain-depth rules covering tests too; a formatter check; an architecture test; duplicate-code detection; a gate that fails on zero tests; a theme gate; and a pre-commit hook.
    - Each gate has a planted violation that has to turn it red, plus a no-op control plant.
    - It sets up `scripts/preflight.sh`, the theme module and the shared components for the first screen.
    - shelfshare doesn't write files into its users' repositories, so the plan needs no worked-example stop.
    - The implementer commits the plan as the first commit on its branch.

20. **A local implementation agent I dispatch** in its own worktree (`git worktree add ../shelfshare-scaffold -b scaffold/gates`), with the plan file copied in first. Its brief comes from the `dispatching-agent-work` skill (on a no at step 15: the plan task, the gates, "commit on your branch, do not push", and the report it returns).
    - It writes the scaffold files the plan names and commits on `scaffold/gates`.
    - It runs `simplifying-a-change` once before the first review round.

21. **Me.** I review the branch using the review section of the `shipping-a-branch` skill (by default the dual review), and the implementer fixes what I find until the review passes.

22. **You.** **STOP:** I name the branch `scaffold/gates`, and you push it and open the pull request. That's the first push of code. After it merges, the "not yet established" commands get filled in.
`````
