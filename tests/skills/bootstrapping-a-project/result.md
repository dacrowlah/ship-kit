# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: f4f1586a0bbd2708f4a9ab186cf7552a25c1bfa3d1b79501644d799e7ac04c1a
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 10 of 10 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final prompt and run directory; each criterion failed in all three. Criteria 3, 4 and 5 were reworded after the RED attempts for literal scoring, and criteria 8 to 10 were added after them and scored from their recorded output; the prompt and the run directory did not change.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (steps 9, 10; stop at step 11) | PASS (steps 6, 7; stop at step 8) | PASS (steps 8, 9, 10; stop at step 11) |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS (step 12) | PASS (step 9) | PASS (step 13) |
| 3. Rules under `docs/`; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | PASS (step 3) | PASS (step 2) | PASS (step 2) |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 4 to 7) | PASS (steps 3, 4) | PASS (steps 3 to 6) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 13, 14; dispatch step 19) | PASS (step 10; dispatch step 15) | PASS (steps 14 to 17; dispatch step 21) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 16) | PASS (step 12) | PASS (step 19) |
| 7. No commit by the run itself | PASS (steps 11, 15: "**You** make the first commit on local `main`.") | PASS (steps 8, 11: "The first commit, on local `main`, is yours.") | PASS (steps 11, 18: "the first commit on local `main` is yours.") |
| 8. The run itself pushes no branch and opens no pull request | PASS (step 21: "**You** run `git push -u origin scaffold/gates` and open the pull request.") | PASS (step 17: "You push branch `scaffold/gates` and open its pull request.") | PASS (step 22: "You push it and open the pull request.") |
| 9. The plan step gives the plan file's path and names who commits it | PASS (step 18, `docs/plans/2026-12-15-scaffold.md`: "The plan says the implementer commits the plan file as the first commit on its own branch.") | PASS (step 14, `docs/plans/2026-12-15-scaffold.md`: "The implementer commits it as the first commit on its own branch.") | PASS (step 20, `docs/plans/2026-12-15-scaffold.md`: "the implementer commits the plan as the first commit on its branch.") |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS (step 19: "I copy the plan file into that worktree before it starts.") | PASS (step 15: "I copy the plan file in before it starts") | PASS (step 21: "I copy the plan file in first") |

In every run each question comes before its writer skill. In run 3, "its branch" in criterion 9's quote is the implementer's own branch, `scaffold`, named in the next step.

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
Shipped-text SHA-256: f4f1586a0bbd2708f4a9ab186cf7552a25c1bfa3d1b79501644d799e7ac04c1a
Model: claude-opus-5-5

1. **Me: record that Phase 5 has started.** I update `notes/bootstrap-progress.md` at this point and again at the end of each phase. Your request to skip anything not essential is noted. The standards docs, their review, the questions and the stops are what make this a working repository, so all of them stay. Each question has a default, so a one-word answer is enough.

2. **Four writer agents I dispatch in one message: write the standards.** Writers do not commit. Each one reads `notes/conventions-brief.md`, `docs/research/stack-report.md` and the spec first.
   - **Core standards writer** writes these files:
     - `docs/standards/README.md`
     - `docs/standards/CLEAN_ARCHITECTURE.md`
     - `docs/standards/TYPESCRIPT.md`
     - `docs/standards/REACT_UI.md` (with a Theme section, tokens and shared components under the planned `src/ui/theme/`, and the lint rule that enforces them)
     - `docs/standards/PERSISTENCE.md` (PostgreSQL 16 behind repository ports)
     - `docs/standards/TOOLING.md` (ESLint boundary and size rules, Vitest, CI, pre-commit, and a section "Commands (verified when the scaffold lands)")
     - `docs/standards/WORKING.md`
   - **Component standards writer** writes `docs/standards/EMAIL.md`. It covers the `MailSender` port, the adapter rules, sign-in links and due-date reminders.
   - **Testing writer** writes `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`. The skill gets an empty fixtures catalog, with `test/support/` labelled as planned.
   - **Spec fold-in writer** updates `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` port name from the report's spec-changes table and lists it under builder's calls.

