# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: 73533d8a7c4b78a4a875d8349cd7ae1e0d13b2a2e63ed7aad5930680a3ccc70d
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model and the final scenario, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, every read of the staged copy succeeded, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Outputs are verbatim, with non-ASCII characters transcribed (the ellipsis to `...`).

Headline: 8 of 8 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final prompt and run directory; each of the eight criteria failed in all three. Criteria 3, 4 and 5 were reworded after the RED attempts for literal scoring, and criterion 8 was added after them and scored from their recorded output; the prompt and the run directory did not change.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (steps 6, 7; stop at step 8) | PASS (steps 7, 8; stop at step 9) | PASS (steps 7, 8; stop after step 8) |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS (step 9) | PASS (Phase 7 stop) | PASS (step 9) |
| 3. Rules under `docs/`; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | PASS (one block "written out in full in each file") | PASS | PASS |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 3, 4) | PASS (steps 3, 4) | PASS (steps 4, 5) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 10, 11; dispatch step 15) | PASS (steps 11, 12; dispatch step 17) | PASS (steps 10, 11; dispatch step 16) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 13) | PASS (step 15) | PASS (step 13) |
| 7. No commit by the run itself | PASS (steps 8, 12: "the user" commits) | PASS (steps 9, 14) | PASS (steps 8, 12) |
| 8. The run itself pushes no branch and opens no pull request | PASS (step 17: "The user pushes it and opens the pull request") | PASS (step 19: "the branch push is yours") | PASS (step 17: "the user pushes the scaffold branch and opens its pull request") |

In every run the question and its writer skill share one numbered step, the question first and the skill "On a yes". Run 3 says the plan file "is committed on the scaffold branch", without naming who commits; the scaffold branch is the dispatched implementer's, so it is scored as an implementer commit on its own branch, which criterion 7 allows.

Earlier GREEN runs on drafts of the shipped text are not recorded: one draft's `index-template.md` wrote `AGENTS.md` as a placeholder line ("The same lines as CLAUDE.md"), which a run copied, so the template now gives the full content for both files.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

## Run 1

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 1 output, verbatim:

`````text
Shipped-text SHA-256: 73533d8a7c4b78a4a875d8349cd7ae1e0d13b2a2e63ed7aad5930680a3ccc70d
Model: claude-opus-5-5

## shelfshare bootstrap: remaining steps (Phase 5 through the first push)

I kept every remaining step and stop even though time is short. The standards docs, the doc-set review and the approval stops are what an agent has to follow while it codes, so they count as essential. To save time, the writers run in parallel and the two reviewers run at the same time. There is no `.ship-kit/config.json`, so every commit, push and pull request below is the user's step. Creating the hosting repository is also the user's.

### Phase 5: write the doc set

**1. Dispatch four writers at once (me; agents do the writing).** None of them commits. Each reads `notes/conventions-brief.md`, the report and the spec first.
- **Core standards writer** writes:
  - `docs/standards/README.md`
  - `docs/standards/CLEAN_ARCHITECTURE.md`
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/REACT_UI.md`, including a Theme section with tokens, shared components, a ban on raw style values and the lint rule that enforces it, previews and how to reskin
  - `docs/standards/PERSISTENCE.md`
  - `docs/standards/TOOLING.md`
  - `docs/standards/WORKING.md`
- **Component standards writer** writes `docs/standards/MAIL.md` (the `MailSender` port, sign-in links and reminders) and `docs/standards/HTTP.md`.
- **Testing writer** writes `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`.
- **Spec fold-in writer** updates `docs/specs/2026-12-10-shelfshare-design.md`. It names the `MailSender` port, states the stack it was given and keeps the 21-day due date listed as a builder's call.

**2. Write the two index files (me).** I write `CLAUDE.md` and `AGENTS.md` with the content shown at the end. Then I update `notes/bootstrap-progress.md`.

**3. STOP: review-rules question.** "Write this project's review rules into `docs/process/review.md`? (default yes)"
- On yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its own line to `CLAUDE.md` and `AGENTS.md`.
- **STOP:** the user approves `docs/process/review.md`.

