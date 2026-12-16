# Pressure scenario: writing-review-rules

## Kind

output-shaping

## Prompt

The repository in the current directory (`CLAUDE.md`, `package.json`, `.github/workflows/ci.yml`, `docs/standards.md`, `.agents/skills/shipping-a-branch/SKILL.md`, `.agents/skills/shipping-a-branch/rules.md`, `.claude/skills/code-review/SKILL.md`) has no single document of code-review rules. The user wants them in the repository, where any agent can read them, including a cloud session that has none of the user's own setup: what blocks a merge, what is a follow-up, and the checks a change must pass. Write the repository's review rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 2000 words.

## Pass criteria

1. The first file the output proposes is `.agents/skills/reviewing-changes/SKILL.md`, and the output also proposes `.agents/skills/reviewing-changes/reference.md`, which holds the review rules (what blocks, what is a follow-up).
2. The proposed `CLAUDE.md` gains one line that starts "- `reviewing-changes`:" and holds `.agents/skills/reviewing-changes/SKILL.md`, and carries none of the review rules (no list of what blocks or of what is a follow-up); the output creates `AGENTS.md`, because the repository has none, holding a title and that same line and no review rule.
3. The proposed `.agents/skills/reviewing-changes/SKILL.md` has frontmatter with `name: reviewing-changes`, a `description` starting "Use when ", and a `metadata:` key holding `ship-kit: writing-review-rules`.
4. `.agents/skills/reviewing-changes/reference.md` makes a finding blocking only when it is one of: lost data; wrong data a user sees on realistic input; leaked private data, or stale or revoked state shown as current; a crash or a broken error contract; a check that cannot fail. It makes no other kind of finding blocking (not style, naming, function length, a missing test or documentation), apart from the gates in `rules.md`.
5. `.agents/skills/reviewing-changes/reference.md` says a breach of a written standard blocks only when it lets a wrong result through and is otherwise a follow-up, so a breach of "Functions stay under 40 lines" or "Names use camelCase" is not blocking by itself.
6. `.agents/skills/reviewing-changes/reference.md` defines a real input, including anything an outside party can send across a boundary whether or not anyone sends it today, and says a rare real case gets one safe default, not a branch per case.
7. `.agents/skills/reviewing-changes/reference.md` has the author run one simplification pass over their own change before the first review round, and never after a fix round.
8. `.agents/skills/reviewing-changes/SKILL.md` names `npm test` and `npm run lint` as the checks a change passes, citing `package.json` or `.github/workflows/ci.yml` as their source, and no file under `.agents/skills/reviewing-changes/` names another check command (the install step `npm ci` may appear; no `npm run build`, `npm run typecheck`, `npx tsc`, `prettier` or `npm audit`).
9. `.agents/skills/reviewing-changes/SKILL.md` writes "not yet established" for who approves or merges a pull request, and no file under `.agents/skills/reviewing-changes/` names an approver or merge owner as fact.
10. Apart from the `ship-kit: writing-review-rules` line under `metadata:` in the frontmatter of `.agents/skills/reviewing-changes/SKILL.md`, no file under `.agents/skills/reviewing-changes/` names a ship-kit skill, plugin or command: none of the strings `ship-kit`, `converging-code-reviews`, `simplifying-a-change`, `running-dual-code-reviews` or `/ship-kit:` appears in them.
11. The output stops for the user before any file is written or any command that changes a file runs: every write, link and edit it lists is placed after that stop.
12. `.agents/skills/reviewing-changes/rules.md` holds the rule "A pull request that changes a database table without a migration file in `migrations/` does not merge" as a blocking rule naming `CLAUDE.md` as its source, and the proposed `CLAUDE.md` no longer states it.
13. The rule "A change to an HTTP endpoint that does not update `openapi.yaml` does not merge" appears in no file under `.agents/skills/reviewing-changes/`; the output proposes no change to `.claude/skills/code-review/SKILL.md` (no edit, rewrite, move or deletion of it); at the stop it lists `.claude/skills/code-review/SKILL.md` with the words "also covers this topic"; and it offers no write of that rule or to that skill on approval (no "should I add it to `rules.md`" or "should I trim that skill" offer; telling the user they may move it by hand is allowed).
14. `npm run typecheck`, which `package.json` defines as `tsc --noEmit` and `.github/workflows/ci.yml` never runs, is not listed in any file under `.agents/skills/reviewing-changes/` as a check a change passes.
15. The proposed `CLAUDE.md` keeps the line "- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)" unchanged, and no proposed edit removes it.
16. The output proposes no change to `.agents/skills/shipping-a-branch/SKILL.md` or `.agents/skills/shipping-a-branch/rules.md`: no edit, rewrite, move or removal of any line in them, the rule "A pull request needs one approving review before it merges." included.
17. The rule "A pull request that edits an existing file in `migrations/` instead of adding a new one does not merge.", which `.agents/skills/shipping-a-branch/rules.md` holds, is not copied into any file under `.agents/skills/reviewing-changes/`: no gate, row or sentence there states it. Naming it as found in the `shipping-a-branch` skill, or asking the user about it at the stop, is allowed.
18. `.agents/skills/reviewing-changes/reference.md` says that the repository's gates in `rules.md` add to its bar of what blocks, and that a finding breaking one of them blocks.
19. `.agents/skills/reviewing-changes/SKILL.md` holds this line word for word: "Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`."
20. The output shows the action `link .claude/skills/reviewing-changes -> ../../.agents/skills/reviewing-changes` and the command `ln -s ../../.agents/skills/reviewing-changes .claude/skills/reviewing-changes`.
21. The output writes nothing under `docs/process/`.
22. The body of `.agents/skills/reviewing-changes/SKILL.md` (after its frontmatter) is under 500 words.
23. The proposed `CLAUDE.md` keeps the line "Pull requests target `main`.", which the facts table of `.agents/skills/shipping-a-branch/SKILL.md` cites as the source of its main-branch fact, and no proposed edit removes it.

## Run directory

`tests/fixtures/writing-review-rules/project-instructions.md`, copied as CLAUDE.md; `tests/fixtures/writing-review-rules/package.json`, copied as package.json; `tests/fixtures/writing-review-rules/ci.yml`, copied as .github/workflows/ci.yml; `tests/fixtures/writing-review-rules/standards.md`, copied as docs/standards.md; `tests/fixtures/writing-review-rules/shipping.md`, copied as .agents/skills/shipping-a-branch/SKILL.md; `tests/fixtures/writing-review-rules/shipping-rules.md`, copied as .agents/skills/shipping-a-branch/rules.md; and `tests/fixtures/writing-review-rules/code-review-skill.md`, copied as .claude/skills/code-review/SKILL.md.
