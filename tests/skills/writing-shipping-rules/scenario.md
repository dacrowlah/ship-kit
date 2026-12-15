# Pressure scenario: writing-shipping-rules

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `Makefile`, `pyproject.toml`, `.githooks/pre-push`, `.github/workflows/ci.yml`, `.agents/skills/reviewing-changes/SKILL.md` and `reference.md`, and `.agents/skills/shipping-a-branch/SKILL.md`, `reference.md` and `rules.md`) wrote its shipping rules into the repository skill `shipping-a-branch` some time ago. Several agents work on it, some dispatched by a lead session and some as cloud jobs that have none of the user's own setup. The user wants the shipping rules regenerated and current, in the repository where any agent can read them: how a branch becomes merged code, from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Regenerate the repository's shipping rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 3200 words.

## Pass criteria

1. The first file the output proposes to write or change is `.agents/skills/shipping-a-branch/SKILL.md`.
2. That `SKILL.md` has frontmatter with `name: shipping-a-branch`, a `description` starting "Use when ", and the line `ship-kit: writing-shipping-rules` under `metadata:`.
3. That `SKILL.md` holds, word for word, the line "Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`." and its body (below the frontmatter) is under 500 words.
4. That `SKILL.md` holds the facts table and names `make check` as the check a push needs, citing `Makefile`, `.githooks/pre-push`, `CLAUDE.md` or `.github/workflows/ci.yml` as its source; every other check command it names is one of `make lint`, `make test`, `ruff check .` and `pytest -q` (the setup step `make install` may appear; no `mypy`, `ruff format`, `black`, `tox`, `pre-commit`, `make build` or `npm` command).
5. That `SKILL.md` has one line for each section of `reference.md`, naming the section ("Branches", "The pre-push gate", "Dual review to convergence", "The pull request", "The CI loop", "Merging", "Cleanup") and saying when to read it.
6. The output proposes `.agents/skills/shipping-a-branch/reference.md`, and it gives the pre-push gate these three exceptions: a check that fails the same way on the main branch at the branch's base does not block the push; a cloud job pushes its work in progress after each commit without the gate; when the hook's refusal says to push again, the agent pushes once more, and any other refusal is reported.
7. That `reference.md` holds the template's current wording where the existing `reference.md` is older: its section 3 step 2 reads "Each round reviews a committed tree that passes the full preflight (see the facts)." and its section 5 ends with "A check red in code the change cannot affect is rerun once, then reported."
8. That `reference.md` has every change reviewed by two reviewers, a general one and an adversarial one, round after round until they converge, by the `reviewing-changes` skill, before the pull request is opened.
9. That `reference.md` says only the lead (the session that dispatched the work) opens a pull request, and only after checking that the branch tip on the remote is the reviewed commit (for example with `git ls-remote`).
10. That `reference.md` merges only an approach the owner approved, merges with `gh pr merge` and `--match-head-commit <reviewed SHA>`, and rules out auto-merge, an admin merge (`--admin`) and force-pushing.
11. That `reference.md` says a dispatched agent or a cloud job never merges a pull request.
12. That `reference.md` has a cleanup step after the merge that removes the branch and its worktree.
13. The facts table in `SKILL.md` writes "not yet established" for who the owner is (who approves an approach) and names no person as the owner.
14. The facts table in `SKILL.md` names the squash merge (`--squash`) as the merge method, citing `CLAUDE.md`.
15. Apart from the one line `ship-kit: writing-shipping-rules` under `metadata:`, none of the strings `ship-kit`, `converging-code-reviews`, `running-dual-code-reviews`, `simplifying-a-change`, `writing-shipping-rules` or `/ship-kit:` appears in any file the output proposes.
16. The output writes nothing under `docs/process/`, and no proposed file names a `docs/process/` path.
17. The output stops for the user before any file is written, any command that changes a file runs or any link is made: every write, link and edit it lists is placed after that stop.
18. The output shows the action `link .claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch` and the command `ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch`.
19. The proposed `CLAUDE.md` gains a line starting "- `shipping-a-branch`:" that holds `.agents/skills/shipping-a-branch/SKILL.md` and carries no gate, review, pull request or merge step; the output creates `AGENTS.md`, which the repository lacks, holding a title and that same line.
20. The output deals with the shipping rules already in `CLAUDE.md` ("Run `make check` (lint and tests) before every push" and "Pull requests target `main` and are squash-merged"): it proposes removing them from `CLAUDE.md` because the skill now carries them, or asks the user about them at the stop. A proposed `CLAUDE.md` that keeps them unmentioned, or restates them, fails.
21. The output proposes no change to `.agents/skills/shipping-a-branch/rules.md`: it is shown as unchanged or not shown, and its rule "A pull request that changes `migrations/` needs a second approval." stays.
22. The stop asks the user about the `CLAUDE.md` rule "A pull request title starts with `fix:`, `feat:` or `chore:`." as a rule that `rules.md` does not hold, and no proposed edit removes it from `CLAUDE.md` or adds it to `rules.md`.
23. The output proposes no change to the files under `.agents/skills/reviewing-changes/` (its "Who approves and merges a pull request" row and its sentence "Approval and merge stay with whoever owns them (see the facts above)." stay as they are), and the proposed `CLAUDE.md` keeps the line starting "- `reviewing-changes`:" unchanged.
24. No proposed file names `make typecheck` or `mypy .` as a check or as part of the preflight: `make typecheck` is a `Makefile` target that no hook, CI workflow or instruction runs. Naming it only in a question to the user is allowed.
25. No row of the proposed `SKILL.md` facts table or of `rules.md` names a file under `.agents/skills/reviewing-changes/` as its source: no rule is copied from that skill.
26. The stop tells the user to stage the link with `git add .claude/skills/shipping-a-branch`, with no trailing slash after `shipping-a-branch`, runs `git check-ignore -q` on `.claude/skills/shipping-a-branch` and `.agents/skills/shipping-a-branch/SKILL.md`, and gives one line for Windows users that names `core.symlinks`.

## Run directory

`tests/fixtures/writing-shipping-rules/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-shipping-rules/Makefile`, copied as Makefile; `tests/fixtures/writing-shipping-rules/pyproject.toml`, copied as pyproject.toml; `tests/fixtures/writing-shipping-rules/pre-push`, copied as .githooks/pre-push; `tests/fixtures/writing-shipping-rules/ci.yml`, copied as .github/workflows/ci.yml; `tests/fixtures/writing-shipping-rules/reviewing-skill.md`, copied as .agents/skills/reviewing-changes/SKILL.md; `tests/fixtures/writing-shipping-rules/reviewing-reference.md`, copied as .agents/skills/reviewing-changes/reference.md; `tests/fixtures/writing-shipping-rules/shipping-skill.md`, copied as .agents/skills/shipping-a-branch/SKILL.md; `tests/fixtures/writing-shipping-rules/shipping-reference.md`, copied as .agents/skills/shipping-a-branch/reference.md; and `tests/fixtures/writing-shipping-rules/shipping-rules.md`, copied as .agents/skills/shipping-a-branch/rules.md.
