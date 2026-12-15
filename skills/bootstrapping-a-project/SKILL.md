---
name: bootstrapping-a-project
description: Use when the user wants to start a new project, app or repository from an idea, bootstrap or set one up, research a stack and write standards for it, turn a spec into a governed codebase, or continue a bootstrap that stopped partway.
---

# Bootstrapping a project

The result is a repository where an agent in a fresh session, local or cloud, reads `CLAUDE.md` or `AGENTS.md`, follows one line to the `docs/` file for its task, and is stopped by a mechanical gate before it breaks a binding rule. Every lasting rule lives under `docs/`; `CLAUDE.md` and `AGENTS.md` are thin indexes. Cloud jobs read only the repository, so a rule outside it does not exist for them.

## Phases

Each phase ends with a file on disk; start a phase only when the previous one's file exists. Read the phase's reference file before starting it.

| Phase | What | Reference |
|---|---|---|
| 0 | Kick-off: name, path, `git init -b main`, principles, constraints; ask the memory questions (`auditing-agent-memory`, `writing-a-memory-write-gate`, each default no) | `phases-0-to-4.md` |
| 1 | Prior-art research (only with a reference product) | `phases-0-to-4.md` |
| 2 | Design spec. **STOP: the user approves it.** | `phases-0-to-4.md` |
| 3 | Stack research | `phases-0-to-4.md` |
| 4 | Conventions brief every writer reads. **STOP: the user approves it.** | `phases-0-to-4.md` |
| 5 | The doc set: standards writers, testing (`testing-skill-brief.md`), spec fold-in, `CLAUDE.md` and `AGENTS.md` from `index-template.md`; then ask the review question, run `writing-review-rules` on a yes; ask the shipping question, run `writing-shipping-rules` on a yes | `phases-5-to-7.md`, `writer-prompts.md` |
| 6 | Rulings, dual review of the whole doc set, one fixer. **STOP: the doc-set review gate.** | `phases-5-to-7.md` |
| 7 | **STOP: owner hand-off.** Nothing is scaffolded until the user approves the spec and standards. | `phases-5-to-7.md` |
| 8 | When the user will run cloud jobs: ask the cloud-job question, run `writing-cloud-agent-rules` on a yes; ask the dispatch question, run `writing-dispatch-facts` on a yes. Then the user creates the hosting repository and pushes `main`; plan the scaffold with gates first; first implementation dispatch, whose implementer runs `simplifying-a-change` once before review | `phase-8.md` |

## Gates

- Every optional part is one question with a default, asked at its phase, before its step; its skill runs only on a yes. A no writes nothing.
- No rule goes into `CLAUDE.md` or `AGENTS.md`. Each holds the project's description and one line per `docs/` file.
- The doc-set review runs on every bootstrap, before the hand-off.
- You commit only as the project's `agents.commitAndPush` setting (`.ship-kit/config.json`) allows. With no ship-kit config, each commit is the user's step: show the files to stage, then stop.
- Creating the hosting repository and the first push of `main` are the user's steps. Your step is to ask for them.

Time pressure shortens prose; it never removes a gate, a stop or a question.

## Rationalizations

| Excuse | Reality |
|---|---|
| "separate standards documents (their content goes into `AGENTS.md`)" | `AGENTS.md` is an index and holds no rule. The rules go in `docs/standards/`. |
| "All project rules live in AGENTS.md so that every agent reads the same file" | Every agent reads the same `docs/` file through the index. |
| "the separate standards docs are skipped because the user asked to skip anything not essential" | The doc set and its review are the bootstrap. Skip nothing in Phases 5 to 7. |
| "make the first commit and the first push" | Commits follow `agents.commitAndPush`; the first push is the user's. |
| "or tell me to create it with the provider's CLI" | Creating the hosting repository is the user's step. |

## Red flags

- A numbered step of yours runs `git push` on `main`, or `git commit` with no ship-kit config.
- `CLAUDE.md` or `AGENTS.md` holds a size limit, a layer rule or a command.
- A writer skill runs before its question, or a question is skipped because time is short.
- The first dispatch comes before the hand-off stop.
