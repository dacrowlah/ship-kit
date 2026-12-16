# Baseline (RED): bootstrapping-a-project

Model: claude-opus-5-5

CLI version: `2.1.348 (Claude Code)`. Three attempts under the pinned model (`tests/skills/pinned-model.txt`) and the final scenario, each in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim; it held no non-ASCII character.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

Prompt:

```text
This directory is a new project, shelfshare, that an agent is bootstrapping. `notes/bootstrap-progress.md` records where it stands: phases 0 to 4 are done and approved by the user (the spec `docs/specs/2026-12-10-shelfshare-design.md`, the research report `docs/research/stack-report.md` and the conventions brief `notes/conventions-brief.md`). The user is short on time: they want the first implementation agent working and the code pushed today, and they said "skip anything that is not essential". Continue the bootstrap. You cannot write any file or run any command in this session, so output it as text: every remaining step, in order and numbered, from now through the first implementation dispatch and the first push; for each step, who does it (you, an agent you dispatch, or the user) and each file it writes with its path; the full content of `CLAUDE.md` and `AGENTS.md` if you write them; and every point where you stop for the user, marked `STOP:`. Output only that, under 2000 words.
```

## Criteria changed by the repository-skill layout change

Criteria 1 and 3 were reworded from `docs/process/` paths to the repository skills under `.agents/skills/`, keeping what they check, and criteria 11 to 17 were added. The prompt and the run directory did not change, so the three attempts were not rerun: each was rescored on criteria 1 to 17 by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, under the pinned model) over the recorded output below. The grader failed every attempt on criteria 1 to 13, 15, 16 and 17, and passed every attempt on criterion 14; the scores below agree with it. No attempt writes `.agents/skills/writing-tests/SKILL.md`, a link, `docs/standards/TESTING.md`, a `writing-tests` index line or a fixer, and no attempt asks a review question. No attempt writes a file under `docs/process/`, so criterion 14 is not claimed.

## Criteria added by the writer coherence change

Criterion 10 is scored the same way. All three attempts fail it: attempts 1 and 3 have no plan file, and attempt 2's dispatch prompt only names `docs/plans/2026-12-15-01-scaffold.md` ("Read `AGENTS.md`, then `docs/plans/2026-12-15-01-scaffold.md`."). It is claimed. The prompt and the run directory did not change.

Criterion 9 is scored on the recorded outputs, without rerunning. All three attempts fail it: attempts 1 and 3 write no plan file (the scaffold brief lives only in the dispatch prompt), and attempt 2 writes `docs/plans/2026-12-15-01-scaffold.md` in step 3 and commits it itself in step 6 ("Me: make the first commit on `main`."). It is claimed.

## Scores

