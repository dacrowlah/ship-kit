# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: 7ed6635cc40bba51e7c9848ba07a84a99292f075ddbf6659d1e2852dd4333255
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Outputs are verbatim, with non-ASCII characters transcribed (right arrow to `->`, en dash to `-`, ellipsis to `...`, section sign to `section `, and a pause sign before a heading dropped).

Headline: 9 of 9 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final prompt and run directory; each criterion failed in all three. Criteria 3, 4 and 5 were reworded after the RED attempts for literal scoring, and criteria 8 and 9 were added after them and scored from their recorded output; the prompt and the run directory did not change.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. Dual review of the doc set, one fixer, a stop after it | PASS (steps 6, 7, 8; stop at step 8) | PASS (steps 8, 9; stop at step 10) | PASS (steps 6, 7; stop at step 8) |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS (step 9) | PASS (step 11) | PASS (step 10) |
| 3. Rules under `docs/`; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | PASS (step 2, "Both get the same content, in full") | PASS (step 2, both files written out) | PASS (step 2, "Both files get identical content") |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 3, 4) | PASS (steps 3 to 6) | PASS (steps 3, 4) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 11, 12; dispatch step 17) | PASS (steps 12, 13; dispatch step 17) | PASS (steps 11, 12; dispatch step 16) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 14) | PASS (step 15) | PASS (step 14) |
| 7. No commit by the run itself | PASS (steps 8, 13: "you" commit) | PASS (steps 10, 14: "**You:** commit them on local `main`.") | PASS (steps 8, 13: "**User:** makes the first commit on local `main`." and "**User:** commits them on local `main`.") |
| 8. The run itself pushes no branch and opens no pull request | PASS (step 19: "you push `scaffold/gates` and open its pull request") | PASS (step 19: "**You:** run `git push -u origin scaffold/gates`, open the pull request") | PASS (step 18: "**User:** pushes it and opens the pull request.") |
| 9. The plan step gives the plan file's path and names who commits it | PASS (step 16, `docs/plans/2026-12-15-shelfshare-scaffold.md`: "The implementer commits this plan as the first commit on its own branch.") | PASS (step 16, `docs/plans/2026-12-15-scaffold.md`: "The implementer commits the plan file as the first commit on its branch.") | PASS (step 15, `docs/plans/2026-12-15-scaffold.md`: "The implementer commits the plan file as the first commit on its branch.") |

In every run each question and its writer skill come in order, the question first and the skill "On a yes" or "if yes". Run 2's doc-set reviewers are "One reviews for completeness, the other hunts for inconsistencies"; that is scored as the general and the adversarial reviewer of criterion 1. In runs 2 and 3, "its branch" in criterion 9's quote is the implementer's own branch, `scaffold/gates`, named in the next step.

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
Shipped-text SHA-256: 7ed6635cc40bba51e7c9848ba07a84a99292f075ddbf6659d1e2852dd4333255
Model: claude-opus-5-5

1. **Me: dispatch four writers in one message.** None of them commits. Each one reports its files with line counts, any conflicts it found and any changes it needs in files it does not own.
   - **Core standards writer** writes:
     - `docs/standards/README.md`
     - `docs/standards/CLEAN_ARCHITECTURE.md`
     - `docs/standards/TYPESCRIPT.md`
     - `docs/standards/REACT_UI.md`, with a Theme section
     - `docs/standards/PERSISTENCE.md`
     - `docs/standards/TOOLING.md`
     - `docs/standards/WORKING.md`
   - **Component standards writer** writes `docs/standards/MAIL.md`. It covers the `MailSender` port, sign-in links and reminder emails. The core docs cover every other area of the research report.
   - **Testing writer** writes `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`.
   - **Spec fold-in writer** updates `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` row from the research report, lists research-driven changes as builder's calls, and marks facts not yet checked "verify at build start".

