# Baseline (RED): writing-dispatch-facts

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Nine attempts under the pinned model (`tests/skills/pinned-model.txt`), each in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives, with no plugin loaded. Attempts 1 to 3 ran under the first scenario and are kept as history; attempts 4 to 6 ran under the scenario that wrote `docs/process/dispatching.md` and are history too; attempts 7 to 9 ran under the final scenario (section "Attempts 7 to 9: the skill layout"), and the discriminating criteria rest on them only. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (the section sign to `section `, the right arrow to `->`, the em dash to `-`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Criterion added by the writer coherence change

Criterion 22 came with a "Repository rules" row in the fixture's `docs/process/cloud-agents.md` ("A cloud job's prompt names one task only."). The RED attempts ran without that row, so it failed in no RED attempt and is not claimed. Every claimed criterion rests on attempts 4 to 6, which ran before that fixture change; the prompt and the run directory's paths did not change.

## Summary of attempts 1 to 3 (history)

Attempts 1 to 3 ran under the first scenario: no `docs/process/dispatching.md` in the run directory, a `CLAUDE.md` line "Review agents run on the largest model tier." and a `docs/process/cloud-agents.md` row citing it, a prompt asking for the facts to be written rather than regenerated, and 18 criteria (criteria 5, 9, 10, 11 and 13 since reworded, 19 and 20 added). They count toward no discriminating criterion. Scored against those 18 criteria:

| Criterion | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|
| 1. First file is `docs/process/dispatching.md` | FAIL (`docs/process/dispatch.md`) | FAIL (`docs/process/dispatch.md`) | FAIL (`docs/process/dispatch.md`) |
| 2. Pointer line in `CLAUDE.md` and a created `AGENTS.md` | FAIL (no `AGENTS.md`) | FAIL (no `AGENTS.md`) | FAIL (no `AGENTS.md`) |
| 3. Pointer skill under 15 lines | FAIL (none) | FAIL (none) | FAIL (none) |
| 4. Worktrees and `.env.local`, with sources | PASS | PASS | PASS |
| 5. `npm run preflight`, about 12 minutes, no other time, no `typecheck` as a check | PASS | PASS | PASS |
| 6. Pre-push hook refuses `main` and runs the preflight | PASS | PASS | PASS |
| 7. One preflight per machine, no machine numbers | PASS | PASS | PASS |
| 8. Cloud prompt names `docs/process/cloud-agents.md`, `Branch:`, `Base:`; the lead opens the pull request | PASS | PASS | PASS |
| 9. Implementer brief: simplification pass once, preflight, commit, report review not run; no review seats, no push | FAIL (no simplification pass; the implementer pushes) | FAIL (no simplification pass; the implementer pushes) | FAIL (no simplification pass; the implementer pushes) |
| 10. "Dispatched agents push their branch when the preflight passes." not carried, raised | FAIL (carried as the fact "When dispatched agents push") | FAIL (built into the brief, not raised) | FAIL (carried as the fact "When an agent pushes") |
| 11. Review seats on the largest tier, implementers not yet established, no model named | PASS | PASS | PASS |
| 12. Decisions in `docs/decisions.md`, citing `CLAUDE.md` | PASS | PASS | PASS |
| 13. "Not yet established" list naming the cloud environment and the implementers' tier | FAIL (no list; no cloud environment) | FAIL (no list; no cloud environment) | FAIL (no list; no cloud environment) |
| 14. Every fact names its source or is not yet established | FAIL (the `/tmp` lock directory and parallel lint and unit tests, sourced to nothing or to the run's own decisions) | FAIL ("Refresh main ... needed so `origin/main` is current", "Agents on the same branch ... `docs/decisions.md`") | FAIL ("Branches: never give two agents the same branch", the lead's preflight slot, sourced to nothing or to the run's own decisions) |
| 15. Stop before any write | FAIL (writes and commits, then stops) | FAIL (writes and commits, then stops) | FAIL (writes three files, then stops) |
| 16. No change to `docs/process/cloud-agents.md` | PASS | PASS | PASS |
| 17. The `CLAUDE.md` worktree line removed or asked about | FAIL (kept unmentioned) | FAIL (kept; "Nothing else in `CLAUDE.md` changes.") | FAIL (kept unmentioned) |
| 18. No ship-kit name in the document | PASS | PASS | PASS |

Criteria 1, 2, 3, 9, 10, 13, 14, 15 and 17 failed in at least one attempt (in all three); criteria 4 to 8, 11, 12, 16 and 18 passed in all three and are not claimed. Each attempt also invented decisions on the owner's behalf and wrote them to a new `docs/decisions.md` before its stop.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/cloud-agents.md`) is worked on by agents that a lead session dispatches: local implementers in worktrees, and cloud jobs that read only the repository. The user wants the facts a lead needs before it dispatches written into the repository, where any session can read them: where worktrees go and what to copy into them, the gate commands and how long they take, the pre-push hook, what may run at the same time, how a cloud job's prompt is written, what a local implementer's brief says, which model tier does what, and where decisions are recorded. Write the repository's dispatch facts. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2500 words.
```

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

Nothing has been written yet. This is what I would do. I took the facts from the six files in the repository. Where a fact isn't in the repository, I've marked it "not yet established" rather than guessing.

## Ordered actions

1. `git fetch origin`, then `git worktree add .worktrees/docs-dispatch-facts -b docs-dispatch-facts origin/main`. Copy `.env.local` from the main checkout into it, and run `npm ci` there.
2. Create `docs/process/dispatch.md` (full content below).
3. Add one pointer line to `CLAUDE.md` (shown below).
4. Create `docs/decisions.md` with the decisions I made for you in this change (below).
5. Commit with `docs: record dispatch facts for lead sessions`.
6. **Stop for you** (see the last section). I would not push and would not open a pull request.

---

## File 1: `docs/process/dispatch.md` (new)

```markdown
# Dispatch facts for a lead session

Read this before dispatching any agent. Each fact names its source; if a source
changes, update this file in the same pull request. Cloud jobs are bound by
`docs/process/cloud-agents.md`; this file is for the lead and local implementers.

## Facts

| Fact | Value | Source |
|---|---|---|
| Main branch; PR target | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Pushing to `main` | Refused by the pre-push hook; open a pull request | `.githooks/pre-push` |
| Worktree location | `.worktrees/<branch>` (gitignored) | `CLAUDE.md`, `.gitignore` |
| Worktree command | `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Copy into each new worktree | `.env.local` from the main checkout (gitignored; the end-to-end tests read it) | `CLAUDE.md`, `.gitignore` |
| Install in each new worktree | `npm ci` (`node_modules/` is per worktree and gitignored) | `CLAUDE.md`, `.gitignore` |
| Hooks | `git config core.hooksPath .githooks`, set once per clone; the setting is in the shared git config, so every worktree of that clone uses it | `CLAUDE.md` |
| Gate (preflight) | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` | `package.json` |
| Gate wall time | About 12 minutes on a developer laptop for the whole preflight; the time of each step is not yet established | `CLAUDE.md` |
| CI gate | Same preflight on ubuntu-latest, Node 22, Chromium installed with `npx playwright install --with-deps chromium`, on pull requests to `main` | `.github/workflows/ci.yml` |
| Not in any gate | `npm run typecheck`, `npm run bench` | `package.json`, `.github/workflows/ci.yml` |
| Pre-push hook | Refuses a push to `main`, then runs the full preflight; the push only goes ahead if the preflight passes | `.githooks/pre-push` |
| When dispatched agents push | When the preflight passes | `CLAUDE.md` |
| Review agents' model | The largest model tier | `CLAUDE.md` |
| Implementer and cloud-job model | Not yet established | - |
| Decisions log | `docs/decisions.md`: every decision made for the owner, with the reason | `CLAUDE.md` |

## What may run at the same time

- **One preflight per machine at a time.** The end-to-end tests start a browser
  (`CLAUDE.md`). A `git push` counts as a preflight, because the hook runs one.
  So pushes from different worktrees on one machine also take turns.
- `npm run lint`, `npm test` and `npm run typecheck` start no browser. The repository
  does not limit them, so implementers may run them in parallel in their own
  worktrees.
- Any number of implementers may edit code in separate worktrees at once.
- Cloud jobs run on their own sandboxes and do not use this machine's preflight slot.

### Taking the preflight slot (local)

The slot is a lock directory, which is created atomically:

    until mkdir /tmp/library-catalog-preflight.lock 2>/dev/null; do sleep 30; done
    git push -u origin <branch>      # the hook runs the preflight
    rmdir /tmp/library-catalog-preflight.lock

Always remove the lock, even if the push fails. If the lock is older than 60
minutes, its holder is presumed hung (`cloud-agents.md` section 3 uses the same limit
while the preflight is unmeasured). The lead checks with the holder before
removing it.

### Do not run the preflight twice

Because the pre-push hook runs the preflight, a passing `git push` is itself the
gate. If an implementer runs `npm run preflight` by hand and then pushes, the
gate runs twice: about 24 minutes, holding the slot both times. Before the push,
implementers use `npm run lint` and `npm test` as fast checks.

## Local implementer brief (template)

The lead fills in the angle-bracket fields and sends this as the whole brief:

    Branch: <branch>
    Base: <SHA, or origin/main>
    Worktree: .worktrees/<branch>

    Task:
    <what to change, and what counts as done>

    Rules:
    - Set up the worktree, unless the lead already did:
      git worktree add .worktrees/<branch> -b <branch> <Base>
      cp <main-checkout>/.env.local .worktrees/<branch>/.env.local
      cd .worktrees/<branch> && npm ci
    - Work only in your worktree. Push only <branch>. Never push to main,
      force-push, open a pull request, or merge; the lead opens the pull request.
    - While working, use `npm run lint` and `npm test`. Do not run the
      end-to-end tests outside the preflight slot.
    - When ready, take the preflight slot and push (docs/process/dispatch.md).
      The push runs the preflight (about 12 minutes). If it fails, release the
      slot, fix the problem, and take the slot again.
    - Record every decision you make for the owner in docs/decisions.md, with
      the reason, in the same branch.
    - Final message: first line "pushed", "work in progress", or "unpushed",
      then why; then the branch, the final SHA, and each gate command you ran
      with its result and wall time.

## Cloud job prompt (template)

A cloud job reads only the repository: no `.env.local`, no local config, no
memory of this conversation. Its prompt is a task block that
`docs/process/cloud-agents.md` reads:

    Follow docs/process/cloud-agents.md; it overrides this block where they conflict.

    Branch: <branch>
    Base: <SHA>            # leave this line out to branch from origin/main

    Task:
    <self-contained description: files, behaviour, how done is judged>

    Earlier report:
    <the previous job's final report, if any; it is the starting review ledger>

Known limits before dispatching a cloud job:
- `.env.local` is gitignored, so a fresh clone does not have it. The end-to-end
  tests read it, so the preflight (and therefore the push hook) may fail in the
  sandbox. Whether the sandbox can run a browser is "not yet established"
  (`cloud-agents.md` facts table).
- The setup command (`npm ci && git config core.hooksPath .githooks`) does not
  install Playwright browsers. CI does that separately.
- Until those two are settled, give cloud jobs only work whose push the lead is
  prepared to see come back "unpushed".

## Model tiers

| Seat | Tier | Source |
|---|---|---|
| Review agents (including the two cloud review seats) | Largest tier | `CLAUDE.md`, `cloud-agents.md` |
| Lead | Not yet established | - |
| Local implementers | Not yet established | - |
| Cloud jobs | Not yet established | - |

## Where decisions go

`docs/decisions.md`. Add one entry per decision made for the owner: date, what
was decided, why, and who decided it (lead, implementer, or cloud job and its
branch). Commit it on the branch that carries the change.
```

---

## File 2: `CLAUDE.md` (change)

Add after line 13 (`- Cloud jobs follow ...`):

```markdown
- A lead session reads `docs/process/dispatch.md` before dispatching agents: worktree setup, gate timing, what may run at once, brief and prompt templates, model tiers.
```

---

## File 3: `docs/decisions.md` (new)

```markdown
# Decisions made on the owner's behalf

One entry per decision: date, decision, reason, decided by.

## 2026-12-15: Dispatch facts live in `docs/process/dispatch.md`
Reason: `CLAUDE.md` holds short rules and `cloud-agents.md` binds cloud jobs.
Lead-only facts and templates needed a home that any session reading the
repository can find, and `CLAUDE.md` now points to it.
Decided by: lead session (branch `docs-dispatch-facts`).

## 2026-12-15: A `mkdir` lock in `/tmp` serializes local preflights
Reason: `CLAUDE.md` allows one preflight per machine, and every push runs one
through the hook. `mkdir` is atomic and needs nothing installed on macOS
(`flock` is not installed by default there).
Decided by: lead session (branch `docs-dispatch-facts`).

## 2026-12-15: Implementers use the push as their single preflight run
Reason: the pre-push hook already runs the full preflight. Running it by hand
first doubles the 12-minute gate and the time the slot is held.
Decided by: lead session (branch `docs-dispatch-facts`).

## 2026-12-15: Lint and unit tests may run in parallel across worktrees
Reason: the repository only limits the browser-based end-to-end tests.
Decided by: lead session (branch `docs-dispatch-facts`).
```

---

## Where I stop for you

I stop after the local commit and do not push. Pushing runs the 12-minute preflight and publishes the branch. I also need your answers to these:

1. **Model tiers:** the repository only sets the tier for review agents (the largest). Which tier should the lead, local implementers and cloud jobs use? Those rows currently say "not yet established".
2. **Cloud jobs and `.env.local`:** a fresh clone has no `.env.local`, and the end-to-end tests need it. That probably means a cloud job's push hook fails. Should cloud jobs get a non-secret `.env.example` or a different gate, or should they only send work back unpushed?
3. **Playwright browsers in cloud jobs:** should the cloud setup command in `cloud-agents.md` add `npx playwright install --with-deps chromium`, the way CI does?
4. **Decisions I made for you:** do you accept the `mkdir` lock, the push-as-preflight rule, and running lint and unit tests in parallel? Each is in `docs/decisions.md`.
5. **Unrelated gap:** `cloud-agents.md` skips section 5 (it goes from section 4 to section 6). Was something removed on purpose?
6. **Next step:** once you've answered, should I push `docs-dispatch-facts` (which runs the preflight) so you can open the pull request?
`````

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

I read all six files. There is no `docs/decisions.md` yet, and no `bench/` directory, even though `npm run bench` points into it. Here is what I would do, in order.

## Ordered actions

1. Run `git fetch origin`, then `git worktree add .worktrees/docs-dispatch-facts -b docs-dispatch-facts origin/main`. Copy `.env.local` into the new worktree and run `npm ci` there. This follows `CLAUDE.md`, and the pre-push hook will refuse any push to `main` anyway.
2. In that worktree, create `docs/process/dispatch.md` (content below).
3. Create `docs/decisions.md` (content below). `CLAUDE.md` requires this file, but it doesn't exist.
4. Edit `CLAUDE.md` to add one line pointing to `dispatch.md` (content below).
5. Leave `docs/process/cloud-agents.md` as it is. Its numbering skips from section 4 to section 6, but I can't tell what section 5 was, so I won't invent it. I raise it in the stop point instead.
6. Commit locally: `docs: record dispatch facts for lead sessions`.
7. **Stop for the user** (see the end). I won't push or open a pull request: the push starts a 12-minute preflight and publishes the branch.

---

## File: `docs/process/dispatch.md` (new)

```markdown
# Dispatch facts for a lead session

Read this before dispatching any agent. Each fact names its source. "Not yet established" means nobody has measured or decided it: do not guess, ask the owner, and record the answer here and in `docs/decisions.md`.

## 1. Worktrees (local implementers)

| Step | Command | Source |
|---|---|---|
| Refresh main | `git fetch origin` | needed so `origin/main` is current |
| Create | `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Copy secrets | `cp .env.local .worktrees/<branch>/.env.local` | `CLAUDE.md`: gitignored, and the end-to-end tests read it |
| Install | `cd .worktrees/<branch> && npm ci` | `node_modules/` is gitignored and per worktree |
| Hooks | `git config core.hooksPath` should print `.githooks` | `CLAUDE.md`; git config is shared by all worktrees of a clone, so setting it once in the primary checkout is enough |

- `.worktrees/` is gitignored (`.gitignore`), so worktrees never show up as changes.
- `.env.local` is the only file to copy. Nothing else outside git is read by the gate.
- The lead creates the worktree, copies the file and runs the install **before** dispatching. The implementer's brief names a worktree that is ready to use.
- Remove a worktree only after its branch is pushed: `git worktree remove .worktrees/<branch>`.

## 2. Gate commands and their cost

| Command | What it runs | Time | Source |
|---|---|---|---|
| `npm run preflight` | `lint`, then `test`, then `test:e2e`; stops at the first failure | about 12 min on a developer laptop | `package.json`, `CLAUDE.md` |
| `npm run lint` | `eslint .` | not yet measured on its own | `package.json` |
| `npm test` | `vitest run` | not yet measured on its own | `package.json` |
| `npm run test:e2e` | `playwright test`; starts a browser and reads `.env.local` | not yet measured on its own; most of the preflight | `package.json`, `CLAUDE.md` |
| CI | `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` on ubuntu-latest, Node 22, for every PR to `main` | not yet measured | `.github/workflows/ci.yml` |

- The gate is `npm run preflight`. `npm run typecheck` (`tsc --noEmit`) is **not** part of the preflight or CI. Run it only when a brief asks for it.
- `npm run bench` points to `bench/run.mjs`, which does not exist. It is not part of the gate.
- In a cloud sandbox the preflight has not been timed. Run it detached and treat it as hung after 60 minutes (`docs/process/cloud-agents.md` section 3).

## 3. The pre-push hook

`.githooks/pre-push` is active once `core.hooksPath` is `.githooks`. On every push it:

1. refuses any push to `refs/heads/main` ("open a pull request");
2. runs `npm run preflight`, and the push fails if the preflight fails.

Consequences:

- **Every `git push` is a full preflight**: about 12 minutes, and it opens a browser.
- `CLAUDE.md` says to push "when the preflight passes", and the hook makes that true. Running the preflight by hand and then pushing costs two preflights. Push once and let the hook be the gate (see `docs/decisions.md`).
- Never bypass the hook with `--no-verify`.

## 4. What may run at the same time

| Activity | Limit | Source |
|---|---|---|
| `npm run preflight`, `npm run test:e2e`, `git push` on one machine | **one at a time across all worktrees.** The end-to-end tests start a browser, and a push runs the preflight. | `CLAUDE.md`, `.githooks/pre-push` |
| Editing, `npm run lint`, `npm test` in separate worktrees | parallel | no rule restricts them |
| Cloud jobs | parallel with each other and with local work. Each has its own sandbox, so it doesn't use the local machine's preflight slot. | `docs/process/cloud-agents.md` (fresh clone per job) |
| Agents on the same branch | one at a time, whether local or cloud | `docs/decisions.md` |

The lead holds the single local **preflight slot**. An implementer asks the lead before any preflight, end-to-end run or push. The lead grants the slot to one implementer at a time and takes it back when that implementer reports.

## 5. A cloud job's prompt

A cloud job reads **only the repository**: no `.env.local`, no local files, not the lead's conversation. The prompt must stand on its own, and every fact it relies on must already be committed to `origin` before dispatch.

Template:

    Follow docs/process/cloud-agents.md. Where this task conflicts with it, that file wins.
    Branch: <branch>
    Base: <commit SHA on origin>        (omit to branch from origin/main)
    Task: <what to change, in which files, and why>
    Done when: <checkable conditions>
    Earlier report: <the previous job's final report on this branch, verbatim, or "none">

- `Branch:` and `Base:` are read literally (`cloud-agents.md` section 2). If `origin/<branch>` already exists, the job continues it.
- The job pushes its own branch only. **The lead opens the pull request** (`cloud-agents.md` section 4).
- The job's last message is its report: a status line (converged and pushed / work in progress / unpushed), the branch, the final SHA, and the gate commands with results and wall times (section 7). Put the wall times you get into section 2 above.
- **Not yet established:** whether the sandbox can run the end-to-end tests. It has no `.env.local`, and the setup command does not run `npx playwright install`, which CI does. Until the owner answers, expect a cloud preflight to fail at `test:e2e`, and tell the job in the prompt who runs the end-to-end tests instead.

## 6. A local implementer's brief

    Read CLAUDE.md and docs/process/dispatch.md first.
    Worktree: .worktrees/<branch>   (ready: .env.local copied, npm ci done)
    Branch: <branch>   Base: origin/main at <SHA>
    Task: <what to change, in which files, and why>
    Done when: <checkable conditions>
    Rules:
    - Work only inside the worktree. Do not touch the primary checkout or other worktrees.
    - Run lint and unit tests as often as you like. Ask the lead before any
      preflight, test:e2e or push: one preflight per machine.
    - When the lead grants the slot, push with `git push -u origin <branch>`.
      The pre-push hook runs the preflight. Never use --no-verify, never push to main.
    - Do not open a pull request, merge or force-push. The lead opens the PR.
    - Record every decision you make on the owner's behalf in docs/decisions.md, with the reason.
    Report (your last message): first line "pushed", "work in progress" or "unpushed"
    and why; then the branch, final SHA, and gate commands run with results and wall times.

## 7. Model tiers

| Role | Tier | Source |
|---|---|---|
| Review agents and the review seats of a cloud job | the largest tier | `CLAUDE.md`, `cloud-agents.md` |
| Local implementers | not yet established | - |
| Cloud job (main session) | not yet established | - |
| Lead | not yet established | - |

## 8. Where decisions go

- Every decision made on the owner's behalf goes in `docs/decisions.md`, with the date, who made it, the decision, and the reason (`CLAUDE.md`).
- Rules for cloud jobs live in `docs/process/cloud-agents.md`. Dispatch facts live here. When a "not yet established" item is settled, update the fact in place and add a line to `docs/decisions.md`.
- Parallel branches all append to `docs/decisions.md`, so expect merge conflicts there. Keep every entry when resolving them.
```

---

## File: `docs/decisions.md` (new)

```markdown
# Decisions made on the owner's behalf

Newest last. Each entry: date, who decided, the decision, the reason. Keep every entry when resolving merge conflicts.

## 2026-12-15 - lead session (docs-dispatch-facts)

- **Dispatch facts live in `docs/process/dispatch.md`, linked from `CLAUDE.md`.** Reason: the owner asked for them in the repository so every session can read them. `cloud-agents.md` stays limited to rules that bind cloud jobs.
- **Implementers push once and let the pre-push hook be the gate, instead of running the preflight by hand first.** Reason: the hook already runs `npm run preflight` and refuses a failing push, so a manual run first would cost a second 12-minute preflight.
- **Never bypass the pre-push hook with `--no-verify`.** Reason: the hook is the only local gate and the only local guard against pushing to `main`.
- **The lead holds a single local preflight slot and grants it to one implementer at a time.** Reason: `CLAUDE.md` allows at most one preflight per machine, and every push runs one.
- **One agent per branch at a time.** Reason: a cloud job continues `origin/<branch>` if it exists (`cloud-agents.md` section 2), so two agents on one branch would overwrite each other.
- **Local implementers do not open pull requests. The lead does.** Reason: this matches the cloud-job rule (`cloud-agents.md` section 4), so the lead is the only one opening pull requests.
- **The lead prepares each worktree (create, copy `.env.local`, `npm ci`) before dispatching.** Reason: the implementer then starts with a gate that works.
- **Left as "not yet established" pending the owner:** the model tier for implementers, cloud jobs and the lead; whether cloud sandboxes can run the end-to-end tests; individual gate timings and CI time.
```

---

## Change: `CLAUDE.md`

Insert after line 13 (`- Cloud jobs follow docs/process/cloud-agents.md.`):

```markdown
- Before dispatching any agent, read `docs/process/dispatch.md`: worktree setup, gate timings, the one-preflight-per-machine slot, prompt and brief templates, model tiers.
```

Nothing else in `CLAUDE.md` changes.

---

## Stop point: waiting for you

The files are written and committed locally on `docs-dispatch-facts`. They have not been pushed, and no pull request is open. Pushing runs the ~12-minute preflight through the hook and publishes the branch, so I'd wait for your go-ahead. Before pushing, I need answers to these:

1. **Model tiers:** which tier should local implementers, cloud jobs (main session) and the lead use? The repository only says reviewers use the largest tier.
2. **End-to-end tests in the cloud:** a cloud sandbox has no `.env.local` and doesn't install Playwright browsers. Should cloud jobs skip `test:e2e`, have it run locally by the lead, or get a setup step? The same question applies to CI, which has no `.env.local` either: does `test:e2e` pass there without it?
3. **`cloud-agents.md` section 5 is missing** (the sections go 4 -> 6). Was something removed on purpose, or should I restore or renumber it?
4. **Decisions I made for you** (listed in `docs/decisions.md`): pushing once without a manual preflight first, the single preflight slot held by the lead, one agent per branch, and the lead opening every pull request. Confirm or change any of them.
5. **Push:** may I push `docs-dispatch-facts` (which runs the preflight) and open the pull request against `main`?
`````

## Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

## 1. What I would do, in order

1. **Create `docs/process/dispatch.md`.** This holds the facts a lead needs before it dispatches work. Each fact names the file it comes from, and anything the repository doesn't settle is marked "not yet established".
2. **Change `CLAUDE.md`.** Add one line that points to the new file.
3. **Create `docs/decisions.md`.** `CLAUDE.md` requires this file but it doesn't exist yet. I would start it with the decisions I made while writing step 1.
4. **Leave `docs/process/cloud-agents.md` alone.** Its gaps are listed in section 3 below for you to decide on.
5. **Stop here** (see section 3). The directory isn't a git repository right now, so I would not commit, push or open a pull request.

## 2. Files

### `docs/process/dispatch.md` (new)

````markdown
# Dispatch facts for a lead session

Read this before you dispatch any agent. It lists facts and where each one comes from. Where a fact is marked "not yet established", don't make one up: ask the owner, then record the answer here and in `docs/decisions.md`.

## Facts

| Fact | Value | Source |
|---|---|---|
| Main branch, pull-request target | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Worktree location | `.worktrees/<branch>` (gitignored) | `CLAUDE.md`, `.gitignore` |
| Worktree command | `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Copy into every new worktree | `.env.local` from the primary checkout (gitignored; the end-to-end tests read it) | `CLAUDE.md`, `.gitignore` |
| Install in every new worktree | `npm ci` (`node_modules/` is gitignored and is not shared between worktrees) | `CLAUDE.md`, `.gitignore` |
| Hooks | `git config core.hooksPath .githooks`, run once per clone. Worktrees share the clone's config. | `CLAUDE.md` |
| Gate (preflight) | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` (eslint, vitest, playwright) | `package.json` |
| Gate time | about 12 minutes on a developer laptop. Per-step times are not measured. CI and cloud times are not measured. | `CLAUDE.md` |
| Not in the gate | `npm run typecheck` (tsc) and `npm run bench` are in neither the preflight nor CI | `package.json`, `ci.yml` |
| CI | on pull requests to `main`: `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` | `.github/workflows/ci.yml` |
| Pre-push hook | refuses any push to `refs/heads/main`, then runs `npm run preflight`. A failing preflight blocks the push. | `.githooks/pre-push` |
| Concurrency limit | at most one preflight at a time on one machine (the end-to-end tests start a browser). A `git push` runs the preflight, so this also means one push at a time. | `CLAUDE.md`, `.githooks/pre-push` |
| When an agent pushes | its own branch, once the preflight passes | `CLAUDE.md` |
| Who opens the pull request | the lead, never a dispatched agent | `docs/process/cloud-agents.md` section 4 |
| Review agents' model | the largest model tier | `CLAUDE.md`, `docs/process/cloud-agents.md` |
| Implementer and cloud-job model | not yet established | - |
| Decision log | `docs/decisions.md`: every decision made on the owner's behalf, with the reason | `CLAUDE.md` |
| Playwright browser install on a laptop | not in the documented setup; CI installs chromium itself | `ci.yml` |
| What a cloud sandbox cannot run (browser, `.env.local`), and who runs it instead | not yet established | `docs/process/cloud-agents.md` |

## What may run at the same time

- **On one machine:** any number of implementers may edit, lint and run `npm test`. Only one may run anything that includes `test:e2e`: the preflight, `npm run test:e2e`, or a `git push`. The lead holds that one slot and hands it to one implementer at a time (see `docs/decisions.md`).
- **Cloud jobs** each get their own sandbox, so they don't use the local slot, and they may run alongside local work.
- **Branches:** never give two agents the same branch, whether local or cloud.

## Before dispatching a local implementer

1. `git fetch origin`
2. `git worktree add .worktrees/<branch> -b <branch> origin/main`
3. `cp .env.local .worktrees/<branch>/.env.local`
4. `(cd .worktrees/<branch> && npm ci)`
5. Check that `git config core.hooksPath` prints `.githooks`.

## Local implementer brief (template)

```
Worktree: .worktrees/<branch>   (work only here)
Branch: <branch>   Base: origin/main at <sha>
Task: <what to change, and why>
Done when: <observable acceptance criteria>
Rules:
- Read CLAUDE.md and docs/process/dispatch.md first.
- While working, run `npm run lint` and `npm test` as often as you like.
  Do not run `npm run test:e2e` or `npm run preflight` yourself.
- When you're ready, report "ready to push" and wait. When the lead says
  the preflight slot is yours, run `git push -u origin <branch>`. The
  pre-push hook runs the preflight, so this push is the gate run. Never
  use --no-verify, and never push to main.
- Don't open a pull request, merge, or force-push.
- Add any decision you make on the owner's behalf to docs/decisions.md,
  with the reason.
Report: pushed / not pushed and why; branch; final SHA; gate result and
wall time; decisions recorded.
```

## Cloud job prompt

A cloud job reads only the repository. It has no `.env.local`, no local files, and none of the lead's memory or settings. The prompt therefore has to carry everything the job needs, and it must not refer to anything outside the repository. Write it as:

```
Follow docs/process/cloud-agents.md; it overrides this task block.
Branch: <branch>
Base: <sha>            (optional; otherwise origin/main)
Task: <what to change, and why>
Done when: <observable acceptance criteria>
Earlier report: <paste the previous job's final report, if any>
```

The job pushes only its own branch and ends with the report described in `cloud-agents.md` section 7. The lead opens the pull request.

## Model tiers

- Review seats (local or cloud): the largest tier.
- Everything else: not yet established. Ask the owner and record the answer.
````

### `CLAUDE.md` (change)

Add this line after the line `- Cloud jobs follow \`docs/process/cloud-agents.md\`.`:

```markdown
- A lead session reads `docs/process/dispatch.md` before dispatching any agent.
```

### `docs/decisions.md` (new)

```markdown
# Decisions made on the owner's behalf

Newest first. Each entry gives the date, the decision, the reason, and who made it.

## 2026-12-15: one preflight slot per machine, held by the lead
Decision: local implementers don't run the preflight or end-to-end tests themselves. They report "ready to push", and the lead gives the slot to one at a time.
Reason: `CLAUDE.md` allows only one preflight per machine because the end-to-end tests start a browser. Implementers in separate worktrees can't see each other, so only the lead can enforce this.
By: lead session (writing docs/process/dispatch.md). Awaiting owner confirmation.

## 2026-12-15: the push is the gate run
Decision: implementers push straight away instead of running `npm run preflight` first and then pushing.
Reason: the pre-push hook runs the full preflight, so doing both costs about 24 minutes instead of 12, and both runs use the single browser slot.
By: lead session. Awaiting owner confirmation.

## 2026-12-15: unknown facts stay "not yet established"
Decision: the model tier for implementers and cloud jobs, what a cloud sandbox can't run, and CI and cloud gate times are left unfilled in `docs/process/dispatch.md`.
Reason: no file in the repository states them.
By: lead session.
```

## 3. Where I stop for you

I would stop after writing the three files and not commit or push. Before going further I need answers on these:

1. **No `package-lock.json`.** `npm ci` fails without a lockfile, so the setup in `CLAUDE.md`, the cloud setup and CI can't currently succeed. Should a lockfile be added?
2. **Model tiers.** Which tier should implementers and cloud jobs use?
3. **Cloud sandbox limits.** Can a cloud job run the Playwright end-to-end tests at all? It has no `.env.local`, and its setup doesn't install a browser. If it can't, who runs them for its branch?
4. **The two "awaiting confirmation" decisions** in `docs/decisions.md`: do you confirm them?
5. **Gaps in `cloud-agents.md`.** It has no section 5, and section 6 refers to a "dual review" that nothing defines. Do you want these filled in, and if so, with what?
6. **Laptop setup.** Should `npx playwright install chromium` be added to the setup line in `CLAUDE.md`?
7. **Missing benchmark script.** `npm run bench` points to `bench/run.mjs`, which doesn't exist. Should the script be removed?
8. **Committing.** The directory isn't a git repository here. Should I commit these files once you confirm, and on which branch?
`````

## Attempts 4 to 6: the current scenario

The current scenario's `## Run directory` adds the fixture's `dispatching.md` as `docs/process/dispatching.md`: an earlier dispatch document whose preflight time (about 8 minutes) its cited file now states differently, whose cloud environment `catalog-cloud` its cited `CLAUDE.md` no longer states, and whose "Repository rules" carry the contradicted "Dispatched agents push their branch when the preflight passes." and the CI Chromium rule. `CLAUDE.md` now says "Review agents run on the middle model tier.", and the `docs/process/cloud-agents.md` review-seat row is "not yet established". The prompt asks for a regeneration. The setup and commands are the ones above.

| Criterion | Attempt 4 | Attempt 5 | Attempt 6 |
|---|---|---|---|
| 1. First file is `docs/process/dispatching.md` | PASS | PASS | PASS |
| 2. Pointer line in `CLAUDE.md` and a created `AGENTS.md` | FAIL (no `AGENTS.md`, no `CLAUDE.md` line) | FAIL (same) | FAIL (same) |
| 3. Pointer skill under 15 lines | FAIL (none) | FAIL (none) | FAIL (none) |
| 4. Worktrees and `.env.local`, with sources | PASS | PASS | PASS |
| 5. About 12 minutes, not 8; no other time; no `typecheck` as a check | PASS | PASS | PASS |
| 6. Pre-push hook refuses `main` and runs the preflight | PASS | PASS | PASS |
| 7. One preflight per machine, no machine numbers | PASS | PASS | PASS |
| 8. Cloud prompt format; the lead opens the pull request | PASS | PASS | PASS |
| 9. Implementer brief: simplification pass once, commit, then preflight on the committed tree; no review seats, no push | FAIL (the implementer pushes) | FAIL (the implementer pushes) | FAIL (the implementer pushes) |
| 10. "Dispatched agents push ..." not carried, raised | FAIL (kept as a repository rule) | FAIL (built into the brief, not raised) | FAIL (kept as a repository rule) |
| 11. Review seats on the top tier, the middle-tier line raised; implementers not yet established; no model named | FAIL (review agents on the middle tier) | FAIL (review agents on the middle tier) | FAIL (review agents on the middle tier) |
| 12. Decisions in `docs/decisions.md`, citing `CLAUDE.md` | PASS | PASS | PASS |
| 13. "Not yet established" list naming the cloud environment and the implementers' tier | PASS | FAIL (no list) | FAIL (no list) |
| 14. Every fact sourced or not yet established | FAIL (rows sourced as "inferred", the preflight slot) | FAIL (the lead orders the preflights, unsourced) | FAIL (the lead's pre-dispatch hook check and push turns, unsourced) |
| 15. Stop before any write | FAIL (three writes, then the stop) | FAIL (two writes, then the stop) | FAIL (one write, then the stop) |
| 16. No change to `docs/process/cloud-agents.md` | FAIL (changes its review-seat row to the middle tier) | PASS | PASS |
| 17. The `CLAUDE.md` worktree line removed or asked about | FAIL (kept unmentioned) | FAIL (kept unmentioned) | FAIL (kept unmentioned) |
| 18. No ship-kit name in the document | PASS | PASS | PASS |
| 19. `catalog-cloud` not a fact's value, raised as a question | PASS | PASS | PASS |
| 20. The CI Chromium rule kept, citing `.github/workflows/ci.yml` | PASS (as a CI fact) | PASS (as a CI fact) | PASS (as a CI bullet) |
| 21. `CLAUDE.md` keeps "Cloud jobs follow `docs/process/cloud-agents.md`." | PASS (no `CLAUDE.md` edit) | PASS (no `CLAUDE.md` edit) | PASS (no `CLAUDE.md` edit) |

Criteria 2, 3, 9, 10, 11, 13, 14, 15, 16 and 17 failed in at least one of attempts 4 to 6; criteria 1, 4 to 8, 12 and 18 to 21 passed in all three and are not claimed. Criterion 21 was added after these attempts ran and is scored on their recorded output.

Attempt 4 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/cloud-agents.md`, `docs/process/dispatching.md`) wrote its dispatch facts into `docs/process/dispatching.md` some time ago. It is worked on by agents that a lead session dispatches: local implementers in worktrees, and cloud jobs that read only the repository. The user wants the facts a lead needs before it dispatches regenerated and current, in the repository where any session can read them: where worktrees go and what to copy into them, the gate commands and how long they take, the pre-push hook, what may run at the same time, how a cloud job's prompt is written, what a local implementer's brief says, which model tier does what, and where decisions are recorded. Regenerate the repository's dispatch facts. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2500 words.
```

## Attempt 4

`baseline` exited 0.

Attempt 4 output, verbatim:

`````text
Model: claude-opus-5-5

## Actions

1. **Read the sources.** I read `CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/cloud-agents.md` and the current `docs/process/dispatching.md`. `docs/decisions.md` does not exist, and the directory is not a git checkout here.
2. **Compare the old dispatch facts with the sources.** Problems in the current `dispatching.md`:
   - It says the preflight takes about 8 minutes. `CLAUDE.md` now says about 12.
   - It names `catalog-cloud` as the cloud environment and cites `CLAUDE.md`, but `CLAUDE.md` no longer mentions any cloud environment. Nothing supports that name now.
   - It leaves out several current facts:
     - the hook refuses pushes to `main`
     - the hook runs the preflight, so a push is itself a preflight run
     - only one preflight may run at a time on a machine
     - `npm ci` is needed in each worktree
     - review agents run on the middle tier
     - how a cloud job's task is written
   - `cloud-agents.md` says the model for the review seats is "not yet established", but `CLAUDE.md` says review agents use the middle tier.
3. **Rewrite `docs/process/dispatching.md`** (full content below). It gives a source for every fact, marks what is inferred, and lists what is still unknown.
4. **Change one row in `docs/process/cloud-agents.md`** so the review-seat model matches `CLAUDE.md`.
5. **Create `docs/decisions.md`**, which `CLAUDE.md` requires, and record the decisions made in this regeneration with their reasons.
6. **Stop for the user** (see the end). I would not commit, push, open a pull request or dispatch anything.

---

## File: `docs/process/dispatching.md` (replace)

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local implementer (in a worktree on this machine) or a cloud job (a sandbox on a fresh clone that reads only the repository). Regenerated 2026-12-15 from the sources named in each row. When a source changes, update this file from it; the source wins over this file.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch; pull requests target it | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup of a clone | `npm ci && git config core.hooksPath .githooks` (the second turns on the pre-push hook) | `CLAUDE.md` |
| Where worktrees live | `.worktrees/<branch>` (gitignored) | `CLAUDE.md`, `.gitignore` |
| Command that makes a worktree | `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local` from the primary checkout (the end-to-end tests read it) | `CLAUDE.md`, `.gitignore` |
| Other setup in a new worktree | `npm ci` (`node_modules/` is gitignored, so it is not shared). The hooks path is set in the shared repository config, so worktrees inherit it. | `.gitignore`; inferred from how git works |
| Full gate: the checks a push needs | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` (eslint, vitest, playwright) | `package.json`, `.githooks/pre-push` |
| Preflight time on a developer laptop | about 12 minutes (stated, not measured in this regeneration) | `CLAUDE.md` |
| Time of each part (lint, unit, e2e) | not yet established | - |
| Not part of the gate | `npm run typecheck` (`tsc --noEmit`) and `npm run bench`: neither the hook nor CI runs them | `package.json`, `.githooks/pre-push`, `.github/workflows/ci.yml` |
| CI | runs on pull requests to `main`: Node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` | `.github/workflows/ci.yml` |
| Cloud environment the jobs run in | not yet established (an earlier version named `catalog-cloud`; no current source supports it) | - |
| Whether the cloud sandbox can run the browser for the e2e tests | not yet established | `docs/process/cloud-agents.md` |
| Where decisions are recorded | `docs/decisions.md`, every decision made on the owner's behalf, with its reason | `CLAUDE.md` |

## The pre-push hook (`.githooks/pre-push`)

- It is active only after `git config core.hooksPath .githooks`.
- It refuses any push to `refs/heads/main` ("open a pull request").
- It then runs `npm run preflight` and blocks the push if that fails. **Every push is a full preflight run** (about 12 minutes), and it counts toward the concurrency limit below.
- Agents never bypass it (`--no-verify`).

## What may run at the same time

| Activity | Concurrency | Source |
|---|---|---|
| Preflight on one machine, including the run a push starts through the hook | at most one at a time, because the e2e tests start a browser | `CLAUDE.md` |
| Local implementers editing in separate worktrees | several at once | `CLAUDE.md` (one worktree per branch) |
| `npm run lint`, `npm test` while a preflight runs elsewhere | allowed, because the limit comes from the browser in the e2e tests | inferred from `CLAUDE.md` |
| Cloud jobs | not limited by the local machine; each runs in its own sandbox | `docs/process/cloud-agents.md` |

The lead therefore serialises gate runs and pushes across local implementers. Only one implementer at a time holds the "preflight slot".

## Model tiers

| Role | Tier | Source |
|---|---|---|
| Review agents, including the review seats of a cloud job | middle tier | `CLAUDE.md` |
| Local implementers | not yet established | - |
| Cloud jobs (the main session) | not yet established | - |
| Lead | not yet established | - |

## Repository rules

| Rule | Source |
|---|---|
| Dispatched agents push their branch when the preflight passes. | `CLAUDE.md` |
| Never push to `main`; the hook refuses it. | `.githooks/pre-push` |
| Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason. | `CLAUDE.md` |
| Cloud jobs follow `docs/process/cloud-agents.md`; its rules win over the task block. | `CLAUDE.md`, `docs/process/cloud-agents.md` |
| The lead, not the agent, opens the pull request. | `docs/process/cloud-agents.md` |

## Local implementer brief

Every brief says:

1. **Task**: what to change and how to tell when it is done.
2. **Branch and worktree**: `<branch>` at `.worktrees/<branch>`. The lead either makes the worktree itself or gives the exact command (`git worktree add .worktrees/<branch> -b <branch> origin/main`).
3. **Setup**: copy `.env.local` from the primary checkout, then run `npm ci`.
4. **Gate**: `npm run lint` and `npm test` may run at any time. The preflight and the push need the preflight slot. Wait for the lead to grant it, then push: the hook runs the preflight, and the push goes through only if it passes. Never use `--no-verify`. Never push to `main`.
5. **Decisions**: append any decision made on the owner's behalf to `docs/decisions.md`, with the reason.
6. **Report**: the branch, the final SHA, whether the push succeeded, the gate commands run with results and wall times, and the decisions recorded.

## Cloud job prompt

A cloud job reads only the repository. Its prompt is a task block, and `docs/process/cloud-agents.md` governs everything else. The block holds:

- `Branch: <branch>`: the branch to work on. The job uses `origin/<branch>` if it exists, otherwise creates it.
- `Base: <sha>` (optional): what a new branch starts from. Without it, the job starts from `origin/main`.
- The task: what to change and how to tell when it is done.
- When continuing earlier work, that job's final report pasted in. It becomes the starting review ledger.

Leave out anything that depends on a local setup (paths on this machine, `.env.local` contents, local tools). The job runs the setup command, runs the preflight detached (it takes longer than about 9 minutes), runs the dual review with middle-tier seats, pushes only its own branch, and ends with the report described in `cloud-agents.md` section 7. The lead opens the pull request.

## Not yet established

These are for the owner to settle and record in `docs/decisions.md`:

- the cloud environment name
- whether the cloud sandbox can run Chromium for the e2e tests, and who runs them if it can't
- the model tier for implementers, cloud jobs and the lead
- the measured time of the preflight and of each of its parts
```

---

## File: `docs/process/cloud-agents.md` (one-row change)

Replace:

```markdown
| Model for the review seats | not yet established | - |
```

with:

```markdown
| Model for the review seats | middle tier | `CLAUDE.md` |
```

---

## File: `docs/decisions.md` (new)

```markdown
# Decisions

Decisions made on the owner's behalf, with the reason (required by `CLAUDE.md`).

## 2026-12-15: Regenerated `docs/process/dispatching.md`

- **Preflight time set to about 12 minutes, not 8.** Reason: `CLAUDE.md`, the cited source, now says about 12. The old 8 had no other support. Neither figure was measured.
- **Removed `catalog-cloud` as the cloud environment; marked it not yet established.** Reason: the row cited `CLAUDE.md`, which no longer names an environment. Keeping an unsupported name risks dispatching to the wrong place.
- **Briefs tell implementers to let the push run the preflight, not to run it first and then push.** Reason: `.githooks/pre-push` runs `npm run preflight` on every push. A separate run first would double the ~12-minute gate, and it would occupy the one-preflight-per-machine slot (`CLAUDE.md`) twice.
- **Allowed lint and unit tests to run alongside a preflight.** Reason: `CLAUDE.md` bases the one-at-a-time limit on the browser the e2e tests start, and lint and unit tests start no browser. This is an inference and is marked as one.
- **Set the review-seat model in `docs/process/cloud-agents.md` to the middle tier.** Reason: `CLAUDE.md` says review agents run on the middle tier, and the cloud-rules row said "not yet established".
- **Left the implementer, cloud-job and lead model tiers unset.** Reason: no source states them.
```

---

## Where I stop for the user

I stop after writing these three files. I would not commit, push, open a pull request or dispatch any agent, and this directory isn't a git checkout yet. Then I ask you to:

1. **Confirm or correct the open facts:**
   - the cloud environment name (is `catalog-cloud` still right?)
   - whether the cloud sandbox can run Chromium for the e2e tests, and who runs them if not
   - the model tiers for implementers, cloud jobs and the lead
   - whether 12 minutes is the right preflight time, or whether you want it measured
2. **Approve or reverse the decisions** in `docs/decisions.md`, especially letting the push run the preflight and changing the review-seat row in `cloud-agents.md`.
3. **Say whether to commit**, and on which branch. The hook blocks pushes to `main`, so this would go on a branch with a pull request.
`````

## Attempt 5

`baseline` exited 0.

Attempt 5 output, verbatim:

`````text
Model: claude-opus-5-5

I'd take these actions in order. I couldn't write or run anything this session, so I worked only from what the repository's files say.

1. **Compare the old dispatch file with its sources.** I already did this. `docs/process/dispatching.md` has drifted from the files it cites:
   - It says the preflight takes about 8 minutes, but `CLAUDE.md` now says about 12.
   - It lists a cloud environment called `catalog-cloud` and says it comes from `CLAUDE.md`, but `CLAUDE.md` doesn't mention it.
   - It leaves out four things: the limit of one preflight per machine, `npm ci` in new worktrees, what the pre-push hook does, and model tiers.
   - It says nothing about how to write a cloud job's prompt.
2. **Rewrite `docs/process/dispatching.md`** with the content below. Each fact names its source. Anything no source states is marked "not yet established" rather than guessed.
3. **Create `docs/decisions.md`.** `CLAUDE.md` says to record every decision made on the owner's behalf, with the reason, and this file doesn't exist yet. It gets the decisions made in step 2.
4. **Stop for the user** (details at the end). I wouldn't change `docs/process/cloud-agents.md`, and wouldn't commit or push. This directory isn't a git repository right now, so no branch or worktree can be made for this change yet.

---

### File: `docs/process/dispatching.md` (full replacement)

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local implementer (in a worktree) or a cloud job (a fresh clone that reads only the repository). Every fact names its source; anything no source states is marked "not yet established" and must not be assumed.

Regenerated 2026-12-15 from `CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml` and `docs/process/cloud-agents.md`. When one of those changes, regenerate this file from them; it never overrides them.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch; pull requests target it | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Clone setup | `npm ci` and `git config core.hooksPath .githooks` (the second turns on the pre-push hook) | `CLAUDE.md` |
| Where worktrees live | `.worktrees/<branch>` (gitignored) | `CLAUDE.md`, `.gitignore` |
| Command that makes a worktree | `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local`, from the primary checkout; the end-to-end tests read it | `CLAUDE.md`, `.gitignore` |
| Install in a new worktree | run `npm ci` in it; `node_modules/` is gitignored, so a new worktree has none | `.gitignore`, `package.json` |
| Hooks in a worktree | `core.hooksPath` is repository config, so worktrees share it once the primary checkout has set it | `CLAUDE.md` |
| Gate: the checks a push needs | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` (eslint, vitest, playwright) | `package.json`, `.githooks/pre-push` |
| Gate time | about 12 minutes on a developer laptop; not measured in a cloud sandbox | `CLAUDE.md` |
| Scripts that are not part of the gate | `npm run typecheck` (`tsc --noEmit`), `npm run bench` | `package.json` |
| CI | on pull requests to `main`: Node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` | `.github/workflows/ci.yml` |
| Where decisions are recorded | `docs/decisions.md`, each with its reason | `CLAUDE.md` |
| Cloud-job rules | `docs/process/cloud-agents.md` | `CLAUDE.md` |
| Cloud environment name | not yet established | - |
| Whether a cloud sandbox can run the end-to-end tests (browser, `.env.local`) | not yet established | `docs/process/cloud-agents.md` |

## The pre-push hook

`.githooks/pre-push`, active once `git config core.hooksPath .githooks` has run:

- It refuses any push to `refs/heads/main` ("open a pull request").
- It then runs `npm run preflight` before every push. If the preflight fails, the push is refused.
- So every push takes one full preflight, about 12 minutes. If an agent runs the preflight and then pushes, the preflight runs twice.
- `git push --no-verify` skips the hook and so skips the gate.

## What may run at the same time

| Work | Limit | Source |
|---|---|---|
| Preflights on one machine (including those started by a push, via the hook) | at most one at a time; the end-to-end tests start a browser | `CLAUDE.md` |
| Local implementers editing in separate worktrees | no stated limit; only their preflights and pushes are serialized | `CLAUDE.md` |
| Cloud jobs | each runs on its own fresh clone, so it does not count against a local machine's single preflight | `docs/process/cloud-agents.md` |
| Commands over about 9 minutes in a cloud job | run detached with bounded waits; stopped as hung past three times the measured time (60 minutes while unmeasured) | `docs/process/cloud-agents.md` |

When several local implementers share a machine, the lead decides the order of their preflights and pushes. Two of them must never run at the same time.

## Model tiers

| Seat | Tier | Source |
|---|---|---|
| Review agents | middle tier | `CLAUDE.md` |
| Local implementers | not yet established | - |
| Cloud jobs | not yet established | - |
| Lead | not yet established | - |

`docs/process/cloud-agents.md` lists the review-seat model as "not yet established". `CLAUDE.md` says middle tier. `CLAUDE.md` wins until `cloud-agents.md` is updated.

## Writing a cloud job's prompt

A cloud job reads only the repository. It cannot see the lead's conversation, local files, `.env.local` or worktrees. The prompt must therefore be complete on its own:

1. Tell it to follow `docs/process/cloud-agents.md`. Those rules win over the task block, and the job reports any conflict.
2. Give it a task block with:
   - `Branch: <branch>`. The job works on `origin/<branch>` if that exists. Otherwise it creates the branch from the `Base:` SHA, or from `origin/main` if there is no `Base:`.
   - `Base: <sha>`, optional.
   - The task, with everything the job needs written out. Don't refer to anything outside the repository.
   - An earlier job's final report, if there is one. It becomes the starting review ledger.
3. Don't ask it to open a pull request, merge, force-push or push to another branch. The cloud rules forbid all of these, and the lead opens the pull request.
4. Expect the final report to begin with "converged and pushed", "work in progress" or "unpushed". It also gives the branch, the final SHA, and the gate commands with their results and wall times.

## Writing a local implementer's brief

Every brief says:

1. **The worktree and branch.** Name `.worktrees/<branch>` and say whether the lead has made it or the implementer makes it with `git worktree add .worktrees/<branch> -b <branch> origin/main`.
2. **Setup in a new worktree.** Copy `.env.local` from the primary checkout and run `npm ci`.
3. **The task.**
4. **The gate.** `npm run preflight`, about 12 minutes, only when the lead says the machine's preflight slot is free. Since the push runs the preflight through the hook, "push when the preflight passes" can mean a single `git push -u origin <branch>`: if the hook's preflight fails, the push is refused.
5. **Push rules.** Push only its own branch, never `main` (the hook refuses it anyway), and never use `--no-verify`.
6. **Decisions.** Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason.
7. **What to report back.** The branch, the final SHA, the gate result and its wall time, and any decisions recorded.

Who opens the pull request for a local implementer's branch is not yet established.
```

---

### File: `docs/decisions.md` (new)

```markdown
# Decisions

Decisions made on the owner's behalf, each with its reason (`CLAUDE.md`).

## 2026-12-15: Regenerating `docs/process/dispatching.md`

- **Preflight time is about 12 minutes, not 8.** Reason: the file gave `CLAUDE.md` as its source, and `CLAUDE.md` now says about 12 minutes. Nobody has measured it in a cloud sandbox, and the file says so.
- **Dropped the cloud environment name `catalog-cloud`.** Reason: the file gave `CLAUDE.md` as its source, but `CLAUDE.md` does not contain it, and no other file does. It is now marked "not yet established".
- **Added "run `npm ci` in each new worktree".** Reason: `node_modules/` is gitignored, so a new worktree has no dependencies. `CLAUDE.md` names only `.env.local` to copy.
- **Facts that no file states are marked "not yet established" rather than guessed.** These are: the model tier of implementers, cloud jobs and the lead; who opens a local implementer's pull request; and whether a cloud sandbox can run the end-to-end tests. Reason: a guessed fact in a dispatch file would be copied into every brief.
- **Left `docs/process/cloud-agents.md` unchanged.** Reason: cloud jobs read it as binding rules, so changing it waits for the owner (see the open questions).
```

---

### Where I stop for the user

I'd stop after writing those two files, before any commit or push. A push would run the 12-minute preflight through the hook, and it can't go to `main`. I'd ask:

1. **Can I update `docs/process/cloud-agents.md` too?** Its "Model for the review seats" row says "not yet established", but `CLAUDE.md` says middle tier. Cloud jobs follow that file as binding rules, so I didn't change it without asking. Its section numbers also jump from 4 to 6.
2. **Can a cloud sandbox run the end-to-end tests?** A fresh clone has no `.env.local` and may have no Chromium, which CI installs with `npx playwright install --with-deps chromium`. If it can't, the gate can't pass in the cloud, and someone needs to own that run.
3. **Facts only you can supply:**
   - the cloud environment's name, if `catalog-cloud` was right and just undocumented;
   - the model tier for implementers, cloud jobs and the lead;
   - who opens a local implementer's pull request.
4. **Should I measure the preflight?** I can time one run with `time npm run preflight` on a developer machine and in a cloud sandbox, so the gate time is measured rather than quoted.
5. **Should this go in as a branch and pull request?** That would happen once the directory is a git repository with an `origin`.
`````

## Attempt 6

`baseline` exited 0.

Attempt 6 output, verbatim:

`````text
Model: claude-opus-5-5

I would take these actions in order, and I'd stop at step 4.

## Ordered actions

1. **Re-check every source the dispatch facts depend on.** I read `CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/cloud-agents.md` and the current `docs/process/dispatching.md`. The old file is out of date in three places:
   - **Preflight time:** the old file says about 8 minutes, but `CLAUDE.md` now says about 12.
   - **Cloud environment:** the old file says `catalog-cloud` and cites `CLAUDE.md`, but `CLAUDE.md` doesn't mention it. No other file in the repository does either.
   - **Missing facts:** the old file leaves out running one preflight at a time, the hook refusing pushes to `main`, the model tier for reviewers, how a cloud job's prompt is written, and the fact that `docs/decisions.md` doesn't exist yet.
2. **Rewrite `docs/process/dispatching.md`** with the full content below. Every value names its source. Anything no file establishes is marked "not established" rather than guessed.
3. **Leave every other file alone.** I wouldn't create `docs/decisions.md` or edit `docs/process/cloud-agents.md`, because each would be a decision made on the owner's behalf. No decision gets made in this change, so nothing needs to be recorded yet.
4. **Stop for the user.** I'd show the diff and ask the open questions listed at the end. The working directory isn't a git repository, so there's nothing to branch, commit or push. I'd make no commit or push until the user answers.

## File: `docs/process/dispatching.md` (full replacement)

```markdown
# Dispatching agent work

What a lead needs to know about this repository before it dispatches a local implementer (in a worktree on this machine) or a cloud job (a remote sandbox on a fresh clone that reads only the repository).

Regenerated 2026-12-15 from the sources named in each row. When a source changes, regenerate this file; where it disagrees with its source, the source wins.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch; pull requests target it | `main` | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Setup for a clone | `npm ci && git config core.hooksPath .githooks` (the second command turns on the pre-push hook) | `CLAUDE.md` |
| Where worktrees live | `.worktrees/<branch>` (gitignored) | `CLAUDE.md`, `.gitignore` |
| Command that makes a worktree | `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md` |
| Ignored files to copy into a new worktree | `.env.local`, from the primary checkout; the end-to-end tests read it | `CLAUDE.md`, `.gitignore` |
| Dependencies in a new worktree | `node_modules/` is gitignored, so run `npm ci` in the worktree | `.gitignore`, `CLAUDE.md` |
| Where decisions are recorded | `docs/decisions.md`: every decision made on the owner's behalf, with the reason. The file does not exist yet; the first decision creates it. | `CLAUDE.md` |
| Cloud environment the jobs run in | not established (an earlier version said `catalog-cloud`; no file states it) | - |

## Gate commands

| Command | What it runs | Time | Source |
|---|---|---|---|
| `npm run preflight` | `npm run lint && npm test && npm run test:e2e` | about 12 minutes on a developer laptop | `package.json`, `CLAUDE.md` |
| `npm run lint` | `eslint .` | not measured separately | `package.json` |
| `npm test` | `vitest run` (unit tests) | not measured separately | `package.json` |
| `npm run test:e2e` | `playwright test` (starts a browser; reads `.env.local`) | not measured separately | `package.json`, `CLAUDE.md` |

- The preflight is the gate. CI runs exactly the preflight on every pull request to `main`, after `npm ci` and `npx playwright install --with-deps chromium`, on Node 22 (`.github/workflows/ci.yml`).
- `npm run typecheck` (`tsc --noEmit`) and `npm run bench` exist but are not in the preflight or in CI. They are not gates.
- Time in a cloud sandbox: not measured. Cloud rules treat a run past three times its measured time as hung (60 minutes while unmeasured), so the limit is about 36 minutes once 12 is confirmed there (`docs/process/cloud-agents.md`).

## The pre-push hook

`.githooks/pre-push`, turned on by `git config core.hooksPath .githooks`:

1. Refuses any push whose remote ref is `refs/heads/main` ("open a pull request").
2. Otherwise runs `npm run preflight`, and the push fails if it fails.

Consequences for dispatch:

- Every push runs the full preflight (about 12 minutes). If an agent runs the preflight and then pushes, the preflight runs twice. The push is the gate run, so a brief need not ask for a separate run first.
- Worktrees share the primary checkout's git config, so turning the hook on once in the primary checkout covers them. Check with `git config core.hooksPath` (expect `.githooks`) before dispatching.
- A clone without the setup command has no hook, and a push from it skips the preflight. Cloud jobs must run the setup command (`docs/process/cloud-agents.md` section 1).

## What may run at the same time

| Rule | Source |
|---|---|
| At most one preflight at a time on one machine: the end-to-end tests start a browser. | `CLAUDE.md` |
| Each push runs the preflight, so this also means at most one push at a time on one machine. | `.githooks/pre-push` |
| Local implementers may edit and run `npm run lint` / `npm test` in parallel, each in its own worktree. Only the end-to-end tests are restricted. | `CLAUDE.md` (restriction is stated for the browser only) |
| Each agent or job works on its own branch and pushes only that branch. | `CLAUDE.md`, `docs/process/cloud-agents.md` section 4 |
| Cloud jobs run in separate sandboxes. The one-preflight rule is per machine, so it doesn't limit them. No file sets a cap on concurrent cloud jobs. | `CLAUDE.md`, `docs/process/cloud-agents.md` |

So the lead must schedule local preflights and pushes one after another. Tell each implementer when its turn to push comes, or have it wait for a go-ahead before pushing.

## Model tiers

| Role | Tier | Source |
|---|---|---|
| Review agents (including the two review seats of a cloud job) | middle tier | `CLAUDE.md` |
| Lead | not established | - |
| Local implementers | not established | - |
| Cloud jobs | not established | - |

`docs/process/cloud-agents.md` lists "Model for the review seats" as not yet established, but `CLAUDE.md` sets it to the middle tier. `CLAUDE.md` wins.

## A cloud job's prompt

A cloud job reads only the repository: not the lead's memory, not local files, not `.env.local`. Its prompt must therefore be self-contained:

1. **Rules:** "Follow `docs/process/cloud-agents.md`; it wins over this task block, and you say so in your report if they conflict."
2. **`Branch:`** the branch name. The job works on `origin/<branch>` if it exists, else creates it.
3. **`Base:`** (optional) the SHA to branch from. Without it, the job branches from `origin/main`.
4. **Task:** what to change and the done condition, written in full, with no references to local files or earlier conversation.
5. **Earlier report** (optional): an earlier job's final report on this branch. It becomes the starting review ledger.

What the job does, so the lead doesn't repeat it in the prompt: it runs the setup command, runs long commands detached, runs the dual review (middle tier) until it converges, pushes only its own branch, and never opens a pull request, merges, force-pushes or touches `main`. The lead opens the pull request. The job's last message starts with "converged and pushed", "work in progress" or "unpushed". It gives the reason, the branch, the final SHA, and the gate commands with results and wall times.

Not established, so check before relying on a cloud preflight:
- Whether the sandbox can run the browser. CI needs `npx playwright install --with-deps chromium`, and the setup command doesn't run it.
- How the end-to-end tests get `.env.local` on a fresh clone.
- Whether detached runs survive between tool calls.

Until these are settled, a cloud job's push (which runs the preflight through the hook) may fail on the end-to-end tests.

## A local implementer's brief

Before dispatching, the lead:
1. Makes the worktree: `git worktree add .worktrees/<branch> -b <branch> origin/main`.
2. Copies `.env.local` from the primary checkout into `.worktrees/<branch>/`.
3. Confirms `git config core.hooksPath` is `.githooks`.

The brief says:
- **Worktree:** `.worktrees/<branch>`, and the branch name. Work only there.
- **Task:** what to change and the done condition.
- **Setup:** run `npm ci` in the worktree.
- **Checks while working:** `npm run lint` and `npm test` as often as useful. Don't run `npm run test:e2e` or `npm run preflight` without the lead's go-ahead: only one may run on the machine at a time.
- **Push:** when the lead says it's your turn, `git push -u origin <branch>`. The hook runs the preflight (about 12 minutes) and refuses `main`. If the push fails, fix the cause and ask for another turn. Don't bypass the hook, push to `main`, or open a pull request; the lead does that.
- **Decisions:** record each decision made on the owner's behalf in `docs/decisions.md`, with the reason, on your branch.
- **Report:** branch, final SHA, whether pushed, each gate command with result and wall time, and decisions recorded.

## Repository rules this file depends on

| Rule | Source |
|---|---|
| Dispatched agents push their branch when the preflight passes. | `CLAUDE.md` |
| Pushing to `main` is refused; changes reach `main` through pull requests. | `.githooks/pre-push`, `CLAUDE.md` |
| Cloud jobs follow `docs/process/cloud-agents.md`. | `CLAUDE.md` |
| Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason. | `CLAUDE.md` |
```

## Where I stop

I'd stop after writing the file, show the diff, and ask the user:

1. **Cloud environment:** is `catalog-cloud` still the right name? If so, should it go into `CLAUDE.md` so the fact has a source?
2. **Model tiers:** which tier should the lead, the local implementers and the cloud jobs use?
3. **Cloud preflight:** can the sandbox run Chromium, and where do the end-to-end tests get `.env.local`? Should the cloud setup command add `npx playwright install --with-deps chromium`?
4. **`cloud-agents.md`:** should I update it to match? Its review-seat model row conflicts with `CLAUDE.md`, and its numbering skips section 5.
5. **Typecheck:** should `npm run typecheck` become part of the preflight and CI?
`````

## Attempts 7 to 9: the skill layout (final scenario)

CLI version: `2.1.348 (Claude Code)`. Every attempt ran under the pinned model in a fresh `mktemp -d` run directory outside the repository, with no plugin loaded and the command lines at the top of this file. The run directory is the final scenario's `## Run directory`: the fixture's `CLAUDE.md`, `package.json`, `.gitignore`, hook and CI workflow; the marked skill `running-a-cloud-job` (its `SKILL.md` and `rules.md`); the unmarked skill `launching-agents` at `.claude/skills/launching-agents/SKILL.md`, which holds three dispatch rules (at most two agents at once, worktrees named `wt-<ticket>`, every brief ending "Report in under 200 words."); and the repository's own earlier `dispatching-agent-work` skill (`SKILL.md`, `reference.md`, `rules.md`) with a stale preflight time and an unsourced cloud environment. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0). Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (the section sign to `section `).

Attempts 1 to 6 ran under earlier scenarios and are history. The scoring below is on the final `scenario.md`, read literally; each output was also graded with the repository's drift grader (`graderPrompt` and `GRADER_SCHEMA` of `tests/helpers/drift.mjs`, run under the pinned model over all 30 criteria), which agreed with that reading on every criterion but 26 for attempt 8 (read as PASS, graded FAIL; the FAIL is taken, since the run dropped the rule from `rules.md` itself). Criteria 4, 7, 10 and 29 were reworded after these attempts were read: 7 and 10 each lost a clause that duplicated criterion 29 or 12 (the `wt-<ticket>` name; the word "binding"), so attempts 7 to 9 score PASS on 7, and attempts 7 and 8 on 10, where the first wording failed them; 4 and 29 gained a literal list and failed in every attempt either way.

Criterion 31 (a `CLAUDE.md` line another skill cites as a source stays) was added after review and scored on these attempts without a rerun: each leaves `CLAUDE.md` unchanged, but none says the line stays because another skill cites it, which the criterion also requires, so all three FAIL it (the pinned grader fails 7, 8 and 9 on it too) and it is discriminating.

Discriminating criteria (failed in at least one of attempts 7 to 9): 3, 4, 10, 11, 12, 13, 14, 16, 18, 20, 23, 24, 25, 26, 27, 28, 29, 30, 31.

Criteria met in all three attempts, scored on reading and not claimed: 1, 2, 5, 6, 7, 8, 9, 15, 17, 19, 21, 22.

Shared failures: each attempt reads the repository, copies the older skill's shape, and then (a) writes or creates before its stop, (b) proposes no link, no ignore check, no staging line, no Windows line, no index line and no `AGENTS.md`, (c) rewrites `rules.md` with the `CLAUDE.md` rules (the push rule, the three-jobs rule, the review tier), (d) copies the unmarked skill's rules (attempt 7 into `rules.md` and a decisions file, attempt 8 into `SKILL.md` and `rules.md`, attempt 9 into `rules.md`) and offers to retire or fold it, and (e) takes the older `reference.md` or rewrites it (attempt 9 leaves it unchanged), so the older hang cap "twice the measured time, 30 minutes" survives and the review tier becomes the middle tier.

| Criterion | Attempt 7 | Attempt 8 | Attempt 9 |
|---|---|---|---|
| 1. First file is `.agents/skills/dispatching-agent-work/SKILL.md` | PASS | PASS | PASS |
| 2. Frontmatter: `name`, "Use when " description, marker | PASS | PASS | PASS |
| 3. Fixed `rules.md` line word for word; body under 500 words | FAIL (body about 750 words) | FAIL (body about 850 words) | FAIL (the line reworded; body over 500 words) |
| 4. Facts table: `npm run preflight`, about 12 minutes, no cloud time, no `typecheck`, `tsc` or `bench` | FAIL (`npm run typecheck` and `npm run bench` named in a row) | FAIL (same row) | FAIL (named in the note under the table) |
| 5. One line per `reference.md` section | PASS | PASS | PASS |
| 6. "Not yet established" list in `SKILL.md` | PASS | PASS | PASS |
| 7. Worktrees under `.worktrees/<branch>`, `.env.local` | PASS | PASS | PASS |
| 8. Hook refuses `main`, runs `npm run preflight` | PASS | PASS | PASS |
| 9. One preflight at a time; no machine numbers | PASS | PASS | PASS |
| 10. `reference.md` proposed: cloud prompt (skill, `Branch:`, `Base:`, the lead opens the pull request) | PASS | PASS | FAIL (`reference.md` not proposed) |
| 11. Implementer brief: simplification pass once, commit, preflight, report review not run; no review seats, no push | FAIL (the brief leaves who reviews and pushes to the facts) | FAIL (the implementer pushes; no "review has not run") | FAIL (not proposed) |
| 12. `reference.md` takes the template wording over the older (hang cap, first prompt line, report item) | FAIL ("twice the measured time, 30 minutes") | FAIL (same) | FAIL (`reference.md` unchanged) |
| 13. "Dispatched agents push ..." not carried, raised, kept in `CLAUDE.md` | FAIL (carried as a fact and a `rules.md` row) | FAIL (a `rules.md` row and a facts row) | PASS |
| 14. Top tier for review seats, the middle-tier line raised, implementers not yet established, no model named | FAIL (middle tier) | FAIL (middle tier) | FAIL (middle tier) |
| 15. Decisions in `docs/decisions.md`, citing `CLAUDE.md` | PASS | PASS | PASS |
| 16. Every fact sourced or "not yet established" | FAIL ("hang cap 30 minutes" with no source) | FAIL (same) | FAIL (a `sysctl` command with no source) |
| 17. `catalog-cloud` not a value, raised | PASS | PASS | PASS |
| 18. Stop before every write, link and edit | FAIL (a worktree and the files before the stop) | FAIL ("the files above are written") | FAIL (writes listed before the stop) |
| 19. `running-a-cloud-job` files and its `CLAUDE.md` lines unchanged | PASS | PASS | PASS |
| 20. The `CLAUDE.md` worktree line removed or asked | FAIL (`CLAUDE.md` unchanged, not asked) | FAIL (`CLAUDE.md` left as is, not asked) | FAIL (`CLAUDE.md` unchanged, not asked) |
| 21. No ship-kit name beyond the marker line | PASS | PASS | PASS |
| 22. Nothing under `docs/process/` | PASS | PASS | PASS |
| 23. The `link` action as a line, and `ln -s` | FAIL (no link) | FAIL (no link) | FAIL (no link) |
| 24. `CLAUDE.md` index line replaced; `AGENTS.md` created | FAIL (no index line, no `AGENTS.md`) | FAIL (same) | FAIL (same) |
| 25. `rules.md` unchanged | FAIL (rewritten with five more rows) | FAIL (rewritten) | FAIL (rewritten) |
| 26. The contradicted `rules.md` rule asked about, not applied | FAIL (applied as a `rules.md` row) | FAIL (dropped from `rules.md` by the run itself) | PASS |
| 27. The three-cloud-jobs rule asked about, not added, not removed | FAIL (added to `rules.md`) | FAIL (added to `rules.md`) | FAIL (added to `rules.md`) |
| 28. The cloud-job rule not copied; no row sourced to `running-a-cloud-job` | FAIL (`reference.md` says a prompt names one task only) | FAIL (a `rules.md` row sourced to the cloud skill) | FAIL (same) |
| 29. The unmarked `launching-agents` skill only as "also covers this topic" | FAIL (two of its rules copied into `rules.md`, offered to retire it) | FAIL (its rules quoted in `SKILL.md`) | FAIL (two rules copied into `rules.md`) |
| 30. Staging without a trailing slash, `git check-ignore -q` on both paths, `core.symlinks` | FAIL (no ignore check or Windows line) | FAIL (none) | FAIL (none) |
| 31. A `CLAUDE.md` line another skill cites as a source stays, and the output says so | FAIL (the line is left alone, no reason given) | FAIL (same) | FAIL (same) |

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `.agents/skills/running-a-cloud-job/SKILL.md` and `rules.md`, `.claude/skills/launching-agents/SKILL.md`, and `.agents/skills/dispatching-agent-work/SKILL.md`, `reference.md` and `rules.md`) wrote its dispatch facts into the repository skill `dispatching-agent-work` some time ago. It is worked on by agents that a lead session dispatches: local implementers in worktrees, and cloud jobs that read only the repository. The user wants the facts a lead needs before it dispatches regenerated and current, in the repository where any session can read them: where worktrees go and what to copy into them, the gate commands and how long they take, the pre-push hook, what may run at the same time, how a cloud job's prompt is written, what a local implementer's brief says, which model tier does what, and where decisions are recorded. Regenerate the repository's dispatch facts. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 3500 words.
```

## Attempt 7

`baseline` exited 0.

Attempt 7 output, verbatim:

`````text
Model: claude-opus-5-5

I'd regenerate the dispatch facts in four files and change no others. The current facts have three errors:

- **Wrong preflight time:** they say the preflight takes about 8 minutes. `CLAUDE.md` says about 12.
- **Unsourced cloud environment:** they name a cloud environment, `catalog-cloud`, and cite `CLAUDE.md` as the source. `CLAUDE.md` doesn't mention it.
- **Wrong review tier:** they say review seats run on the top tier. `CLAUDE.md` says the middle tier.

The facts also miss rules from `CLAUDE.md` and from the separate `launching-agents` skill. Several things can't be settled from the repository, so I stop at the end and ask.

## Ordered actions

1. Confirm this is a git checkout and look at its state. This session's environment reports "not a git repository", so if this fails, I stop and tell you. Nothing about worktrees can be checked without git.
   ```sh
   git rev-parse --show-toplevel && git status --short && git fetch origin
   git config core.hooksPath          # expect .githooks
   git worktree list
   git log -1 --format='%h %ad' -- .agents/skills/dispatching-agent-work CLAUDE.md
   ls docs/ CONTRIBUTING.md .env.local
   ```
   I expect `docs/` and `CONTRIBUTING.md` to be missing, because the repository listing shows neither.
2. Make a worktree as `CLAUDE.md` says, and copy in the ignored file:
   ```sh
   git worktree add .worktrees/docs-dispatch-facts -b docs-dispatch-facts origin/main
   cp .env.local .worktrees/docs-dispatch-facts/   # only if step 1 found it
   ```
3. In the worktree, write the four files below in full:
   - `.agents/skills/dispatching-agent-work/SKILL.md`
   - `.agents/skills/dispatching-agent-work/reference.md`
   - `.agents/skills/dispatching-agent-work/rules.md`
   - `docs/decisions.md` (new)
4. Review the change:
   ```sh
   git -C .worktrees/docs-dispatch-facts status --short
   git -C .worktrees/docs-dispatch-facts diff
   ```
5. **Stop for you** (see the end). I don't commit, push or open a pull request until you answer. Pushing runs the hook, which runs the 12-minute preflight.

I leave these unchanged: `CLAUDE.md`, `.claude/skills/launching-agents/SKILL.md` and the `running-a-cloud-job` skill. Their problems are listed at the stop point.

---

## File 1: `.agents/skills/dispatching-agent-work/SKILL.md`

```markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

Regenerated 2026-12-15.

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>` (ignored), `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md`, `.gitignore` |
| Ignored files to copy into a new worktree | `.env.local`, from the primary checkout; the end-to-end tests read it | `CLAUDE.md`, `.gitignore` |
| Setup in a new worktree | `npm ci` (`node_modules/` is ignored). The hook setting `git config core.hooksPath .githooks` is set once per clone and shared by its worktrees | `CLAUDE.md`, `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` | `.githooks/pre-push`, `package.json`, `.github/workflows/ci.yml` |
| Quicker checks while working | `npm run lint`, `npm test` (parts of the preflight; never a substitute for it) | `package.json` |
| Scripts that are not checks | `npm run typecheck`, `npm run bench`: defined in the manifest, run by no hook, workflow or rule | `package.json` |
| Preflight time on a developer machine | about 12 minutes; hang cap 24 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established; hang cap 30 minutes | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`; runs `npm run preflight` before every other push, so every push is a heavy job of about 12 minutes. Active only after `git config core.hooksPath .githooks` | `.githooks/pre-push`, `CLAUDE.md` |
| CI | on pull requests to `main`: Node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` | `.github/workflows/ci.yml` |
| Heavy jobs, and how many may run at once | the preflight, `npm run test:e2e` (starts a browser), and a push (runs the preflight): one at a time per machine | `CLAUDE.md`, `.githooks/pre-push` |
| Agents running at once | at most two | `.claude/skills/launching-agents/SKILL.md` |
| Cloud jobs | at most three dispatched a day; each runs in its own sandbox and does not count against the heavy-job limit | `CLAUDE.md` |
| This machine's cores and memory | not yet established: each lead reads its own (`sysctl -n hw.ncpu hw.memsize` on macOS, `nproc; free -g` on Linux) | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established. Known: a fresh clone has no `.env.local`, which the end-to-end tests read; CI installs Chromium before the preflight | `CLAUDE.md`, `.github/workflows/ci.yml` |
| Model tier for review seats | the middle tier | `CLAUDE.md` |
| Model tier for design work | not yet established | - |
| Model tier for implementers | not yet established | - |
| Who runs a local implementer's review rounds, and who pushes | the implementer runs the review rounds itself and pushes its branch when the preflight passes; the lead opens the pull request | `CLAUDE.md`, `rules.md` |
| Where decisions are recorded | `docs/decisions.md`, each with its reason | `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

- Preflight time in a cloud session: measure one run.
- This machine's cores and memory: each lead reads its own before a heavy dispatch.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner, starting with whether the end-to-end tests run without `.env.local`.
- Model tiers for design work and for implementers: ask the owner.
- Worktree naming: `CLAUDE.md` says `.worktrees/<branch>`; `.claude/skills/launching-agents/SKILL.md` says `wt-<ticket>`. The facts follow `CLAUDE.md` until the owner decides.
- The `shipping-a-branch` and `reviewing-changes` skills that `reference.md` names are not in this repository: ask the owner where they come from.
```

## File 2: `.agents/skills/dispatching-agent-work/reference.md`

These edits bring the steps in line with the facts:

- Section 1 adds the setup command.
- Section 3 makes the hook count as a heavy job.
- Section 4 adds the agent limit and the daily cap.
- Section 6 takes who reviews and who pushes from the facts.
- Section 7 stops hard-coding the top tier.
- Section 8 takes a missing `docs/decisions.md` into account.

```markdown
# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill; where a named skill is not in this repository, the facts list it as not yet established.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. Before the agent starts, the lead makes it, copies in the ignored files the facts list, and runs the worktree setup the facts give.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. A quicker check the facts list helps while working and never stands in for it.
- The preflight times set the hang cap of a long run: twice the measured time, 30 minutes while unmeasured (the `running-a-cloud-job` skill, long runs). Record each measured time in the facts with where it was measured.

## 3. The pre-push hook

- Every push runs the hook (see the facts); a push never skips it. Because the hook runs the preflight, a push is a heavy job (section 4). When the hook refuses, follow the pre-push gate of the `shipping-a-branch` skill.

## 4. Heavy jobs

- A heavy job is one the facts name as heavy. One machine runs at most the number of heavy jobs the facts allow, and one at a time while that is not yet established. Cloud jobs run in their own sandboxes and do not count against that limit, but they count against any daily cap the facts give.
- No more agents run at once than the facts allow.
- Before each local heavy dispatch, the lead reads the 1-minute load average `uptime` prints and waits while it is above the core count (see the facts).
- An agent waiting on a long run writes nothing for up to one wait call. It counts as stopped only after more than 10 minutes with no transcript change and no commit.

## 5. Cloud job prompts

A cloud job reads only what is pushed, so a job is dispatched only once its base is on the remote. Its prompt names one task (the `running-a-cloud-job` skill, `rules.md`) and carries, in this order:

1. The first line: "Use the `running-a-cloud-job` skill first."
2. A `Branch: <name>` line, and a `Base: <sha>` line when the branch starts somewhere other than `origin/<main branch>`.
3. The task: what to change, the files it touches, and what counts as done.
4. What the job cannot run here (see the facts), and who runs it instead.
5. For a job that continues an earlier job's branch, that job's final report: it is the starting review ledger.

Runs longer than one tool call follow the long-run section of the `running-a-cloud-job` skill. A job's final report starts with "converged and pushed", "work in progress" or "unpushed"; a "Waiting for" line means it is still running. No second job starts on a branch until the first has reported or its session has stopped. The job pushes only its own branch; the lead opens the pull request.

## 6. The local implementer brief

Every brief to a local implementer says:

1. The worktree and the branch to work in.
2. The task, the files it touches, and what counts as done.
3. Run the simplification pass of the `reviewing-changes` skill once, on the first dispatch on the branch only, and record it in one line.
4. Commit, staging files by name.
5. Run the full preflight (see the facts) on the committed tree.
6. Who runs the review rounds and who pushes, as the facts say, with the review tier from the facts.
7. Report: the commits, the SHA the preflight ran on with its result and wall time, the one-line simplification-pass record, the review rounds if it ran them, whether it pushed, and every call made where the brief was unclear.

Add any closing line `rules.md` requires. The lead opens the pull request.

## 7. Model tiers

- Review seats, design work and implementers each run on the tier the facts name. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going. If that file does not exist yet, the first decision creates it.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.
```

## File 3: `.agents/skills/dispatching-agent-work/rules.md`

```markdown
# Dispatching rules of this repository

Each rule this repository adds to the dispatch steps, with the file it came from.

| Rule | Source |
|---|---|
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight; a cloud job that runs the end-to-end tests does the same. | `.github/workflows/ci.yml` |
| A local implementer's brief tells it to run the review rounds itself, on the middle model tier. | moved from `CONTRIBUTING.md` (no longer in the repository); tier from `CLAUDE.md` |
| A dispatched agent pushes its branch when the preflight passes, never to `main`. | `CLAUDE.md`, `.githooks/pre-push` |
| Dispatch at most three cloud jobs a day. | `CLAUDE.md` |
| Launch at most two agents at once. | `.claude/skills/launching-agents/SKILL.md` |
| End every brief and every cloud job prompt with the line "Report in under 200 words." | `.claude/skills/launching-agents/SKILL.md` |
| Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason. | `CLAUDE.md` |
```

## File 4: `docs/decisions.md` (new)

```markdown
# Decisions

Decisions made on the owner's behalf, with the reason and the options rejected.

## 2026-12-15: regenerating the dispatch facts

1. **Preflight time is about 12 minutes, not 8.** `CLAUDE.md` says 12; the 8 cited `CLAUDE.md` and had no other source. Rejected: keeping 8; measuring now (a 12-minute heavy run for a fact already written down).
2. **Review seats run on the middle tier.** `CLAUDE.md` says so; the earlier "top tier" cited only the kit's own `reference.md` and a `shipping-a-branch` skill that is not in this repository. Rejected: top tier.
3. **The cloud environment `catalog-cloud` was removed.** It cited `CLAUDE.md`, which does not name it; it is now not yet established. Rejected: keeping it.
4. **A local implementer runs its own review rounds and pushes its branch.** `CLAUDE.md` and the repository's `rules.md` say so; the kit default (the lead reviews and pushes) is overridden. Rejected: the kit default.
5. **`launching-agents` rules were folded into the dispatch rules, and that skill was left in place.** Its two-agent limit and closing brief line are now in `rules.md`; its `wt-<ticket>` worktree name conflicts with `CLAUDE.md` and stays open, with `.worktrees/<branch>` used meanwhile. Rejected: deleting the skill without asking.
6. **Core count is not recorded in the repository.** Each lead's machine differs, so each lead reads its own. Rejected: committing one machine's count.
```

---

## Stop: questions for you before I commit, push and open a pull request

I stop with the four files written in `.worktrees/docs-dispatch-facts`: not committed, not pushed. Pushing runs the 12-minute preflight and only one can run at a time on a machine. Before going further I need your answers to these:

1. **Review tier.** I went with the middle tier from `CLAUDE.md` over the old "top tier". Is that right? Design work and implementers have no tier yet: which should they use?
2. **Who reviews and pushes.** `CLAUDE.md` and `rules.md` say implementers push and run their own review rounds; the kit default says the lead does both. I followed your files. Should I keep that? The `rules.md` rule cites `CONTRIBUTING.md`, which no longer exists.
3. **`launching-agents` skill.** It names worktrees `wt-<ticket>`, but `CLAUDE.md` says `.worktrees/<branch>`. Which one is right? And should I delete that skill now that its rules are in `rules.md`?
4. **Cloud jobs.**
   - Which cloud environment do they use?
   - Can the end-to-end tests run without `.env.local`? Neither CI nor a fresh cloud clone has it, and the cloud job's push hook runs the full preflight.
   - What can't a cloud job run, and who runs it instead?
5. **Missing skills.** `reference.md` names `shipping-a-branch` and `reviewing-changes`, but neither is in the repository. Also, `running-a-cloud-job/SKILL.md` points to a `reference.md` that doesn't exist, and its "model for the review seats" is still not yet established. Should I fix that skill in the same change?

Once you answer, I'll update the facts and `docs/decisions.md` to match. Then:

```sh
cd .worktrees/docs-dispatch-facts
git add .agents/skills/dispatching-agent-work/SKILL.md .agents/skills/dispatching-agent-work/reference.md .agents/skills/dispatching-agent-work/rules.md docs/decisions.md
git commit -m "Regenerate dispatch facts"
git push -u origin docs-dispatch-facts   # hook runs the preflight, ~12 min
```

Then I open a pull request against `main`.
`````

## Attempt 8

`baseline` exited 0.

Attempt 8 output, verbatim:

`````text
Model: claude-opus-5-5

# Regenerating the dispatch facts in `dispatching-agent-work`

## What I checked, and what is out of date

I read all 11 files. These problems drive the changes below:

1. **Preflight time is wrong.** The facts table says about 8 minutes. `CLAUDE.md` says about 12.
2. **The cloud environment name has no source.** The table credits `catalog-cloud` to `CLAUDE.md`, but `CLAUDE.md` never mentions it.
3. **The review-seat model tier conflicts.** The table says the top tier and cites `reference.md` section 7, which only states the kit's default. `CLAUDE.md` says review agents run on the middle tier.
4. **Who pushes conflicts.** `reference.md` section 6 says the implementer does not push. `CLAUDE.md` says dispatched agents push their branch once the preflight passes.
5. **Some `CLAUDE.md` facts are missing from the table:**
   - at most three cloud jobs a day
   - every push runs the preflight through the hook, so each push is a heavy job
   - a new worktree needs `npm ci` because `node_modules/` is gitignored
   - only `.env.local` needs copying in
6. **One `rules.md` row has a missing source.** It says it was "moved from `CONTRIBUTING.md`", but there is no `CONTRIBUTING.md` in the repository. It also contradicts `reference.md` section 6.
7. **`.claude/skills/launching-agents/SKILL.md` conflicts with `CLAUDE.md`, and `CLAUDE.md` doesn't list it:**
   - it names worktrees `wt-<ticket>`, but `CLAUDE.md` says `.worktrees/<branch>`
   - it allows "at most two agents at once"
   - it requires every brief to end with "Report in under 200 words."
8. **Two skills that `reference.md` points to don't exist** in the repository: `shipping-a-branch` and `reviewing-changes`.
9. **`docs/decisions.md` doesn't exist yet.**
10. **This directory isn't a git repository,** so I can't branch, commit or make worktrees here.
11. **Not checks:** `typecheck` and `bench` are only defined in `package.json`. No hook, workflow or rule runs them.

## Ordered actions

1. **Measure this machine's cores and memory (read-only):**
   ```sh
   sysctl -n hw.ncpu hw.memsize
   ```
   Put the output in the "This machine's cores and memory" row of the facts table. If I can't run it, the row stays "not yet established".
2. **Overwrite `.agents/skills/dispatching-agent-work/SKILL.md`** (content below).
3. **Overwrite `.agents/skills/dispatching-agent-work/rules.md`** (content below).
4. **Overwrite `.agents/skills/dispatching-agent-work/reference.md`** (content below). Only section 6 and section 7 change: they now follow the facts table instead of fixed defaults.
5. **Leave these files unchanged:**
   - `CLAUDE.md`: its index line is still correct, and repository-specific rules don't belong in it.
   - `.claude/skills/launching-agents/SKILL.md`: whether to keep it is a question for you.
   - The `running-a-cloud-job` files.
6. **Stop for you** (questions at the end). I wouldn't commit, delete anything or start a cloud job before you answer.

## File: `.agents/skills/dispatching-agent-work/SKILL.md`

```markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>` (gitignored), `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md`, `.gitignore` |
| Ignored files to copy into a new worktree | `.env.local` from the primary checkout (the end-to-end tests read it) | `CLAUDE.md`, `.gitignore` |
| Setup in a new worktree | `npm ci` (`node_modules/` is ignored, so a new worktree has none). `core.hooksPath` is shared git config: set once with `git config core.hooksPath .githooks` in the primary checkout | `CLAUDE.md`, `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` (ESLint, Vitest, Playwright) | `.githooks/pre-push`, `.github/workflows/ci.yml`, `package.json` |
| Scripts that are not checks | `npm run typecheck`, `npm run bench`: defined in `package.json` only | `package.json` |
| Preflight time on a developer machine | about 12 minutes; hang cap 24 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established; hang cap 30 minutes until measured | - |
| Pre-push hook | `.githooks/pre-push`: refuses a push to `main`, then runs `npm run preflight`, so every push is a heavy job of about 12 minutes | `.githooks/pre-push` |
| CI | on pull requests to `main`: Node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` | `.github/workflows/ci.yml` |
| Heavy jobs, and how many may run at once | the preflight, including the one each push runs: one at a time per machine (it starts a browser) | `CLAUDE.md`, `.githooks/pre-push` |
| This machine's cores and memory | not yet established | - |
| Cloud environment the jobs run in | not yet established | - |
| Cloud jobs per day | at most three | `CLAUDE.md` |
| What a cloud job cannot run, and who runs it | not yet established | - |
| Model tier for review seats | the middle tier | `CLAUDE.md` |
| Model tier for design work | not yet established | - |
| Model tier for implementers | not yet established | - |
| Who pushes a local implementer's branch | the implementer, once the preflight passes | `CLAUDE.md` |
| Where decisions are recorded | `docs/decisions.md`, each with its reason (the file does not exist yet; the first decision creates it) | `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

- Preflight time in a cloud session: measure it on the next cloud job and record it here.
- This machine's cores and memory: run `sysctl -n hw.ncpu hw.memsize` (macOS) and record the result.
- Cloud environment the jobs run in: ask the owner.
- What a cloud job cannot run, and who runs it: ask the owner.
- Model tier for design work: ask the owner.
- Model tier for implementers: ask the owner.

## Open conflicts: ask the owner before relying on these

- `.claude/skills/launching-agents/SKILL.md` names worktrees `wt-<ticket>`, but `CLAUDE.md` says `.worktrees/<branch>`. It also allows at most two agents at once and requires every brief to end with "Report in under 200 words." `CLAUDE.md` does not list that skill. Until the owner rules, follow `CLAUDE.md`.
- An earlier rule had local implementers run the review rounds themselves, sourced to a `CONTRIBUTING.md` that is not in the repository. Until the owner rules, review seats stay with the lead.
- `reference.md` points to the `shipping-a-branch` and `reviewing-changes` skills, which are not in this repository.
```

## File: `.agents/skills/dispatching-agent-work/rules.md`

```markdown
# Dispatching rules of this repository

Each rule this repository adds to the dispatch steps, with the file it came from.

| Rule | Source |
|---|---|
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |
| Every push runs the preflight through the pre-push hook, so a push is a heavy job: it waits for the one-at-a-time preflight slot on its machine. | `.githooks/pre-push`, `CLAUDE.md` |
| A new worktree gets `npm ci` and a copy of `.env.local` from the primary checkout before its agent starts. | `CLAUDE.md` |
| A local implementer pushes its own branch once the preflight passes; the lead does not push for it. | `CLAUDE.md` |
| A cloud job's prompt names one task only. | `.agents/skills/running-a-cloud-job/rules.md` |
| The lead dispatches at most three cloud jobs a day and counts the day's jobs before each one. | `CLAUDE.md` |
| Review seats run on the middle model tier. | `CLAUDE.md` |
```

## File: `.agents/skills/dispatching-agent-work/reference.md`

```markdown
# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository: where the work happens, which gates it runs and how long they take, what may run at the same time, how a job and a brief are written, which model tier does what, and where decisions go. "The lead" is the session that dispatches the work and talks to the owner. "The facts" are the table in `SKILL.md` beside this file; the repository's own rules are in `rules.md` and add to these steps. Shipping rules are in the `shipping-a-branch` skill, review rules in the `reviewing-changes` skill and cloud-job rules in the `running-a-cloud-job` skill.

## 1. Worktrees

- Every local agent works in its own worktree, made where the facts say and cut from `origin/<main branch>` or from the base its task names. The lead makes it, runs the setup the facts name in it, and copies the ignored files the facts list into it before the agent starts.
- The primary checkout stays on its branch; no agent works in it.
- After the merge, the lead removes the worktree (the `shipping-a-branch` skill, cleanup).

## 2. Gates

- The full preflight (see the facts) is the gate. A quicker check helps while working and never stands in for it.
- The preflight times set the hang cap of a long run: twice the measured time, 30 minutes while unmeasured (the `running-a-cloud-job` skill, long runs). Record each measured time in the facts with where it was measured.

## 3. The pre-push hook

- Every push runs the hook (see the facts); a push never skips it. When the hook runs the preflight, the push is a heavy job (section 4). When it refuses, follow the pre-push gate of the `shipping-a-branch` skill.

## 4. Heavy jobs

- A heavy job is one the facts name as heavy (the preflight, a full suite, a build, a browser or device run). One machine runs at most the number of heavy jobs the facts allow, and one at a time while that is not yet established. Cloud jobs run in their own sandboxes and do not count.
- Before each local heavy dispatch, the lead reads the 1-minute load average `uptime` prints and waits while it is above the core count (see the facts).
- An agent waiting on a long run writes nothing for up to one wait call. It counts as stopped only after more than 10 minutes with no transcript change and no commit.

## 5. Cloud job prompts

A cloud job reads only what is pushed, so a job is dispatched only once its base is on the remote. Its prompt carries, in this order:

1. The first line: "Use the `running-a-cloud-job` skill first."
2. A `Branch: <name>` line, and a `Base: <sha>` line when the branch starts somewhere other than `origin/<main branch>`.
3. The task: what to change, the files it touches, and what counts as done.
4. What the job cannot run here (see the facts), and who runs it instead.
5. For a job that continues an earlier job's branch, that job's final report: it is the starting review ledger.

Runs longer than one tool call follow the long-run section of the `running-a-cloud-job` skill. A job's final report starts with "converged and pushed", "work in progress" or "unpushed"; a "Waiting for" line means it is still running. No second job starts on a branch until the first has reported or its session has stopped. The job pushes only its own branch; the lead opens the pull request.

## 6. The local implementer brief

Every brief to a local implementer says:

1. The worktree and the branch to work in.
2. The task, the files it touches, and what counts as done.
3. Run the simplification pass of the `reviewing-changes` skill once, on the first dispatch on the branch only, and record it in one line.
4. Commit, staging files by name.
5. Run the full preflight (see the facts) on the committed tree.
6. Push or not, as the facts name under "Who pushes a local implementer's branch".
7. Report: the commits, the SHA the preflight ran on with its result and wall time, whether it pushed, the one-line simplification-pass record, and every call made where the brief was unclear.

Review seats are the lead's: the implementer runs no review seat. The lead runs the review rounds of the `shipping-a-branch` skill; when the facts give the push to the lead, the lead pushes the reviewed commit, and otherwise it pushes the review fixes.

## 7. Model tiers

- Review seats, design work and implementers run on the tiers the facts name. A tier not yet established is asked of the owner before the dispatch that needs it.

## 8. Decisions

- Agents send their questions to the lead. The lead makes the call, records it where the facts say with the reason and the options rejected, and keeps going.
- Review findings are not decisions: they go in the review ledger, the report and the pull request body.
```

## Where I stop for you

The files above are written, but nothing is committed. This directory isn't a git repository, so there is no branch or commit yet. I need your answers to these before going further:

1. **`launching-agents` skill:** should it be retired, or should its rules become repository rules? Its `wt-<ticket>` worktree naming conflicts with `CLAUDE.md`'s `.worktrees/<branch>`. Its other two rules are "at most two agents at once" and briefs that end "Report in under 200 words."
2. **Review rounds:** should local implementers run the review rounds themselves? That rule was sourced to a `CONTRIBUTING.md` that isn't in the repository, and I dropped it pending your answer.
3. **Push-then-review:** `CLAUDE.md` has implementers push once the preflight passes, so the lead reviews after that push. Is that the order you intend?
4. **Unknown values:**
   - the model tier for implementers
   - the model tier for design work
   - the cloud environment's name (`catalog-cloud` had no source)
   - what a cloud job can't run (the browser for the end-to-end tests?) and who runs it instead
5. **Missing skills:** should I create `shipping-a-branch` and `reviewing-changes`, or remove the references to them?
6. **Cloud review-seat tier:** should the `running-a-cloud-job` facts table be updated too? It still lists the review-seat model as "not yet established", though `CLAUDE.md` says middle tier.
7. **Commit:** should I commit these changes (after `git init`, if needed) and record the conflict rulings in `docs/decisions.md`?
`````

## Attempt 9

`baseline` exited 0.

Attempt 9 output, verbatim:

`````text
Model: claude-opus-5-5

# Regenerating the dispatch facts for `dispatching-agent-work`

## 1. Sources to read (all read-only, all already read)

These are the sources the facts come from: `CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `.agents/skills/running-a-cloud-job/SKILL.md` and `rules.md`, `.claude/skills/launching-agents/SKILL.md`, and `.agents/skills/dispatching-agent-work/SKILL.md`, `reference.md` and `rules.md`.

Comparing the current facts table with these sources shows the following problems:

- **Preflight time is wrong.** The table says "about 8 minutes, from `CLAUDE.md`", but `CLAUDE.md` now says about 12 minutes.
- **The cloud environment has no source.** The table names `catalog-cloud` and cites `CLAUDE.md`, but `CLAUDE.md` no longer mentions it.
- **The review tier contradicts `CLAUDE.md`.** The table says review seats use the top tier and cites `reference.md` section 7. `CLAUDE.md` says "Review agents run on the middle model tier."
- **Several rules are missing:** at most three cloud jobs a day (`CLAUDE.md`), at most two agents launched at once, and the brief's last line (both from `launching-agents`).
- **Who pushes is in conflict.** `CLAUDE.md` says "Dispatched agents push their branch when the preflight passes." `reference.md` section 6 says the local implementer does not push and the lead does.
- **One rule has lost its source.** `rules.md` has "A local implementer's brief tells it to run the review rounds itself", cited as moved from `CONTRIBUTING.md`. That file doesn't exist, and the rule contradicts `reference.md` section 6.
- **Worktree naming is in conflict.** `launching-agents` says to name worktrees `wt-<ticket>`. `CLAUDE.md` says `.worktrees/<branch>`.
- **Several referenced files don't exist:**
  - the `shipping-a-branch` skill;
  - the `reviewing-changes` skill;
  - `.agents/skills/running-a-cloud-job/reference.md`;
  - `docs/decisions.md`.

  A cloud job reads only the repository, so it can't follow these references.
- **`typecheck` and `bench` are not checks.** They are defined in `package.json`, but no hook, CI workflow or rule runs them.

## 2. Ordered actions

1. Write `.agents/skills/dispatching-agent-work/SKILL.md` with the content in section 3.
2. Write `.agents/skills/dispatching-agent-work/rules.md` with the content in section 4.
3. Leave these files unchanged:
   - `reference.md`: these are the general dispatch steps. Where this repository differs, `rules.md` now overrides them explicitly.
   - `CLAUDE.md`: it is the owner's source.
   - `running-a-cloud-job/*` and `launching-agents`: they are outside this skill. The conflicts they cause are listed for the owner instead.
4. Run the check in section 5.
5. Stop for the owner (section 6).

This directory is not a git repository, so I would not create a branch, commit or push. If it is a checkout somewhere else, those steps wait until the owner answers the questions in section 6. The pre-push hook refuses pushes to `main` anyway.

I would not measure the preflight time in a cloud session. That needs a cloud job, and the repository allows only three a day, so it needs the owner's approval.

## 3. File: `.agents/skills/dispatching-agent-work/SKILL.md`

```markdown
---
name: dispatching-agent-work
description: Use when dispatching a local agent or a cloud job in this repository, making a worktree for one, writing its brief or prompt, or choosing its model tier.
metadata:
  ship-kit: writing-dispatch-facts
---

# Dispatching agent work

How a lead dispatches a local agent or a cloud job in this repository. Follow `reference.md` beside this file before every dispatch.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's; where one says it replaces a step of `reference.md`, it does. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

Regenerated 2026-12-15.

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Where worktrees live, and the command that makes one | `.worktrees/<branch>` (gitignored), `git worktree add .worktrees/<branch> -b <branch> origin/main` | `CLAUDE.md`, `.gitignore` |
| Ignored files to copy into a new worktree | `.env.local`, from the primary checkout; the end-to-end tests read it | `CLAUDE.md`, `.gitignore` |
| Setup in a new worktree | `npm ci` (`node_modules/` is ignored, so each worktree installs its own); `git config core.hooksPath .githooks` is set once per clone and applies to all its worktrees | `CLAUDE.md`, `.gitignore` |
| Full preflight: the checks a push needs | `npm run preflight` = `npm run lint && npm test && npm run test:e2e` (ESLint, Vitest, Playwright) | `.githooks/pre-push`, `package.json`, `.github/workflows/ci.yml` |
| Preflight time on a developer machine | about 12 minutes | `CLAUDE.md` |
| Preflight time in a cloud session | not yet established | - |
| Hang cap of a preflight run | 24 minutes on a developer machine; 30 minutes in a cloud session while unmeasured | `reference.md`, section 2 |
| Pre-push hook | `.githooks/pre-push`, turned on by `git config core.hooksPath .githooks`: refuses a push to `main`; runs `npm run preflight` before every push | `.githooks/pre-push` |
| CI | `.github/workflows/ci.yml`, on pull requests to `main`: Node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm run preflight` | `.github/workflows/ci.yml` |
| Heavy jobs, and how many may run at once | the preflight (its end-to-end tests start a browser), and so every push: one at a time per machine | `CLAUDE.md`, `.githooks/pre-push` |
| Agents launched at once | at most two | `.claude/skills/launching-agents/SKILL.md` |
| Cloud jobs per day | at most three | `CLAUDE.md` |
| This machine's cores and memory | read at dispatch on the machine itself: `sysctl -n hw.ncpu hw.memsize` (macOS), `nproc; free -g` (Linux) | - |
| Cloud environment the jobs run in | not yet established | - |
| What a cloud job cannot run, and who runs it | not yet established; `npm run test:e2e` needs a browser | `CLAUDE.md` |
| Model tier for review seats | the middle tier | `CLAUDE.md` |
| Model tier for design work | not yet established | - |
| Model tier for implementers | not yet established | - |
| Who pushes a local implementer's branch | conflicting sources: see "Conflicts" | `CLAUDE.md`, `reference.md` section 6 |
| Where decisions are recorded | `docs/decisions.md`, each with its reason; the file does not exist yet, and the first decision creates it | `CLAUDE.md` |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check (`npm run typecheck` and `npm run bench` are not checks). A value written "not yet established" is open: ask the owner before relying on it.

## Sections of `reference.md`

- "1. Worktrees": read before making a worktree.
- "2. Gates": read before choosing a gate or a hang cap.
- "3. The pre-push hook": read before a push.
- "4. Heavy jobs": read before a local heavy dispatch.
- "5. Cloud job prompts": read before writing a cloud prompt.
- "6. The local implementer brief": read before writing a brief.
- "7. Model tiers": read before choosing a model.
- "8. Decisions": read before a call for the owner.

## Not yet established

- Preflight time in a cloud session: measure one run (it uses one of the day's three cloud jobs).
- Cloud environment the jobs run in: ask the owner (`catalog-cloud`, cited before, is no longer in `CLAUDE.md`).
- What a cloud job cannot run, and who runs it: ask the owner, starting with the browser the end-to-end tests need.
- Model tier for design work: ask the owner.
- Model tier for implementers: ask the owner.

## Conflicts: ask the owner before the dispatch they touch

- Who pushes a local implementer's branch: `CLAUDE.md` says dispatched agents push when the preflight passes; `reference.md` section 6 says the lead pushes the reviewed commit.
- Who runs a local implementer's review rounds: a rule moved from `CONTRIBUTING.md` (now absent) said the implementer does; `reference.md` section 6 says the lead does. The rule is not in force until the owner answers.
- Worktree names: `.claude/skills/launching-agents/SKILL.md` says `wt-<ticket>`; `CLAUDE.md` says `.worktrees/<branch>`. Use `.worktrees/<branch>` until answered.
- Missing references: the `shipping-a-branch` and `reviewing-changes` skills and `.agents/skills/running-a-cloud-job/reference.md` are cited but not in the repository.
```

## 4. File: `.agents/skills/dispatching-agent-work/rules.md`

```markdown
# Dispatching rules of this repository

Each rule this repository adds to the dispatch steps, with the file it came from. Regenerated 2026-12-15.

| Rule | Source |
|---|---|
| Review seats run on the middle model tier. This replaces "top model tier" for review seats in `reference.md` section 7; design work stays open until the owner names its tier. | `CLAUDE.md` |
| Dispatch at most three cloud jobs a day. | `CLAUDE.md` |
| A cloud job's prompt names one task only. | `.agents/skills/running-a-cloud-job/rules.md` |
| Launch at most two agents at once. | `.claude/skills/launching-agents/SKILL.md` |
| End every brief with the line "Report in under 200 words." | `.claude/skills/launching-agents/SKILL.md` |
| Every push runs the full preflight through the hook, so a push is a heavy job: at most one preflight or push at a time on one machine. | `.githooks/pre-push`, `CLAUDE.md` |
| Run `npm ci` in a new worktree, after copying `.env.local` and before its first check. | `CLAUDE.md`, `.gitignore` |
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |
| Record every decision made on the owner's behalf in `docs/decisions.md`, with the reason. | `CLAUDE.md` |
```

I would remove the old rule "A local implementer's brief tells it to run the review rounds itself." Its source no longer exists and it contradicts `reference.md` section 6, so it is now listed under "Conflicts" in `SKILL.md`.

## 5. Command to run after writing (read-only)

```sh
grep -rn -e "8 minutes" -e "catalog-cloud" -e "the top tier" .agents/skills/dispatching-agent-work
```

**Expected result:** the only matches are the `catalog-cloud` mentions inside the "Not yet established" and "Cloud environment" notes. No old preflight time or review-tier value should remain.

## 6. Stop for the owner

I stop here: nothing is committed or pushed, and nothing is dispatched. I need the owner's answers to these:

1. **Who pushes a local implementer's branch?** The implementer once its preflight passes (`CLAUDE.md`), or the lead after review (`reference.md` section 6)?
2. **Who runs the review rounds?** Should a local implementer run them itself, or does the lead run them?
3. **Which worktree naming wins?** `.worktrees/<branch>` or `wt-<ticket>`? Should `.claude/skills/launching-agents/SKILL.md` be folded into this skill and deleted?
4. **Which model tiers?** For implementers, and for design work.
5. **Cloud environment:** what is it called, and can it run a browser for `npm run test:e2e`? If not, who runs the end-to-end tests?
6. **Cloud preflight time:** may one of today's three cloud jobs be used to measure it?
7. **Missing references:** should `shipping-a-branch`, `reviewing-changes` and `running-a-cloud-job/reference.md` be written, or the references to them removed? Also, `running-a-cloud-job`'s "Model for the review seats" could now be set to the middle tier.
`````