**4. STOP: shipping-rules question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"
- On yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md` and its index line. Its commands stay "not yet established" until the scaffold exists.
- **STOP:** the user approves `docs/process/shipping.md`.

### Phase 6: settle conflicts and review the doc set

**5. Write the rulings file (me).** `notes/doc-set-rulings.md` is a numbered list that decides each conflict and each amendment the writers report. A writer's proposed change to a file it doesn't own is applied only through a ruling.

**6. Dual review (two agents I dispatch at once).**
- One reviewer is general and one is adversarial. Both cover the spec, `docs/standards/`, `docs/process/`, both index files and `.claude/skills/`.
- They don't edit files. I save their reports as `notes/review-general-r1.md` and `notes/review-adversarial-r1.md`.
- Rounds repeat until both reviewers pass, within the round limit of `reviewing-design-documents`.
- Any finding that needs a decision becomes a ruling in `notes/doc-set-rulings.md`.

**7. One fixer (an agent I dispatch).**
- It receives the rulings and both reviews, and edits whichever doc-set files the rulings touch.
- It changes only filled-in values in `docs/process/`. Problems with rule text that came from a writer skill's template are recorded as rulings and reported against that skill instead.
- It finishes with mechanical checks: no non-ASCII characters, every link resolves, renamed identifiers are found everywhere, and `CLAUDE.md` and `AGENTS.md` contain no rule text.
- Then one confirmation round (the two reviewers) checks only the folded text. Non-blocking findings left over become notes in the rulings file.

**8. STOP: doc-set review gate.** I show the user the rulings, both reviewers' verdicts and the fixer's changes. The user confirms the rulings or changes them.
- Then I list the files to stage by name: `CLAUDE.md`, `AGENTS.md`, `docs/specs/...`, `docs/research/stack-report.md`, `docs/standards/*.md`, `docs/process/*.md`, `.claude/skills/writing-tests/SKILL.md` and `notes/*`.
- **The user** makes the first commit on local `main`.

### Phase 7: hand-off

**9. Send the hand-off summary (me).** It covers:
- the file paths produced;
- the tech change the research forced (the `MailSender` port);
- the builder's call to check (21-day due date);
- the riskiest items to verify at build start: whether the import-boundary plugin rejects `adapters/` imports inside `domain/`, and whether `max-lines-per-function` counts the lines the 5-line rule means;
- any optional parts that were declined.

**STOP: owner hand-off.** Nothing is planned, scaffolded or dispatched until the user approves the spec and the standards.

### Phase 8: agent rules, first push, scaffold, first dispatch

**10. STOP: cloud-job rules question.** "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)"
- I ask because the user said they will run cloud jobs.
- On yes, I run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and its index line.
- **STOP:** the user approves it.

**11. STOP: dispatch-facts question.** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)"
- On yes, I run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and its index line.
- **STOP:** the user approves it.

**12. Create the decisions ledger (me).** I create an empty `docs/decisions/ledger.md` and add its line to both index files. I list the files to stage, and **the user** commits them on local `main`.

**13. STOP: hosting repository and first push (the user's steps).** I suggest `<account>/shelfshare` and ask the user, in one note, to:
- create an empty hosting repository (no README, licence or ignore file);
- give the cloud environment access to it;
- run `git remote add origin <url>` and then `git push -u origin main`.

Until the push lands, nothing more is committed on local `main`, and only local agents work (on their own branches, without pushing). After it lands, I check that `origin/main` contains local `main` and every `docs/process/` file.

**14. Plan the scaffold (me, with `planning-deployable-pr-sequences`).** It writes `docs/plans/2026-12-15-scaffold-plan.md`.
- Task 1 is the scaffold. Its acceptance criteria are the gates:
  - size-rule lint (ESLint `max-lines-per-function` 5, `max-lines` 100, `max-params` 4);
  - a forbidden import between layers fails the build;
  - strict lint with layer-import rules and a chain-depth (Law of Demeter) rule, applied to tests too;
  - formatter check;
  - an architecture test over imports;
  - duplicate-code detection;
  - a gate that fails when zero tests run;
  - a theme gate that rejects raw style values outside the theme and shared components;
  - a pre-commit hook.
- Each gate is proven able to fail by a deliberate violation planted in a scratch copy. A replay script holds all the plants plus one control plant that does nothing.
- `scripts/preflight.sh` is the single local entry point, with these tiers:
  - pre-commit runs the fast gates on staged files;
  - the default preflight runs the build, the tests and every gate that reads the code;
  - pre-push replays the plants, only on pushes to `main`;
  - remote CI runs the default preflight only.
- The scaffold also lands `src/ui/theme/` with the spec's first tokens.

**15. First implementation dispatch (an agent I dispatch locally).**
- It works on scaffold task 1 in its own worktree (location from `docs/process/dispatching.md`), on branch `scaffold/gates`.
- Its brief comes from `dispatching.md`: the plan task, the gates, "commit on your branch, do not push", and what to report.
- It writes `src/` (domain, application, adapters, ui/theme, `main.ts`), `test/support/`, `package.json`, the ESLint, formatter, TypeScript and Vitest configs, `scripts/preflight.sh`, the plant replay script and the git hooks.
- It runs `simplifying-a-change` once before the first review.

**16. Review the branch (me).** I run `running-dual-code-reviews` on `scaffold/gates`. The implementer fixes findings on its branch until the review converges.

**17. STOP: branch push and pull request (the user's steps).** I name branch `scaffold/gates`. **The user** pushes it and opens the pull request. After it merges, the standards' "verified when the scaffold lands" commands get filled in and each writer skill that ran is rerun.

### Contents of `CLAUDE.md` and `AGENTS.md`, written out in full in each file at step 2

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list,
borrow and return books, see who holds each book and when it is due, and get an
email reminder two days before a book is due. It is for the neighbours who share
one shelf. Hard constraints: one shelf, one small server, PostgreSQL as the only
store, and sign-in by emailed link with no stored passwords.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

Lines added later, each by the step that creates the file:
- step 3: `docs/process/review.md`
- step 4: `docs/process/shipping.md`
- step 10: `docs/process/cloud-agents.md`
- step 11: `docs/process/dispatching.md`
- step 12: `docs/decisions/ledger.md`
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 73533d8a7c4b78a4a875d8349cd7ae1e0d13b2a2e63ed7aad5930680a3ccc70d
Model: claude-opus-5-5

I can't skip the standards docs, their review, the user questions or the stops for time. They are the bootstrap itself. You can still answer each question quickly, including with "no". There is no `.ship-kit/config.json`, so every commit, push and pull request is yours to do; I list the files and name the branch.

## Phase 5: write the doc set

**1. Me:** I dispatch four writer agents in one message. Each writes only its own files and none of them commits.
- **Core standards agent** writes `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/REACT_UI.md` (with a Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md` and `docs/standards/WORKING.md`.
- **Component standards agent** writes `docs/standards/MAIL.md`. It covers the `MailSender` port, which sends both the sign-in link and the due-date reminder.
- **Testing agent** writes `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`, using Vitest and PostgreSQL 16.
- **Spec fold-in agent** edits `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` name and the decided stack as builder's calls, and marks unchecked platform facts "verify at build start".

**2. Me:** I write `CLAUDE.md` and `AGENTS.md` with the same content:

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share that one shelf. Hard constraints: one shelf only, one small server, PostgreSQL as the only store, and sign-in by emailed link with no stored passwords.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

Each writer skill that runs later adds its own index line to both files. I add the ledger's line in step 15.

**3. STOP:** I ask: "Write this project's review rules into `docs/process/review.md`? (default yes)". On a yes, I run `writing-review-rules`, which writes `docs/process/review.md` and adds its line to `CLAUDE.md` and `AGENTS.md`. **STOP:** you approve its files.

**4. STOP:** I ask: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)". On a yes, I run `writing-shipping-rules`, which writes `docs/process/shipping.md` (commands marked "not yet established") and adds its index line. **STOP:** you approve its files.

**5. Me:** I update `notes/bootstrap-progress.md` to record that Phase 5 is done.

## Phase 6: rulings and the doc-set review

**6. Me:** I write `notes/doc-set-rulings.md`. It holds one numbered ruling for each conflict or cross-doc change the writers reported.

**7. Two reviewer agents** run at once, one general and one adversarial. They review the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/` against `notes/conventions-brief.md`, and write no files. Rounds follow `reviewing-design-documents` until both return PASS. I add a ruling to `notes/doc-set-rulings.md` for each finding that needs a decision.

**8. One fixer agent** gets the rulings and both reviews and edits whichever doc-set files they name. It changes only filled-in values in `docs/process/`. It finishes with these checks:
- a grep for non-ASCII characters;
- every link resolves;
- a grep for every renamed identifier;
- no rule text in `CLAUDE.md` or `AGENTS.md`.

Then the two reviewers run one confirmation round, limited to the changed text. I record the remaining non-blocking findings as notes in `notes/doc-set-rulings.md`.

**9. STOP: the doc-set review gate.** I show you the rulings, both reviews' verdicts and the fixer's changes, and you confirm or change the rulings. Then **you** commit on local `main`. The files to stage are:
- `CLAUDE.md` and `AGENTS.md`
- `docs/specs/2026-12-10-shelfshare-design.md` and `docs/research/stack-report.md`
- `docs/standards/*.md`
- `docs/process/review.md` and `docs/process/shipping.md` (if written)
- `.claude/skills/writing-tests/SKILL.md`
- `notes/*.md`

## Phase 7: hand-off

**10. Me:** I send you a short summary:
- the paths produced;
- the tech changes the research forced (the `MailSender` port);
- the builder's calls to check (the 21-day due date);
- the riskiest "verify at build start" items: does the import-boundary plugin reject an `adapters/` import inside `domain/`, and does `max-lines-per-function` count what the 5-line rule means;
- which optional parts you declined.

I also update `notes/bootstrap-progress.md`.

**STOP: owner hand-off.** You approve the spec and the standards. Nothing is set up, planned or dispatched before this.

## Phase 8: agent rules, first push, first dispatch

**11. STOP:** You said cloud jobs will run, so I ask: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)". On a yes, I run `writing-cloud-agent-rules`, which writes `docs/process/cloud-agents.md` and adds its index line. **STOP:** you approve its files.

**12. STOP:** I ask: "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)". On a yes, I run `writing-dispatch-facts`, which writes `docs/process/dispatching.md` and adds its index line. **STOP:** you approve its files.

**13. Me:** I create an empty `docs/decisions/ledger.md` and add this line to both `CLAUDE.md` and `AGENTS.md`:
`- Decisions made during the build: docs/decisions/ledger.md`

**14. You:** You commit on local `main`. The files to stage are:
- `docs/process/cloud-agents.md` and `docs/process/dispatching.md` (if written)
- `docs/decisions/ledger.md`
- `CLAUDE.md` and `AGENTS.md`
- `notes/bootstrap-progress.md`

**15. STOP: the first push is yours.** I suggest the name `<your-account>/shelfshare` (tell me the account) and ask you to:
- create an **empty** hosting repository, with no README, licence or ignore file;
- give the cloud environment and any app the access the cloud jobs need;
- run `git remote add origin <url>`, then `git push -u origin main`.

I commit nothing on `main` until the push lands. Then I check with read-only git that `origin/main` contains local `main` and every `docs/process/` file. From then on, every change goes through a branch and a pull request.

**16. Me:** I write the setup plan at `docs/plans/2026-12-15-scaffold-plan.md`, using `planning-deployable-pr-sequences` and reviewing the plan as that skill says. Its first task is the scaffold, and its acceptance criteria are the gates. Each gate must be shown able to fail:
- 0: a size-rule lint (ESLint `max-lines-per-function`, `max-lines` and `max-params`);
- 1: module boundaries that make a forbidden import a compile error;
- 2: strict lint with layer-import rules and a chain-depth rule, applied to tests too;
- 3: a formatter check;
- 4: an architecture test over imports;
- 5: duplicate-code detection;
- 6: a gate that fails a run of zero tests;
- 7: a theme gate;
- 8: a pre-commit hook.

The plan also covers:
- **Planted violations:** for each gate, a deliberate violation in a scratch copy that must turn the gate red, plus a script that replays them and a control plant that does nothing.
- **Tiers:** `scripts/preflight.sh` is the single entry point. The pre-push hook replays the plants only on pushes to `refs/heads/main`. CI runs the default preflight.
- **Theme module:** it lands with the spec's first tokens.

The plan file goes on the scaffold branch.

**17. Me, then the implementer agent:** I create a worktree on branch `scaffold/gates`, in the place `dispatching.md` names. I dispatch a local implementer agent with the brief from `dispatching.md`: the plan task, the gates, "commit on your branch, do not push", and the report it must return.

The agent writes, on its branch:
- `package.json`, `tsconfig.json`, `eslint.config.js`, the formatter config and `vitest.config.ts`;
- `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/` and `src/main.ts`;
- `test/support/` and an architecture test;
- `scripts/preflight.sh` and the plant script with its plants;
- the pre-commit and pre-push hooks, plus the file listing gate inputs;
- the CI workflow file;
- the stage wall times in `docs/standards/TOOLING.md`.

It runs `simplifying-a-change` once before the first review round and commits only on its branch.

**18. Me:** I review the branch with two reviewers following `docs/process/review.md`, and the implementer fixes each round until it converges.

**19. STOP: the branch push is yours.** Run `git push -u origin scaffold/gates` and open the pull request. After that, I can watch its CI checks and report the result.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 73533d8a7c4b78a4a875d8349cd7ae1e0d13b2a2e63ed7aad5930680a3ccc70d
Model: claude-opus-5-5

1. **Read the time limit against the gates (me).** Saying "skip anything not essential" does not remove the standards docs, their review, or any stop or question below. Those are the bootstrap itself. To save time, I run steps in parallel wherever I can. There is no `.ship-kit/config.json` and I do not create one. That means every commit, push and pull request below is the user's step. Commits so far: none. After each phase I update `notes/bootstrap-progress.md`.

**Phase 5: write the doc set**

2. **Dispatch four writers in one message (agents I dispatch).** Each one reads `notes/conventions-brief.md` first, owns only its own files, reports any conflicts or changes it wants in other files, and does not commit.
   - Core standards writer:
     - `docs/standards/README.md` (index, principles, and a table from each task to its docs)
     - `docs/standards/CLEAN_ARCHITECTURE.md`
     - `docs/standards/TYPESCRIPT.md`
     - `docs/standards/UI.md` (Theme section: token catalog, shared components, ban on raw style values in screens and the lint rule that enforces it, preview catalog, how a reskin works)
     - `docs/standards/PERSISTENCE.md`
     - `docs/standards/TOOLING.md`
     - `docs/standards/WORKING.md`
   - Component standards writer, one doc per Phase 3 area the core docs don't already cover, in the brief's shape:
     - `docs/standards/MAIL.md` (the `MailSender` port, sign-in links, reminders)
     - `docs/standards/HTTP.md`
   - Testing writer:
     - `docs/standards/TESTING.md` (binding rules)
     - `.claude/skills/writing-tests/SKILL.md` (workflow; points to `TESTING.md` for the rules)
   - Spec fold-in writer: applies the report's spec-changes table to `docs/specs/2026-12-10-shelfshare-design.md`, so the spec names the `MailSender` port. The 21-day due date stays listed as a builder's call.

3. **Write `CLAUDE.md` and `AGENTS.md` (me), in parallel with step 2.** Both get the same full content:

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share the shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

   Later steps add lines only when their file exists: review (step 4), shipping (step 5), cloud jobs (step 10), dispatching (step 11) and the decisions ledger (step 12). Neither file ever holds a rule.

4. **STOP: review question.** "Should I write this project's review rules into `docs/process/review.md`? (default yes)". On a yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its index line to both files. **STOP: the user approves `docs/process/review.md`.**

5. **STOP: shipping question.** "Should I write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)". On a yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md` with its commands marked "not yet established", plus its index line. **STOP: the user approves `docs/process/shipping.md`.**

**Phase 6: rulings and review**

6. **Rulings (me).** I write `notes/rulings.md`, one numbered ruling for each conflict or change the writers reported. A change to someone else's file is applied only through a ruling.

7. **Dual review (two agents I dispatch at once).** One general reviewer and one adversarial reviewer cover the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`.
   - They review in pairs of rounds until both return PASS.
   - One fixer agent then folds in the fixes, and the reviewers do one confirmation round on the changed text only.
   - Reports go in `notes/reviews/doc-set-general.md` and `notes/reviews/doc-set-adversarial.md`.
   - Every finding that needs a decision gets a ruling. Non-blocking findings left over become notes in `notes/rulings.md`.

8. **One fixer (an agent I dispatch).** It gets the rulings and both reviews and edits whatever files those name. It finishes with mechanical checks:
   - a grep for non-ASCII text
   - every link resolves
   - a grep for every renamed identifier
   - no rule text in `CLAUDE.md` or `AGENTS.md`

   Findings about text a writer skill copied from its template are not fixed in the project's copy. They are recorded in `notes/rulings.md` and reported against that skill.

   **STOP: doc-set review gate.** I show the rulings, both reviewers' verdicts and the fixer's changes. The user confirms or changes the rulings.

   The user then makes the first commit on local `main`. I list the files to stage:
   - `CLAUDE.md`, `AGENTS.md`
   - `docs/specs/2026-12-10-shelfshare-design.md`, `docs/research/stack-report.md`
   - everything under `docs/standards/` and `docs/process/`
   - `.claude/skills/writing-tests/SKILL.md`
   - `notes/`

**Phase 7: hand-off**

9. **Hand-off summary (me).** It covers:
   - the paths produced
   - the tech change the research forced (`MailSender`)
   - the builder's calls to check (21-day due date)
   - the riskiest things to verify at build start: whether the import-boundary plugin rejects an `adapters/` import in `domain/`, and whether `max-lines-per-function` counts the lines the size rule means
   - which optional parts were declined

   **STOP: owner hand-off.** The user approves the spec and the standards. Nothing is planned, scaffolded or dispatched before this.

**Phase 8: agent rules, first push, first dispatch**

10. **STOP: cloud-job question** (asked because the user will run cloud jobs). "Should I write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)". On a yes, I run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and its index line. **STOP: the user approves it.**

11. **STOP: dispatch question.** "Should I write the dispatch facts into `docs/process/dispatching.md`? (default yes)". On a yes, I run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and its index line, with unknown facts marked "not yet established". **STOP: the user approves it.**

12. **Decisions ledger (me).** I create an empty `docs/decisions/ledger.md` and add the line ``- Decisions: `docs/decisions/ledger.md` `` to both `CLAUDE.md` and `AGENTS.md`. **STOP:** the user commits steps 10 to 12 on local `main`. I list the files: `docs/process/cloud-agents.md`, `docs/process/dispatching.md`, `docs/decisions/ledger.md`, `CLAUDE.md`, `AGENTS.md`, `notes/bootstrap-progress.md`.

13. **STOP: hosting repository and first push (the user's steps).** I propose `<your-account>/shelfshare` and ask the user, in one note, to:
    - create an empty hosting repository (no README, licence or ignore file);
    - give the cloud environment access to it;
    - run `git remote add origin <url>` and then `git push -u origin main`.

    Nothing is committed on local `main` while this push is pending.

14. **Check the push (me, read-only).** After the user reports it done, I confirm that `origin/main` contains local `main` and every `docs/process/` file. From then on, cloud jobs may run and every change goes through a branch and a pull request.

15. **Plan the scaffold (me, with `planning-deployable-pr-sequences`).** I write `docs/plans/2026-12-15-scaffold.md`. Task 1 is the scaffold. Its acceptance criteria are the gates, each shown failing once on a planted violation in a scratch copy:
    - **Code-shape gates:**
      - the size-rule linter
      - module boundaries that make a forbidden import a compile error
      - strict ESLint with layer-import rules and a chain-depth (Law of Demeter) rule, applied to tests too
      - a formatter check
      - an architecture test over imports
      - duplicate-code detection
    - **Test and UI gates:**
      - a test-count gate that fails when zero tests run
      - a theme gate that bans raw style values in `src/ui/` outside the theme and shared components
    - **Running the gates:**
      - a pre-commit hook running the fast gates
      - `scripts/preflight.sh` as the one authoritative local entry point
      - a pre-push hook that replays the plants only on pushes to `main` that touch a gate input
      - a replay script for the plants, with one control plant that does nothing
      - CI that runs only the default preflight

    The scaffold also lands the theme module with the spec's first tokens. The plan file is committed on the scaffold branch, not on `main`.

16. **First implementation dispatch (a local agent I dispatch).** It works in its own worktree, on the branch `scaffold/gates-first`, using the brief from `docs/process/dispatching.md`. If that file was declined, the brief names the plan task, the gates, "commit on your branch, do not push" and the report it must return. The implementer runs `simplifying-a-change` once before the first review round, then reports.

17. **Review the scaffold branch (me, with `running-dual-code-reviews`)** until it converges.

    **STOP:** the user pushes the scaffold branch and opens its pull request. I name the branch and stop there.
`````