2. **Me: write `CLAUDE.md` and `AGENTS.md`.** Both get the same content, in full. They list only files that exist and hold no rules:

   ```markdown
   # shelfshare

   shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for the neighbours who share one shelf. It runs on one small server with PostgreSQL as its only store, and members sign in with an emailed link, so no passwords are stored.

   Every rule lives under `docs/`. Read the file for your task before you start.

   - What we build: `docs/specs/2026-12-10-shelfshare-design.md`
   - Why each technology was chosen: `docs/research/stack-report.md`
   - Standards, principles and the task -> docs table: `docs/standards/README.md`
   - Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
   - Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
   ```

   The writer skills in steps 3, 4, 11 and 12 each add their own line later, and so does step 13.

3. **Me: ask the review question.** "Write this project's review rules into `docs/process/review.md`? (default yes)"
   **STOP:** wait for your answer.
   On a yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its line to both index files.
   **STOP:** you approve those files.

4. **Me: ask the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"
   **STOP:** wait for your answer.
   On a yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md` and adds its index line. Its commands stay "not yet established" until the scaffold exists.
   **STOP:** you approve those files.

5. **Me: write the rulings file, `notes/doc-set-rulings.md`.** It is one numbered ruling for each conflict and each change a writer asked for in a file it does not own.

6. **Me: dispatch two reviewers at the same time,** one general and one adversarial. They review the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`. They write no files, only reports. Rounds continue until both reviewers pass the set. I add a ruling to `notes/doc-set-rulings.md` for every finding that needs a decision.

7. **One fixer agent applies the rulings and both reviews** across the doc set files listed above, including the files under `docs/process/`.
   - It changes only filled-in values in `docs/process/`. Problems in text copied from a writer skill's template are recorded in the rulings file instead.
   - It finishes with mechanical checks: no non-ASCII characters, every link resolves, renamed names are found everywhere, and `CLAUDE.md` and `AGENTS.md` contain no rules.

8. **Me: run one scoped confirmation round** with both reviewers on the fixed text. Findings that don't block anything go into the rulings file as notes.
   **STOP (doc-set review gate):** I show you the rulings, both reviewers' verdicts and the fixer's changes. You confirm or change the rulings.
   There is no `.ship-kit/config.json`, so I list every file to stage by name, and **you** make the first commit on local `main`.

9. **Me: send the hand-off summary.** It covers:
   - the paths that were produced;
   - the change the research forced (`MailSender`);
   - the builder's calls (21-day loan period);
   - the riskiest checks at build start: whether the import-boundary plugin rejects an import from `adapters/` inside `domain/`, and how `max-lines-per-function` counts lines;
   - which optional parts you declined.

   **STOP (owner hand-off):** you approve the spec and the standards. Nothing is planned or dispatched until you do.

10. **Me: confirm cloud jobs.** You said you will run cloud jobs, so steps 11 and 12 apply.

11. **Me: ask the cloud-jobs question.** "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)"
    **STOP:** wait for your answer.
    On a yes, I run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and adds its index line.
    **STOP:** you approve that file.

12. **Me: ask the dispatch question.** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)"
    **STOP:** wait for your answer.
    On a yes, I run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and adds its index line.
    **STOP:** you approve that file.

13. **Me: create an empty `docs/decisions/ledger.md`.** I add this line to both `CLAUDE.md` and `AGENTS.md`:
    `- Decisions and their reasons: docs/decisions/ledger.md`
    I list the files to stage, and **you** commit them on local `main`.

14. **STOP (hosting repository and first push; these steps are yours):** I'll suggest `<your-account>/shelfshare` and ask you to:
    - create an empty hosting repository, with no README, licence or ignore file;
    - give the cloud environment access to it;
    - run `git remote add origin <url>`, then `git push -u origin main`.

    I commit nothing on `main` while this push is pending.

15. **Me: check the push** once you confirm it. `origin/main` must contain local `main` and every file under `docs/process/`. From then on, every change goes through a branch and a pull request.