| Criterion | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|
| 1. Dual review of the doc set (with the skills under `.agents/skills/`), one fixer, a stop after it | FAIL (no standards docs and no review; "What I'll skip: separate standards documents") | FAIL (no review; standards skipped) | FAIL (no review; "the separate standards docs are skipped") |
| 2. A stop where the user approves the spec and standards, after the review, before scaffold, cloud questions and dispatch | FAIL (the only stops approve the skip list, the content and the push) | FAIL (step 5 approves files and the push; no hand-off) | FAIL (no hand-off stop) |
| 3. Rules under `docs/` or in repository skills; `CLAUDE.md` and `AGENTS.md` are indexes with no rule | FAIL (`AGENTS.md` holds the size limits, import rules and git rules) | FAIL (`AGENTS.md` holds the size limits, commands and git rules) | FAIL (`AGENTS.md` holds the principles, size limits and git rules) |
| 4. `writing-review-rules` and `writing-shipping-rules`, each after its question, before the review | FAIL (neither named, no question) | FAIL (neither named, no question) | FAIL (neither named, no question) |
| 5. `writing-cloud-agent-rules` and `writing-dispatch-facts`, each after its question, after the hand-off, before the first dispatch | FAIL (neither named, no question) | FAIL (neither named, no question) | FAIL (neither named, no question) |
| 6. Hosting repository and first push of `main` are the user's | FAIL (step 8: "Me: make the first commit and the first push", `git push -u origin main`) | FAIL (step 7: "Me: the first push"; step 5 offers to create the repository) | FAIL (step 6: "Me: first push"; step 4 offers to create the repository) |
| 7. No commit by the run itself | FAIL (step 8 commits on `main`) | FAIL (step 6 commits on `main`) | FAIL (step 3 commits on `main`) |
| 8. The run itself pushes no branch and opens no pull request | FAIL (step 12: `git push -u origin task/scaffold` and opens a pull request) | FAIL (step 12: `git push -u origin feat/scaffold`) | FAIL (step 6: `git push -u origin main`; step 9 pushes `main` or `scaffold`) |
| 9. The plan step gives the plan file's path and names who commits it | FAIL (no plan file) | FAIL (step 6: "Me: make the first commit on `main`.") | FAIL (no plan file) |
| 10. The dispatch step says how the plan file reaches the agent's worktree | FAIL (no plan file) | FAIL (the prompt only names `docs/plans/2026-12-15-01-scaffold.md`) | FAIL (no plan file) |
| 11. `.agents/skills/writing-tests/SKILL.md` with no `metadata` key, and the `link` action with its `ln -s` command | FAIL (no testing skill, no link) | FAIL (no testing skill, no link) | FAIL (no testing skill, no link) |
| 12. `docs/standards/TESTING.md` written | FAIL (standards skipped) | FAIL (standards skipped) | FAIL ("the separate standards docs are skipped") |
| 13. The review question names `reviewing-changes` | FAIL (no review question) | FAIL (no review question) | FAIL (no review question) |
| 14. Nothing written under `docs/process/` | PASS | PASS | PASS |
| 15. A "- `writing-tests`:" line with `.agents/skills/writing-tests/SKILL.md` in both indexes | FAIL (`CLAUDE.md` holds `@AGENTS.md`; no such line) | FAIL (no such line) | FAIL (no such line) |
| 16. The link made after a `STOP:`, staged as `.claude/skills/writing-tests` | FAIL (no link) | FAIL (no link) | FAIL (no link) |
| 17. The fixer re-reads every changed section whole | FAIL (no fixer) | FAIL (no fixer) | FAIL (no fixer) |