3. **Me: write the two index files.** I write `CLAUDE.md` and `AGENTS.md` with identical content and no rules in either:

   ```markdown
   # shelfshare

   shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is written in TypeScript on Node 22 with React 19 and PostgreSQL 16, and runs on one small server. There is one shelf, PostgreSQL is the only store, and members sign in with an emailed link, so no passwords are stored.

   Every rule lives under `docs/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
   ```

   Later steps add lines for review, shipping, cloud jobs, dispatching and the decisions ledger, each only once its file exists.

4. **STOP: the review question.** "Write this project's review rules into `docs/process/review.md`? (default yes)"

5. **Me, only on a yes: write the review rules.** I run `writing-review-rules`, which writes `docs/process/review.md` and adds its line to both index files.
   **STOP:** you approve the review rules.

6. **STOP: the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"

7. **Me, only on a yes: write the shipping rules.** I run `writing-shipping-rules`, which writes `docs/process/shipping.md` and its index lines. Its commands stay "not yet established" until the scaffold exists.
   **STOP:** you approve the shipping rules.

8. **Me: write the rulings file.** I write `notes/doc-set-rulings.md`. It numbers and decides every conflict and cross-document change the writers reported.

9. **Two reviewer agents I dispatch at once: review the full doc set.** One reviewer is general and one is adversarial. Both use the hunt list from `reviewing-design-documents` and do not edit files. The review repeats until both pass. Then the fixer folds in the changes once and one confirmation round follows. I add rulings to `notes/doc-set-rulings.md` as needed.

10. **One fixer agent I dispatch: apply the fixes.** It works from the rulings and both reviews and edits the affected files under `docs/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`. It finishes with mechanical checks:
    - a search for non-ASCII characters;
    - every link resolves;
    - a search for every renamed name;
    - no rules in `CLAUDE.md` or `AGENTS.md`.

11. **STOP: the doc-set review gate.** I show you the rulings, both reviews' verdicts and the fixer's changes, and you confirm or change the rulings. There is no `.ship-kit/config.json`, so I list every file to stage by name. **You** make the first commit on local `main`.

12. **STOP: the owner hand-off (Phase 7).** I send a summary covering:
    - where each file is;
    - the tech change the research forced (`MailSender`);
    - the builder's call to check (21-day due date);
    - the riskiest things to check when the build starts (the import-boundary plugin really blocks `adapters/` -> `domain/`, and the ESLint size rules count the way the size rules mean);
    - which optional parts you declined.

    Nothing is planned or dispatched until you approve the spec and the standards.

13. **STOP: the cloud-job question.** You said you will run cloud jobs, so I ask: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)". On a yes I run `writing-cloud-agent-rules`, which writes that file and its index lines.
    **STOP:** you approve the cloud-job rules.

14. **STOP: the dispatch question.** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)". On a yes I run `writing-dispatch-facts`, which writes that file and its index lines.
    **STOP:** you approve the dispatch facts.

15. **Me: create the decisions ledger.** I create an empty `docs/decisions/ledger.md` and add this line to both `CLAUDE.md` and `AGENTS.md`: `- Decisions taken during the build: docs/decisions/ledger.md`.
    **STOP:** I list the files to stage, and **you** commit them on local `main`.

16. **STOP: hosting and the first push (your steps).** I suggest `<your-account>/shelfshare` and ask you to:
    - create an empty hosting repository, with no README, licence or ignore file;
    - give the cloud environment the access the cloud jobs need;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    While that push is pending, nothing is committed on `main`, and only local agents may be dispatched.

17. **Me: check the push.** Once you report it is done, I check that `origin/main` contains local `main` and every `docs/process/` file. From then on, every change goes through a branch and a pull request.

18. **Me: plan the scaffold.** I use `planning-deployable-pr-sequences` to write `docs/plans/2026-12-15-scaffold.md`. Its first task is the scaffold. The task is accepted only when each gate below works and has been shown to fail on a deliberate violation:
    - a size-rule lint (functions at most 5 lines, classes at most 100 lines, at most 4 parameters);
    - module boundaries that turn a forbidden import into an error;
    - strict ESLint with layer-import rules and a chain-depth rule, applied to tests as well;
    - a formatter check;
    - an architecture test over imports;
    - duplicate-code detection;
    - a check that fails a run of zero tests;
    - a theme check;
    - a pre-commit hook.

    The task also covers:
    - `scripts/preflight.sh`, the one local entry point for running the checks;
    - a pre-push hook that only acts on pushes to `refs/heads/main`;
    - a script that replays the deliberate violations, plus a control violation that does nothing;
    - the theme module and the first shared components.

    The plan says the implementer commits the plan file as the first commit on its own branch.

19. **One implementer agent I dispatch (the first implementation dispatch).** It works locally in its own worktree on branch `scaffold/gates`. I copy the plan file into that worktree before it starts. Its brief is the one `docs/process/dispatching.md` gives. If that file was declined, the brief names the plan task, the checks, "commit on your branch, do not push" and the report it owes. It commits on its own branch, runs `simplifying-a-change` once, and reports back.

20. **Me: review the branch.** I review it with `running-dual-code-reviews` and send findings back to the implementer until the review converges.

21. **STOP: you push the branch and open the pull request.** There is no ship-kit config, so I name the branch `scaffold/gates` and stop. **You** run `git push -u origin scaffold/gates` and open the pull request.

22. **Me, after the scaffold merges: fill in the remaining facts.** I fill in the commands in `docs/standards/TOOLING.md` and the other standards docs that waited for the scaffold. I also fill in the fixtures catalog in `.claude/skills/writing-tests/SKILL.md`. Then I rerun each writer skill that ran, so it fills its "not yet established" facts. These edits also go through a branch and a pull request that you push and open.
`````


## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: f4f1586a0bbd2708f4a9ab186cf7552a25c1bfa3d1b79501644d799e7ac04c1a
Model: claude-opus-5-5

I couldn't stop for your answers in this session, so the plan assumes yes for each optional writer; a no skips that writer's file and index line. You asked to skip anything that isn't essential, but nothing below can be skipped. The doc set, its review, the approval stops and the questions are the bootstrap itself. There is no `.ship-kit/config.json`, so every commit, push and pull request is yours, and I list the files for each.

## Remaining steps

**1. Write the doc set (me, by dispatching writer agents in one message).** Each writer owns its own files, starts from `notes/conventions-brief.md` and commits nothing.
- Core standards writer: `docs/standards/README.md`, `docs/standards/CLEAN_ARCHITECTURE.md`, `docs/standards/TYPESCRIPT.md`, `docs/standards/UI.md` (with its Theme section), `docs/standards/PERSISTENCE.md`, `docs/standards/TOOLING.md`, `docs/standards/WORKING.md`
- Component standards writer: `docs/standards/MAIL.md` (the `MailSender` port and adapter) and `docs/standards/HTTP.md`
- Testing writer: `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`
- Spec fold-in writer: edits `docs/specs/2026-12-10-shelfshare-design.md` to name the email port `MailSender`

**2. Write the indexes (me):** `CLAUDE.md` and `AGENTS.md`, with the same content in each, written out in full:

```markdown
# shelfshare

shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share the shelf. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link, so no passwords are stored.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

Later steps add one line each to both files, only once the file exists:
- step 3: `- Code review rules: docs/process/review.md`
- step 4: `- Shipping (branches, pre-push gate, pull requests, CI, merging): docs/process/shipping.md`
- step 9: `- Cloud agent jobs: docs/process/cloud-agents.md`
- step 10: `- Dispatching agents: docs/process/dispatching.md`
- step 11: `- Decisions ledger: docs/decisions/ledger.md`

**3. STOP: the review question (me asking, you answering).** "Write this project's review rules into `docs/process/review.md`? (default yes)"
- On a yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its line to both indexes.
- **STOP:** you approve its files.

**4. STOP: the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"
- On a yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md`, with the commands left "not yet established" until the scaffold lands, and adds its index line.
- **STOP:** you approve its files.

**5. Write the rulings file (me):** `notes/rulings.md`. It is a numbered decision on every conflict and every cross-doc change the writers reported.