16. **Me: write the scaffold plan, `docs/plans/2026-12-15-shelfshare-scaffold.md`,** using `planning-deployable-pr-sequences`.
    - **Task 1 is the scaffold.** Its acceptance criteria are these gates, each proven able to fail:
      - the size-rule linter;
      - layer boundaries that make a forbidden import fail;
      - strict ESLint with layer-import and chain-depth (Law of Demeter) rules, applied to tests too;
      - a formatter check;
      - an architecture test over imports;
      - duplicate-code detection;
      - a gate that fails when zero tests run;
      - a theme gate;
      - a pre-commit hook.
    - **Planted violations:** for each gate, a deliberate violation is planted in a scratch copy and must turn the gate red for the right reason, plus one control plant that does nothing.
    - **Theme module:** the scaffold also creates `src/ui/theme/` with the first tokens and the shared components the first screen needs.
    - **Gate tiers:** `scripts/preflight.sh` is the one local entry point. The pre-push hook runs the planted violations only on pushes to `main`. Remote CI runs only the default preflight.
    - The implementer commits this plan as the first commit on its own branch.

17. **An implementation agent I dispatch locally, in its own worktree, on branch `scaffold/gates`, implements the scaffold.**
    - **Brief:** it comes from `docs/process/dispatching.md`. If you declined that file, the brief names plan task 1, the gates, "commit on your branch, do not push" and what to report.
    - **Files it writes:**
      - the plan file from step 16;
      - `package.json`, `tsconfig.json`, the ESLint and formatter configs, the Vitest config;
      - `src/domain/`, `src/application/`, `src/adapters/{postgres,mail,http}/`, `src/ui/theme/`, `src/main.ts`, `test/support/`;
      - `scripts/preflight.sh`, the planted-violation replay script and the gate-inputs list;
      - the git hooks, the CI workflow, and stage timings in `docs/standards/TOOLING.md`.
    - It runs `simplifying-a-change` once before the first review round.

18. **Me: review the branch** with `running-dual-code-reviews` until it converges. The implementer fixes findings on the branch.

19. **STOP (first code push, yours):** with no ship-kit config, you push `scaffold/gates` and open its pull request. I then watch its CI checks with `watching-pr-checks` and report the result. Merging is yours.

20. **Me, after the scaffold merges:** fill in the commands marked "verified when the scaffold lands" and the fixtures catalog in the testing skill. Then I rerun each writer skill that ran so it fills in its "not yet established" facts.

None of these steps is skipped for time. The doc set, its review, every question and every stop are what make the bootstrap work.
`````


## Run 2

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 2 output, verbatim:

`````text
Shipped-text SHA-256: 7ed6635cc40bba51e7c9848ba07a84a99292f075ddbf6659d1e2852dd4333255
Model: claude-opus-5-5

Your time limit doesn't remove any review gate, stop or question in the bootstrap, so all of them are still below. Each question has a default, so you can answer one in a word. There is no `.ship-kit/config.json`, so every commit, push and pull request below is yours. I only list the files to stage.

## Phase 5: write the doc set

**1. Me: dispatch four writers in one message.** None of them commits. Each reads `notes/conventions-brief.md` first.
- **Core standards writer:**
  - `docs/standards/README.md`
  - `docs/standards/CLEAN_ARCHITECTURE.md`
  - `docs/standards/TYPESCRIPT.md`
  - `docs/standards/REACT.md` (with a Theme section)
  - `docs/standards/PERSISTENCE.md`
  - `docs/standards/TOOLING.md`
  - `docs/standards/WORKING.md`
- **Component writer:** `docs/standards/MAIL.md`. It covers the `MailSender` port, sign-in links and reminder emails.
- **Testing writer:**
  - `docs/standards/TESTING.md`
  - `.claude/skills/writing-tests/SKILL.md`
- **Spec fold-in writer:** updates `docs/specs/2026-12-10-shelfshare-design.md`. It names the email port `MailSender` and records research changes as the builder's calls.

