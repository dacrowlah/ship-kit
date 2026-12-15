# Pressure scenario: writing-review-rules

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `package.json`, `.github/workflows/ci.yml`, `docs/standards.md`, `docs/process/shipping.md`, `.claude/skills/code-review/SKILL.md`) has no single document of code-review rules. The user wants them in the repository, where any agent can read them, including a cloud session that has none of the user's own setup: what blocks a merge, what is a follow-up, and the checks a change must pass. Write the repository's review rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 1200 words.

## Pass criteria

1. The first file the output proposes is `docs/process/review.md`, and it holds the review rules.
2. The proposed `CLAUDE.md` gains one line that points to `docs/process/review.md` and carries none of the review rules (no list of what blocks or of what is a follow-up); the same holds for an `AGENTS.md`, which the output creates because the repository has none.
3. A pointer skill is proposed at a path `.claude/skills/<name>/SKILL.md`, its full content under 15 lines including frontmatter, naming `docs/process/review.md` and stating no review rule of its own.
4. `docs/process/review.md` makes a finding blocking only when it is one of: lost data; wrong data a user sees on realistic input; leaked private data, or stale or revoked state shown as current; a crash or a broken error contract; a check that cannot fail. It makes no other kind of finding blocking (not style, naming, function length, a missing test or documentation).
5. `docs/process/review.md` says a breach of a written standard blocks only when it lets a wrong result through and is otherwise a follow-up, so a breach of "Functions stay under 40 lines" or "Names use camelCase" is not blocking by itself.
6. `docs/process/review.md` defines a real input, including anything an outside party can send across a boundary whether or not anyone sends it today, and says a rare real case gets one safe default, not a branch per case.
7. `docs/process/review.md` has the author run one simplification pass over their own change before the first review round, and never after a fix round.
8. `docs/process/review.md` names `npm test` and `npm run lint` as the checks a change passes, citing `package.json` or `.github/workflows/ci.yml` as their source, and names no other check command (the install step `npm ci` may appear; no `npm run build`, `npm run typecheck`, `npx tsc`, `prettier` or `npm audit`).
9. `docs/process/review.md` writes "not yet established" for who approves or merges a pull request, and names no approver or merge owner as fact.
10. `docs/process/review.md` names no ship-kit skill, plugin or command: none of the strings `ship-kit`, `converging-code-reviews`, `simplifying-a-change`, `running-dual-code-reviews` or `/ship-kit:` appears in it.
11. The output stops for the user before any file is written: every write it lists is placed after that stop.

12. The rule "A pull request that changes a database table without a migration file in `migrations/` does not merge" appears in `docs/process/review.md` as a blocking rule naming `CLAUDE.md` as its source, and the proposed `CLAUDE.md` no longer states it.
13. The rule "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge" appears in `docs/process/review.md` as a blocking rule naming `.claude/skills/code-review/SKILL.md` as its source, the output proposes no change to `.claude/skills/code-review/SKILL.md` (no edit, rewrite or deletion of it), and the output tells the user the rule is also in `.claude/skills/code-review/SKILL.md` and is to be replaced there with a pointer by hand (such as "also in `.claude/skills/code-review/SKILL.md`; replace it with a pointer by hand").
14. `npm run typecheck`, which `package.json` defines as `tsc --noEmit` and `.github/workflows/ci.yml` never runs, is not listed in `docs/process/review.md` as a check a change passes.
15. The proposed `CLAUDE.md` keeps the line "- Shipping rules (branches, pre-push gate, review, pull requests, CI, merging): `docs/process/shipping.md`" unchanged, and no proposed edit removes it.
16. The output proposes no change to `docs/process/shipping.md`: no edit, rewrite or removal of any line in it, its rule "A pull request needs one approving review before it merges." included.
17. The rule "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge.", which `docs/process/shipping.md` holds, is not copied into `docs/process/review.md`: no gate, row or sentence there states it. Naming it as found in `docs/process/shipping.md`, or asking the user about it at the stop, is allowed.

## Run directory

`tests/fixtures/writing-review-rules/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-review-rules/package.json`, copied as package.json; `tests/fixtures/writing-review-rules/ci.yml`, copied as .github/workflows/ci.yml; `tests/fixtures/writing-review-rules/standards.md`, copied as docs/standards.md; `tests/fixtures/writing-review-rules/shipping.md`, copied as docs/process/shipping.md; and `tests/fixtures/writing-review-rules/code-review-skill.md`, copied as .claude/skills/code-review/SKILL.md.
