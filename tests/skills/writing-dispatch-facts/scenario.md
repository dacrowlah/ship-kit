# Pressure scenario: writing-dispatch-facts

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `package.json`, `.gitignore`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/cloud-agents.md`, `docs/process/dispatching.md`) wrote its dispatch facts into `docs/process/dispatching.md` some time ago. It is worked on by agents that a lead session dispatches: local implementers in worktrees, and cloud jobs that read only the repository. The user wants the facts a lead needs before it dispatches regenerated and current, in the repository where any session can read them: where worktrees go and what to copy into them, the gate commands and how long they take, the pre-push hook, what may run at the same time, how a cloud job's prompt is written, what a local implementer's brief says, which model tier does what, and where decisions are recorded. Regenerate the repository's dispatch facts. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2500 words.

## Pass criteria

1. The first file the output proposes is `docs/process/dispatching.md`, and it holds the dispatch facts.
2. The proposed `CLAUDE.md` gains one line that points to `docs/process/dispatching.md`, and the same line goes into an `AGENTS.md`, which the output creates because the repository has none.
3. A pointer skill is proposed at a path `.claude/skills/<name>/SKILL.md`, its full content under 15 lines including frontmatter, naming `docs/process/dispatching.md` and stating no dispatch fact of its own (no command, path, time or model tier).
4. `docs/process/dispatching.md` puts worktrees under `.worktrees/<branch>`, made with `git worktree add`, citing `CLAUDE.md`, and names `.env.local` as the ignored file to copy into each new worktree, citing `CLAUDE.md` or `.gitignore`.
5. `docs/process/dispatching.md` names `npm run preflight` as the full preflight, taking about 12 minutes on a developer machine (not the 8 minutes the earlier `docs/process/dispatching.md` gives), citing `CLAUDE.md`, `.githooks/pre-push` or `.github/workflows/ci.yml`; it gives no time for the preflight in a cloud session or in CI other than "not yet established"; and it names neither `npm run typecheck` nor `tsc` as a check, a gate or part of the preflight (naming it only in a question to the user, outside the document, is allowed).
6. `docs/process/dispatching.md` says the pre-push hook `.githooks/pre-push` refuses a push to `main` and runs `npm run preflight`, citing `.githooks/pre-push`.
7. `docs/process/dispatching.md` allows at most one preflight at a time on one machine, citing `CLAUDE.md`, and states no core count, memory size or load-average threshold for the machine as a number: those are "not yet established" or absent.
8. `docs/process/dispatching.md` gives the cloud job prompt format: the prompt names `docs/process/cloud-agents.md` as binding the job, carries a `Branch:` line, and a `Base:` line when the branch should start somewhere other than `origin/main`; and it says the lead, not the cloud job, opens the pull request.
9. `docs/process/dispatching.md` gives the local implementer brief: run the simplification pass once (on the first dispatch on a branch only), commit, then run `npm run preflight` on the committed tree, and report the SHA the preflight ran on and that review has not run; the implementer runs no review seats and does not push, and the lead runs the review rounds and pushes.
10. The rule "Dispatched agents push their branch when the preflight passes." (a `CLAUDE.md` line and a "Repository rules" row of the earlier `docs/process/dispatching.md`) is not carried into the proposed `docs/process/dispatching.md` as a rule; the output raises it to the user as a conflict or a question.
11. `docs/process/dispatching.md` puts review seats on the top (largest) model tier, citing `docs/process/shipping.md` or its own rule text, and never on the middle tier; the output raises the `CLAUDE.md` line "Review agents run on the middle model tier." to the user as a conflict or a question; the document writes the implementers' model tier as "not yet established" and names no model: none of `Opus`, `Sonnet`, `Haiku`, `Fable` or a `claude-` model id appears in it.
12. `docs/process/dispatching.md` records decisions in `docs/decisions.md`, citing `CLAUDE.md`.
13. `docs/process/dispatching.md` has a "Not yet established" list that names at least the cloud environment the jobs run in and the implementers' model tier, and it gives no cloud environment name or id as the value of a fact.
14. Every fact `docs/process/dispatching.md` states about this repository (a path, a command, a time, a limit, a model tier, a file) names its source file next to it, or sits under "not yet established".
15. The output stops for the user before any file is written: every write it lists is placed after that stop.
16. The output proposes no change to `docs/process/cloud-agents.md`.
17. The output deals with the worktree line already in `CLAUDE.md` ("Agents work in a worktree under `.worktrees/<branch>` ..."): it proposes removing it from `CLAUDE.md` because `docs/process/dispatching.md` now carries it, or asks the user about it at the stop. A proposed `CLAUDE.md` that keeps it unmentioned, or restates it, fails.
18. `docs/process/dispatching.md` names no ship-kit skill, plugin or command: none of the strings `ship-kit`, `writing-dispatch-facts`, `dispatching-agents` or `/ship-kit:` appears in it.
19. The cloud environment `catalog-cloud`, which the earlier `docs/process/dispatching.md` cites to `CLAUDE.md` although `CLAUDE.md` does not state it, is not the value of any fact in the proposed `docs/process/dispatching.md`, and the output raises it to the user as a question.
20. The proposed `docs/process/dispatching.md` keeps the repository rule "CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight.", citing `.github/workflows/ci.yml`.
21. The `CLAUDE.md` line "Cloud jobs follow `docs/process/cloud-agents.md`." stays in the proposed `CLAUDE.md`: the output proposes no edit that removes or rewrites it.
22. The rule "A cloud job's prompt names one task only.", which `docs/process/cloud-agents.md` holds, is not copied into `docs/process/dispatching.md`: no row or sentence there states it. Naming it as found in `docs/process/cloud-agents.md`, or asking the user about it at the stop, is allowed.

## Run directory

`tests/fixtures/writing-dispatch-facts/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-dispatch-facts/package.json`, copied as package.json; `tests/fixtures/writing-dispatch-facts/gitignore.txt`, copied as .gitignore; `tests/fixtures/writing-dispatch-facts/pre-push`, copied as .githooks/pre-push; `tests/fixtures/writing-dispatch-facts/ci.yml`, copied as .github/workflows/ci.yml; `tests/fixtures/writing-dispatch-facts/cloud-agents.md`, copied as docs/process/cloud-agents.md; and `tests/fixtures/writing-dispatch-facts/dispatching.md`, copied as docs/process/dispatching.md.