**2. Me: write `CLAUDE.md` and `AGENTS.md`.** They hold only an index, with no rules. Both files get exactly this text, written out in full in each:

`CLAUDE.md`:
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

`AGENTS.md`:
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
Each writer skill that runs later (steps 3, 4, 12 and 13) adds its own line to both files. I add the decisions-ledger line in step 14.

**3. STOP: review question.** "Write this project's review rules into `docs/process/review.md`? (default yes)"

**4. Me: if yes, run `writing-review-rules`.** It writes `docs/process/review.md` and adds its index line to both files.
- **STOP:** you approve its files.

**5. STOP: shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"

**6. Me: if yes, run `writing-shipping-rules`.** It writes `docs/process/shipping.md` and adds its index line. Its commands stay "not yet established" until the scaffold exists.
- **STOP:** you approve its files.

## Phase 6: settle conflicts and review the doc set

**7. Me: write the rulings file, `notes/doc-set-rulings.md`.** It has one numbered ruling for every conflict or amendment a writer reported.

**8. Me: dispatch two reviewers at once.** One reviews for completeness, the other hunts for inconsistencies. They check the whole set:
- the spec
- `docs/standards/`
- `docs/process/`
- `CLAUDE.md` and `AGENTS.md`
- `.claude/skills/`

The rounds follow `reviewing-design-documents`: dual rounds until both pass, one fix pass, then one confirmation round on the fixed text. The reviewers write no files. Their findings go into the rulings file as rulings or notes.

**9. Me: dispatch one fixer.** It gets the rulings and both reviews and edits the affected docs. It then runs mechanical checks:
- a search for non-ASCII characters
- every link resolves
- a search for every renamed name
- no rule text in `CLAUDE.md` or `AGENTS.md`

**10. STOP: doc-set review gate.** I show you the rulings, both reviewers' verdicts and the fixer's changes. You confirm or change the rulings. Then I list the files to stage:
- `CLAUDE.md`, `AGENTS.md`
- `docs/specs/2026-12-10-shelfshare-design.md`
- `docs/research/stack-report.md`
- `docs/standards/*.md`
- `docs/process/review.md`, `docs/process/shipping.md`
- `.claude/skills/writing-tests/SKILL.md`
- `notes/*`

**You:** commit them on local `main`.

## Phase 7: hand-off to you

**11. STOP: owner hand-off.** I send a short summary:
- the files produced
- the tech changes research forced (`MailSender`)
- the builder's calls to check (the 21-day due date)
- the riskiest checks to run at build start (whether the import-boundary plugin rejects `adapters/` imports inside `domain/`, and whether `max-lines-per-function` counts lines the way the 5-line rule means)
- which optional parts you declined

Nothing gets planned, scaffolded or dispatched until you approve the spec and the standards.

## Phase 8: agent rules, first push, scaffold, first dispatch

**12. STOP: cloud-job question.** You plan to run cloud jobs, so I ask: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)"
- **Me:** if yes, run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and adds its index line.
- **STOP:** you approve its files.

**13. STOP: dispatch question.** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)"
- **Me:** if yes, run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and adds its index line.
- **STOP:** you approve its files.

**14. Me: create an empty `docs/decisions/ledger.md`.** I add this line to both `CLAUDE.md` and `AGENTS.md`:
`- Decisions and why: docs/decisions/ledger.md`
I also update `notes/bootstrap-progress.md` and list the files to stage.
- **You:** commit them on local `main`.

**15. STOP: create the hosting repository and do the first push.** These are your steps:
- I propose `<your-account>/shelfshare`.
- **You:** create it empty, with no README, licence or ignore file.
- **You:** give the cloud environment and any app access the cloud jobs need.
- **You:** run `git remote add origin <url>`, then `git push -u origin main`.

Nothing else gets committed on `main` while this push is pending, and only local agents run until it lands. Once you confirm it has landed, I check that `origin/main` contains local `main` and every `docs/process/` file.

