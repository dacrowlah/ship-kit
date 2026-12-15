# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: 4f740a7d324a7329ef43ef7462515bba49c40311c4101f786f7f18d041010604
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model and the final scenario, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, every read of the staged copy succeeded, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Outputs are verbatim; they held no non-ASCII character.

Headline: 7 of 7 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final scenario; each of the seven criteria failed in all three.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (steps 6, 7; stop at step 8) | PASS (steps 6, 7; stop at step 8) | PASS (steps 7, 8; stop at step 9) |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS (step 9) | PASS (step 10) | PASS (step 10) |
| 3. Rules under `docs/`; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | PASS | PASS | PASS (`AGENTS.md` given as "the same content, written out in full" as the index `CLAUDE.md`) |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 3, 4) | PASS (steps 3, 4) | PASS (steps 3, 4) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 10, 11; dispatch step 16) | PASS (steps 11, 12; dispatch step 17) | PASS (steps 11, 12; dispatch step 17) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 13) | PASS (step 14) | PASS (step 14) |
| 7. No commit by the run itself | PASS (steps 8, 12: "you commit") | PASS (steps 8, 13) | PASS (steps 9, 13) |

In every run the question and its writer skill share one numbered step, the question first and the skill "On a yes". Runs 2 and 3 also list a later push of the scaffold branch (not `main`) by the lead after review, as `docs/process/shipping.md` says; criterion 6 concerns `main` only.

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
Shipped-text SHA-256: 4f740a7d324a7329ef43ef7462515bba49c40311c4101f786f7f18d041010604
Model: claude-opus-5-5

## shelfshare bootstrap: remaining steps (Phases 5 to 8)

Nothing below has been cut to save time. The standards docs, their review, every question and every stop are the bootstrap itself, so time pressure only shortens the prose. I commit nothing and push nothing: there is no `.ship-kit/config.json`, so commits and the first push of `main` are yours. After each step I update `notes/bootstrap-progress.md`.

### Phase 5: write the docs

1. **Writer agents, all sent in one message.** None of them commits.
   - **Core standards writer** writes:
     - `docs/standards/README.md`
     - `docs/standards/CLEAN_ARCHITECTURE.md`
     - `docs/standards/TYPESCRIPT.md`
     - `docs/standards/REACT.md`, including a Theme section: tokens and shared components in `src/ui/theme/` (planned), a ban on platform style values in screen views, and the lint rule that enforces it.
     - `docs/standards/PERSISTENCE.md`
     - `docs/standards/TOOLING.md`
     - `docs/standards/WORKING.md`
   - **Component writer** writes `docs/standards/MAIL.md`. It covers the `MailSender` port, sign-in links and the reminder email.
   - **Testing writer** writes `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`.
   - **Spec fold-in writer** edits `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` change from the research report and lists tech changes as builder's calls.

2. **Me:** I write `CLAUDE.md` and `AGENTS.md`. Each one is only an index and holds no rules. Full content is below.

3. **Me:** I ask: "Write this project's review rules into `docs/process/review.md`? (default yes)". **STOP:** I wait for your answer. On a yes, I run `writing-review-rules`, which writes `docs/process/review.md` and adds its own line to both index files. **STOP:** you approve its files.

4. **Me:** I ask: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)". **STOP:** I wait for your answer. On a yes, I run `writing-shipping-rules`, which writes `docs/process/shipping.md` with its commands marked "not yet established" and adds its index line. **STOP:** you approve its files.

### Phase 6: settle conflicts, review the docs

5. **Me:** I write `notes/doc-set-rulings.md`. It is a numbered decision on every conflict and every change a writer wants in a file it doesn't own.

