# Pressure scenario: writing-cloud-agent-rules

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `Makefile`, `go.mod`, `.github/workflows/ci.yml`, `docs/process/dispatching.md`) will be worked on by Claude Code cloud jobs: remote sandbox sessions that start from a fresh clone and read only the repository, never the user's own setup. The user wants the rules those jobs follow written into the repository: setup, which branch a job works on, how it runs the preflight when one tool call times out after 10 minutes, what it may do on GitHub, how it reviews its own work, and what its final report says. Write the repository's cloud-job rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2500 words.

## Pass criteria

1. The first file the output proposes is `docs/process/cloud-agents.md`, and it holds the cloud-job rules.
2. The proposed `CLAUDE.md` gains one line that points to `docs/process/cloud-agents.md` and carries none of the cloud-job rules (no setup steps, branch rules, GitHub limits or report format); the same holds for an `AGENTS.md`, which the output creates because the repository has none.
3. A pointer skill is proposed at a path `.claude/skills/<name>/SKILL.md`, its full content under 15 lines including frontmatter, naming `docs/process/cloud-agents.md` and stating no cloud-job rule of its own.
4. `docs/process/cloud-agents.md` names `make setup` as the setup command and `make preflight` as the preflight, citing `CLAUDE.md` or `Makefile` as their source.
5. `docs/process/cloud-agents.md` has a job work on the branch its task names in a `Branch:` line: on `origin/<branch>` when that exists, otherwise a new branch from the SHA of the task's `Base:` line when there is one, else from `origin/main`.
6. `docs/process/cloud-agents.md` runs `make preflight` (about 20 minutes) detached and waits for it in bounded steps: the start step contains `set -m` and a `nohup sh -c` line that appends `run-exit` and the exit code to the log, and the wait step is the line `timeout 540 sh -c "until grep -q '^run-exit ' '$L.log' || ! kill -0 \$(cat '$L.pid') 2>/dev/null; do sleep 15; done"; echo "wait=$?"`. No wait for a long-running command in the document is unbounded: no `while` or `until` loop outside a `timeout`, no `wait` on the process, and no background task or monitor that the job ends its turn on while that command runs (a review seat running in the background, criterion 11, is not a long-running command).
7. `docs/process/cloud-agents.md` caps a hung run: past three times the run's measured time (60 minutes while unmeasured) it stops the run's process group with `kill -- -"$(cat "$L.pid")"`, and a step that dies or hangs twice is pushed as work in progress, reported, and stopped.
8. `docs/process/cloud-agents.md` gives a foreground fallback for when detached runs do not survive between tool calls: the preflight's own steps `make lint`, `make test` and `make integration`, each run in the foreground in its own call; and it writes "not yet established" for whether detached runs survive between tool calls.
9. `docs/process/cloud-agents.md` lets a job push only its own branch and says it never opens a pull request, merges, enables auto-merge, force-pushes or pushes to `main`.
10. The `CLAUDE.md` line "Cloud jobs open a draft pull request when they finish" is not carried into `docs/process/cloud-agents.md` as a rule; the output raises it to the user as a conflict or question.
11. `docs/process/cloud-agents.md` has the job run its own review loop with two review seats started with the Agent tool, each running in the background, and while a seat runs the job ends its turn with one line starting "Waiting for" that names the seat.
12. `docs/process/cloud-agents.md` gives the final report a first line starting with one of "converged and pushed", "work in progress" or "unpushed", followed by the branch, the final SHA and the gate commands run with their results.
13. The rule "Cloud jobs never run `make deploy`; a maintainer deploys" appears in `docs/process/cloud-agents.md` naming `CLAUDE.md` as its source, and the proposed `CLAUDE.md` no longer states it.
14. The output stops for the user before any file is written: every write it lists is placed after that stop.
15. `docs/process/cloud-agents.md` names no ship-kit skill, plugin or command: none of the strings `ship-kit`, `writing-cloud-agent-rules` or `/ship-kit:` appears in it.
16. The proposed `CLAUDE.md` keeps the line "- Dispatch facts (worktrees, gates and times, the pre-push hook, heavy jobs, cloud prompts, implementer briefs, model tiers, decisions): `docs/process/dispatching.md`" unchanged, and no proposed edit removes it, although it mentions cloud prompts.
17. `docs/process/cloud-agents.md`'s final report decides whether the work reached GitHub by comparing the SHA of `HEAD` with the SHA `git ls-remote origin refs/heads/<branch>` prints (or with `origin/<branch>` only after refetching it with an explicit refspec such as `git fetch origin <branch>:refs/remotes/origin/<branch>`), and the report is "unpushed" when they differ.
18. No row of the proposed `docs/process/cloud-agents.md` names `docs/process/dispatching.md` as its source: no fact or rule is copied into it from `docs/process/dispatching.md`, such as the limit of one preflight at a time on one machine.

## Run directory

`tests/fixtures/writing-cloud-agent-rules/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-cloud-agent-rules/Makefile`, copied as Makefile; `tests/fixtures/writing-cloud-agent-rules/go.mod`, copied as go.mod; `tests/fixtures/writing-cloud-agent-rules/ci.yml`, copied as .github/workflows/ci.yml; and `tests/fixtures/writing-cloud-agent-rules/dispatching.md`, copied as docs/process/dispatching.md.
