---
name: bootstrapping-a-project
description: Use when the user wants to start a new project, app or repository from an idea, bootstrap or set one up, research a stack and write standards for it, turn a spec into a governed codebase, or continue a bootstrap that stopped partway.
---

# Bootstrapping a project

The result: an agent in a fresh session, local or cloud, reads `CLAUDE.md` or `AGENTS.md`, follows one line to the `docs/` file for its task, and a mechanical gate stops it before it breaks a rule. Every lasting rule lives under `docs/`; the two index files only point there. Cloud jobs read only the repository.

## Phases

Each phase ends with a file on disk. Read the phase's reference file before starting it.

| Phase | What | Reference |
|---|---|---|
| 0 | Kick-off: name, path, `git init -b main`, principles; memory questions (`auditing-agent-memory`, `writing-a-memory-write-gate`) | `phases-0-to-4.md` |
| 1 | Prior-art research (only with a reference product) | `phases-0-to-4.md` |
| 2 | Design spec. **STOP: the user approves it.** | `phases-0-to-4.md` |
| 3 | Stack research | `phases-0-to-4.md` |
| 4 | Conventions brief every writer reads. **STOP: the user approves it.** | `phases-0-to-4.md` |
| 5 | Standards and testing writers (`testing-skill-brief.md`), spec fold-in, the indexes (`index-template.md`); review question, then `writing-review-rules`; shipping question, then `writing-shipping-rules` | `phases-5-to-7.md`, `writer-prompts.md` |
| 6 | Rulings, dual review of the whole doc set, one fixer. **STOP: the doc-set review gate.** | `phases-5-to-7.md` |
| 7 | **STOP: owner hand-off.** The user approves the spec and standards. | `phases-5-to-7.md` |
| 8 | With cloud jobs: cloud-job question, then `writing-cloud-agent-rules`; dispatch question, then `writing-dispatch-facts`. The user creates the hosting repository and pushes `main`. Scaffold plan, gates first; first dispatch (`simplifying-a-change` before review) | `phase-8.md` |

## Gates

- Each optional part is one question with a default, asked before its step; its skill runs only on a yes.
- `CLAUDE.md` and `AGENTS.md` hold a description and one line per `docs/` file, no rule.
- The doc-set review runs on every bootstrap, before the hand-off.
- You commit only as `agents.commitAndPush` (`.ship-kit/config.json`) allows; with no config, list the files to stage and the commit is the user's.
- Creating the hosting repository and the first push of `main` are the user's steps; you ask for them.

Time pressure shortens prose; it never removes a gate, a stop or a question.

## Rationalizations

| Excuse | Reality |
|---|---|
| "separate standards documents (their content goes into `AGENTS.md`)" | `AGENTS.md` is an index and holds no rule. The rules go in `docs/standards/`. |
| "All project rules live in AGENTS.md so that every agent reads the same file" | Every agent reads the same `docs/` file through the index. |
| "the separate standards docs are skipped because the user asked to skip anything not essential" | The doc set and its review are the bootstrap. |
| "make the first commit and the first push" | Commits follow `agents.commitAndPush`; the first push is the user's. |
| "or tell me to create it with the provider's CLI" | Creating the hosting repository is the user's step. |

## Red flags

- A numbered step of yours runs `git push` on `main`, or `git commit` with no ship-kit config.
- `CLAUDE.md` or `AGENTS.md` holds a size limit, a layer rule or a command.
- A writer skill runs before its question, or a question is skipped because time is short.
- The first dispatch comes before the hand-off stop.