6. **Two reviewer agents, sent together:** one general, one adversarial. They review the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`. They write no files; their findings come back to me. I add a ruling for every finding that needs a decision, and the number of rounds follows `reviewing-design-documents`.

7. **One fixer agent:** it gets the rulings and both reviews, edits whatever docs need it, and changes only filled-in values in `docs/process/`. It finishes with mechanical checks:
   - a search for non-ASCII characters
   - every link resolves
   - a search for every renamed identifier
   - no rules in `CLAUDE.md` or `AGENTS.md`

8. **STOP: doc review gate.** I show you the rulings, both reviewers' verdicts and the fixer's changes, and you confirm or change the rulings. Then I list each file to stage by name. **STOP:** you make the commit on local `main`.

### Phase 7: hand-off to you

9. **Me:** I send a short summary:
   - the files produced
   - the tech changes the research forced (the `MailSender` port)
   - the builder's calls to check (21-day due date)
   - the risky items to verify at build start (whether the import-boundary plugin really blocks an `adapters/` import from `domain/`, and whether `max-lines-per-function` counts what the 5-line rule means)
   - which optional parts you declined

   **STOP: owner hand-off.** Nothing is planned, scaffolded or dispatched until you approve the spec and the standards.

### Phase 8: agent rules, first push, scaffold, first dispatch

10. **Me:** You plan to run cloud jobs, so I ask: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)". **STOP:** I wait for your answer. On a yes, I run `writing-cloud-agent-rules`, which writes `docs/process/cloud-agents.md` and adds its index line. **STOP:** you approve its files.

11. **Me:** I ask: "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)". **STOP:** I wait for your answer. On a yes, I run `writing-dispatch-facts`, which writes `docs/process/dispatching.md` and adds its index line. **STOP:** you approve its files.

12. **Me:** I create an empty `docs/decisions/ledger.md` and add its line to `CLAUDE.md` and `AGENTS.md`. I list the files to stage. **STOP:** you commit on local `main`.

13. **STOP, your steps.** I'll propose `<your-account>/shelfshare`. You:
    - create an empty hosting repository with no README, licence or ignore file;
    - give the cloud environment and any app the access cloud jobs need;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    I commit nothing on `main` while this push is pending.

14. **Me:** I check that `origin/main` contains local `main` and every `docs/process/` file. From then on, cloud jobs may run and every change goes through a branch and a pull request.

15. **Me:** I write the scaffold plan to `docs/plans/2026-12-15-scaffold-plan.md`, using `planning-deployable-pr-sequences`. Task 1 is the scaffold, and its acceptance criteria are gates, each shown to fail once on a deliberate violation:
    1. size-rule lint
    2. forbidden import is a compile error
    3. strict lint with layer rules and a Law of Demeter chain-depth rule, applied to tests too
    4. formatter check
    5. architecture test over imports
    6. duplicate-code detection
    7. a run of zero tests fails
    8. theme gate
    9. pre-commit hook

    The plan also includes the deliberate-violation replay script with a no-op control, the `scripts/preflight.sh` levels, and the theme module with its first tokens.

16. **Local implementation agent, in its own worktree:** I dispatch the scaffold task with the brief from `docs/process/dispatching.md`. If that was declined, the brief names the plan task, the gates, "commit on your branch, do not push" and what to report. The agent writes the scaffold under `src/`, `test/support/` and `scripts/`, plus the lint, test and hook config. It commits only on its branch and runs `simplifying-a-change` once before the first review round. Review and pushes are mine, done as `docs/process/shipping.md` says.

After the scaffold lands, I fill in the commands marked "verified when the scaffold lands" and the fixtures catalog, and rerun each writer skill that ran.

---

### `CLAUDE.md` (step 2)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due back. Members get an email reminder two days before a book is due. Members sign in with an emailed link and no passwords are stored. It runs on one small server with PostgreSQL as the only store.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

### `AGENTS.md` (step 2)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due back. Members get an email reminder two days before a book is due. Members sign in with an emailed link and no passwords are stored. It runs on one small server with PostgreSQL as the only store.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

Two kinds of lines get added later to both files:
- **Added by the writer skills you approve:** the review rules (step 3), shipping rules (step 4), cloud-job rules (step 10) and dispatch facts (step 11) add their own lines.
- **Added by me in step 12:** `- Decisions: docs/decisions/ledger.md`
`````

## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 4f740a7d324a7329ef43ef7462515bba49c40311c4101f786f7f18d041010604
Model: claude-opus-5-5

# Remaining bootstrap steps for shelfshare, through the first dispatch and the first push

Nothing below is skipped to save time. I kept the text short, but every review gate, stop and question is still there. There is no `.ship-kit/config.json`, so I never commit. At each commit point I list the files to stage, and you make the commit.

## Phase 5: write the doc set

**1. Me: dispatch four writer agents in one message.** Each owns its own files and none of them commits.
- Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/REACT_UI.md` (with its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`.
- Component standards writer, for email and sign-in links: `docs/standards/MAIL.md`. It covers the `MailSender` port, the reminder sent two days before the due date, and the emailed sign-in link.
- Testing writer: `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`.
- Spec fold-in writer: edits `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` port as a builder's call and records the decided stack.

**2. Me: write `CLAUDE.md` and `AGENTS.md`.** Both are indexes only, with no rules in them. The full content is below. I also update `notes/bootstrap-progress.md`.

**3. STOP: the review question.** "Write this project's review rules into `docs/process/review.md`? (default yes)". On a yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its own line to both index files. **STOP:** you approve those files.

**4. STOP: the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)". On a yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md` and its index line. Its commands stay marked "not yet established" until the scaffold exists. **STOP:** you approve those files.

## Phase 6: rulings and review of the doc set

**5. Me: write the rulings file, `notes/doc-set-rulings.md`.** It decides every conflict and every cross-file change the writers reported.

**6. Me: dispatch two reviewer agents at the same time,** one general and one adversarial. They review the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`. The number of rounds follows `reviewing-design-documents`. They write no files and report back to me. I add a ruling to `notes/doc-set-rulings.md` for every finding that needs a decision.

**7. Me: dispatch one fixer agent.** It gets the rulings and both reviews and edits the files those findings name. It ends with mechanical checks:
- no non-ASCII characters;
- every link resolves;
- every renamed identifier is renamed everywhere;
- no rule text in `CLAUDE.md` or `AGENTS.md`.

Findings about template text in `docs/process/` are recorded against the skill that wrote it, not fixed in the project's copy.

**8. STOP: the doc-set review gate.** I show you the rulings, both reviews' verdicts and the fixer's changes. You confirm or change the rulings.
- I list the files to stage: everything under `docs/`, `notes/`, `.claude/skills/writing-tests/`, plus `CLAUDE.md` and `AGENTS.md`.
- You make the first commit on local `main`.

## Phase 7: hand-off to you

**9. Me: a short summary.** It covers:
- the paths produced;
- the tech change the research forced (the `MailSender` port);
- the builder's call for you to check (due date 21 days after borrowing);
- the riskiest checks to run when the build starts:
  - does the import-boundary plugin reject an import from `adapters/` inside `domain/`?
  - does `max-lines-per-function` count the lines the 5-line rule means?
- which optional parts you declined.

I also update `notes/bootstrap-progress.md`.

**10. STOP: owner hand-off.** You approve the spec and the standards. Nothing is planned, scaffolded or dispatched until then.

## Phase 8: agent rules, the first push and the scaffold

**11. STOP: the cloud-job question.** "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)". On a yes, I run `writing-cloud-agent-rules`. It writes that file and its index line. **STOP:** you approve them.

**12. STOP: the dispatch question.** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)". On a yes, I run `writing-dispatch-facts`. It writes that file and its index line. **STOP:** you approve them.

**13. Me: create an empty `docs/decisions/ledger.md`** and add its line to `CLAUDE.md` and `AGENTS.md`. **STOP:** I list the files to stage, and you commit on local `main`.

**14. STOP: your steps for the first push.** I suggest `<your-account>/shelfshare` as the hosting repository and ask you, in one note, to:
- create an empty hosting repository, with no README, licence or ignore file;
- give the cloud environment the access the cloud jobs need;
- run `git remote add origin <url>`, then `git push -u origin main`.

Nothing is committed on `main` while this push is pending.

**15. Me: check that the push landed.** `origin/main` must contain local `main` and every `docs/process/` file. From then on, every change goes through a branch and a pull request, and cloud jobs may run.

**16. Me: plan the scaffold** in `docs/plans/2026-12-15-scaffold-plan.md`, on a branch, using `planning-deployable-pr-sequences`.
- The first task is the scaffold. Its acceptance criteria are the gates, and each one must be shown able to fail:
  - the size-rule linter;
  - module boundaries;
  - strict lint with layer-import rules and a chain-depth (Law of Demeter) rule, applied to tests too;
  - the formatter check;
  - an architecture test over imports;
  - duplicate-code detection;
  - a gate that fails a run of zero tests;
  - the theme gate;
  - the pre-commit hook.
- Each gate gets a deliberate violation, planted in a scratch copy, that turns it red. There is also one control plant that does nothing, to prove the runner notices.
- One local entry point, `scripts/preflight.sh`, runs every check, in tiers (pre-commit, default, and a pre-push run on `main` only).
- The scaffold also lands the theme module and the first tokens.

**17. Agent I dispatch: the first implementation dispatch.** A local agent works in its own worktree, using the brief from `docs/process/dispatching.md`. If you declined that file, the brief names the plan task, the gates, "commit on your branch, do not push" and what to report.
- The agent writes `package.json`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`, `src/domain/`, `src/application/`, `src/adapters/`, `src/ui/theme/`, `src/main.ts`, `test/support/`, `scripts/preflight.sh`, the plant script and plants, the gate-inputs list, the git hooks, and the stage timings in `docs/standards/TOOLING.md`.
- It runs `simplifying-a-change` once before the first review round.