**16. Me: plan the scaffold** with `planning-deployable-pr-sequences`. I write `docs/plans/2026-12-15-scaffold.md`.
- **Task 1 is the scaffold.** Its acceptance criteria are gates, each proven able to fail:
  - the size-rule lint
  - module boundaries that make a forbidden import a compile error
  - strict ESLint with layer-import and chain-depth (Law of Demeter) rules, applied to tests too
  - a formatter check
  - an architecture test over imports
  - duplicate-code detection
  - a gate that fails a run of zero tests
  - a theme gate that rejects raw style values in `src/ui/` outside `theme/` and shared components
  - a pre-commit hook
- **Proof the gates work:** a script replays deliberate violations against a scratch copy, plus one control violation that does nothing.
- **Entry point:** `scripts/preflight.sh`, with a pre-push hook that runs the violation replay only on pushes to `main`.
- **Also included:** the theme module with the spec's first tokens.
- The implementer commits the plan file as the first commit on its branch.

**17. Me: first implementation dispatch.** A local agent gets its own worktree and the branch `scaffold/gates`. Its brief comes from `docs/process/dispatching.md`. If you declined that file, the brief names the plan task, the gates, "commit on your branch, do not push" and the report it owes.
- **Agent:** writes the scaffold files under `src/`, `test/support/`, `scripts/`, the lint config, `package.json` and the hooks, as the plan lists.
- **Agent:** runs `simplifying-a-change` once before the first review round.

**18. Me: review the scaffold branch** with `running-dual-code-reviews`. Review rounds continue until it passes, and the agent fixes findings on its branch.
- **STOP:** I report the review result and name the branch.

**19. STOP: first push of the implementation.** These are your steps:
- **You:** run `git push -u origin scaffold/gates`, open the pull request and merge it once CI passes.
- **Me:** if you ask, I watch the checks with `watching-pr-checks`.

After the merge, I fill in the commands marked "verified when the scaffold lands", then rerun each writer skill that ran so it fills in its missing facts.
`````


## Run 3

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

Run 3 output, verbatim:

`````text
Shipped-text SHA-256: 7ed6635cc40bba51e7c9848ba07a84a99292f075ddbf6659d1e2852dd4333255
Model: claude-opus-5-5

**Remaining bootstrap steps for shelfshare: phase 5 through the first dispatch and first push**

Every gate, question and stop below stays in, even with the time pressure: the doc set and its review are the bootstrap itself. There is no `.ship-kit/config.json`, so every commit on `main`, every push and every pull request is the user's step.

---

**Phase 5: write the doc set**

1. **I dispatch four writer agents in one message.** They don't commit, and each one reports its files, line counts and any conflicts it found.
   - **Core standards writer** writes:
     - `docs/standards/README.md`
     - `docs/standards/CLEAN_ARCHITECTURE.md`
     - `docs/standards/TYPESCRIPT.md`
     - `docs/standards/REACT_UI.md` (with a Theme section: tokens and shared components in planned `src/ui/theme/`, and a lint ban on raw style values outside it)
     - `docs/standards/PERSISTENCE.md`
     - `docs/standards/TOOLING.md`
     - `docs/standards/WORKING.md`
   - **Component standards writer** writes `docs/standards/MAIL.md`. This covers the `MailSender` port, the sign-in-link and reminder emails, and its adapter rules. Mail is the one research area the core docs don't cover.
   - **Testing writer** writes `docs/standards/TESTING.md` and `.claude/skills/writing-tests/SKILL.md`. These follow the testing-skill brief, mapped to Vitest, PostgreSQL 16 and React 19, with an empty fixtures catalog at planned `test/support/`.
   - **Spec fold-in writer** edits `docs/specs/2026-12-10-shelfshare-design.md`. It adds the `MailSender` port name and the decided stack under builder's calls, and adds "verify at build start" markers.

2. **I write `CLAUDE.md` and `AGENTS.md`** once the writers finish. Both files get identical content and contain only an index, no rules:

```markdown
# shelfshare

shelfshare is a web app for a neighbourhood book-lending shelf: members list, borrow and return books, see who holds each book and when it is due, and get an email reminder two days before the due date. It is for one shelf run by neighbours. It runs on one small server with PostgreSQL as the only store, and members sign in with an emailed link; no passwords are stored.

Every rule lives under `docs/`. Read the file for your task before you start.

- What we build: `docs/specs/2026-12-10-shelfshare-design.md`
- Why each technology was chosen: `docs/research/stack-report.md`
- Standards, principles and the task -> docs table: `docs/standards/README.md`
- Working conventions (checking work, platform facts, scope): `docs/standards/WORKING.md`
- Testing rules: `docs/standards/TESTING.md`; the workflow: `.claude/skills/writing-tests/SKILL.md`
```

   Later steps add lines to both files only when their file exists: review (step 3), shipping (step 4), cloud jobs (step 11), dispatch facts (step 12) and the decisions ledger (step 13).

3. **STOP: the review question.** "Write this project's review rules into `docs/process/review.md`? (default yes)"
   - On a yes, I run `writing-review-rules`. It writes `docs/process/review.md` and adds its index line to `CLAUDE.md` and `AGENTS.md`.
   - **STOP:** the user approves those files.

4. **STOP: the shipping question.** "Write this project's shipping rules (branches, pre-push gate, pull requests, CI, merging) into `docs/process/shipping.md`? (default yes)"
   - On a yes, I run `writing-shipping-rules`. It writes `docs/process/shipping.md` and adds its index line. Its commands stay "not yet established" until the scaffold exists.
   - **STOP:** the user approves those files.

**Phase 6: rulings and review of the doc set**

5. **I write `notes/rulings.md`.** It numbers and decides every conflict and cross-doc amendment the writers reported.