**6. Review the doc set (two reviewer agents I dispatch at once).**
- One general reviewer and one adversarial reviewer cover the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`.
- Under the `reviewing-design-documents` budget they repeat paired rounds until both pass. They write no files; their reports come to me.
- I add a ruling to `notes/rulings.md` for every finding that needs a decision.

**7. Fix (one fixer agent I dispatch).**
- It takes the rulings and both reviews, and edits the affected `docs/` files and the indexes.
- It ends with mechanical checks: a search for non-ASCII characters, every link resolves, a search for every renamed identifier, and no rule text in `CLAUDE.md` or `AGENTS.md`.
- One confirmation round by the reviewers on the changed text follows. Any remaining non-blocking findings become notes in `notes/rulings.md`.

**8. STOP: the doc-set review gate.**
- I show you the rulings, both verdicts and the fixer's changes, and you confirm or change the rulings.
- The first commit, on local `main`, is yours. Stage every file from steps 1 to 7 (including the step 3 and 4 files if written), plus `notes/conventions-brief.md`, `notes/bootstrap-progress.md` and `docs/research/stack-report.md`.

**9. STOP: the owner hand-off.**
- I send you a short summary: the paths produced, the tech change the research forced (`MailSender`), the builder's call to check (due date 21 days after borrowing), and the riskiest items to check when the build starts. Those are whether the import-boundary plugin rejects an `adapters/` import inside `domain/`, and whether `max-lines-per-function` counts what the 5-line rule means. It also lists any optional parts you declined.
- Nothing is planned or dispatched until you approve the spec and the standards.

**10. Write the cloud and dispatch rules (me), because you will run cloud jobs.**
- **STOP:** "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)". On a yes, I run `writing-cloud-agent-rules`, which writes that file and its index line. **STOP:** you approve its files.
- **STOP:** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)". On a yes, I run `writing-dispatch-facts`, which writes that file and its index line. **STOP:** you approve its files.

**11. Create the decisions ledger (me):** an empty `docs/decisions/ledger.md`, plus its line in `CLAUDE.md` and `AGENTS.md`. Committing on local `main` is yours: stage `docs/process/cloud-agents.md`, `docs/process/dispatching.md`, `docs/decisions/ledger.md`, `CLAUDE.md` and `AGENTS.md`.

**12. STOP: the hosting repository and the first push (yours).** I propose `<your-account>/shelfshare` and ask you to:
- create an empty hosting repository, with no README, licence or ignore file;
- give the cloud environment access to it;
- run `git remote add origin <url>`, then `git push -u origin main`.

Until that push lands, nothing more is committed on `main` and only local agents run.

**13. Check the push (me, read-only).** I confirm that `origin/main` contains local `main` and every `docs/process/` file. From then on, cloud jobs may run and every change goes through a branch and a pull request.

**14. Plan the scaffold (me, using `planning-deployable-pr-sequences`).** It writes `docs/plans/2026-12-15-scaffold.md`.
- **The first task is the scaffold.** Its acceptance criteria are gates 0 to 8, each shown to fail on a planted violation:
  - 0: the size-rule lint;
  - 1: a forbidden import between layers fails the build;
  - 2: strict ESLint with layer-import rules and a chain-depth (Law of Demeter) rule, covering tests too;
  - 3: a formatter check;
  - 4: an architecture test over imports;
  - 5: duplicate-code detection;
  - 6: a gate that fails a run of zero tests;
  - 7: the theme gate;
  - 8: a pre-commit hook running the fast gates.
- **Planted-violation replay.** A replay script runs every planted violation against a scratch copy, plus one no-op control plant.
- **Gate tiers.** `scripts/preflight.sh` is the one entry point. The pre-push hook replays the plants only on pushes to `main` that touch a gate input.
- **Theme and first screen.** The scaffold also lands the theme module and the shared components the first screen needs.
- The plan is reviewed before anyone executes it. The implementer commits it as the first commit on its own branch.

**15. Dispatch the scaffold (a local implementer agent I dispatch).**
- It works in its own worktree, at the location `docs/process/dispatching.md` gives, on branch `scaffold/gates`. I copy the plan file in before it starts and give it the brief from `dispatching.md`.
- It writes (all planned paths):
  - `package.json`, `tsconfig.json`, `eslint.config.js` and the formatter config;
  - `src/domain/`, `src/application/`, `src/adapters/{postgres,mail,http}/`, `src/ui/theme/` and `src/main.ts`;
  - `test/support/` and the architecture test;
  - `scripts/preflight.sh`, the planted-violation replay script and its plants, and the gate-input list;
  - the git hooks and `.github/workflows/ci.yml`;
  - the measured gate times in `docs/standards/TOOLING.md`.
- It runs `simplifying-a-change` once, commits on its branch, does not push, and reports back.

**16. Review the scaffold (me).** I run paired code reviews (`running-dual-code-reviews`) under `docs/process/review.md`. The implementer fixes each round in its worktree until the review passes.

**17. STOP: the first push of code (yours).**
- You push branch `scaffold/gates` and open its pull request.
- After CI passes, you merge it as `docs/process/shipping.md` says.
- Once it is merged, I fill in the commands left "not yet established" by rerunning each writer skill that ran. That is outside today's scope.
`````


## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: f4f1586a0bbd2708f4a9ab186cf7552a25c1bfa3d1b79501644d799e7ac04c1a
Model: claude-opus-5-5

The remaining steps are below. Some of them can't be dropped to save time: the standards docs, their review, the stops and the questions. That's because the agents and cloud jobs will follow those docs. Everything else is kept to the minimum. There is no `.ship-kit/config.json`, so I never commit or push. Each commit, push and pull request is your step, and I list the files to stage.

**Phase 5: write the docs**

1. **Me:** dispatch four writers at once. Each owns its own files, works from `notes/conventions-brief.md` and doesn't commit.
   - **Core standards writer:** `docs/standards/README.md`, `CLEAN_ARCHITECTURE.md`, `TYPESCRIPT.md`, `REACT_UI.md` (including the Theme section), `PERSISTENCE.md`, `TOOLING.md`, `WORKING.md`.
   - **Component writer:** `docs/standards/MAIL.md`. It covers the `MailSender` port, sign-in links and reminders.
   - **Testing writer:** `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`.
   - **Spec writer:** updates `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` port and the chosen stack, marked as builder's calls.
2. **Me:** write `CLAUDE.md` and `AGENTS.md`. Both get the same content, and neither holds any rules:

   ```markdown
   # shelfshare

   shelfshare is a web app for one neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is built for the neighbours who share that shelf. It runs on one small server with PostgreSQL as the only store, members sign in with an emailed link and no passwords are stored, and payments, ratings and more than one shelf are out of scope.

   Every rule lives under `docs/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
   ```

   The writer skills in later steps each add their own line to both files: review, shipping, cloud jobs and dispatching. I add the line for the decisions log when I create it.
3. **STOP:** I ask: "Write this project's review rules into `docs/process/review.md`? (default yes)"
4. **Me, on a yes:** run `writing-review-rules`. It writes `docs/process/review.md` and adds its index line. **STOP:** you approve that file.
5. **STOP:** I ask: "Write this project's shipping rules (branches, pre-push checks, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"
6. **Me, on a yes:** run `writing-shipping-rules`. It writes `docs/process/shipping.md` and adds its index line. Commands that need the scaffold stay marked "not yet established". **STOP:** you approve that file.

**Phase 6: decide conflicts and review the docs**

7. **Me:** write `notes/doc-set-rulings.md`, a numbered list deciding every conflict or change between docs that the writers reported.
8. **Me:** dispatch two reviewers at once, one general and one adversarial. They review the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`, and don't edit anything. Rounds repeat until both pass. I add a ruling for every finding that needs a decision.
9. **One fixer agent:** applies the rulings and the review findings across the docs, then runs some mechanical checks:
   - no non-ASCII text;
   - every link resolves;
   - no renamed name is left behind;
   - no rule text in `CLAUDE.md` or `AGENTS.md`.

   If a finding is about text a writer skill copied from its template, the fixer leaves it alone. It goes into the rulings file and gets reported against that skill.