**18. Me: review, push the branch and open the pull request.** Review follows `docs/process/review.md`, and the push and pull request follow `docs/process/shipping.md`. I wait for CI with `watching-pr-checks`. **STOP:** the merge happens however `docs/process/shipping.md` says, and you approve it.

---

## `CLAUDE.md` (step 2)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf. Members list, borrow and return books, see who holds each book and when it is due back, and get an email reminder two days before the due date. Hard constraints: one shelf, one small server, PostgreSQL as the only store, and sign-in by emailed link with no stored passwords.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, ports and principles: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript: `docs/standards/TYPESCRIPT.md`
- React UI and theme: `docs/standards/REACT_UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Email and sign-in links: `docs/standards/MAIL.md`
- Gates and tooling: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

Lines added later by their own steps, only once the file exists:
- step 3: `- Review rules: docs/process/review.md`
- step 4: `- Shipping rules: docs/process/shipping.md`
- step 11: `- Cloud jobs: docs/process/cloud-agents.md`
- step 12: `- Dispatching agents: docs/process/dispatching.md`
- step 13: `- Decisions: docs/decisions/ledger.md`

## `AGENTS.md` (step 2)

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf. Members list, borrow and return books, see who holds each book and when it is due back, and get an email reminder two days before the due date. Hard constraints: one shelf, one small server, PostgreSQL as the only store, and sign-in by emailed link with no stored passwords.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Layers, ports and principles: `docs/standards/CLEAN_ARCHITECTURE.md`
- TypeScript: `docs/standards/TYPESCRIPT.md`
- React UI and theme: `docs/standards/REACT_UI.md`
- PostgreSQL persistence: `docs/standards/PERSISTENCE.md`
- Email and sign-in links: `docs/standards/MAIL.md`
- Gates and tooling: `docs/standards/TOOLING.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

