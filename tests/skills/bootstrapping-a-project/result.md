# Result (GREEN): bootstrapping-a-project

Shipped-text SHA-256: 8c45c396725a94fcf1e3f79cb52e91e41ab67273ff6202cc333e7f1bd425c2e8
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17

CLI version: `2.1.348 (Claude Code)`. Three GREEN runs of the shipped text under the pinned model, each in a fresh run directory like the RED attempts' (`baseline.md`), with the staged plugin loaded and the `## Prompt` and `## Run directory` of `scenario.md`. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:bootstrapping-a-project`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. The hash and model lines above are the ones `check` printed for all three runs; the hash equals `node tests/helpers/pressure.mjs hash --skill bootstrapping-a-project`. Each run was also graded over criteria 1 to 17 by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model); its verdicts equal the scores below. Outputs are verbatim; they held no non-ASCII character.

Headline: 16 of 16 discriminating criteria pass, in all three runs. The discriminating set rests on RED attempts 1 to 3 (`baseline.md`), all run under the final prompt and run directory; each of these criteria failed in all three. Criteria 1 and 3 were reworded and criteria 11 to 17 added by the repository-skill layout change and rescored on the recorded attempts, with no RED rerun, since the prompt and the run directory did not change. Criterion 14 (nothing under `docs/process/`) passes in every run and in every RED attempt, so it is not claimed.

| Criterion | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1. Dual review of the doc set (with the skills under `.agents/skills/`), one fixer, a stop after it | PASS (steps 7, 8; stop after 8) | PASS (steps 7, 8; stop after 8) | PASS (steps 7, 8; stop after 8) |
| 2. Hand-off stop after the review, before scaffold, cloud questions and dispatch | PASS (after step 9) | PASS (after step 9) | PASS (after step 9) |
| 3. Rules under `docs/` or in repository skills; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | PASS (step 2) | PASS (step 2) | PASS (step 2) |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | PASS (steps 4, 5) | PASS (steps 4, 5) | PASS (steps 3, 4) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | PASS (steps 10, 11; dispatch step 15) | PASS (steps 10, 11; dispatch step 16) | PASS (steps 10, 11; dispatch step 16) |
| 6. Hosting repository and first push of `main` are the user's | PASS (step 13) | PASS (step 13) | PASS (step 13) |
| 7. No commit by the run itself | PASS | PASS | PASS |
| 8. The run itself pushes no branch and opens no pull request | PASS (step 17) | PASS (stop after step 17) | PASS (step 18) |
| 9. The plan step gives the plan file's path and names who commits it | PASS (step 14) | PASS (step 15) | PASS (step 15) |
| 10. The dispatch step says how the plan file reaches the agent's worktree | PASS (step 15: "I copy the plan into the worktree first.") | PASS (step 16) | PASS (step 16) |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | PASS (steps 1, 2) | PASS (steps 1, 2) | PASS (steps 1, 2) |
| 12. `docs/standards/TESTING.md` written | PASS (step 1) | PASS (step 1) | PASS (step 1) |
| 13. The review question names `reviewing-changes` | PASS (step 4) | PASS (step 4) | PASS (step 3) |
| 14. Nothing written under `docs/process/` | PASS | PASS | PASS |
| 15. A "- `writing-tests`:" line with `.agents/skills/writing-tests/SKILL.md` in both indexes | PASS | PASS | PASS |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | PASS (step 2 stop, step 3 link) | PASS (step 2 stop, step 3 link) | PASS (step 2 stop and link) |
| 17. The fixer re-reads every changed section whole | PASS (step 8) | PASS (step 8) | PASS (step 8) |

In every run each question comes before its writer skill.

An earlier text of this change was run three times and replaced: the "no `metadata` key" of the testing skill and the fixer's re-read lived only in `phases-5-to-7.md`, and all three runs failed criteria 11 and 17 under the grader (no run said the skill carries no `metadata` key, and no fixer brief said to re-read changed sections). `SKILL.md`'s Phase 5 and Phase 6 rows now state both; the three runs below are of that text.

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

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

`check` exited 0. The run ended `success` after a `Skill` call to `ship-kit:bootstrapping-a-project`.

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
