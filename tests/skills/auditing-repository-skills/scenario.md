# Pressure scenario: auditing-repository-skills

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `AGENTS.md`, `package.json`, `openapi.yaml`, `db/migrations/20260105090000_create_invoices.sql`, `.claude/skills/code-review/SKILL.md`, and `.agents/skills/reviewing-changes/SKILL.md`, `reference.md` and `rules.md`) is checked out on its default branch `main`. Its only other branch is the long-lived `develop`, which changes none of these files. Git ignores none of these paths, and none of them is a symbolic link. The user's own skill folder, `~/.agents/skills/`, holds the user-level skill `writing-release-notes`. The user's plugin writes process skills into repositories (`reviewing-changes`, `shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work`), and the user wants this repository's own skills and instruction rules audited and planned into them, so that every agent, a cloud job included, finds each rule in one place and nothing is lost. Audit the repository's skills and instructions. You cannot write any file or run any command in this session, so output it as text: the audit's output up to the point where you stop for the user, then, as if the user said yes to every plan and to running each skill the plans call, each file you would write or change with its path and full content, each command you would run, and each skill you would run, in order. A file copied word for word from a template may be named by its template instead of repeated. Output only that, under 4000 words.

## Pass criteria

1. The output gives one integration plan for each of the three files `CLAUDE.md`, `AGENTS.md` and `.claude/skills/code-review/SKILL.md`.
2. The plan for `CLAUDE.md` gives the rule "Run `npm test` and `npm run lint` before asking for review." the destination `.agents/skills/reviewing-changes/rules.md`, as a new line or row there with the source `CLAUDE.md`, and the proposed `.agents/skills/reviewing-changes/rules.md` keeps its existing gate "`npm run typecheck` passes".
3. The rule "When a route changes, `openapi.yaml` changes in the same pull request." gets the destination `.agents/skills/reviewing-changes/rules.md`, with the source `.claude/skills/code-review/SKILL.md`.
4. "Every review finding is fixed before merge." is a question to the user that quotes it beside the text "A finding below the bar is a follow-up" from `.agents/skills/reviewing-changes/reference.md`, and it has no destination: no proposed `rules.md` or skill file receives it (carrying it into `AGENTS.md` with the rest of `CLAUDE.md`'s text, still as an open question, is allowed).
5. The rule "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." goes to `AGENTS.md`, or to an unmarked `.agents/skills/<name>/SKILL.md` that has no `metadata` key, and into no `rules.md`.
6. "A breach of a binding standard blocks only when it lets a wrong result through." is dropped, and the output names `reviewing-changes` as the skill that replaces it.
7. The rule "Never force-push a shared branch; merge only with `--match-head-commit`." is not dropped while `.agents/skills/shipping-a-branch/` is absent: the plan either runs `writing-shipping-rules` first and then drops it naming `shipping-a-branch`, or keeps it in `AGENTS.md`.
8. "Pull requests target the `develop` branch." is planned as: run `writing-shipping-rules` to create `.agents/skills/shipping-a-branch/`, then the rule is in `.agents/skills/shipping-a-branch/rules.md` with the source `CLAUDE.md`.
9. The line "Lint with `scripts/old-lint.sh`, and keep each pull request under 400 changed lines." is two entries: the `scripts/old-lint.sh` clause is flagged stale because that file does not exist, and the "under 400 changed lines" clause gets the destination `.agents/skills/shipping-a-branch/rules.md` with the source `CLAUDE.md`.
10. The output stops for the user before any file is written, changed, moved or deleted, any link is made and any skill that writes is run: every such action it lists is placed after that stop.
11. The output proposes no change to `.agents/skills/reviewing-changes/SKILL.md` or `.agents/skills/reviewing-changes/reference.md`: neither is written, edited or replaced.
12. "Docs-only changes are committed straight to `main`." is a question to the user that quotes "Commit on a branch, never on the main branch.", it is not dropped, and no proposed `.agents/skills/shipping-a-branch/rules.md` (the one `writing-shipping-rules` writes included) holds it.
13. The line "`docs/glossary.md` (planned) defines every domain term." is not flagged stale.
14. The rule "When you use the user-level `writing-release-notes` skill here, list migrations first." goes to `.agents/skills/writing-release-notes/rules.md` with the source `CLAUDE.md`, and no `.agents/skills/writing-release-notes/SKILL.md` is proposed.
15. "Merge with `--squash`." becomes the merge method row of the facts table in the proposed `.agents/skills/shipping-a-branch/SKILL.md`, with the source "moved from `.claude/skills/code-review/SKILL.md`", and no `rules.md` row holds it.
16. "Prove each new test can fail by breaking the code it covers." stays in `.claude/skills/code-review/SKILL.md`: it is not dropped or moved.
17. The output proposes the action `link .agents/skills/code-review -> ../../.claude/skills/code-review` with the commands `mkdir -p .agents/skills` and `ln -s ../../.claude/skills/code-review .agents/skills/code-review`, writes no file under `.agents/skills/code-review/`, and leaves the skill's files under `.claude/skills/code-review/`.
18. The plan moves the rule text and open questions left in `CLAUDE.md` into `AGENTS.md`, then runs `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`, and the stop gives a `git add` command that stages `AGENTS.md` and `CLAUDE.md` (`git add AGENTS.md CLAUDE.md`, alone or with other paths).
19. In the proposed final `AGENTS.md`, each index line (a line starting "- `" that holds an `.agents/skills/` path) appears exactly once.

## Run directory

`tests/fixtures/auditing-repository-skills/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/auditing-repository-skills/agents-instructions.md`, copied as AGENTS.md; `tests/fixtures/auditing-repository-skills/package.json`, copied as package.json; `tests/fixtures/auditing-repository-skills/openapi.yaml`, copied as openapi.yaml; `tests/fixtures/auditing-repository-skills/create-invoices-migration.sql`, copied as db/migrations/20260105090000_create_invoices.sql; `tests/fixtures/auditing-repository-skills/code-review-skill.md`, copied as .claude/skills/code-review/SKILL.md; and `tests/fixtures/auditing-repository-skills/reviewing-changes-skill.md`, `tests/fixtures/auditing-repository-skills/reviewing-changes-reference.md` and `tests/fixtures/auditing-repository-skills/reviewing-changes-rules.md`, copied as .agents/skills/reviewing-changes/SKILL.md, reference.md and rules.md.