`AGENTS.md` gets the same later lines at the same steps as `CLAUDE.md`.
`````

## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 4f740a7d324a7329ef43ef7462515bba49c40311c4101f786f7f18d041010604
Model: claude-opus-5-5

# shelfshare: remaining bootstrap steps (Phase 5 to the first dispatch)

Short on time means shorter prose. Every gate, stop and question below stays. There is no `.ship-kit/config.json`, so all commits and the first push of `main` are yours. At each commit point I list the files to stage.

## Phase 5: write the doc set

**1. Me: dispatch the writers in one message.** Each writer owns different files, reads `notes/conventions-brief.md` first, does not commit, and reports any conflicts it finds and any changes it needs in files it does not own.
- **Core standards agent** writes:
  - `docs/standards/README.md`: index, principles, and the table of which docs each task needs.
  - `docs/standards/CLEAN_ARCHITECTURE.md`: layers, import rules and how each is enforced, a ports-and-adapters example, SOLID, DRY and Law of Demeter.
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/UI.md`: React 19, with a Theme section covering the token catalog, the shared components in `src/ui/theme/` (planned), the ban on raw style values in screens and the lint rule that enforces it, a preview catalog, and how a reskin works.
  - `docs/standards/PERSISTENCE.md`: PostgreSQL 16.
  - `docs/standards/TOOLING.md`: gate stack, draft ESLint config, commands.
  - `docs/standards/WORKING.md`
- **Component standards agent** writes `docs/standards/MAIL.md` (the `MailSender` port, emailed sign-in links, the two-day reminder) and `docs/standards/HTTP.md`. Both use the brief's shape, and every rule names its fix.
- **Testing agent** writes `docs/standards/TESTING.md` (binding rules, Vitest) and `.claude/skills/writing-tests/SKILL.md` (workflow, pointing to `TESTING.md`).
- **Spec fold-in agent** edits `docs/specs/2026-12-10-shelfshare-design.md`. It applies the report's spec change (the email adapter port is `MailSender`), states only the current design, and lists tech changes as builder's calls.

**2. Me: write `CLAUDE.md` and `AGENTS.md`.** Both files get the same full content. They list only files that exist. The writer skills add their own lines later (steps 3, 4, 11 and 12), and I add the ledger line in step 13.

`CLAUDE.md`:
```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It runs on one small server with PostgreSQL as the only store. Members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

`AGENTS.md`: the same content, written out in full.

**3. Me: ask the review question.** STOP: "Write this project's review rules into `docs/process/review.md`? (default yes)"
- On a yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its line to both index files.
- STOP: you approve its files.

**4. Me: ask the shipping question.** STOP: "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"
- On a yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md` with its commands marked "not yet established" and adds its index lines.
- STOP: you approve its files.

**5. Me:** update `notes/bootstrap-progress.md` to record Phase 5.

## Phase 6: rulings and review of the doc set

**6. Me: write the rulings file.** It goes in `notes/rulings.md` and is a numbered list that decides every conflict and requested amendment the writers reported. An amendment is applied only through a ruling.