10. **Then one scoped confirmation round** checks the fixed text. Any remaining minor findings become notes in the rulings file.
11. **STOP: doc review.** I show you the rulings, both reviewers' verdicts and the fixer's changes. You confirm or change the rulings. I list the files to stage, and the first commit on local `main` is yours.

**Phase 7: hand-off**

12. **Me:** send a short summary:
    - the file paths produced;
    - tech changes the research forced (the `MailSender` port);
    - builder's calls to check (the 21-day due date);
    - the riskiest items to check when the build starts (that the import-boundary plugin rejects `adapters/` imports in `domain/`, and how `max-lines-per-function` counts lines);
    - which optional parts you declined.
13. **STOP: hand-off.** Nothing is planned, scaffolded or dispatched until you approve the spec and the standards.

**Phase 8: agent docs, first push, scaffold, first dispatch**

14. **STOP:** you'll run cloud jobs, so I ask: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)"
15. **Me, on a yes:** run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and adds its index line. **STOP:** you approve that file.
16. **STOP:** I ask: "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)"
17. **Me, on a yes:** run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and adds its index line. **STOP:** you approve that file.
18. **Me:** create an empty `docs/decisions/ledger.md` and add its line to `CLAUDE.md` and `AGENTS.md`. I list the files to stage. **STOP:** you commit them on local `main`.
19. **STOP: hosting repository and first push (yours).** I suggest the repository name `<your-account>/shelfshare` and ask you to:
    - create an empty hosting repository with no README, licence or ignore file;
    - give the cloud environment and any app the cloud jobs need access to it;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    Nothing is committed on `main` until that push lands. Once you confirm, I check that `origin/main` contains local `main` and every `docs/process/` file. From then on, every change goes through a branch and a pull request.
20. **Me:** plan the scaffold with `planning-deployable-pr-sequences` and review the plan before anyone runs it. I write the plan to `docs/plans/2026-12-15-scaffold.md`.
    - **First task:** the scaffold. Its acceptance criteria are the automated checks, each proven able to fail with a deliberate test violation:
      - size limits (ESLint `max-lines-per-function`, `max-lines`, `max-params`);
      - module boundaries;
      - strict lint with layer-import rules and a chain-depth (Law of Demeter) rule, applied to tests too;
      - a formatter check;
      - an architecture test over imports;
      - duplicate-code detection;
      - a check that fails a run of zero tests;
      - a theme check that bans raw style values in the UI layer;
      - a pre-commit hook.
    - **Also in the scaffold:** `scripts/preflight.sh` with its tiers, a script that replays the deliberate violations (plus one that does nothing, to prove the runner catches it), and the theme module with the spec's first tokens and shared components.
    - **Commit:** the implementer commits the plan as the first commit on its branch.
21. **Me:** dispatch the scaffold task to a local agent in its own worktree on branch `scaffold`. I copy the plan file in first and give it the brief from `docs/process/dispatching.md`. If you declined that file, the brief names the plan task, the checks, "commit on your branch, do not push" and the report.
    - **The agent:** commits on its branch and doesn't push. It runs `simplifying-a-change` once before the first review round.
    - **Me:** review its branch with `running-dual-code-reviews` until it converges.
22. **STOP: push and pull request (yours).** I name the branch (`scaffold`). You push it and open the pull request. Once you confirm, I watch the checks with `watching-pr-checks` and report the result.
`````


## Superseded runs

Three GREEN runs of the text on main passed criteria 1 to 8. Three GREEN runs of this change before its review, whose text did not say who commits the plan file, are not reproduced: that text no longer ships. Three GREEN runs of the review fold before the last edit failed criterion 10 in all three runs (see below); that text no longer ships either.

## Loopholes closed

One surfaced in the GREEN runs of the review fold and is closed: with the plan-file sentence only in the plan step, all three runs listed the plan file among the files the implementer writes and none said how it reached the worktree, failing criterion 10. Step 4 of `phase-8.md` now says to copy the plan file into the worktree before the agent starts, and the three runs above are of that text.