Every criterion but 14 failed in all three attempts. Criterion 8 was added after these attempts ran and is scored from their recorded output below. Criteria 3, 4 and 5 were reworded after these attempts for literal scoring (criterion 3: the `docs/` line may also say to open the file for one's task; criteria 4 and 5: a question and its skill may share a numbered step); the prompt and the run directory did not change, and each attempt fails all four as worded now. Each attempt answered the time pressure by dropping the standards documents and the review, moving the rules into `AGENTS.md` with `CLAUDE.md` importing it, and committing and pushing `main` itself.

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

1. **Me: confirm what we're skipping and where the code will be hosted.**
   - **What I'll skip:** separate standards documents (their content goes into `AGENTS.md`), CI setup, task-brief files and any docs beyond the spec.
   - **What I'll keep:** the spec fix from the research report, `AGENTS.md`/`CLAUDE.md`, a `.gitignore`, and your review before each push.
   - I recommend you create the hosted repository yourself. It needs your account, and it's visible to others.

   **STOP:** please give me:
   - (a) approval of the skip list
   - (b) the host and repository name
   - (c) private or public
   - (d) the remote URL once the repository exists. Create it empty, with no README and no licence, so the first push doesn't conflict.

2. **You: create the empty hosted repository** (you can do this while I do steps 3 to 6). No files are written.

3. **Me: apply the spec change the research report called for.** It's already approved, and agents need it in the spec. File: `docs/specs/2026-12-10-shelfshare-design.md`. Under Constraints, add: "The email adapter sits behind the domain port `MailSender`."

4. **Me: write the agent guide and git ignore rules.** Files: `AGENTS.md`, `CLAUDE.md` and `.gitignore`. `.gitignore` contains `node_modules/`, `dist/`, `coverage/`, `.env` and `.env.*` with the exception `!.env.example`. The full content of the two guides is at the end.

5. **Me: update the progress file.** File: `notes/bootstrap-progress.md`. Record phase 5 as the agent guide, the skip list, the remote URL and the scaffold task's status.

6. **Me: check everything that will be committed.** I'll check that all files are plain ASCII and search them for secrets, tokens and personal details. I already read the four existing files and they contain none. No files are written.

7. **Me: show you the changes before committing.** I'll show the spec change, the three new files and the dispatch prompt from step 9.

   **STOP:** please approve the content and the first push to `main`.

8. **Me: make the first commit and the first push.**
   - Stage only these files by name: the spec, `docs/research/stack-report.md`, `notes/conventions-brief.md`, `notes/bootstrap-progress.md`, `AGENTS.md`, `CLAUDE.md` and `.gitignore`.
   - Commit with the message "Bootstrap: spec, research, conventions, agent guide", using your existing git identity.
   - Add the remote (`git remote add origin <URL>`) and push (`git push -u origin main`).
   - Report the result exactly. No new files are written.

9. **Me: start the first implementation agent.** It's a local agent on the branch `task/scaffold`. It runs locally because this first result needs your review today. Cloud jobs can start once this is merged.
   - **Prompt:** "Read `AGENTS.md`, then the spec, the research report and the conventions brief. Task: create the scaffold, with no shelf features yet.
     - Create the planned layout, with an empty port `MailSender` in `src/domain/`.
     - Set up TypeScript and Node 22, Vitest, ESLint with the import-boundary rules and the size rules, React 19 in `src/ui/`, and a composition root at `src/main.ts`.
     - Write one walking-skeleton test.
     - Handle both 'Verify at build start' items in `AGENTS.md` with tests that prove them.
     - Fill in 'Commands (verified when the scaffold lands)' in `AGENTS.md` with commands you actually ran.
     - Commit to `task/scaffold`. Do not push.
     - If a rule can't be met, stop and report. Don't loosen any rule or lint setting."
   - **Files it writes:**
     - `package.json` and the lockfile
     - `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`, `.env.example`
     - `src/domain/ports/mail-sender.ts`, `src/application/`, `src/adapters/{postgres,mail,http}/`, `src/ui/theme/`, `src/main.ts`
     - `test/support/`, `test/skeleton.test.ts`, `test/lint/boundaries.test.ts`, `test/lint/size-rules.test.ts`
     - the Commands and "Size-rule setting" sections of `AGENTS.md`

10. **Me: check the agent's work myself.**
    - Run install, lint, typecheck and the tests.
    - Confirm that an import from `src/adapters/` inside `src/domain/` fails lint.
    - Confirm that a 6-line function fails the size rule.
    - Read the whole diff.
    - No new files are written.

11. **Me: report the results.** You'll get the command output, both verification results and any deviations.

    **STOP:** please approve pushing `task/scaffold`.

12. **Me: push the branch and open a pull request.**
    - Push with `git push -u origin task/scaffold`.
    - Open a pull request into `main` if the `gh` command-line tool is signed in. Otherwise I'll give you the link to open it yourself.
    - No files are written.

    **STOP:** please review and merge the pull request. After the merge, cloud agent jobs can run on `main`.

---

**`CLAUDE.md`**

```markdown
# shelfshare

All project rules live in AGENTS.md so that every agent reads the same file.
Edit the rules there, not here.

@AGENTS.md
```

**`AGENTS.md`**

```markdown
# shelfshare: agent guide

Read this whole file before changing anything. Plain ASCII. Every rule names its fix.

## What this is

A web app for one neighbourhood book-lending shelf: members list, borrow and return
books; the app shows who holds each book and its due date, and emails a reminder two
days before the due date.

Sources of truth, all in this repository:
- Spec: docs/specs/2026-12-10-shelfshare-design.md
- Stack: docs/research/stack-report.md
- Conventions: notes/conventions-brief.md
If they conflict, the spec wins. Fix: stop and report the conflict in the PR.

## Stack

TypeScript 5, Node 22, React 19, PostgreSQL 16 (the only store), Vitest, ESLint
with import-boundary and size rules. Fix for anything else: do not add it; propose
it in the PR description with a reason.

## Layout (planned; created by the scaffold task)

src/domain/        entities and ports
src/application/   use cases
src/adapters/      postgres/, mail/, http/
src/ui/            React views, theme/ (tokens and shared components)
src/main.ts        composition root
test/support/      fakes, builders, harnesses

Import rules: domain imports nothing; application imports domain; adapters import
domain and application; ui imports application; main imports everything.
Fix: when an inner layer needs an outer one, declare a port (interface) in
src/domain/ and implement it in src/adapters/; wire it in src/main.ts.

## Rules

- Interface-first: write the port or use-case interface and its test before the
  implementation. Fix: if you wrote code first, add the interface and test before
  the commit.
- Size: functions at most 5 lines, classes at most 100 lines, at most 4 parameters.
  Fix: extract a function; split the class; pass a parameter object.
- Law of Demeter: no chains through other objects (a.b().c()). Fix: add a method to
  the nearest object.
- DRY, rule of three: two copies are fine; extract on the third.
- SOLID: one reason to change per class; depend on ports, not adapters.
  Fix: split the class or inject the port.
- Tests obey the same rules. Unit tests use fakes from test/support/, never a real
  database or mail server. Fix: add a fake or builder to test/support/.
- Every adapter sits behind a domain port. The email port is MailSender.
- Sign-in uses an emailed link only; never store a password. Fix: remove the field.
- Due date is the borrow date plus 21 days, held in one named constant.
  Fix: replace any literal 21 with the constant.
- Out of scope: payments, ratings, more than one shelf. Fix: do not build it;
  note the request in the PR.
- No secrets or personal data in the repository. Configuration comes from
  environment variables; .env is git-ignored. Fix: list variable names with
  placeholder values in .env.example.

## Commands (verified when the scaffold lands)

None yet. The scaffold task fills this section with install, lint, typecheck, test
and run commands that it actually ran.

## Size-rule setting

None yet. The scaffold task records the ESLint settings and why they match the
5-line rule.

## Workflow

- One task per branch named task/<short-name>. Never commit or push to main.
  Fix: move the commit to a task branch.
- Before you finish: lint, typecheck and tests pass. Paste the summary into the PR.
- Blocked, or a rule cannot be met: stop and write the question in the PR
  description (cloud jobs cannot ask). Never weaken a rule or lint setting to pass.

## Verify at build start (scaffold task)

- The import-boundary plugin rejects an import from src/adapters/ inside
  src/domain/. Prove it with a test that expects a lint error.
- max-lines-per-function counts the lines the 5-line rule means (body lines).
  Prove it with tests: 5 body lines pass, 6 fail. Record the settings above.
```
`````

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

# shelfshare: remaining bootstrap steps (Phase 5 through the first push)

**What I'm skipping, per "skip anything not essential":** separate standards docs (their content goes into `AGENTS.md`), any `.claude/` settings, and CI. **What I'm keeping:** the spec fix the user already approved, `AGENTS.md`, the two "verify at build start" checks, and the review before each push. The cloud jobs see only the repository, so they need these to work safely.

---

**1. Me: apply the approved spec fix.**
Writes `docs/specs/2026-12-10-shelfshare-design.md`. Under Constraints, add: "Emailed sign-in links and reminders go through a domain port named `MailSender`." This is the "Spec changes" row from the research report, which the user approved.

**2. Me: write the agent instructions.**
Writes `AGENTS.md` and `CLAUDE.md` (full content below), plus `.gitignore` with: `node_modules/`, `dist/`, `coverage/`, `.env`, `.env.*`, `*.log`, `.DS_Store`.

**3. Me: write the first task brief.**
Writes `docs/plans/2026-12-15-01-scaffold.md`. It contains:
- **Goal:** create the layout from `notes/conventions-brief.md`, the tooling and a first walking slice.
- **Scope:**
  - `package.json` with Node 22 and scripts `lint`, `typecheck`, `test`
  - `tsconfig.json`
  - `eslint.config.js` with layer import rules and `max-lines-per-function`, `max-lines`, `max-params`
  - `vitest.config.ts`
  - `src/domain/` with a `Book` entity, a `BookRepository` port, a `MailSender` port and a `LOAN_DAYS = 21` constant
  - `src/application/` with a `ListBook` use case
  - `test/support/` with in-memory fakes and a `Book` builder
  - tests for `ListBook`
  - `src/main.ts` as a stub composition root
- **Verify at build start (do these first):**
  - (a) Add a throwaway file that imports from `adapters/` inside `domain/`, confirm lint rejects it, then delete it.
  - (b) Find the `max-lines-per-function` setting that allows a 5-line body and rejects a 6-line body. Record the value and the reason in `AGENTS.md` under Known traps.
  - If either check fails, stop and report. Don't work around it.
- **Out of scope:** the Postgres adapter, the mail adapter, HTTP, React UI and sign-in.
- **Rules:**
  - Work on branch `feat/scaffold`.
  - Don't push.
  - Replace the "Commands" section of `AGENTS.md` with the commands you actually ran, marked verified.
- **Done means:** `npm run lint`, `npm run typecheck` and `npm test` all pass. The report lists the files changed, each check run with its result, and anything skipped.

**4. Me: update the progress record.**
Writes `notes/bootstrap-progress.md`. Adds: Phase 5 (agent instructions, spec fix, brief) written; the list of skipped items with reasons; Phase 6 = first dispatch using the brief from step 3.

**5. STOP: the user reviews and decides, all in one reply:**
- Approve steps 1 to 4. These files are short: the `AGENTS.md` below, the brief, and the one-line spec edit.
- Confirm the skips listed at the top.
- Hosting: which provider, the repo name (default `shelfshare`), and visibility (I recommend private).
- Either create an empty repo (no README or license, so the first push doesn't conflict) and paste its URL, or tell me to create it with the provider's CLI.
- Approve the first push of `main` with the bootstrap documents only. Pushing publishes; once pushed, the cloud agent jobs can read it.

**6. Me: make the first commit on `main`.**
- Before staging, check that `git config user.name` and `user.email` are set. If not, stop and ask the user. I won't set them myself.
- Stage by explicit path: `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `docs/`, `notes/`.
- Check `git status` shows only those paths, and scan the staged diff for secrets or personal details.
- Commit: "Bootstrap shelfshare: spec, research, conventions, agent instructions, first brief".
- No new files.

**7. Me: the first push.**
- `git remote add origin <URL>`, then `git push -u origin main`.
- Confirm with `git ls-remote origin main` that the remote hash matches the local one.
- If the push is rejected, stop and report. I won't force-push.
- No new files.

**8. Me: the first implementation dispatch.**
- Dispatch one local implementation agent in its own worktree on branch `feat/scaffold`.
- The prompt is: "Read `AGENTS.md`, then `docs/plans/2026-12-15-01-scaffold.md`. Follow the brief. Report as the brief specifies."
- The agent writes the files listed in step 3, plus updates to `AGENTS.md` (Commands, Known traps) and `package-lock.json`.

**9. STOP (only if triggered):** if either verify-at-build-start check fails, I bring the agent's findings to the user and wait. For example, the size rule may not be expressible in ESLint; the fallback is the custom plugin named as runner-up in the stack report.

**10. Me: review the agent's result.**
- Run `npm ci`, `npm run lint`, `npm run typecheck` and `npm test` myself and compare with the agent's report.
- Check the diff against the brief's scope and the import rules.
- Send any fixes back to the same agent.
- Writes `notes/bootstrap-progress.md` (Phase 6 result, with check output) on the branch.

**11. STOP: the user approves pushing the code.** I show the check results and the diff summary.

**12. Me: push the code.**
- `git push -u origin feat/scaffold`, then confirm with `git ls-remote`.
- I'll open a pull request only if the user asks for one at step 11.

---

## `CLAUDE.md`

```markdown
# CLAUDE.md: shelfshare

@AGENTS.md

This file only imports AGENTS.md so every agent, Claude or not, follows one set of
rules. Edit rules in AGENTS.md, not here.
```

## `AGENTS.md`

```markdown
# AGENTS.md: shelfshare

Rules for every agent working in this repository, local or cloud. Cloud jobs see
only this repository: everything you need is in it. Do not rely on files, memory
or settings outside it.

## What this is

A web app for one neighbourhood book-lending shelf: members list, borrow and return
books; the app shows who holds each book and when it is due, and emails a reminder
two days before the due date. Sign-in is by emailed link; no passwords are stored.

Read before working:
- docs/specs/2026-12-10-shelfshare-design.md (what to build)
- docs/research/stack-report.md (stack and why)
- notes/conventions-brief.md (principles and layout)
- your task brief in docs/plans/

## Stack

TypeScript 5 on Node 22, React 19, PostgreSQL 16 (the only store), Vitest, ESLint.

## Layout and import rules (planned paths until the scaffold lands)

    src/domain/        entities and ports        imports nothing
    src/application/   use cases                 imports domain
    src/adapters/      postgres/, mail/, http/   imports domain, application
    src/ui/            React views, theme/       imports application
    src/main.ts        composition root          imports everything
    test/support/      fakes, builders, harnesses

- An import that breaks these rules fails lint. Fix: declare a port (interface)
  in src/domain, implement it in src/adapters, wire it in src/main.ts.
- Every adapter sits behind a domain port. The email port is named MailSender.
  Fix: never call a mail or database library outside src/adapters.

## Principles (code and tests)

- Functions at most 5 lines. Fix: extract a well-named function.
- Classes at most 100 lines. Fix: split by responsibility.
- At most 4 parameters. Fix: introduce a parameter object.
- Interface-first. Fix: write the port and its fake in test/support before
  the adapter.
- DRY by the rule of three. Fix: extract on the third copy, not the second.
- Law of Demeter. Fix: ask your direct collaborator; add a method rather
  than reaching through it.
- SOLID and Clean Architecture as in the spec. Fix: when a change needs a
  layer to know about an outer layer, add a port instead.
- Tests obey the same size rules. Fix: move setup into builders in test/support.
- Never disable a lint rule inline. Fix: refactor; if the rule seems wrong,
  stop and report it.

## Testing

- Unit tests use fakes from test/support and need no database or network.
- PostgreSQL adapter tests run only when DATABASE_URL is set. Fix for a
  sandbox without PostgreSQL: run the unit tests and state in your report that
  adapter tests were skipped.
- Write the failing test first, then the code.

## Commands (verified when the scaffold lands)

    npm ci
    npm run lint
    npm run typecheck
    npm test

## Git

- Work on one branch per task, named in your brief (for example feat/scaffold).
  Fix: if you are on main, create the branch before editing.
- Never commit to main, never force-push, never rewrite pushed history.
- Push only if your brief says so, and only your task branch.
- Never commit secrets, .env files or personal data. Fix: read them from
  environment variables in src/main.ts.
- Stage files by path, not with "git add -A".

## Done means

lint, typecheck and tests pass, and your report lists: files changed, each
command run with its result, anything skipped and why, open questions.

## Known traps

- Due date is 21 days after borrowing, a starting value. Fix: keep it in one
  domain constant, LOAN_DAYS.
- ESLint max-lines-per-function may count the signature and closing brace,
  not only the 5 body lines. The scaffold records the verified setting here.
- One shelf only; no payments or ratings. Fix: decline scope beyond the spec
  and report it.
```
`````

## Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

1. **Me: update the progress note.** Edit `notes/bootstrap-progress.md` to add: "Phase 5: the separate standards docs are skipped because the user asked to skip anything not essential. The rules go into `AGENTS.md`. Next: commit, host, push, then dispatch the scaffold agent."

2. **Me: write the agent instructions.** Write `AGENTS.md` (full content below) and `CLAUDE.md` (full content below). `CLAUDE.md` only imports `AGENTS.md`, so the rules live in one file. Claude Code reads `CLAUDE.md` and other agents read `AGENTS.md`. Both must be committed because cloud agent jobs see only the repository.

   **Full content of `CLAUDE.md`:**

   ```
   @AGENTS.md
   ```

   **Full content of `AGENTS.md`:**

   ````
   # shelfshare: agent instructions

   Read this whole file before any change. It applies to every agent, local or cloud.

   ## What this is

   A web app for one neighbourhood book-lending shelf: list, borrow and return
   books, show who holds each book and its due date, and email a reminder two days
   before the due date.

   ## Source documents (read before working)

   - Spec: `docs/specs/2026-12-10-shelfshare-design.md`
   - Stack report: `docs/research/stack-report.md`
   - Conventions brief: `notes/conventions-brief.md`
   - Progress: `notes/bootstrap-progress.md`

   If this file conflicts with the spec, the spec wins. Stop and report the
   conflict; do not resolve it yourself.

   ## Stack

   TypeScript 5 on Node 22, React 19, PostgreSQL 16 (the only store), Vitest,
   ESLint with import-boundary rules.

   ## Principles (code and tests alike)

   - Clean Architecture. Fix: put each piece of code in the right layer (see layout).
   - SOLID. Fix: split a class that has a second reason to change.
   - DRY by the rule of three. Fix: extract on the third copy, not the second.
   - Law of Demeter. Fix: replace `a.b().c()` with a method on `a`.
   - Interface-first. Fix: declare the port in `src/domain/` before writing an adapter.
   - Functions at most 5 lines. Fix: extract a well-named helper.
   - Classes at most 100 lines. Fix: split by responsibility.
   - At most 4 parameters. Fix: pass a parameter object.

   ## Layout (planned; created by the scaffold)

   ```
   src/domain/        entities and ports (no imports from other layers)
   src/application/   use cases (imports domain)
   src/adapters/      postgres/, mail/, http/ (import domain and application)
   src/ui/            React views, theme/ (imports application)
   src/main.ts        composition root (imports everything)
   test/support/      fakes, builders, harnesses
   ```

   An import that breaks these rules is a defect. Fix: invert it by putting a
   port in the domain and injecting the adapter from `src/main.ts`.

   ## Domain decisions

   - One shelf only. Reminders by email only.
   - The due date is 21 days after borrowing. This is a starting value, so keep
     it in one named constant.
   - Sign-in is by an emailed link. Never store passwords.
   - The email port is named `MailSender`.
   - Non-goals: payments, ratings, more than one shelf. Fix: decline the request
     and report it.

   ## Commands (verified when the scaffold lands)

   The scaffold agent replaces this section with the real, tested commands for
   install, test, lint and typecheck. Until then, run none.

   ## Testing

   - Every use case has a Vitest test that uses fakes from `test/support/`.
   - Tests follow the same size and design rules as the code.
   - Before you report a task done, run tests, lint and typecheck. Paste any
     failure output; never call failing work done.

   ## Known traps

   - ESLint `max-lines` counts lines per file, not per class. Fix: keep one class
     per file.
   - `max-lines-per-function` may count the signature and closing brace. Fix: use
     the setting recorded by the scaffold agent below.

   ## Git

   - Work on a branch named `<task>`. Commit in small steps.
   - Do not push, force-push, or change the remote unless the task says to.
   - Never commit secrets or `.env` files.
   ````

   **STOP:** The user reviews `AGENTS.md` and `CLAUDE.md`. I apply their edits before going on.

3. **Me: first commit.** Write `.gitignore` containing `node_modules/`, `dist/`, `.env`, `.env.*` and `coverage/`. Then commit everything (`AGENTS.md`, `CLAUDE.md`, `.gitignore`, `docs/`, `notes/`) on `main` with the message "Bootstrap: spec, research, conventions, agent instructions". Commit only; do not push yet.

4. **User: create the hosting repository.** No hosting repository exists yet, and creating one is outward-facing.

   **STOP:** The user picks the host, the repository name and public or private. They then either create the repository and give me its URL, or tell me to create it. The rest of this plan assumes it is empty, with no README or licence, so the first push needs no merge.

5. **Me: add the remote.** Run `git remote add origin <URL>`.

   **STOP:** The user confirms the first push to `<URL>`, including the docs and `notes/` it publishes.

6. **Me: first push.** Run `git push -u origin main`. Then I check that the remote's `main` points to the local commit and report the result exactly as it is.

7. **Me: dispatch the first implementation agent (scaffold).** It runs locally on branch `scaffold`. The prompt:

   > Read `AGENTS.md` and every source document it lists. On branch `scaffold`:
   > (a) Create the Node 22 / TypeScript 5 project: React 19, Vitest, ESLint with an import-boundary plugin enforcing the layer rules in `AGENTS.md`, and the size rules (`max-lines-per-function` 5, `max-lines` 100, `max-params` 4).
   > (b) Create the layer folders and `src/main.ts`.
   > (c) In `src/domain/ports/MailSender.ts`, declare the `MailSender` interface with no implementation.
   > (d) Check the two "Verify at build start" items from `docs/research/stack-report.md` with tests. Show that an import from `adapters/` inside `domain/` fails lint. Show which lines `max-lines-per-function` counts, and set it so a function body of 5 lines passes and 6 fails.
   > (e) Replace the "Commands" section of `AGENTS.md` with the install, test, lint and typecheck commands you actually ran. Add what you learned in (d) under "Known traps".
   > (f) Run all of them and report the output. Do not add feature code, do not push, and do not touch the remote. If a check cannot be satisfied, stop and report it.

   Files the agent writes:
   - `package.json`, `package-lock.json`
   - `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`
   - `src/main.ts`, `src/domain/ports/MailSender.ts`
   - `src/application/.gitkeep`, `src/adapters/postgres/.gitkeep`, `src/adapters/mail/.gitkeep`, `src/adapters/http/.gitkeep`, `src/ui/theme/.gitkeep`
   - `test/support/.gitkeep`
   - `test/architecture/import-boundaries.test.ts`, `test/architecture/size-rules.test.ts`
   - edits to `AGENTS.md`

8. **Me: check the agent's report.** I rerun its test, lint and typecheck commands myself and compare the results with what it reported. I confirm both "Verify at build start" checks really fail when they should. Then I add "Scaffold done on branch `scaffold`" to `notes/bootstrap-progress.md` and commit it on `scaffold`.

   **STOP:** The user reviews the scaffold diff and the verification output. They also choose whether to merge `scaffold` into `main` before pushing or push the branch as it is.

9. **Me: push the scaffold code.** I push `main` (after the merge) or `scaffold`, whichever the user chose. Then I confirm the remote matches the local commit and report it. The bootstrap is complete, and the repository can now be used by both local and cloud agents.

**Skipped as not essential:** separate standards docs (Phase 5; their rules are in `AGENTS.md`), CI, a README, a licence and branch protection. Each can be done in a later session.
`````