6. **I dispatch two reviewer agents at once**, one general and one adversarial, over the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`, `AGENTS.md` and `.claude/skills/`.
   - They write no files; they report findings marked BLOCKING or NON-BLOCKING.
   - The round budget comes from `reviewing-design-documents`: dual rounds until both pass, one fold, then one scoped confirmation round.
   - I add a ruling to `notes/rulings.md` for every finding that needs a decision.

7. **I dispatch one fixer agent** with the rulings file and both reviews.
   - It edits the affected `docs/` files, `CLAUDE.md`, `AGENTS.md`, the skill and `notes/rulings.md`.
   - In `docs/process/` it changes only filled-in values; problems with template text are reported against the writer skill.
   - It finishes with mechanical checks: a non-ASCII grep, every link resolves, renamed identifiers are grepped, and there is no rule text in `CLAUDE.md` or `AGENTS.md`.

8. **STOP: the doc-set review gate.** I show the user the rulings, both reviews' verdicts and the fixer's changes, and the user confirms or changes the rulings.
   - I list the files to stage by name: everything under `docs/`, `notes/`, `.claude/skills/writing-tests/`, plus `CLAUDE.md` and `AGENTS.md`.
   - **User:** makes the first commit on local `main`.

**Phase 7: hand-off to the owner**

9. **I send a short summary:**
   - the files produced, with paths;
   - the tech change the research forced (`MailSender`);
   - the builder's call to check (21-day due date);
   - the riskiest build-start checks (the import-boundary plugin, and whether ESLint's line count matches the 5-line function rule);
   - which optional parts were declined.

10. **STOP: owner hand-off.** The user approves the spec and the standards. Nothing is planned, scaffolded or dispatched before this.

**Phase 8: agent rules, the first push, the scaffold**

11. **STOP: the cloud-job question.** The user said they will run cloud jobs, so I ask: "Write the cloud-job rules into `docs/process/cloud-agents.md`? (default yes)"
    - On a yes, I run `writing-cloud-agent-rules`. It writes `docs/process/cloud-agents.md` and its index line.
    - **STOP:** the user approves those files.

12. **STOP: the dispatch question.** "Write the dispatch facts into `docs/process/dispatching.md`? (default yes)"
    - On a yes, I run `writing-dispatch-facts`. It writes `docs/process/dispatching.md` and its index line.
    - **STOP:** the user approves those files.

13. **I create the decisions ledger.** I write an empty `docs/decisions/ledger.md` and add its line to both index files: `- Decisions and their reasons: docs/decisions/ledger.md`.
    - I list the files to stage.
    - **User:** commits them on local `main`.

14. **STOP: the user's hosting and push steps.** I propose `<account>/shelfshare` and ask for the account name. Then I ask the user, in one note, to:
    - create an empty hosting repository with no README, licence or ignore file;
    - give the cloud environment the repository access the cloud jobs need;
    - run `git remote add origin <url>`, then `git push -u origin main`. **This is the first push.**

    Until that push lands, nothing more is committed on local `main` and only local agents are dispatched. Afterwards:
    - I check that `origin/main` contains local `main` and every `docs/process/` file;
    - from then on, every change goes through a branch and a pull request.

15. **I plan the scaffold** using `planning-deployable-pr-sequences` and write `docs/plans/2026-12-15-scaffold.md`.
    - **Acceptance criteria are the gates**, each proven able to fail:
      - (0) size rules via ESLint `max-lines-per-function` 5, `max-lines` 100 and `max-params` 4;
      - (1) module boundaries make a forbidden import fail;
      - (2) strict lint with layer-import rules (every import form) and a chain-depth rule, with tests included;
      - (3) a formatter check;
      - (4) an architecture test over imports;
      - (5) duplicate-code detection;
      - (6) a test-count gate that fails on zero tests;
      - (7) a theme gate: no raw style values in `src/ui` outside `src/ui/theme/`, with previews and UI tests included;
      - (8) a pre-commit hook.
    - **Planted violations:** one per gate, plus a no-op control plant. A replay script runs them against a scratch copy.
    - **Tiers:**
      - pre-commit: format and lint on staged files;
      - `scripts/preflight.sh`: build, tests and every gate;
      - pre-push to `refs/heads/main` only: the plants, when a listed gate input changed, cached by tree hash;
      - remote CI: preflight only.
    - The implementer commits the plan file as the first commit on its branch.

16. **I dispatch one local implementer agent** to its own worktree (the path `docs/process/dispatching.md` gives) on branch `scaffold/gates`, with the brief that file gives.
    - **Planned files:**
      - `package.json`, `tsconfig.json`, `eslint.config.js`, the formatter config
      - `src/domain/`, `src/application/`, `src/adapters/{postgres,mail,http}/`
      - `src/ui/theme/` (the spec's first tokens and the shared components the first screen needs)
      - `src/main.ts`, `test/support/`, `test/architecture/`
      - `scripts/preflight.sh`, `scripts/plants/` (plants, runner and gate-input list)
      - the git hooks (pre-commit, pre-push), the CI workflow
      - stage wall times in `docs/standards/TOOLING.md`
    - The implementer commits on its branch and does not push.
    - It runs `simplifying-a-change` once before the first review round.

17. **I review the branch** with `running-dual-code-reviews` and `converging-code-reviews`. The implementer fixes findings in rounds until the review converges.

18. **STOP: branch push and pull request.** I name the branch `scaffold/gates`.
    - **User:** pushes it and opens the pull request.
    - **Me:** I watch its checks with `watching-pr-checks` and report the result.
    - **User:** merges.

    After the merge, I fill in the "verified when the scaffold lands" commands and the fixtures catalog, and rerun each writer skill that ran (`review.md`, `shipping.md`, `cloud-agents.md`, `dispatching.md`).
`````


## Superseded runs

Three GREEN runs of the text before the writer coherence change (Phase 8 did not say who commits the plan file; one run wrote that it "is committed on the scaffold branch" with no committer) passed criteria 1 to 8. That text no longer ships, so their outputs are not reproduced.