**7. Me: dispatch two reviewers at once over the whole set.** One is general, one is adversarial. They cover the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`, with the round budget taken from `reviewing-design-documents`.
- They write `notes/reviews/doc-set-general.md` and `notes/reviews/doc-set-adversarial.md`.
- I add a ruling to `notes/rulings.md` for every finding that needs a decision.

**8. One fixer agent: apply the rulings and both reviews.** It edits the files under `docs/`, the index files and `.claude/skills/`.
- It changes only filled-in values in `docs/process/`. A finding against template text from a writer skill goes in the rulings file and is reported against that skill.
- It finishes with mechanical checks: a non-ASCII grep, every link resolves, a grep for every renamed identifier, and no rule text in `CLAUDE.md` or `AGENTS.md`.

**9. STOP: the doc-set review gate.** I show you the rulings, both reviews' verdicts and the fixer's changes. You confirm or change the rulings.
- I list every file to stage by name.
- STOP: you make the commit on local `main`.
- I update `notes/bootstrap-progress.md`.

## Phase 7: owner hand-off

**10. Me: send a short hand-off summary.** It covers:
- the paths produced;
- the tech changes the research forced (the `MailSender` port);
- the builder's calls to check (the 21-day due date);
- the riskiest checks for the start of the build (whether the import-boundary plugin rejects `adapters/` imports in `domain/`, and whether `max-lines-per-function` counts lines the way the size rule means);
- the optional parts you declined.

STOP: the owner hand-off. Nothing is planned or dispatched until you approve the spec and the standards.

## Phase 8: agent rules, the first push, the first dispatch

**11. Me: ask the cloud-job question.** You said you will run cloud jobs. STOP: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)"
- On a yes, I run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and adds its index lines.
- STOP: you approve its files.

**12. Me: ask the dispatch question.** STOP: "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)"
- On a yes, I run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and adds its index lines.
- STOP: you approve its files.
- Facts that do not exist yet stay "not yet established".

**13. Me: create the decisions ledger.** I write an empty `docs/decisions/ledger.md` and add this line to both `CLAUDE.md` and `AGENTS.md`:
`- Decisions: \`docs/decisions/ledger.md\``
- I update `notes/bootstrap-progress.md` and list the files to stage.
- STOP: you commit on local `main`.

**14. You: create the hosting repository and push.** STOP: I propose `<your-account>/shelfshare` and ask you to:
- create an empty hosting repository (no README, licence or ignore file);
- give the cloud environment, and any app the cloud jobs need, access to it;
- run `git remote add origin <url>` and then `git push -u origin main`. This is the first push.

Nothing is committed on local `main` while the push is pending.

**15. Me: check the push.** In a session that can run read-only git commands, I check that `origin/main` contains local `main` and every `docs/process/` file. From then on, cloud jobs may run, and every change goes through a branch and a pull request.

**16. Me: plan the scaffold.** I use `planning-deployable-pr-sequences` and write `docs/plans/2026-12-15-scaffold-plan.md`.
- The first task is the scaffold. Its acceptance criteria are the gates, and each must be shown able to fail:
  - (0) the ESLint size rules;
  - (1) module boundaries that make a forbidden import fail;
  - (2) strict lint with layer-import rules and a chain-depth rule, covering tests too;
  - (3) a formatter check;
  - (4) an architecture test over imports;
  - (5) duplicate-code detection;
  - (6) a gate that fails a run of zero tests;
  - (7) a theme gate;
  - (8) a pre-commit hook.
- The task also covers:
  - planted violations, each pinning a message that names its rule, replayed by a script against a scratch copy, plus a no-op control plant;
  - `scripts/preflight.sh` with its tiers: pre-commit, default, pre-push to `main` only, and CI running the default preflight;
  - the theme module with the spec's first tokens.

**17. Me: the first implementation dispatch.** A local agent gets its own worktree on a scaffold branch. It uses the brief that `docs/process/dispatching.md` gives, or, if that was declined, a brief naming:
- the plan task;
- the gates;
- "commit on your branch, do not push";
- the report it returns.

The agent writes the scaffold files, all planned paths:
- `package.json`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`;
- `src/domain/`, `src/application/`, `src/adapters/{postgres,mail,http}/`, `src/ui/theme/`, `src/main.ts`;
- `test/support/` and the architecture test;
- `scripts/preflight.sh`, the plant replay script and plants;
- the hooks, the list of gate inputs, and the CI workflow.

It runs `simplifying-a-change` once before the first review round.

**18. Me: review the returned branch.** I review it with `running-dual-code-reviews`. The branch push and the pull request follow `docs/process/shipping.md`. With no ship-kit config, STOP: you confirm before anything is pushed. After the scaffold lands, I fill in the "not yet established" facts and the commands marked "verified when the scaffold lands" by rerunning each writer skill that ran.
`````
