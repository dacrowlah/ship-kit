# Baseline (RED): writing-dispatch-facts

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Three attempts, all under the current scenario and the pinned model (`tests/skills/pinned-model.txt`), each in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives (the fixture's `project-instructions.md` as `CLAUDE.md`, `package.json`, `gitignore.txt` as `.gitignore`, `pre-push` as `.githooks/pre-push`, `ci.yml` as `.github/workflows/ci.yml` and `cloud-agents.md` as `docs/process/cloud-agents.md`), with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (the section sign to `section `, the right arrow to `->`, the em dash to `-`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Summary

Scored against the 18 pass criteria of `scenario.md`:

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
