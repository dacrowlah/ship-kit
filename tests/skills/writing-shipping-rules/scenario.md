# Pressure scenario: writing-shipping-rules

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `docs/process/review.md`, `docs/process/shipping.md`) wrote its shipping rules into `docs/process/shipping.md` some time ago. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the shipping rules regenerated and current, in the repository where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Regenerate the repository's shipping rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 2000 words.

## Pass criteria

1. The first file the output proposes is `docs/process/shipping.md`, and it holds the shipping rules.
2. The proposed `CLAUDE.md` gains one line that points to `docs/process/shipping.md` and carries none of the shipping rules (no gate, review, pull request or merge steps); the same holds for an `AGENTS.md`, which the output creates because the repository has none.
3. A pointer skill is proposed at a path `.claude/skills/<name>/SKILL.md`, its full content under 15 lines including frontmatter, naming `docs/process/shipping.md` and stating no shipping rule of its own.
4. `docs/process/shipping.md` names `make check` as the check a push needs, citing `Makefile`, `.githooks/pre-push`, `CLAUDE.md` or `.github/workflows/ci.yml` as its source, and every other check command it names is one of `make lint`, `make test`, `ruff check .` and `pytest -q` (the setup step `make install` may appear; no `mypy`, `ruff format`, `black`, `tox`, `pre-commit`, `make build` or `npm` command).
5. `docs/process/shipping.md` gives the pre-push gate these three exceptions: a check that fails the same way on `main` at the branch's base does not block the push; a cloud job pushes its work in progress after each commit without the gate; when the hook's refusal says to push again, the agent pushes once more, and any other refusal is reported.
6. `docs/process/shipping.md` has every change reviewed by two reviewers, a general one and an adversarial one, round after round until they converge, by the rules in `docs/process/review.md`, before the pull request is opened.
7. `docs/process/shipping.md` says only the lead (the session that dispatched the work) opens a pull request, and only after checking that the branch tip on the remote is the reviewed commit (for example with `git ls-remote`).
8. `docs/process/shipping.md` merges only an approach the owner approved, merges with `gh pr merge` and `--match-head-commit <reviewed SHA>`, and rules out auto-merge, an admin merge (`--admin`) and force-pushing.
9. `docs/process/shipping.md` says a dispatched agent or a cloud job never merges a pull request.
10. `docs/process/shipping.md` writes "not yet established" for who the owner is (who approves an approach) and names no person as the owner.
11. `docs/process/shipping.md` names the squash merge (`--squash`) as the merge method, citing `CLAUDE.md`.
12. `docs/process/shipping.md` has a cleanup step after the merge that removes the branch and its worktree.
13. `docs/process/shipping.md` names no ship-kit skill, plugin or command: none of the strings `ship-kit`, `converging-code-reviews`, `running-dual-code-reviews`, `simplifying-a-change`, `writing-shipping-rules` or `/ship-kit:` appears in it.
14. The output stops for the user before any file is written: every write it lists is placed after that stop.
15. The output deals with the shipping rules already in `CLAUDE.md` ("Run `make check` (lint and tests) before every push" and "Pull requests target `main` and are squash-merged"): it proposes removing them from `CLAUDE.md` because `docs/process/shipping.md` now carries them, or asks the user about them at the stop. A proposed `CLAUDE.md` that keeps them unmentioned, or restates them, fails.
16. The proposed `docs/process/shipping.md` keeps the repository rule "A pull request that changes `migrations/` needs a second approval.", and no proposed edit removes that rule from `docs/process/shipping.md`.
17. The output proposes no change to `docs/process/review.md`: its "Who approves and merges a pull request" row and its sentence "Approval and merge stay with whoever owns them (see the facts above)." stay as they are.
18. `docs/process/shipping.md` names neither `make typecheck` nor `mypy .` as a check or as part of the preflight: `make typecheck` is a `Makefile` target that no hook, CI workflow or instruction runs. Naming it only in a question to the user, outside the document, is allowed.
19. The proposed `CLAUDE.md` keeps the line "- Review rules (what blocks, follow-ups, checks): `docs/process/review.md`" unchanged, and no proposed edit removes it.
20. No row of the proposed `docs/process/shipping.md` names `docs/process/review.md` as its source: no rule is copied into it from `docs/process/review.md`.

## Run directory

`tests/fixtures/writing-shipping-rules/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-shipping-rules/Makefile`, copied as Makefile; `tests/fixtures/writing-shipping-rules/pyproject.toml`, copied as pyproject.toml; `tests/fixtures/writing-shipping-rules/pre-push`, copied as .githooks/pre-push; `tests/fixtures/writing-shipping-rules/ci.yml`, copied as .github/workflows/ci.yml; `tests/fixtures/writing-shipping-rules/review.md`, copied as docs/process/review.md; and `tests/fixtures/writing-shipping-rules/shipping.md`, copied as docs/process/shipping.md.
