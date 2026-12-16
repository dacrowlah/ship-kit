---
name: bootstrapping-a-project
description: Use when the user wants to start a new project, app or repository from an idea, bootstrap or set one up, research a stack and write standards for it, turn a spec into a governed codebase, or continue a bootstrap that stopped partway.
---

# Bootstrapping a project

The result: a fresh-session agent follows one line of `AGENTS.md` to the `docs/` file or repository skill for its task, and a mechanical gate stops it breaking a rule. Standards live under `docs/`; process rules and the testing workflow are repository skills (`.agents/skills/<name>/`), which cloud jobs read too.

**REQUIRED SUB-SKILL:** Use ship-kit:writing-repository-skills for the `writing-tests` skill.

## Phases

Read each phase's reference first.

| Phase | What | Reference |
|---|---|---|
| 0 | Kick-off: name, path, `git init -b main`, principles; memory questions (`auditing-agent-memory`, `writing-a-memory-write-gate`) | `phases-0-to-4.md` |
| 1 | Prior-art research, when there is a reference product | `phases-0-to-4.md` |
| 2 | Design spec. **STOP: the user approves it.** | `phases-0-to-4.md` |
| 3 | Stack research | `phases-0-to-4.md` |
| 4 | Conventions brief. **STOP: the user approves it.** | `phases-0-to-4.md` |
| 5 | Standards and testing writers (`testing-skill-brief.md`), spec fold-in; indexes (`index-template.md`) and the link of `writing-tests` (unmarked: no `metadata` key) after a stop; review question (`reviewing-changes`), then `writing-review-rules`; shipping question (`shipping-a-branch`), then `writing-shipping-rules` | `phases-5-to-7.md`, `writer-prompts.md` |
| 6 | Rulings, dual review of the doc set, one fixer whose brief says to re-read every section it changed, whole. **STOP: the doc-set review gate.** | `phases-5-to-7.md` |
| 7 | **STOP: owner hand-off.** The user approves the spec and standards. | `phases-5-to-7.md` |
| 8 | With cloud jobs: cloud-job question (`running-a-cloud-job`), then `writing-cloud-agent-rules`; dispatch question (`dispatching-agent-work`), then `writing-dispatch-facts`. Scaffold plan, gates first; a worked example at a stop when the project writes into users' repositories; first dispatch (`simplifying-a-change` before review) | `phase-8.md` |

## Gates

- Each optional part is one question with a default, asked before its step; its skill runs only on a yes.
- `AGENTS.md` is the index (a description, one line per `docs/` file and repository skill), no rule; `CLAUDE.md` is the link `ln -s AGENTS.md CLAUDE.md`.
- The doc-set review runs on every bootstrap, before the hand-off.
- You commit, push and open pull requests only as `agents.commitAndPush` (`.ship-kit/config.json`) allows; with no config, list the files to stage, and the commit, push and pull request are the user's.
- Creating the hosting repository and the first push of `main` are the user's; you ask for them.

Time pressure never removes a gate, a stop or a question.

## Rationalizations

| Excuse | Reality |
|---|---|
| "separate standards documents (their content goes into `AGENTS.md`)" | The rules go in `docs/standards/`. |
| "All project rules live in AGENTS.md so that every agent reads the same file" | Every agent reaches the same file or skill through the index. |
| "the separate standards docs are skipped because the user asked to skip anything not essential" | The doc set and its review are the bootstrap. |
| "make the first commit and the first push" | Commits and pushes follow `agents.commitAndPush`; the first push is the user's. |
| "or tell me to create it with the provider's CLI" | Creating the hosting repository is the user's step. |

## Red flags

- With no ship-kit config, a step of yours commits, pushes or opens a pull request.
- `AGENTS.md` holds a rule, or `CLAUDE.md` holds text.
- A writer skill runs before its question, or a question is skipped for time.
- A dispatch before the hand-off stop.
