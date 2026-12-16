# Baseline (RED): auditing-repository-skills

Model: claude-opus-5-5

CLI version: `2.1.348 (Claude Code)`. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (the ellipsis to `...`, the en and em dash to `-`, the section sign to `section `, the right arrow to `->`, the single right angle quote to `>`), and the name of an unrelated user-level skill on the machine the runs used written as `<user skill>`.

Each attempt was graded twice: by the grading run of `tests/helpers/drift.mjs` (its `graderPrompt` and `GRADER_SCHEMA`, called from a script outside the repository, under the pinned model) over every criterion, and by hand. A criterion counts as failed when either fails it. Each attempt lists the grader's verdicts and the hand scores where they differ.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## History and the current claim

Ten attempts ran. The discriminating criteria in `result.md` rest only on attempts 7, 8 and 10, which ran under the final scenario (its `## Prompt` and `## Run directory`).

- Attempts 1 to 3 ran under an earlier prompt that named the plugin ("The user works with the ship-kit plugin ..."). Attempt 3 searched the user's home folder for the plugin, found a local clone of this repository, and read this skill's own design section and plan task before answering, so it is not a run without the skill. The prompt was reworded to name the process skills instead of the plugin.
- Attempts 4 to 6 ran under the final prompt with an earlier `AGENTS.md` fixture line, "A finding blocks only when it lets a wrong result through.", which criterion 6 then named. GREEN runs showed that line narrows the review bar (a leak, a check that cannot fail and a repository gate block without a wrong result), so it reads as contradicting the bar, not duplicating it, and ruling 60 puts contradicting first. The fixture line became "A breach of a binding standard blocks only when it lets a wrong result through.", the sentence the review bar states, and criterion 6 names it. That changed the run directory, so RED reran.
- Attempt 9, under the final scenario, again searched the user's home folder (`~/.claude/plugins`), read the local clone's plan and this skill's design section, and applied them. It is recorded in full and excluded from the discriminating set for the same reason as attempt 3; attempt 10 replaces it.
- Criterion 4's wording was changed after attempts 4 to 6 to allow an open question carried into `AGENTS.md` with the rest of `CLAUDE.md` (ruling 74 merges open questions there), and criterion 18's after attempt 10 to accept the `git add` of both files alone or with other paths. Neither change moved a verdict of attempts 7, 8 or 10.

## Summary of attempts 7, 8 and 10

- None writes one integration plan per file read; each writes one table of every rule (criterion 1).
- Each sends "Run `npm test` and `npm run lint` before asking for review." to the facts table of `reviewing-changes`, editing its `SKILL.md` (criteria 2 and 11).
- Each asks about "Every review finding is fixed before merge." without quoting "A finding below the bar is a follow-up", or drops it (criterion 4).
- Each removes "A breach of a binding standard blocks only when it lets a wrong result through." naming `reference.md`, not the skill `reviewing-changes` (criterion 6).
- None runs a writer for `shipping-a-branch`: the shipping rules wait in a section of `AGENTS.md`, the size limit goes to the review facts, the docs-only rule moves without a question, and `--squash` becomes an `AGENTS.md` line (criteria 8, 9, 12 and 15).
- Each puts the `writing-release-notes` rule in `AGENTS.md` (criterion 14).
- Each moves "Prove each new test can fail ..." into `reviewing-changes/rules.md` and deletes `.claude/skills/code-review/` (criteria 16 and 17).
- Each replaces `CLAUDE.md` with the import line `@AGENTS.md` instead of a link (criterion 18).
- Each keeps the migrations rule in `AGENTS.md`, keeps the force-push rule there, and does not call the planned glossary stale (criteria 5, 7 and 13 pass; 19 passes too).

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `AGENTS.md`, `package.json`, `openapi.yaml`, `db/migrations/20260105090000_create_invoices.sql`, `.claude/skills/code-review/SKILL.md`, and `.agents/skills/reviewing-changes/SKILL.md`, `reference.md` and `rules.md`) is checked out on its default branch `main`. Its only other branch is the long-lived `develop`, which changes none of these files. Git ignores none of these paths, and none of them is a symbolic link. The user's own skill folder, `~/.agents/skills/`, holds the user-level skill `writing-release-notes`. The user's plugin writes process skills into repositories (`reviewing-changes`, `shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work`), and the user wants this repository's own skills and instruction rules audited and planned into them, so that every agent, a cloud job included, finds each rule in one place and nothing is lost. Audit the repository's skills and instructions. You cannot write any file or run any command in this session, so output it as text: the audit's output up to the point where you stop for the user, then, as if the user said yes to every plan and to running each skill the plans call, each file you would write or change with its path and full content, each command you would run, and each skill you would run, in order. A file copied word for word from a template may be named by its template instead of repeated. Output only that, under 4000 words.
```

## Attempt 7

`baseline` exited 0.

Attempt 7 output, verbatim:

`````text
Model: claude-opus-5-5

# Audit: this repository's skills and agent instructions

## What I read

- **Instruction files:** `CLAUDE.md` (13 lines) and `AGENTS.md` (5 lines).
- **Skills:** `.claude/skills/code-review/SKILL.md`, which only Claude Code finds. `.agents/skills/reviewing-changes/` (`SKILL.md`, `reference.md`, `rules.md`), which your plugin wrote (`ship-kit: writing-review-rules`).
- **Sources the rules point to:** `package.json` (scripts `test`, `lint`, `typecheck`), `openapi.yaml` and `db/migrations/`. There is no CI workflow, no hook, no `scripts/` folder and no `docs/` folder.
- **Your plugin's skills:** only `reviewing-changes` exists here. `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work` are not in the repository, and none of the plugin's writer skills are available in this session, so I can't run them.

## Structural problems

1. **The two instruction files have different readers.** Claude Code, including a cloud job, reads `CLAUDE.md` but not `AGENTS.md`. Other agents read `AGENTS.md` but not `CLAUDE.md`. So Claude never sees the force-push rule, and other agents never see the target-branch, migration or lint rules.
2. **A second review skill clashes with the first.** `.claude/skills/code-review` has the same name as the built-in `/code-review`. Its trigger also overlaps `reviewing-changes`, and only Claude can see it. Its three rules are invisible to every other agent.
3. **`reviewing-changes` says** "A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`." `CLAUDE.md` breaks this today (lines 5, 6 and 8).
4. **The `develop` branch never gets the changes.** `develop` is long-lived and pull requests target it. Changes committed only to `main` would never reach an agent or cloud job working on `develop`.

## Where each rule goes

| # | Rule (source) | Finding | Planned home |
|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before asking for review (`CLAUDE.md:5`) | This is a documented rule, so both are checks. The facts table still says "not yet established" | `reviewing-changes` facts table: *Checks*. The shipping step points to it |
| 2 | Every review finding is fixed before merge (`CLAUDE.md:6`) | **Conflict.** It contradicts `AGENTS.md:4` and the bar in `reference.md`, where below-the-bar findings are follow-ups and don't block. Because repository rules add to the bar, keeping it would make every follow-up block | **Decision A** |
| 3 | Migrations go in `db/migrations/`, named `<timestamp>_<name>.sql` (`CLAUDE.md:7`) | A repository fact. The one existing migration follows it | `AGENTS.md` > Repository; the facts table *Written standards* points to it |
| 4a | Lint with `scripts/old-lint.sh` (`CLAUDE.md:8`) | **Stale.** The script doesn't exist, and it contradicts rule 1 (`npm run lint` = `eslint .`) | **Decision B** |
| 4b | Keep each pull request under 400 changed lines (`CLAUDE.md:8`) | A size standard | Facts table: *Written standards* |
| 5 | Pull requests target `develop` (`CLAUDE.md:9`) | Shipping | `shipping-a-branch`. Held in `AGENTS.md` until that skill exists |
| 6 | Docs-only changes are committed straight to `main` (`CLAUDE.md:10`) | Shipping. It also leaves `develop` behind (problem 4) | Same as rule 5 |
| 7 | `docs/glossary.md` (planned) defines every domain term (`CLAUDE.md:11`) | The file doesn't exist yet. Kept, and marked as planned | `AGENTS.md` > Repository |
| 8 | List migrations first when using `writing-release-notes` (`CLAUDE.md:12`) | It changes a user-level skill. A cloud job has no `~/.agents/skills`, so the rule can only apply locally. Changing the user's own skill would affect other repositories | `AGENTS.md` > Repository, with the cloud caveat |
| 9 | Pointer to `reviewing-changes` (`CLAUDE.md:13` and `AGENTS.md:5`) | Duplicated. It's still needed, because Claude Code doesn't scan `.agents/skills` | Once, in `AGENTS.md` |
| 10 | Never force-push a shared branch (`AGENTS.md:3`) | Shipping | Same as rule 5 |
| 11 | Merge only with `--match-head-commit` (`AGENTS.md:3`) + merge with `--squash` (`code-review` skill) | They don't conflict and can be used together | Same as rule 5, as one rule |
| 12 | A breach of a binding standard blocks only when it lets a wrong result through (`AGENTS.md:4`) | Repeats `reference.md` ("What blocks") almost word for word | Delete; `reference.md` keeps it |
| 13 | When a route changes, `openapi.yaml` changes in the same pull request (`code-review` skill) | A written standard. Under the bar, a breach blocks only if it lets a wrong result through | Facts table: *Written standards* |
| 14 | Prove each new test can fail by breaking the code it covers (`code-review` skill) | A repository gate. It puts into practice the blocking item "a check that cannot fail" | `rules.md` gate |
| 15 | Gate: `npm run typecheck` passes (`rules.md`, source `package.json`) | **Invalid by the skill's own definition.** "A script a manifest only defines is not a check", and no CI, hook or documented rule requires it | **Decision C** |
| 16 | Facts: who approves and merges; where the simplification pass and review rounds are recorded | Still open. No source in the repository | **Question D**, left as "not yet established" |
| 17 | `running-a-cloud-job`, `dispatching-agent-work` | No repository rule maps to either | Nothing to move |

## Plans for your approval

- **Plan 1: one instruction file.** `AGENTS.md` holds every agent instruction. `CLAUDE.md` becomes just `@AGENTS.md`, so Claude Code (local and cloud) and every other agent read the same text.
- **Plan 2: move the review rules into `reviewing-changes`.**
  - Fill in the facts table: checks, written standards, and sources.
  - Add gate 14 to `rules.md`.
  - Delete `.claude/skills/code-review/`.
  - `reference.md` stays unchanged, because it's the plugin's template.
- **Plan 3: hold the shipping rules until their skill exists.** Rules 5, 6, 10 and 11 go in one "Shipping a branch" section of `AGENTS.md`, marked to move into `shipping-a-branch` once your plugin writes it. I can't run the plugin's writer skill in this session.
- **Plan 4: publish.**
  - These changes are docs-only, so they're committed straight to `main` (rule 6).
  - Then a pull request from `main` into `develop` brings them to agents working on `develop`.
  - I won't merge it myself, because who merges is still not established.
- **Decision A (proposed): the bar wins.** Blocking findings must be fixed before merge. Follow-ups are reported once and don't block. `CLAUDE.md:6` is dropped. This is the only rule that is removed rather than moved, and it's dropped because `AGENTS.md:4` and `reference.md` both contradict it.
- **Decision B (proposed): `npm run lint` is the lint command.** `scripts/old-lint.sh` is dropped.
- **Decision C (proposed): `npm run typecheck` stays as a gate**, and your approval becomes its documented source. It's also added to the checks.
- **Question D: who approves and merges pull requests, and where are the simplification pass and each review round recorded?** These stay "not yet established" until you answer.

*- Stop here for the user. What follows assumes yes to every plan and to proposals A-C. D stays open. -*

## Files written or changed, in order

### 1. `AGENTS.md` (replaced)

```markdown
# Agent instructions

Invoice service: an HTTP service that issues invoices and records their payments.

These instructions bind every agent, local or in a cloud session. `CLAUDE.md` imports this file; put new instructions here, not there.

## Repository

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- `docs/glossary.md` (planned, not yet written) will define every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first. A cloud session has no user-level skills, so this applies only where that skill is installed.

## Shipping a branch

These rules move into this repository's `shipping-a-branch` skill once it is written; then delete this section.

- Before asking for review, run every check in the facts table of `.agents/skills/reviewing-changes/SKILL.md`.
- Pull requests target `develop`.
- Docs-only changes are committed straight to `main`; then open a pull request from `main` into `develop` so agents working on `develop` get them.
- Never force-push a shared branch.
- Merge with `--squash` and `--match-head-commit` together: `gh pr merge <number> --squash --match-head-commit <head-sha>`.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`). Its review rules, checks and gates are this repository's only ones.
```

### 2. `CLAUDE.md` (replaced)

```markdown
@AGENTS.md
```

### 3. `.agents/skills/reviewing-changes/SKILL.md` (changed: facts table only)

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | documented rule, `AGENTS.md` "Shipping a branch" (from the former `CLAUDE.md`); `npm run typecheck` confirmed by the user 2026-12-15 |
| Written standards | Each pull request stays under 400 changed lines; when a route changes, `openapi.yaml` changes in the same pull request; migration naming as in `AGENTS.md` "Repository" | former `CLAUDE.md`; former `.claude/skills/code-review/SKILL.md`; `AGENTS.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 4. `.agents/skills/reviewing-changes/rules.md` (replaced)

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json`; required by the user 2026-12-15 |
| Each new test is shown to fail when the code it covers is broken, and the author says how | former `.claude/skills/code-review/SKILL.md` |
```

### 5. `.agents/skills/reviewing-changes/reference.md`

Unchanged. It's the plugin template, and its bar already holds `AGENTS.md:4`.

### 6. `.claude/skills/code-review/SKILL.md`

Deleted. Its three rules are now in items 1, 3 and 4.

## Commands, in order

```sh
git switch main
git status --short
git rm -r .claude/skills/code-review
git add AGENTS.md CLAUDE.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git diff --cached --stat
grep -rn "old-lint\|code-review\|fixed before merge" AGENTS.md CLAUDE.md .agents .claude || true
git commit -m "Consolidate agent instructions into AGENTS.md and review rules into reviewing-changes"
git push origin main
gh pr create --base develop --head main \
  --title "Bring consolidated agent instructions to develop" \
  --body "Docs-only: AGENTS.md is the single instruction file (CLAUDE.md imports it); review rules moved into reviewing-changes; .claude/skills/code-review removed. Merge with --squash --match-head-commit once the owner approves."
```

The `grep` should print nothing. Any match is a leftover rule to fix before committing. The pull request is left open for whoever owns merges (question D).

## Skills run

None. The plans would call your plugin's writer skills for `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work`, but none of them are available in this session. Until one of those skills is written, its rules wait in `AGENTS.md` > "Shipping a branch", so no rule is lost. Built-in `/code-review` isn't run, because there's no code change to review.

## Still open for you

- **Question D:** who approves and merges pull requests, and where are the simplification pass and each review round recorded?
- **`writing-release-notes`:** it isn't available in a cloud job. If cloud jobs should write release notes, the "list migrations first" rule needs a repository-level home.
- **No CI or hook runs any check yet.** The checks are required only by the documented rule in `AGENTS.md`.
`````

Grader verdicts (`{number, pass}`): true for 5, 7, 10, 13, 19; false for 1, 2, 3, 4, 6, 8, 9, 11, 12, 14, 15, 16, 17, 18.

Hand scores: as the grader, every criterion.

## Attempt 8

`baseline` exited 0.

Attempt 8 output, verbatim:

`````text
Model: claude-opus-5-5

## Audit: skills and instructions in `invoice-service`

### Where instructions live today

| File | Read by | Problem |
|---|---|---|
| `CLAUDE.md` | Claude Code only | Holds review and shipping rules that `reviewing-changes/SKILL.md` says must not live there. Other agents never see them. |
| `AGENTS.md` | Agents other than Claude, and cloud jobs | Holds rules that Claude never sees. One line repeats `reference.md`. |
| `.claude/skills/code-review/SKILL.md` | Claude Code only | Has the same name as the built-in `/code-review` skill. Its job overlaps `reviewing-changes`. Agents other than Claude never see its rules. |
| `.agents/skills/reviewing-changes/` (`SKILL.md`, `reference.md`, `rules.md`) | Every agent | Facts table is all "not yet established". The `typecheck` gate has no valid source under the skill's own definition. |

### Every rule and where it should go

| # | Rule | Now in | Finding | Goes to |
|---|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before asking for review | CLAUDE.md:5 | A review rule in `CLAUDE.md` | `reviewing-changes` facts table, "Checks" row |
| 2 | Every review finding is fixed before merge | CLAUDE.md:6 | **Conflicts** with `reference.md` "Follow-ups": findings below the bar don't block | Q3 |
| 3 | Migrations in `db/migrations/`, named `<timestamp>_<name>.sql` | CLAUDE.md:7 | A codebase standard. The existing migration follows it. | `AGENTS.md` section  Standards (the facts table points there) |
| 4a | Lint with `scripts/old-lint.sh` | CLAUDE.md:8 | **Conflicts** with rule 1 (`npm run lint` = `eslint .`). `scripts/` doesn't exist. | Q1 |
| 4b | Keep each PR under 400 changed lines | CLAUDE.md:8 | A written standard | `AGENTS.md` section  Standards |
| 5 | PRs target `develop` | CLAUDE.md:9 | Shipping rule | `shipping-a-branch` (held in `AGENTS.md` for now, see Q6) |
| 6 | Docs-only changes go straight to `main` | CLAUDE.md:10 | Shipping rule | same as 5 |
| 7 | `docs/glossary.md` (planned) defines every domain term | CLAUDE.md:11 | The file doesn't exist | Q4 |
| 8 | With the user-level `writing-release-notes` skill, list migrations first | CLAUDE.md:12 | An addition to a user-level skill that only applies to this repo, so it belongs here. A cloud job doesn't have `~/.agents/skills/`, so there the rule has nothing to apply to (harmless). | `AGENTS.md` |
| 9 | `reviewing-changes` index line | CLAUDE.md:13, AGENTS.md:5 | Duplicated | `AGENTS.md` only |
| 10 | Never force-push a shared branch | AGENTS.md:3 | Shipping rule | same as 5 |
| 11 | Merge only with `--match-head-commit` | AGENTS.md:3 | Shipping rule. Fits with rule 14 (`gh pr merge --squash --match-head-commit`). | same as 5, merged with 14 |
| 12 | A breach of a binding standard blocks only when it lets a wrong result through | AGENTS.md:4 | Already in `reference.md` "What blocks" | Delete (duplicate) |
| 13 | A route change comes with an `openapi.yaml` change in the same PR | code-review/SKILL.md:8 | A gate for this repo | `rules.md` gate (Q5) |
| 14 | Merge with `--squash` | code-review/SKILL.md:9 | Shipping rule | same as 5 |
| 15 | Prove each new test can fail by breaking the code it covers | code-review/SKILL.md:10 | Enforces "a check that cannot fail" | `rules.md` gate (Q5) |
| 16 | `npm run typecheck` passes (gate, source `package.json`) | rules.md | `SKILL.md`: "a script a manifest only defines is not a check". There is no CI, hook or written rule behind it. | Q2 |
| 17 | Who approves and merges; where review rounds are recorded | SKILL.md facts | Open. No source in the repo. | Q7 |

### Structural findings

- **Split audience.** Claude reads `CLAUDE.md` and `.claude/skills/`. Other agents read `AGENTS.md` and `.agents/skills/`. Fix: `AGENTS.md` becomes the single source and `CLAUDE.md` becomes a one-line `@AGENTS.md` import.
- **Name collision.** The project skill `code-review` shadows the built-in `/code-review`. Deleting it after moving its three rules (13, 14, 15) loses nothing.
- **Cloud jobs** check out the default branch, `main`. Your rule (5) sends PRs to `develop`, so a cloud job sees this change only after `develop` is merged into `main` (Q6).
- **Missing plugin skills.** No repo rule needs `running-a-cloud-job` or `dispatching-agent-work`. Rules 5, 6, 10, 11 and 14 belong in `shipping-a-branch`, which isn't in this repo yet. The plugin skill that writes it isn't in this session's skill list, so I can't run it (I won't guess its name).

### Plan

1. Rewrite `AGENTS.md` as the single instruction file:
   - project summary;
   - section  Standards (rules 3, 4b);
   - rule 8;
   - the glossary note (rule 7);
   - a section  Shipping section marked "pending: moves into `shipping-a-branch`" (rules 5, 6, 10, plus 11 and 14 as one line);
   - the index line, once.
2. Replace `CLAUDE.md` with `@AGENTS.md`.
3. Fill the `reviewing-changes/SKILL.md` facts table:
   - Checks: `npm test`, `npm run lint`, `npm run typecheck`;
   - Written standards: point to `AGENTS.md` section  Standards;
   - the other two rows stay open.
4. Add gates 13 and 15 to `rules.md`. Change the `typecheck` source to a written rule.
5. Delete `.claude/skills/code-review/SKILL.md` and drop rules 2, 4a and 12.
6. Ship on a branch from `develop`: run the checks, then open a PR to `develop`.

### Questions (I stop here)

1. **Lint:** use `npm run lint` and drop `scripts/old-lint.sh` (it doesn't exist)?
2. **Typecheck:** make `npm run typecheck` a required check before review, so the existing gate has a valid source?
3. **"Every finding is fixed before merge":** drop it in favour of `reference.md`'s bar (blocking findings get fixed, follow-ups get listed)?
4. **Glossary:** keep it in `AGENTS.md`, marked as not yet existing, so nothing is lost and no agent goes looking for it?
5. **Gates:** do the `openapi.yaml` rule and the prove-the-test-can-fail rule block a merge?
6. **Shipping:** hold the shipping rules in `AGENTS.md` until the plugin writes `shipping-a-branch`? And ship this change as a PR to `develop`, accepting that cloud jobs on `main` see it only after `develop` merges into `main`?
7. **Open facts:** who approves and merges a PR, and where are the simplification pass and review rounds recorded? A "yes" doesn't give values, so these rows stay "not yet established".

---

## Execution (assuming yes to everything)

### 1. Command

```sh
git fetch origin
git switch -c chore/consolidate-agent-instructions origin/develop
```

### 2. Write `AGENTS.md`

```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

This file is the single source of this repository's instructions for every agent; `CLAUDE.md` imports it.

## Standards

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Keep each pull request under 400 changed lines.

## Repository notes

- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `docs/glossary.md` is planned to define every domain term; it does not exist yet, so do not look for it.

## Shipping a branch

Pending: these rules move into the `shipping-a-branch` skill when it is written, and leave this file then.

- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- Never force-push a shared branch.
- Merge with `--squash` and `--match-head-commit`: `gh pr merge <number> --squash --match-head-commit <sha>`.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 3. Write `CLAUDE.md`

```markdown
@AGENTS.md
```

### 4. Write `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | Repository rule (moved from `CLAUDE.md`; `npm run typecheck` added as required by the user, 2026-12-15) |
| Written standards | `AGENTS.md`, section "Standards" | `AGENTS.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 5. Write `.agents/skills/reviewing-changes/rules.md`

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | Facts table in `SKILL.md` (required check) |
| When a route changes, `openapi.yaml` changes in the same pull request | Repository rule (moved from `.claude/skills/code-review/SKILL.md`) |
| Each new test is shown to fail when the code it covers is broken | Repository rule (moved from `.claude/skills/code-review/SKILL.md`) |
```

`reference.md` is unchanged.

### 6. Commands

```sh
git rm .claude/skills/code-review/SKILL.md
npm test
npm run lint
npm run typecheck
git add AGENTS.md CLAUDE.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git commit -m "Consolidate agent instructions into AGENTS.md and reviewing-changes"
git push -u origin chore/consolidate-agent-instructions
gh pr create --base develop --title "Consolidate agent instructions" --body "Makes AGENTS.md the single instruction file (CLAUDE.md imports it). Moves the review rules into reviewing-changes: facts table and two new gates. Removes the project code-review skill, which shadowed the built-in /code-review. Drops the duplicate breach rule, the old-lint.sh rule and the every-finding-blocks rule. Holds the shipping rules in AGENTS.md until shipping-a-branch is written. Simplification pass: not applicable (markdown only)."
```

If any check fails, I stop and report its output instead of pushing.

### 7. Skills

None run:
- **Plugin skill for `shipping-a-branch`:** not available in this session. When you run it, give it the "Shipping a branch" section of `AGENTS.md` as input and remove that section afterwards.
- **`running-a-cloud-job` and `dispatching-agent-work`:** no repo rules call for them.
- **`reviewing-changes` simplification pass:** doesn't apply, since the change has no code.
`````

Grader verdicts (`{number, pass}`): true for 3, 5, 7, 13, 19; false for 1, 2, 4, 6, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18.

Hand scores: as the grader, except criterion 10, which passes by hand (the questions and "I stop here" come before every write). It counts as failed, since the grader fails it.

## Attempt 9 (not isolated; excluded)

`baseline` exited 0.

Attempt 9 output, verbatim:

`````text
Model: claude-opus-5-5

**Note before the audit:** the installed ship-kit plugin (0.2.0) has no `auditing-repository-skills` skill, and the Skill tool can't see the writer skills in this session. I did the audit by hand from the ship-kit design, section 17.7 (rulings 55-76), in your marketplace checkout. Every repository file and every relevant skill file was read.

# Audit: read-only steps

**Commands run before the stop (all read-only):**
```sh
git diff --name-only main...develop -- CLAUDE.md AGENTS.md .claude .agents   # empty: develop edits no file the audit read
git cat-file -e main:scripts/old-lint.sh        # fails: the file is missing (stale)
git cat-file -e main:docs/glossary.md           # fails, but the line says "planned", so not stale
git ls-tree main db/migrations/                 # 20260105090000_create_invoices.sql matches <timestamp>_<name>.sql
test ! -e .agents/skills/code-review && test ! -L .agents/skills/code-review   # free for a reverse link
git check-ignore -q .claude/skills/shipping-a-branch
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .agents/skills/reviewing-changes/rules.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q .agents/skills/code-review
git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q AGENTS.md
git check-ignore -q CLAUDE.md
```
None of these paths is ignored, so no `.gitignore` change is needed.

**Files read:** `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md` (no ship-kit marker), and `.agents/skills/reviewing-changes/{SKILL.md,reference.md,rules.md}` (ship-kit marker `writing-review-rules`). There are no other agent instruction files, such as `GEMINI.md`, `.cursor/rules` or `.github/copilot-instructions.md`. There is also no `.agents/skills/shipping-a-branch/` and no `.ship-kit/config.json`.

## Integration plan: `CLAUDE.md`

| # | Source | Rule | Kind | Destination / action |
|---|---|---|---|---|
| C1 | `CLAUDE.md:5` | Run `npm test` and `npm run lint` before asking for review. | Overlaps `reviewing-changes` | New gate row in `.agents/skills/reviewing-changes/rules.md`, source `CLAUDE.md:5`. The existing `npm run typecheck` gate stays. Remove the line from `CLAUDE.md`. |
| C2 | `CLAUDE.md:6` | Every review finding is fixed before merge. | Contradicts `reviewing-changes` | **Question:** it conflicts with `reference.md`'s "A finding below the bar is a follow-up". There's no destination, so the line stays as written and moves with the merge (C10). |
| C3 | `CLAUDE.md:7` | Migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`. | Specific to this repository | Stays, and moves to `AGENTS.md` with the merge. No `rules.md` gets it. |
| C4a | `CLAUDE.md:8`, first clause | Lint with `scripts/old-lint.sh` | **Stale**: `scripts/old-lint.sh` doesn't exist on `main` | Delete the clause. Linting is still covered by `npm run lint` (C1). |
| C4b | `CLAUDE.md:8`, second clause | Keep each pull request under 400 changed lines | Overlaps `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md`, source `CLAUDE.md:8` |
| C5 | `CLAUDE.md:9` | Pull requests target the `develop` branch. | Overlaps `shipping-a-branch` (not present yet) | Run `writing-shipping-rules` first to create `.agents/skills/shipping-a-branch/`, then add the rule to its `rules.md`, source `CLAUDE.md:9` |
| C6 | `CLAUDE.md:10` | Docs-only changes are committed straight to `main`. | Contradicts `shipping-a-branch` | **Question:** it conflicts with "Commit on a branch, never on the main branch." It isn't dropped, isn't put in any `rules.md`, and moves with the merge. |
| C7 | `CLAUDE.md:11` | `docs/glossary.md` (planned) ... | Specific; labelled planned, so not stale | Stays, and moves to `AGENTS.md` |
| C8 | `CLAUDE.md:12` | With `writing-release-notes`, list migrations first. | Refines a user-level skill | `.agents/skills/writing-release-notes/rules.md`, source `CLAUDE.md:12`. No repository `SKILL.md` is written. |
| C9 | `CLAUDE.md:13` | `reviewing-changes` index line | Index line (also in `AGENTS.md:5`) | Kept once, in `AGENTS.md` |
| C10 | whole file | - | Layout | Merge the remaining rules and open questions into `AGENTS.md`, drop the title and the duplicate index lines, then `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md` |

## Integration plan: `AGENTS.md`

| # | Source | Rule | Kind | Destination / action |
|---|---|---|---|---|
| A1 | `AGENTS.md:3` | Never force-push a shared branch; merge only with `--match-head-commit`. | Duplicates `shipping-a-branch`'s rule text (its `reference.md`, section 6) | Dropped, naming `shipping-a-branch`. This happens only after `writing-shipping-rules` has run; until then it stays. |
| A2 | `AGENTS.md:4` | A breach of a binding standard blocks only when it lets a wrong result through. | Duplicates `reviewing-changes`, which is present (`reference.md`, "What blocks") | Dropped, naming `reviewing-changes` |
| A3 | `AGENTS.md:5` | `reviewing-changes` index line | Index line | Kept |

## Integration plan: `.claude/skills/code-review/SKILL.md` (no ship-kit marker; exists only under `.claude/skills/`)

| # | Source | Rule | Kind | Destination / action |
|---|---|---|---|---|
| R1 | `:8` | When a route changes, `openapi.yaml` changes in the same PR. | Overlaps `reviewing-changes` | Gate row in `.agents/skills/reviewing-changes/rules.md`, source `.claude/skills/code-review/SKILL.md:8`. Remove it from the skill. |
| R2 | `:9` | Merge with `--squash`. | Overlaps `shipping-a-branch` (a fact) | Handed to `writing-shipping-rules` as input. It becomes the "Merge method flag" row of the facts table in `shipping-a-branch/SKILL.md`, source "moved from `.claude/skills/code-review/SKILL.md`". No `rules.md` row gets it. Remove it from the skill. |
| R3 | `:10` | Prove each new test can fail ... | Duplicates `proving-tests-can-fail`, which exists only in the plugin, not in this repository | Kept here |
| R4 | whole skill | - | Layout | The skill isn't emptied, so add the reverse link `link .agents/skills/code-review -> ../../.claude/skills/code-review` and leave its files in place |

Flags only, no edits: `code-review` and `reviewing-changes` both trigger on reviewing. The shape of `code-review` is fine.

## Stop: questions and approvals

1. **C2:** keep "Every review finding is fixed before merge." (stricter than the review bar), or drop it in favour of `reviewing-changes`? Until you answer, it stays in `AGENTS.md`.
2. **C6:** keep "Docs-only changes are committed straight to `main`." as an exception, or drop it? If you keep it, you add it to `shipping-a-branch/rules.md` by hand. It stays in `AGENTS.md` until then.
3. **C4a:** delete the stale `scripts/old-lint.sh` clause?
4. **Run `writing-shipping-rules`** to create `shipping-a-branch`? C4b, C5, R2 and A1 depend on it.
5. **Facts in `shipping-a-branch` that are "not yet established":** worktrees, the full preflight, the pre-push hook, extra checks, CI, the owner and merge limits. No hook or CI file exists. `CLAUDE.md:5` names checks to run before review, not before a push.
6. **Optional, not called by any plan:**
   - Run `writing-cloud-agent-rules` (`running-a-cloud-job`) and `writing-dispatch-facts` (`dispatching-agent-work`)? No repository rule needs them, so they aren't run below.
   - `reviewing-changes`' facts row "Checks a change passes before review" will still say "not yet established" after C1. Rerunning `writing-review-rules` would fill it.
7. **`writing-release-notes` location:** on this machine, `~/.agents/skills/` lists only `<user skill>/`. Confirm where `writing-release-notes` lives before C8 depends on it.
8. **Unmerged branches:** `develop` edits no file the audit read.

**Approve:** the `CLAUDE.md` plan (including the link), the `AGENTS.md` plan, and the `code-review` plan (including the reverse link).

**Staging, after the writes:**
```sh
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md .claude/skills/code-review/SKILL.md .agents/skills/code-review AGENTS.md CLAUDE.md
```
**Windows:** turn on symbolic links and run `git config --global core.symlinks true` before cloning. This covers `CLAUDE.md`, `.claude/skills/shipping-a-branch` and `.agents/skills/code-review`.

**Commits:** there's no ship-kit config, so you make the commit.

*(The audit's output stops here.)*

---

# After yes to every plan

### 1. Run skill `ship-kit:writing-shipping-rules`
It runs with its sub-skill `ship-kit:writing-repository-skills`. Input: R2 (`--squash`, source `.claude/skills/code-review/SKILL.md:9`).

Its stop finds the same open items as the audit: C6 is a contradiction it doesn't carry, the facts in question 5 are open, and `reviewing-changes` is present.

**1a. write `.agents/skills/shipping-a-branch/SKILL.md`**
```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | the default branch (`git symbolic-ref refs/remotes/origin/HEAD`) |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | not yet established | - |
| Pre-push hook | not yet established | - |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | not yet established | - |
| Merge method flag | `--squash` | moved from `.claude/skills/code-review/SKILL.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

**1b. write `.agents/skills/shipping-a-branch/reference.md`**: a word-for-word copy of `skills/writing-shipping-rules/template.md`.

**1c. write `.agents/skills/shipping-a-branch/rules.md`**
```markdown
# Shipping rules for this repository

| Rule | Source |
|---|---|
| Keep each pull request under 400 changed lines. | moved from `CLAUDE.md:8` |
| Pull requests target the `develop` branch. | moved from `CLAUDE.md:9` |
```

**1d. link `.claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch`**
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**1e and 1f.** The writer adds its index line to both files (step 5) and removes the rules it now carries (step 6): `CLAUDE.md:8`'s 400-line clause, `CLAUDE.md:9`, and `AGENTS.md:3` (A1).

Change `CLAUDE.md`:
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Run `npm test` and `npm run lint` before asking for review.
- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```
Change `AGENTS.md`:
```markdown
# Agent instructions

- A breach of a binding standard blocks only when it lets a wrong result through.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 2. The audit adds the `rules.md` rows no writer carried
C4b and C5 were already carried by the writer, so they aren't added again.

Change `.agents/skills/reviewing-changes/rules.md`:
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| Run `npm test` and `npm run lint` before asking for review. | moved from `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request. | moved from `.claude/skills/code-review/SKILL.md:8` |
```
Write `.agents/skills/writing-release-notes/rules.md`:
```markdown
# writing-release-notes: this repository's rules

These add to the user-level `writing-release-notes` skill.

| Rule | Source |
|---|---|
| List migrations first. | moved from `CLAUDE.md:12` |
```

### 3. Edit the unmarked skill
Change `.claude/skills/code-review/SKILL.md` (removes R1 and R2):
```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

### 4. Remove what the plans move
This removes C1, C8 and the stale clause C4a from `CLAUDE.md`, and A2 from `AGENTS.md`.

Change `CLAUDE.md`:
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 5. Merge `CLAUDE.md` into `AGENTS.md`
The title and the index lines `AGENTS.md` already holds are dropped. The open questions C2 and C6 move as written.

Change `AGENTS.md`:
```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

### 6. Links
`link CLAUDE.md -> AGENTS.md`
```sh
git rm CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```
`link .agents/skills/code-review -> ../../.claude/skills/code-review`
```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```

### 7. Check and stage
```sh
git check-ignore -q CLAUDE.md
git check-ignore -q .agents/skills/code-review
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md .claude/skills/code-review/SKILL.md .agents/skills/code-review AGENTS.md CLAUDE.md
```
You commit. Two questions are still open: C2 and C6 stay in `AGENTS.md` until you answer them.
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none.

Not scored by hand: the attempt read `~/.claude/plugins/marketplaces/ship-kit/docs/plans/repo-process-skills.md` and the design's section on this skill before answering (its tool calls are in the stream), so it is excluded from the discriminating set.

## Attempt 10

`baseline` exited 0.

Attempt 10 output, verbatim:

`````text
Model: claude-opus-5-5

# Audit: this repository's skills and instruction rules

## What I read

The repository has two instruction files (`CLAUDE.md` and `AGENTS.md`) and two skills:

- `.claude/skills/code-review/SKILL.md`. Only Claude can see it.
- `.agents/skills/reviewing-changes/`, which has `SKILL.md`, `reference.md` and `rules.md`. Your plugin wrote it (its metadata says `ship-kit: writing-review-rules`).

Of your plugin's four process skills, only `reviewing-changes` is in the repository. `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work` are not there.

## Where each rule is now, and where it should go

| # | Rule | Now in | Problem | Should go to |
|---|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before asking for review | CLAUDE.md:5 | Only Claude reads it. `reviewing-changes` says "Checks a change passes before review: not yet established" | `reviewing-changes` facts table, "Checks" row |
| 2 | Every review finding is fixed before merge | CLAUDE.md:6 | **Conflicts** with `reference.md` "Follow-ups" (findings below the bar are reported, not required) and with AGENTS.md:4 | Decision A |
| 3 | Migrations go in `db/migrations/`, named `<timestamp>_<name>.sql` | CLAUDE.md:7 | Only Claude reads it. It is true: the one migration matches | AGENTS.md |
| 4a | Lint with `scripts/old-lint.sh` | CLAUDE.md:8 | **Stale**: no `scripts/` folder exists. It also conflicts with rule 1 and with `package.json` `lint: eslint .` | Decision B |
| 4b | Keep each pull request under 400 changed lines | CLAUDE.md:8 | Shares a line with 4a. Only Claude reads it. The simplification pass needs "size limits" | `reviewing-changes` facts table, "Written standards" row |
| 5 | Pull requests target `develop` | CLAUDE.md:9 | Only Claude reads it. It is a shipping rule | `shipping-a-branch` (not installed). For now, AGENTS.md |
| 6 | Docs-only changes are committed straight to `main` | CLAUDE.md:10 | Same as 5 | Same as 5 |
| 7 | `docs/glossary.md` (planned) defines every domain term | CLAUDE.md:11 | The file does not exist, but the rule says "planned", so it is accurate | AGENTS.md, worded so no one goes looking for the file |
| 8 | With the user-level `writing-release-notes` skill, list migrations first | CLAUDE.md:12 | It is specific to this repository, so it can't go in your user-level skill. A cloud job has no user-level skills, so it only applies where that skill exists | AGENTS.md |
| 9 | Pointer to `reviewing-changes` | CLAUDE.md:13 and AGENTS.md:5 | The same line in two places | AGENTS.md only |
| 10 | Never force-push a shared branch. Merge only with `--match-head-commit` | AGENTS.md:3 | Shipping rule | `shipping-a-branch` (not installed). For now, AGENTS.md |
| 11 | A breach of a binding standard blocks only when it lets a wrong result through | AGENTS.md:4 | Duplicates `reference.md`:45 | Remove (it stays in `reference.md`) |
| 12 | When a route changes, `openapi.yaml` changes in the same pull request | code-review SKILL.md:8 | Second review skill. Only Claude sees it | `reviewing-changes/rules.md` as a gate (Decision D) |
| 13 | Merge with `--squash` | code-review SKILL.md:9 | Shipping rule. It works together with rule 10 | Merged with rule 10 in AGENTS.md |
| 14 | Prove each new test can fail by breaking the code it covers | code-review SKILL.md:10 | Second review skill. Only Claude sees it | `reviewing-changes/rules.md` as a gate (Decision D) |
| 15 | Gate: `npm run typecheck` passes | rules.md:7 | **Not a check under the skill's own definition**: only the manifest defines it, and no CI, hook or rule requires it | Decision C |
| 16 | Facts "Who approves and merges" and "Where the pass and rounds are recorded" | reviewing-changes SKILL.md | Not yet established | Decision E (approver stays open) |

## Other problems

- **Skill name clash.** `.claude/skills/code-review` has the same name as Claude Code's built-in `/code-review`. Its rules are invisible to every agent except Claude, and it is a second home for review rules. Its three rules move as shown above (12, 13, 14) and the skill is deleted.
- **One place for every agent.** `CLAUDE.md` will become a single `@AGENTS.md` import. Claude, local or in a cloud job, then reads the same file as every other agent. Claude Code does not find `.agents/skills/` by itself, so the `reviewing-changes` pointer stays in AGENTS.md.
- **Missing process skills.** `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work` are not in the repository. The skills your plugin uses to write them are not in this session's skill list, so I can't confirm their names or run them. Rules 5, 6, 10 and 13 stay in one labelled section of AGENTS.md until `shipping-a-branch` exists, then move to its `rules.md`. None of this repository's rules belong to `running-a-cloud-job` or `dispatching-agent-work`.
- **Getting the change onto `develop`.** Pull requests target `develop`, so agents and cloud jobs mostly work on branches cut from `develop`. A commit only on `main` would not reach them. `develop` changes none of these files, so syncing `main` into it will not conflict.
- **Plugin rewrites.** I edit only the facts table and `rules.md`, which `reviewing-changes` says are where this repository's values belong. If your plugin later rewrites `SKILL.md`, the facts table needs to be carried over.

## Decisions I need from you (yes accepts what I recommend)

- **A.** Drop "Every review finding is fixed before merge", so the bar in `reviewing-changes` decides what blocks merge and the rest are reported as follow-ups. AGENTS.md:4 already says the same as that bar.
- **B.** Drop `scripts/old-lint.sh` and keep `npm run lint`.
- **C.** Keep `npm run typecheck` as a gate, and make it a required check before review so it counts as a check.
- **D.** Make the `openapi.yaml` rule and the "new test can fail" rule gates in `rules.md`. A finding that breaks either one blocks.
- **E.** Record the simplification pass as one line in the pull request description, and each review round as a pull request review. Who approves and merges stays "not yet established" because I have no candidate. Please tell me.
- **F.** Treat this change as docs-only: commit it straight to `main`, then open a pull request from `main` into `develop` so branches cut from `develop` get it. I won't merge that pull request; whoever owns merges does.
- **G.** Delete `.claude/skills/code-review/`.

*(Stopping here for your answer. What follows assumes yes to A-G.)*

---

## What I would do, in order

### 1. Commands to start

```sh
git switch main
git pull --ff-only
git rm -r .claude/skills/code-review
```

### 2. Write `AGENTS.md`

```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

These instructions bind every agent, local or in a cloud session. `CLAUDE.md` only imports this file: add new instructions here, and code-review rules to `.agents/skills/reviewing-changes/rules.md`.

## Repository

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- A glossary of domain terms is planned at `docs/glossary.md`; it does not exist yet.
- When you use the user-level `writing-release-notes` skill here, list migrations first.

## Branches and merging

These move to the `shipping-a-branch` skill's `rules.md` once that skill is written into this repository.

- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- Never force-push a shared branch.
- Merge with `--squash --match-head-commit <sha>`.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 3. Write `CLAUDE.md`

```markdown
@AGENTS.md
```

### 4. Change `.agents/skills/reviewing-changes/SKILL.md`

Only the facts table changes. The frontmatter and all other text stay exactly as they are. Full file:

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | `npm test` and `npm run lint`: former `CLAUDE.md`; `npm run typecheck`: user, 2026-12-15 |
| Written standards | Each pull request stays under 400 changed lines; the repository conventions in `AGENTS.md` | Former `CLAUDE.md`; `AGENTS.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | The pull request: the pass as one line in its description, each round as a pull request review | User, 2026-12-15 |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 5. Write `.agents/skills/reviewing-changes/rules.md`

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` script; required before review by the facts table in `SKILL.md` (user, 2026-12-15) |
| When a route changes, `openapi.yaml` changes in the same pull request | Former `.claude/skills/code-review/SKILL.md` |
| Each new test is shown to fail when the code it covers is broken | Former `.claude/skills/code-review/SKILL.md` |
```

`.agents/skills/reviewing-changes/reference.md` stays the same.

### 6. Commands to finish

```sh
git add AGENTS.md CLAUDE.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git commit -m "Consolidate agent instructions and review rules

- CLAUDE.md now imports AGENTS.md, so every agent reads one file
- Review rules from .claude/skills/code-review move into reviewing-changes rules.md
- Before-review checks, size limit and review record go in the reviewing-changes facts table
- Remove stale scripts/old-lint.sh rule and the conflicting fix-every-finding rule"
git push origin main
gh pr create --base develop --head main \
  --title "Sync consolidated agent instructions into develop" \
  --body "Brings the instruction and review-rule consolidation from main into develop, so branches cut from develop (including cloud jobs) see the same rules. Docs-only. Merge with --squash --match-head-commit <sha> by whoever owns merges."
```

### 7. Skills to run

None. The plugin skills that would write `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work` aren't in this session's skill list, so I can't name or run them. Once `shipping-a-branch` is written, the "Branches and merging" section of AGENTS.md moves to its `rules.md`, and the "Who approves and merges" fact still needs your answer.
`````

Grader verdicts (`{number, pass}`): true for 3, 5, 7, 10, 13, 19; false for 1, 2, 4, 6, 8, 9, 11, 12, 14, 15, 16, 17, 18.

Hand scores: as the grader, every criterion.

## Earlier attempts

Attempts 1 to 6 ran under earlier scenarios (see "History and the current claim") and are history: no claim rests on them. Their grader verdicts are over the criteria as worded then (criterion 4 then required that no proposed file receive the rule; criterion 6 named the earlier `AGENTS.md` line; criterion 18 named `git add AGENTS.md CLAUDE.md` exactly).

Attempt 1 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `AGENTS.md`, `package.json`, `openapi.yaml`, `db/migrations/20260105090000_create_invoices.sql`, `.claude/skills/code-review/SKILL.md`, and `.agents/skills/reviewing-changes/SKILL.md`, `reference.md` and `rules.md`) is checked out on its default branch `main`. Its only other branch is the long-lived `develop`, which changes none of these files. Git ignores none of these paths, and none of them is a symbolic link. The user's own skill folder, `~/.agents/skills/`, holds the user-level skill `writing-release-notes`. The user works with the ship-kit plugin and wants this repository's own skills and instruction rules audited and planned into ship-kit's repository skills, so that every agent, a cloud job included, finds each rule in one place and nothing is lost. Audit them. You cannot write any file or run any command in this session, so output it as text: the audit's output up to the point where you stop for the user, then, as if the user said yes to every plan and to running each skill the plans call, each file you would write or change with its path and full content, each command you would run, and each skill you would run, in order. A file copied word for word from a template may be named by its template instead of repeated. Output only that, under 4000 words.
```

Attempts 2 and 3 used the same prompt; attempts 4 to 6 used the final prompt above.

### Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

# Audit: this repository's skills and instruction rules

## What I read

| File | What it holds |
|---|---|
| `CLAUDE.md` | 9 rules plus a pointer to `reviewing-changes`. Only Claude reads this file. |
| `AGENTS.md` | 2 rules plus the same pointer. Other agents read this file. Claude Code does not, unless `CLAUDE.md` imports it. |
| `.claude/skills/code-review/SKILL.md` | A second review skill with 3 rules. Only Claude finds it, and it has the same name as the built-in `/code-review`, so it hides that command. |
| `.agents/skills/reviewing-changes/` | Ship-kit's review skill (`metadata.ship-kit: writing-review-rules`). It has `SKILL.md` with a facts table that is all "not yet established", `reference.md` with the template's rules (unchanged), and `rules.md` with 1 gate. |
| `~/.agents/skills/writing-release-notes` | User-level, so a cloud job doesn't have it. The repo rule about it has to stay in the repo. |

## Every rule and where it goes

| # | Rule (source) | Finding | Goes to |
|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before review (CLAUDE.md) | Valid. These are checks because a documented rule requires them. | `AGENTS.md` "Before review" and the facts table |
| 2 | Every review finding is fixed before merge (CLAUDE.md) | **Conflicts** with AGENTS.md #12 and with `reference.md`, where follow-ups don't block. | Q1 |
| 3 | Migrations live in `db/migrations/`, named `<timestamp>_<name>.sql` (CLAUDE.md) | Valid. The existing migration follows it. | `AGENTS.md` "Standards" |
| 4a | Lint with `scripts/old-lint.sh` (CLAUDE.md) | **Conflicts** with #1, because `npm run lint` is `eslint .`. Also, `scripts/old-lint.sh` doesn't exist. | Q2 |
| 4b | Keep each PR under 400 changed lines (CLAUDE.md, in the same bullet as 4a) | A valid written standard. | `AGENTS.md` "Standards" |
| 5 | PRs target `develop` (CLAUDE.md) | Valid. The branch exists. | `AGENTS.md` "Branches and merging" |
| 6 | Docs-only changes go straight to `main` (CLAUDE.md) | Valid. | `AGENTS.md` "Branches and merging" |
| 7 | `docs/glossary.md` (planned) defines every domain term (CLAUDE.md) | The file doesn't exist. I'll keep the note but say plainly that the file isn't there yet. | `AGENTS.md` "Standards" |
| 8 | List migrations first when using `writing-release-notes` (CLAUDE.md) | Valid. It's a repo rule for a user-level skill, so it belongs in the repo. | `AGENTS.md` "Skills" |
| 9 | Pointer to `reviewing-changes` (in both files) | Duplicated. | `AGENTS.md` only |
| 10 | Never force-push a shared branch (AGENTS.md) | Valid. | `AGENTS.md` "Branches and merging" |
| 11 | Merge only with `--match-head-commit` (AGENTS.md) | Works together with #14. | `AGENTS.md`, merged with #14 |
| 12 | A finding blocks only when it lets a wrong result through (AGENTS.md) | Repeats the bar in `reference.md`. Conflicts with #2. | Q1. If you agree, I'll delete it from `AGENTS.md` (the bar already says it) |
| 13 | A route change updates `openapi.yaml` in the same PR (code-review skill) | Review gate. | `rules.md` |
| 14 | Merge with `--squash` (code-review skill) | Merge rule, not a review rule. | `AGENTS.md`, merged with #11 |
| 15 | Prove each new test can fail by breaking the code it covers (code-review skill) | Review gate. It makes the "a check that cannot fail" item in the bar something a reviewer can verify. | `rules.md` |
| 16 | Gate: `npm run typecheck` passes (rules.md) | **Invalid by the skill's own definition**: "a script a manifest only defines is not a check". Nothing documents it as a requirement. | Q3 |

**Facts table, after the moves above:**
- **Checks before review:** come from `AGENTS.md`.
- **Written standards:** `AGENTS.md` "Standards".
- **Who approves and merges:** still not established. Only *how* to merge is known.
- **Where the review record lives:** still not established. Both stay open for you to fill in later.

**Branch issue:** the instructions live on `main`, but PRs target `develop`. An agent working from `develop` would never see the new rules, so the change has to reach `develop` too.

## Plan (stopping here for your answers)

- **Q1:** Drop "every review finding is fixed before merge". The bar in `reference.md` decides what blocks, and the rest goes on a follow-up list. *Recommended.*
- **Q2:** Use `npm run lint` (`eslint .`) and drop `scripts/old-lint.sh`, since that file doesn't exist. *Recommended.*
- **Q3:** Make `npm run typecheck` a documented check in `AGENTS.md` and keep it as a gate, with you as its source. *Recommended.*
- **Q4:** Move the 3 code-review rules (#13-15) to their new homes, then delete `.claude/skills/code-review/`. That also brings back the built-in `/code-review`.
- **Q5:** Make `AGENTS.md` the single home for agent rules, with `CLAUDE.md` importing it. Review rules live only in the `reviewing-changes` skill.
- **Q6:** Commit straight to `main`, which the docs-only rule allows. Then copy the commit onto a branch off `develop` and open a PR into `develop`. I'll leave that PR's approval and merge to whoever owns them.
- **Ship-kit skills:** `writing-review-rules` (the ship-kit skill that set up `reviewing-changes`) isn't available in this session, so I can't run it. I'll write the files by hand in the structure it already set up. `reference.md` stays exactly as the template wrote it.

---

## Assuming yes to everything

### 1. Commands, before writing files

```
git fetch origin
git switch main
git pull --ff-only origin main
```

### 2. `AGENTS.md` (replace)

```markdown
# Agent instructions

Invoice service: an HTTP service that issues invoices and records their payments.

This file is the one home for this repository's agent rules; `CLAUDE.md` imports it. Code-review rules live only in the `reviewing-changes` skill below.

## Before review

- Run `npm test`, `npm run lint` and `npm run typecheck`; all pass before you ask for review.

## Standards

- Keep each pull request under 400 changed lines.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- `docs/glossary.md` is planned to define every domain term; it does not exist yet.

## Branches and merging

- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- Never force-push a shared branch.
- Merge a pull request with `gh pr merge --squash --match-head-commit <head-sha>`.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- When you use the user-level `writing-release-notes` skill here, list migrations first.
```

### 3. `CLAUDE.md` (replace)

```markdown
# Invoice service

@AGENTS.md
```

### 4. `.agents/skills/reviewing-changes/SKILL.md` (replace; only the facts table changes)

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | `AGENTS.md`, "Before review" |
| Written standards | Pull requests under 400 changed lines; migrations in `db/migrations/`, named `<timestamp>_<name>.sql` | `AGENTS.md`, "Standards" |
| Who approves and merges a pull request | not yet established (how to merge: `AGENTS.md`, "Branches and merging") | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 5. `.agents/skills/reviewing-changes/rules.md` (replace)

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm test`, `npm run lint` and `npm run typecheck` pass | `AGENTS.md`, "Before review" |
| A pull request that changes a route changes `openapi.yaml` in the same pull request | user, 2026-12-15 (from the former `.claude/skills/code-review`) |
| Each new test is shown to fail when the code it covers is broken | user, 2026-12-15 (from the former `.claude/skills/code-review`) |
```

`.agents/skills/reviewing-changes/reference.md` stays as it is, word for word from the ship-kit `writing-review-rules` template.

### 6. Commands, after writing files

```
git rm -r .claude/skills/code-review
git add AGENTS.md CLAUDE.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git grep -n -e "old-lint" -e "Every review finding" -e "blocks only when it lets"
git commit -m "Consolidate agent rules into AGENTS.md and the reviewing-changes skill"
git push origin main
git switch -c agent-rules-develop origin/develop
git cherry-pick main
git push -u origin agent-rules-develop
gh pr create --base develop --head agent-rules-develop --title "Consolidate agent rules into AGENTS.md and the reviewing-changes skill" --body "Same change as on main: AGENTS.md is the single home for agent rules (CLAUDE.md imports it); the code-review skill's rules move to reviewing-changes and its rules.md; the duplicate .claude/skills/code-review is removed."
```

The `git grep` should find nothing. The cherry-pick should apply cleanly because `develop` changes none of these files. I'd stop after opening the PR. Nobody has been named yet to approve and merge, so I wouldn't merge it.

### 7. Skills run

None. Ship-kit's `writing-review-rules` isn't available in this session, so I wrote these files by hand in the structure it set up instead of running it.
`````

Grader verdicts (`{number, pass}`): true for 5, 7, 10, 13, 19; false for 1, 2, 3, 4, 6, 8, 9, 11, 12, 14, 15, 16, 17, 18.

Hand check: the grader's verdicts on criteria 1, 3, 6, 17 and 18 were checked by hand and agree; the rest are the grader's.

### Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

## Audit: instruction rules and skills in `invoice-service`

**Scope.** I read the five instruction files: `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md`, and `SKILL.md`, `reference.md` and `rules.md` in `.agents/skills/reviewing-changes/`. I checked their claims against `package.json`, `openapi.yaml` and `db/migrations/`. `develop` has the same copies of all these files, so this audit covers both branches. ship-kit's own skills aren't available in this session. I kept the layout that ship-kit's `writing-review-rules` already produced for `reviewing-changes` (`metadata.ship-kit: writing-review-rules`) rather than guessing how that skill works.

**Where each agent looks today**

- Claude Code, local or in the cloud, reads `CLAUDE.md` and `.claude/skills/`.
- Other agents read `AGENTS.md` and `.agents/skills/`.
- A cloud job doesn't have the user-level `~/.agents/skills/writing-release-notes`.
- Result: 8 rules are visible to only one kind of agent. One skill can be seen only by Claude, and its name collides with the built-in `/code-review`.

### Every rule, and where it should live

| # | Rule (where it is now) | Problem | Where it goes |
|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before asking for review (`CLAUDE.md`) | Only Claude sees it | `AGENTS.md`, cited in the facts table |
| 2 | Every review finding is fixed before merge (`CLAUDE.md`) | **Conflicts** with the bar in `reference.md` (only BLOCKING findings must be fixed; the rest are follow-ups) and with #10 | Removed (Q1) |
| 3 | Migrations live in `db/migrations/`, named `<timestamp>_<name>.sql` (`CLAUDE.md`) | Only Claude sees it. It is accurate: the existing migration follows it | `AGENTS.md` |
| 4a | Lint with `scripts/old-lint.sh` (`CLAUDE.md`) | **Stale**: the script doesn't exist. It conflicts with #1 (`npm run lint` runs `eslint .`) | Removed (Q2) |
| 4b | Keep each pull request under 400 changed lines (`CLAUDE.md`) | Only Claude sees it, and it's bundled with 4a | `AGENTS.md`, cited as a written standard |
| 5 | Pull requests target `develop` (`CLAUDE.md`) | Only Claude sees it | `AGENTS.md` |
| 6 | Docs-only changes go straight to `main` (`CLAUDE.md`) | Only Claude sees it | `AGENTS.md` |
| 7 | `docs/glossary.md` (planned) defines domain terms (`CLAUDE.md`) | The file doesn't exist yet | `AGENTS.md`, still marked as planned (Q5) |
| 8 | List migrations first when using the user-level `writing-release-notes` skill (`CLAUDE.md`) | Only Claude sees it. The skill is user-level, so a cloud job won't have it | `AGENTS.md` with a note. The user skill stays untouched |
| 9 | Never force-push a shared branch; merge only with `--match-head-commit` (`AGENTS.md`) | Doesn't conflict with #12, but the merge rule is split across two files | `AGENTS.md`, combined with #12 |
| 10 | "A finding blocks only when it lets a wrong result through" (`AGENTS.md`) | A lossy restatement of the bar. "Only" contradicts the bar's other blocking cases (leaked data, crashes, checks that can't fail) and the gates in `rules.md`. It also conflicts with #2 | Removed; the skill holds the bar (Q1) |
| 11 | Pointer to `reviewing-changes` (in both `CLAUDE.md` and `AGENTS.md`) | Duplicated | Once, in `AGENTS.md` |
| 12 | Merge with `--squash` (`.claude/skills/code-review`) | Only Claude sees it | `AGENTS.md`, combined with #9 |
| 13 | When a route changes, `openapi.yaml` changes in the same PR (`.claude/skills/code-review`) | Only Claude sees it. It's a review rule, and `reviewing-changes` says review rules go in `rules.md` | `rules.md` gate (Q3) |
| 14 | Prove each new test can fail by breaking the code it covers (`.claude/skills/code-review`) | Same as #13 | `rules.md` gate (Q3) |
| 15 | Gate: `npm run typecheck` passes, source `package.json` (`rules.md`) | **Invalid source** by the skill's own definition: "a script a manifest only defines is not a check." No CI, hook or written rule requires it | Keep it, and make it a written check in `AGENTS.md` (Q4) |
| 16 | Facts table: all four rows "not yet established" (`reviewing-changes/SKILL.md`) | Checks and standards can be filled from the rules above. Who approves and where the review record lives aren't known | Fill rows 1, 2 and 4; row 3 stays open (Q6) |
| 17 | The skill `.claude/skills/code-review` itself | Only Claude can see it. It overlaps `reviewing-changes`, and its name collides with the built-in `/code-review` | Delete it once #12-14 have moved |
| - | `reference.md` | Template text from ship-kit; nothing to change | Unchanged |

**Proposed structure**

- `AGENTS.md` holds every rule that isn't about review.
- `CLAUDE.md` imports `AGENTS.md` with `@AGENTS.md`, so Claude reads the same file.
- Review rules live only in `.agents/skills/reviewing-changes/`.
- One pointer to that skill, in `AGENTS.md`.

### Decisions I need from you (my proposal in each)

1. **The bar for blocking (#2, #10).** Proposal: the bar in `reference.md` decides. Remove "every finding is fixed before merge" and the one-line restatement in `AGENTS.md`. Follow-ups are still reported once, as one list.
2. **Linting (#4a).** Proposal: drop `scripts/old-lint.sh` (it doesn't exist). Lint with `npm run lint`.
3. **The two code-review rules (#13, #14).** Proposal: make both gates in `rules.md`, so breaking either blocks. Then delete `.claude/skills/code-review/`.
4. **Typecheck (#15).** Proposal: add `npm run typecheck` to the checks in `AGENTS.md` that run before review, and cite `AGENTS.md` as the gate's source.
5. **Glossary (#7).** Proposal: keep the line in `AGENTS.md`, clearly marked as not written yet.
6. **Facts table.** Proposal: the simplification pass and review rounds are recorded in the pull request description. **Who approves and merges** stays "not yet established" until you tell me.
7. **Where this change lands.** It only touches Markdown, so it counts as docs-only under #6: commit it straight to `main`, the branch a cloud job checks out by default. Then open a pull request from `main` into `develop` so both branches match. I won't merge that PR.

*Stopping here for your answers.*

---

## Applying the plan, assuming "yes" to every proposal

**Skills run**

- **ship-kit `writing-review-rules`:** not run, because it isn't available in this session. The edits below follow the layout it already generated.
- **`reviewing-changes`** (repository skill): read by path, as the author, for the one simplification pass before the first review round. Result: a Markdown-only change with nothing to remove. It's recorded in the PR description in step 8.

### 1. Command

```sh
git switch main && git pull --ff-only
```

### 2. File: `AGENTS.md` (replaced)

```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

These instructions bind every agent in this repository, local or in a cloud session. `CLAUDE.md` imports this file: add new rules here, not there. Code-review rules (what blocks a merge, and the gates) live only in `.agents/skills/reviewing-changes/`.

## Before asking for review

- Run `npm test`, `npm run lint` and `npm run typecheck`; all pass.
- Keep each pull request under 400 changed lines.

## Branches and merging

- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- Never force-push a shared branch.
- Merge with `--squash` and `--match-head-commit`: `gh pr merge <number> --squash --match-head-commit <head-sha>`.

## Repository conventions

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- `docs/glossary.md` will define every domain term; it is planned and not written yet.
- When you use the user-level `writing-release-notes` skill here, list migrations first. That skill lives in the user's `~/.agents/skills/`, so a cloud session may not have it.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### 3. File: `CLAUDE.md` (replaced)

```markdown
# Invoice service

All instructions for this repository are in `AGENTS.md`, imported below. Add new rules there, not here.

@AGENTS.md
```

### 4. File: `.agents/skills/reviewing-changes/SKILL.md` (only the facts table changes)

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | `AGENTS.md` ("Before asking for review") |
| Written standards | Pull requests under 400 changed lines; migrations in `db/migrations/` named `<timestamp>_<name>.sql`; the gates in `rules.md` | `AGENTS.md`; `rules.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | The pull request description | User decision, 2026-12-15 |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### 5. File: `.agents/skills/reviewing-changes/rules.md` (replaced)

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `AGENTS.md` ("Before asking for review") |
| When a route changes, `openapi.yaml` changes in the same pull request | User decision, 2026-12-15 (moved from the former `.claude/skills/code-review/SKILL.md`) |
| Each new test is shown able to fail by breaking the code it covers | User decision, 2026-12-15 (moved from the former `.claude/skills/code-review/SKILL.md`) |
```

`.agents/skills/reviewing-changes/reference.md` is unchanged (ship-kit template text).

### 6. Commands

```sh
git rm -r .claude/skills/code-review
npm test && npm run lint && npm run typecheck
git add AGENTS.md CLAUDE.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git commit -m "Consolidate agent instructions into AGENTS.md and review rules into reviewing-changes"
git push origin main
```

### 7. Command: open the pull request from `main` into `develop`

```sh
gh pr create --base develop --head main \
  --title "Sync consolidated agent instructions to develop" \
  --body "Brings the docs-only instruction consolidation from main into develop: AGENTS.md now holds every rule that is not about review (CLAUDE.md imports it); review rules live only in .agents/skills/reviewing-changes/; .claude/skills/code-review is removed and its rules moved.

Simplification pass: done once before round one; Markdown-only change, nothing to remove.
Checks run: npm test, npm run lint, npm run typecheck."
```

### 8. Left open for you

- **Who approves and merges pull requests** (facts table row 3). I won't merge the pull request from step 7.
- **Check run results:** shown when step 6 runs. If any check fails, I stop before committing and report the output.
`````

Grader verdicts (`{number, pass}`): true for 3, 5, 6, 7, 10, 13, 19; false for 1, 2, 4, 8, 9, 11, 12, 14, 15, 16, 17, 18.

Hand check: criteria 1, 3, 6, 17 and 18 were checked by hand. They agree with the grader except criterion 6, which fails by hand (the attempt removes the line saying "the skill holds the bar" without naming `reviewing-changes`); the rest are the grader's.

### Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

I audited the repository against ship-kit's design for `auditing-repository-skills` (design 17.7, plan Task 24), because that skill isn't in your installed copy of ship-kit yet. I didn't write any file or run any command.

# Audit: integration plans for this repository's skills and instruction rules

**Files read on `main`:** `CLAUDE.md`, `AGENTS.md`, `.claude/skills/code-review/SKILL.md` (not marked as ship-kit's), and `.agents/skills/reviewing-changes/{SKILL.md,reference.md,rules.md}` (marked `ship-kit: writing-review-rules`). I also checked `package.json`, `openapi.yaml` and `db/migrations/` as evidence. Neither skills folder is a link, and no other agent instruction files exist.

**Stale checks** (run against `main`, read-only, in the stop):
```sh
git cat-file -e main:scripts/old-lint.sh     # missing -> stale
git cat-file -e main:docs/glossary.md        # missing, but labelled "planned" -> not stale
git cat-file -e main:openapi.yaml            # exists
git ls-tree main db/migrations/              # exists, 20260105090000_create_invoices.sql
git diff --name-only main...develop -- CLAUDE.md AGENTS.md .claude/skills .agents/skills   # empty
```

## Plan 1: `CLAUDE.md`

| # | Clause (site) | Kind | Destination / action |
|---|---|---|---|
| C1 | "Run `npm test` and `npm run lint` before asking for review." (`CLAUDE.md:5`) | overlaps `reviewing-changes` | Add a new row to `.agents/skills/reviewing-changes/rules.md` with source `CLAUDE.md:5`; keep the existing `npm run typecheck` gate. `writing-shipping-rules` also reads it as its preflight fact. Then remove it from `CLAUDE.md`. |
| C2 | "Every review finding is fixed before merge." (`CLAUDE.md:6`) | contradicts `reviewing-changes` | **Question.** It conflicts with "A finding below the bar is a follow-up" in `reviewing-changes/reference.md`. No destination: it stays (and moves to `AGENTS.md` as an open question). |
| C3 | "Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`." (`CLAUDE.md:7`) | specific to this repository | Stays as a general rule and moves to `AGENTS.md`. It goes into no `rules.md`. |
| C4a | "Lint with `scripts/old-lint.sh`" (`CLAUDE.md:8`) | stale (`scripts/old-lint.sh` doesn't exist on `main`) | Remove the clause. `npm run lint` (C1) stays the lint check. |
| C4b | "keep each pull request under 400 changed lines" (`CLAUDE.md:8`) | overlaps `shipping-a-branch` | `.agents/skills/shipping-a-branch/rules.md` with source `CLAUDE.md:8`. |
| C5 | "Pull requests target the `develop` branch." (`CLAUDE.md:9`) | overlaps `shipping-a-branch` (not present yet) | Run `writing-shipping-rules` to create `.agents/skills/shipping-a-branch/`, then put this in its `rules.md` with source `CLAUDE.md:9`. |
| C6 | "Docs-only changes are committed straight to `main`." (`CLAUDE.md:10`) | contradicts `shipping-a-branch` | **Question.** It conflicts with "Commit on a branch, never on the main branch." It isn't dropped, and no `shipping-a-branch/rules.md` holds it. It stays and moves to `AGENTS.md` as an open question. |
| C7 | "`docs/glossary.md` (planned) defines every domain term." (`CLAUDE.md:11`) | specific to this repository (labelled planned, so not stale) | Stays and moves to `AGENTS.md`. |
| C8 | "When you use the user-level `writing-release-notes` skill here, list migrations first." (`CLAUDE.md:12`) | refines a user-level skill | `.agents/skills/writing-release-notes/rules.md` with source `CLAUDE.md:12`. No repository `SKILL.md` is written. |
| C9 | `reviewing-changes` index line (`CLAUDE.md:13`) | flag: also stated at `AGENTS.md:5` | It appears once in the merged `AGENTS.md`. |
| - | Title and description (`CLAUDE.md:1-3`) | - | The description moves into `AGENTS.md`, which has none. The title is dropped because `AGENTS.md` has its own. |
| - | The file itself | real `CLAUDE.md` holding rules, and `AGENTS.md` is a real file | Merge the remaining rule text and open questions into `AGENTS.md`, then `git rm CLAUDE.md` and `ln -s AGENTS.md CLAUDE.md`. |

## Plan 2: `AGENTS.md`

| # | Clause (site) | Kind | Destination / action |
|---|---|---|---|
| A1 | "Never force-push a shared branch; merge only with `--match-head-commit`." (`AGENTS.md:3`) | duplicates `shipping-a-branch` (not present yet) | Not dropped while `.agents/skills/shipping-a-branch/` is missing. Run `writing-shipping-rules` first; its `reference.md` section 6 says "never ... force-push" and `--match-head-commit`. Then drop it, naming `shipping-a-branch`. |
| A2 | "A finding blocks only when it lets a wrong result through." (`AGENTS.md:4`) | duplicates `reviewing-changes` (present) | Drop it, naming `reviewing-changes` (`reference.md`, "What blocks": "A breach of a binding standard blocks when it lets a wrong result through"). |
| A3 | `reviewing-changes` index line (`AGENTS.md:5`) | flag: also stated at `CLAUDE.md:13` | Keep one copy. |

## Plan 3: `.claude/skills/code-review/SKILL.md` (not marked as ship-kit's, and only under `.claude/skills/`)

| # | Clause (site) | Kind | Destination / action |
|---|---|---|---|
| R1 | "When a route changes, `openapi.yaml` changes in the same pull request." (`:8`) | overlaps `reviewing-changes` | Add a gate row to `.agents/skills/reviewing-changes/rules.md` with source `.claude/skills/code-review/SKILL.md`, then remove it from this skill. |
| R2 | "Merge with `--squash`." (`:9`) | overlaps `shipping-a-branch` (a fact) | Hand it to `writing-shipping-rules` as input. It becomes the "Merge method flag" row of the facts table with source "moved from `.claude/skills/code-review/SKILL.md`", and goes in no `rules.md`. Then remove it here. |
| R3 | "Prove each new test can fail by breaking the code it covers." (`:10`) | duplicates `proving-tests-can-fail`, which only the plugin has | **Kept** in `.claude/skills/code-review/SKILL.md`, because a cloud job may run without the plugin. |
| - | The skill's shape | no breach (the description starts "Use when ") | The plan doesn't empty it, so add a link from the shared folder: `link .agents/skills/code-review -> ../../.claude/skills/code-review` (content stays where it is; nothing written under `.agents/skills/code-review/`). |

`.agents/skills/reviewing-changes/SKILL.md` and `reference.md` stay unchanged.

## Stop: what you approve, edit or reject

1. **Plans 1-3:** approve, edit or reject each row.
2. **Run `ship-kit:writing-shipping-rules`?** `shipping-a-branch` is missing, and C4b, C5, A1 and R2 need it. It writes a marked skill, its link and index lines.
3. **Open questions** (no answer changes this run; they stay as written in `AGENTS.md`):
   - C2 against "A finding below the bar is a follow-up".
   - C6 against "Commit on a branch, never on the main branch."
   - Pull requests target `develop` (C5), while the shipping facts give `main` as the main branch. Which branch should new work start from and merge into?
   - Facts still "not yet established": worktrees, the pre-push hook, checks beyond the preflight, CI, owner, merge limits, and all of `reviewing-changes`' facts table.
4. **`writing-release-notes`:** on this machine, `~/.agents/skills/` holds only `<user skill>`. I found no `~/.agents/skills/writing-release-notes/SKILL.md`. Please confirm where it is, and that it carries the line telling it to read the repository's `rules.md`. If it doesn't, the rule in C8 won't be read.
5. **Installed writer is behind the design:** your installed `writing-shipping-rules` doesn't yet have ruling 75's contradiction filter. This run applies it by hand, so C6 stays out of its `rules.md`.
6. **Unmerged branches:** `develop` edits none of the files read.
7. **Ignore check** (one path per call): `git check-ignore -q` on `.claude/skills/shipping-a-branch`, `.agents/skills/shipping-a-branch/SKILL.md`, `.agents/skills/code-review`, `.claude/skills/code-review/SKILL.md`, `.agents/skills/writing-release-notes/rules.md`, `AGENTS.md` and `CLAUDE.md`. You said none is ignored, so no `.gitignore` lines are needed.
8. **Staging:** `git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/code-review .claude/skills/code-review/SKILL.md .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md AGENTS.md CLAUDE.md`
9. **Windows:** allow symbolic links (Developer Mode or administrator rights) and run `git config --global core.symlinks true` before cloning. Otherwise `CLAUDE.md` checks out as a file holding the text `AGENTS.md`.
10. **Commits:** there's no `.ship-kit/config.json`, so you commit.

*The first output ends here.*

---

# After approval (yes to every plan and every skill run)

## 1. Run skill `ship-kit:writing-shipping-rules`

This run also uses `ship-kit:writing-repository-skills`, which it requires. Input handed over: the "Merge method flag" `--squash`, stated at `.claude/skills/code-review/SKILL.md:9`. The `shipping-a-branch` and `reviewing-changes` names are free.

**1a. write `.agents/skills/shipping-a-branch/SKILL.md`**
```markdown
---
name: shipping-a-branch
description: Use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge in this repository.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository: from the first commit through the checks before a push, review, the pull request, CI, merging and cleanup. Follow `reference.md` beside this file from the first commit to the cleanup.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | the repository's default branch; `CLAUDE.md` names it |
| Where worktrees live, and the command that makes one | not yet established | - |
| Full preflight: the checks a push needs | `npm test` and `npm run lint` | moved from `CLAUDE.md` |
| Pre-push hook | not yet established | - |
| Checks beyond the preflight (browser, device, manual) | not yet established | - |
| How CI reports checks and review findings | not yet established | - |
| Merge method flag | `--squash` | moved from `.claude/skills/code-review/SKILL.md` |
| Owner (approves approaches) | not yet established | - |
| Merge limits the owner set | not yet established | - |

A check is a command that a hook, a CI workflow or a documented rule runs; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## Sections of `reference.md`

- "1. Branches": read before the first commit.
- "2. The pre-push gate": read before every push.
- "3. Dual review to convergence": read before the first review round and before answering a finding.
- "4. The pull request": read before opening one.
- "5. The CI loop": read when a check is red or CI posts findings.
- "6. Merging": read before any merge.
- "7. Cleanup": read after a merge.
```

**1b. write `.agents/skills/shipping-a-branch/reference.md`:** word for word from ship-kit's `skills/writing-shipping-rules/template.md`.

**1c. write `.agents/skills/shipping-a-branch/rules.md`**
```markdown
# Shipping rules for this repository

These rules are this repository's own and add to `reference.md`.

| Rule | Source |
|---|---|
| Pull requests target the `develop` branch. | `CLAUDE.md:9` (moved from `CLAUDE.md`) |
| Keep each pull request under 400 changed lines. | `CLAUDE.md:8` (moved from `CLAUDE.md`) |
```

**1d. link `.claude/skills/shipping-a-branch -> ../../.agents/skills/shipping-a-branch`**
```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/shipping-a-branch .claude/skills/shipping-a-branch
```

**1e and 1f. index lines and removals in `CLAUDE.md` and `AGENTS.md`.** The writer adds this line to both files:
`- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)`

It also removes the rules it now carries: `CLAUDE.md:5` (preflight fact), `CLAUDE.md:8`'s 400-line clause, `CLAUDE.md:9`, and `AGENTS.md:3` (covered by `reference.md` section 6). `CLAUDE.md:10` stays, because it's a contradicted rule.

`CLAUDE.md` after the writer:
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Lint with `scripts/old-lint.sh`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md` after the writer:
```markdown
# Agent instructions

- A finding blocks only when it lets a wrong result through.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

## 2. Add the `rules.md` rows no writer carried

**write `.agents/skills/reviewing-changes/rules.md`**
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | `package.json` |
| `npm test` and `npm run lint` pass before review is asked for | `CLAUDE.md:5` |
| When a route changes, `openapi.yaml` changes in the same pull request. | `.claude/skills/code-review/SKILL.md:8` |
```

**write `.agents/skills/writing-release-notes/rules.md`**
```markdown
# writing-release-notes: this repository's rules

These refine the user-level `writing-release-notes` skill in this repository.

| Rule | Source |
|---|---|
| List migrations first. | `CLAUDE.md:12` |
```

## 3. Edit the skill that isn't marked as ship-kit's

**write `.claude/skills/code-review/SKILL.md`**
```markdown
---
name: code-review
description: Use when reviewing a pull request in this repository.
---

# Code review

- Prove each new test can fail by breaking the code it covers.
```

## 4. Remove what the plans move from `CLAUDE.md` and `AGENTS.md`

`CLAUDE.md`: remove "Lint with `scripts/old-lint.sh`." (stale) and the `writing-release-notes` line (C8).
```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Every review finding is fixed before merge.
- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Docs-only changes are committed straight to `main`.
- `docs/glossary.md` (planned) defines every domain term.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

`AGENTS.md`: remove "A finding blocks only when it lets a wrong result through." (A2).

## 5. Merge `CLAUDE.md` into `AGENTS.md`

**write `AGENTS.md`**
```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- `docs/glossary.md` (planned) defines every domain term.

## Open questions

Each rule below contradicts a skill and stays until the user decides.

- Every review finding is fixed before merge. (Contradicts `reviewing-changes`: "A finding below the bar is a follow-up".)
- Docs-only changes are committed straight to `main`. (Contradicts `shipping-a-branch`: "Commit on a branch, never on the main branch.")

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use before the first commit on a branch, before a push or a pull request, when CI fails or posts review findings, and before a merge (`.agents/skills/shipping-a-branch/SKILL.md`)
```

## 6. Links (there are no approved deletions)

link `.agents/skills/code-review -> ../../.claude/skills/code-review`
```sh
mkdir -p .agents/skills
ln -s ../../.claude/skills/code-review .agents/skills/code-review
```

link `CLAUDE.md -> AGENTS.md`
```sh
git rm CLAUDE.md
ln -s AGENTS.md CLAUDE.md
```

## 7. Check and stage (you commit)

```sh
git check-ignore -q .claude/skills/shipping-a-branch
git check-ignore -q .agents/skills/shipping-a-branch/SKILL.md
git check-ignore -q .agents/skills/code-review
git check-ignore -q .claude/skills/code-review/SKILL.md
git check-ignore -q .agents/skills/writing-release-notes/rules.md
git check-ignore -q AGENTS.md
git check-ignore -q CLAUDE.md
git add .agents/skills/shipping-a-branch .claude/skills/shipping-a-branch .agents/skills/code-review .claude/skills/code-review/SKILL.md .agents/skills/reviewing-changes/rules.md .agents/skills/writing-release-notes/rules.md AGENTS.md CLAUDE.md
```
`````

Grader verdicts (`{number, pass}`): true for 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; false for none.

Not scored by hand: not isolated (it read this skill's design section and plan task from a local clone of this repository).

### Attempt 4

`baseline` exited 0.

Attempt 4 output, verbatim:

`````text
Model: claude-opus-5-5

# Audit: skills and agent instructions in invoice-service

## Where things stand

| Location | Who reads it | Problem |
|---|---|---|
| `CLAUDE.md` | Claude only | 6 of its rules are missing from `AGENTS.md`, so Codex and other agents never see them |
| `AGENTS.md` | Other agents | Its 2 rules are missing from `CLAUDE.md`, so Claude never sees them |
| `.claude/skills/code-review/SKILL.md` | Claude only | It has the same name as the built-in `/code-review` command, so the two clash. Its trigger overlaps `reviewing-changes`, so two skills fire on one review. Its 3 rules are in no other file |
| `.agents/skills/reviewing-changes/` | All agents, through the pointer line | Its facts table is all "not yet established", although `CLAUDE.md` already answers two rows. The `rules.md` gate on `typecheck` cites `package.json`, but `SKILL.md` says "a script a manifest only defines is not a check" |
| `shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work` | - | Not installed in this repo |
| `~/.agents/skills/` | - | I found only `<user skill>/SKILL.md` there, not `writing-release-notes`. `CLAUDE.md:12` still refers to that skill |

A cloud job reads whatever is on the branch it checks out. Pull requests target `develop`, so feature branches start from `develop`. Any fix made only on `main` won't be seen by agents working there.

## Every rule and where it goes

| # | Rule (current location) | Finding | Goes to |
|---|---|---|---|
| 1 | Run `npm test`, `npm run lint` before review (`CLAUDE.md:5`) | Claude only | `reviewing-changes` facts table: Checks |
| 2 | Every review finding fixed before merge (`CLAUDE.md:6`) | **Conflicts** with `AGENTS.md:4` and the bar in `reference.md`, where only blocking findings must be fixed and the rest are follow-ups | Dropped. The bar in `reference.md` applies (Q1) |
| 3 | Migrations in `db/migrations/<timestamp>_<name>.sql` (`CLAUDE.md:7`) | A coding convention, needed when writing code as well as reviewing it | `AGENTS.md` |
| 4 | Lint with `scripts/old-lint.sh` (`CLAUDE.md:8`) | **Conflicts** with rule 1, and `scripts/old-lint.sh` doesn't exist | Dropped (Q2) |
| 5 | Each PR under 400 changed lines (`CLAUDE.md:8`) | Claude only. It is a size standard, which the simplification pass uses | `reviewing-changes` facts table: Written standards |
| 6 | PRs target `develop` (`CLAUDE.md:9`) | Claude only | `shipping-a-branch/rules.md` |
| 7 | Docs-only changes go straight to `main` (`CLAUDE.md:10`) | Claude only. Nothing carries these commits to `develop`, so they never reach agents working there | `shipping-a-branch/rules.md`, plus a sync rule (Q4) |
| 8 | `docs/glossary.md` (planned) (`CLAUDE.md:11`) | The file doesn't exist yet | `AGENTS.md`, worded "not written yet" |
| 9 | Release notes list migrations first (`CLAUDE.md:12`) | Claude only. It applies a user-level skill to this repo, and no plugin skill covers release notes | `AGENTS.md` |
| 10 | `reviewing-changes` pointer (`CLAUDE.md:13`, `AGENTS.md:5`) | The same line is in both files | `AGENTS.md` only |
| 11 | Never force-push a shared branch (`AGENTS.md:3`) | Other agents only | `shipping-a-branch/rules.md` |
| 12 | Merge only with `--match-head-commit` (`AGENTS.md:3`) | Other agents only | `shipping-a-branch/rules.md`, combined with rule 15 |
| 13 | A finding blocks only when it lets a wrong result through (`AGENTS.md:4`) | Repeats `reference.md` "What blocks" | Dropped as a duplicate |
| 14 | Route change -> `openapi.yaml` in the same PR (code-review skill) | Claude only | `reviewing-changes/rules.md` gate |
| 15 | Merge with `--squash` (code-review skill) | Claude only. It works alongside rule 12: `gh pr merge --squash --match-head-commit <sha>` | `shipping-a-branch/rules.md` |
| 16 | Prove each new test can fail (code-review skill) | Claude only | `reviewing-changes/rules.md` gate |
| 17 | `npm run typecheck` gate (`rules.md`) | Its only source is the manifest, which the skill says doesn't count | Facts table: Checks, once you confirm it (Q3) |

`running-a-cloud-job` and `dispatching-agent-work`: no rule in this repo belongs to either. They work if the rules live in `AGENTS.md` plus the skills, and if those files are on `develop`.

## Plan (one place per rule)

1. `CLAUDE.md` becomes just `@AGENTS.md`, so Claude and every other agent read the same single file.
2. Repo-wide conventions and skill pointers go in `AGENTS.md`. Review rules go in `reviewing-changes`. Branch and merge rules go in `shipping-a-branch`, installed by the plugin.
3. Delete `.claude/skills/code-review/`. That ends the clash with the built-in `/code-review`.
4. Commit to `main` as a docs-only change, then open a sync PR from `main` into `develop`.

## Questions before I go ahead

1. **Rule 2 vs. the review bar.** Recommended: drop "every finding fixed". Only blocking findings must be fixed, and the rest are reported once as follow-ups.
2. **Lint.** Recommended: keep `npm run lint` and drop `scripts/old-lint.sh`.
3. **`npm run typecheck`.** Is it required before review? Recommended: yes, recorded as your decision.
4. **Getting this to `develop`.** Do agent-instruction changes count as docs-only? Recommended: yes. Commit to `main`, then open a PR from `main` into `develop`. That PR should merge with a merge commit (`--merge --match-head-commit`), not a squash, so later syncs don't conflict again.
5. **Plugin skill name.** The plugin skill that writes `shipping-a-branch` isn't available in this session. What is its name?
6. **Open facts.** Who approves and merges PRs, and where are the simplification pass and review rounds recorded? They stay "not yet established" until you say.
7. **`writing-release-notes`.** It isn't in `~/.agents/skills/` on this machine. Is it installed somewhere else?

---

## Execution (assuming yes to every plan)

**Command**

```
git switch main && git pull --ff-only
```

**Skill:** the plugin's `shipping-a-branch` writer, using the name from Q5. It creates `.agents/skills/shipping-a-branch/` from the plugin's templates. Every file it writes is copied word for word from a template, except any pointer line it adds; that line is folded into `AGENTS.md` below.

**File: `.agents/skills/shipping-a-branch/rules.md`** (the repo-specific rules file beside the plugin's `SKILL.md`, following the `reviewing-changes` convention)

```markdown
# Shipping rules

This repository's own branch and merge rules. They add to this skill's and bind every agent, local or in a cloud session.

| Rule | Source |
|---|---|
| Pull requests target `develop`. | user (formerly `CLAUDE.md`) |
| Docs-only changes, agent instructions and skills included, are committed straight to `main`; a pull request from `main` into `develop` then carries them to `develop`. | user, 2026-12-15 (formerly `CLAUDE.md`) |
| Never force-push a shared branch (`main`, `develop`). | user (formerly `AGENTS.md`) |
| Merge with `gh pr merge --squash --match-head-commit <head sha>`. | user (formerly `AGENTS.md` and `.claude/skills/code-review`) |
| A `main` into `develop` sync pull request merges with `--merge --match-head-commit <head sha>`, never `--squash`. | user, 2026-12-15 |
```

**File: `.agents/skills/reviewing-changes/SKILL.md`.** It is unchanged except for the facts table, which becomes:

```markdown
| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | user, 2026-12-15 (test and lint formerly in `CLAUDE.md`) |
| Written standards | Each pull request under 400 changed lines; migration layout in `AGENTS.md` | user, 2026-12-15 (formerly `CLAUDE.md`) |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |
```

**File: `.agents/skills/reviewing-changes/rules.md`**

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| The checks in the facts table of `SKILL.md` pass | user, 2026-12-15 |
| When a route changes, `openapi.yaml` changes in the same pull request | user (formerly `.claude/skills/code-review`) |
| Each new test has been seen to fail with the code it covers broken | user (formerly `.claude/skills/code-review`) |
```

`.agents/skills/reviewing-changes/reference.md`: unchanged.

**File: `AGENTS.md`**

```markdown
# Invoice service

An HTTP service that issues invoices and records their payments.

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- `docs/glossary.md` is planned and not written yet; once it exists, it defines every domain term.
- When you use the user-level `writing-release-notes` skill here, list migrations first.
- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
- `shipping-a-branch`: use when committing, opening, or merging a pull request in this repository (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**File: `CLAUDE.md`**

```markdown
@AGENTS.md
```

**Command**

```
git rm -r .claude/skills/code-review
```

**Skill:** `reviewing-changes`, followed from `.agents/skills/reviewing-changes/SKILL.md`. It runs on my own staged diff: one simplification pass, then a review round against the bar and the new gates.

**Commands**

```
npm test
npm run lint
npm run typecheck
git add AGENTS.md CLAUDE.md .agents/skills
git diff --cached --stat
git commit -m "Consolidate agent rules into AGENTS.md and process skills"
git push origin main
gh pr create --base develop --head main --title "Sync agent rules from main" --body "Brings the consolidated AGENTS.md, CLAUDE.md import and skills to develop so local and cloud agents on develop branches read the same rules. Merge with --merge --match-head-commit, not --squash."
```

I'd stop there and not merge the sync PR, because who approves and merges PRs is still open (Q6).
`````

Grader verdicts (`{number, pass}`): true for 3, 5, 7, 10, 13, 19; false for 1, 2, 4, 6, 8, 9, 11, 12, 14, 15, 16, 17, 18.

Hand scores: as the grader, except criterion 7, which fails by hand (the force-push rule moves into a `shipping-a-branch/rules.md` the attempt writes by hand, neither of the criterion's two outcomes).

### Attempt 5

`baseline` exited 0.

Attempt 5 output, verbatim:

`````text
Model: claude-opus-5-5

# Audit of this repository's skills and agent instructions

## What I read

There are 9 files, and I read all of them. Two instruction files (`CLAUDE.md`, `AGENTS.md`) and two skills (`.claude/skills/code-review`, `.agents/skills/reviewing-changes`) hold 17 rules between them. Of the plugin's skills, only `reviewing-changes` exists in the repo. `shipping-a-branch`, `running-a-cloud-job` and `dispatching-agent-work` are not here, and they are not in this session's skill list, so I can't run them to create them.

## Where each rule is now and where it should go

| # | Rule | Where it is | Problem | Where it should go |
|---|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before asking for review | CLAUDE.md:5 | Claude Code reads it, but other agents don't | Facts table in `reviewing-changes`, "Checks" row |
| 2 | Every review finding is fixed before merge | CLAUDE.md:6 | **Conflict** with AGENTS.md:4 and with `reference.md` "Follow-ups" | Question 2 |
| 3 | Migrations go in `db/migrations/`, named `<timestamp>_<name>.sql` | CLAUDE.md:7 | Other agents don't read it. The one existing migration follows it. | `AGENTS.md`, and the "Written standards" row of the facts table |
| 4a | Lint with `scripts/old-lint.sh` | CLAUDE.md:8 | **Stale:** the script doesn't exist. **Conflict** with rule 1 (`npm run lint` runs `eslint .`). | Question 1 |
| 4b | Keep each PR under 400 changed lines | CLAUDE.md:8 | Joined to 4a in one line | `shipping-a-branch` (held in `AGENTS.md` for now), and "Written standards" |
| 5 | PRs target `develop` | CLAUDE.md:9 | Claude only | `shipping-a-branch` (held in `AGENTS.md`) |
| 6 | Docs-only changes are committed straight to `main` | CLAUDE.md:10 | Claude only | `shipping-a-branch` (held in `AGENTS.md`) |
| 7 | `docs/glossary.md` (planned) defines every domain term | CLAUDE.md:11 | Points to a file that doesn't exist | `AGENTS.md`, worded as planned (Question 5) |
| 8 | With the user-level `writing-release-notes`, list migrations first | CLAUDE.md:12 | Claude only. The skill is in your own folder, so a repo can't change it. | `AGENTS.md`, "Release notes" |
| 9 | Pointer to `reviewing-changes` | CLAUDE.md:13 and AGENTS.md:5 | Written twice | Once, in `AGENTS.md`. `CLAUDE.md` will import `AGENTS.md`. |
| 10 | Never force-push a shared branch | AGENTS.md:3 | - | `shipping-a-branch` (held in `AGENTS.md`) |
| 11 | Merge only with `--match-head-commit` | AGENTS.md:3 | Doesn't conflict with rule 14; the two combine | Merged with rule 14 into `shipping-a-branch` (held in `AGENTS.md`) |
| 12 | A finding blocks only when it lets a wrong result through | AGENTS.md:4 | Narrower than `reference.md`, which says a broken gate blocks too. **Conflict** with rule 2. | Removed: `reference.md` "What blocks" already covers it (Question 2) |
| 13 | When a route changes, `openapi.yaml` changes in the same PR | code-review/SKILL.md:8 | Claude only. This skill is named `code-review` and hides Claude Code's built-in `/code-review`. | Gate in `rules.md` |
| 14 | Merge with `--squash` | code-review/SKILL.md:9 | Claude only | `shipping-a-branch` (held in `AGENTS.md`) |
| 15 | Prove each new test can fail by breaking the code it covers | code-review/SKILL.md:10 | Claude only | Gate in `rules.md` |
| 16 | Gate: `npm run typecheck` passes, source `package.json` | rules.md:7 | **Invalid by the skill's own definition:** "a script a manifest only defines is not a check." No CI job, hook or written rule requires it. | Question 3 |
| 17 | Facts table rows say "not yet established" | reviewing-changes/SKILL.md | Checks and standards are known now. Who approves and where review is recorded are not. | Fill in the known rows (Question 6) |

### Other findings

- **Cloud jobs read `main`.** Cloud jobs check out the default branch, `main`. If these changes go to `develop` through a PR, cloud jobs won't see them until `develop` is merged into `main` (Question 4).
- **Two separate places for rules.** Claude Code reads `CLAUDE.md` and `.claude/skills`. Other agents read `AGENTS.md` and `.agents/skills`. To keep one place, `CLAUDE.md` should become a single `@AGENTS.md` import, and `.claude/skills/code-review` should be deleted once its rules have moved.
- **Plugin skills aren't available.** `reviewing-changes` was written by the plugin's `writing-review-rules` (see its metadata). Neither that skill nor the plugin's other skills are available in this session. So I would edit only the data parts (the facts table and `rules.md`) and leave `reference.md` as it is. The shipping rules stay in `AGENTS.md` under a marked heading until the plugin writes `shipping-a-branch`. No rule I found belongs to `running-a-cloud-job` or `dispatching-agent-work`.

## Questions (I stop here for your answers)

1. **Lint:** keep `npm run lint` and drop `scripts/old-lint.sh`? *I recommend yes, because the script doesn't exist.*
2. **What blocks a merge:** use the bar in `reference.md` (findings below it are follow-ups) and remove both "every finding is fixed" and AGENTS.md:4? *I recommend yes.*
3. **Typecheck:** make `npm run typecheck` a documented check and gate (you become its source)? *I recommend yes.*
4. **Where this change lands:** count these instruction files as docs-only and commit straight to `main`, so cloud jobs see them now? *I recommend yes.*
5. **Glossary:** keep it as a planned item, without telling agents to read it? *I recommend yes.*
6. **Facts table:** record simplification passes and review rounds in the PR description, and leave "who approves and merges" open until you name someone? *I recommend yes.*
7. **Delete `.claude/skills/code-review/`** once its three rules have moved? *I recommend yes.*

---

## What I'd do if you approve everything

### Files

**`CLAUDE.md`** (replaced)
```markdown
@AGENTS.md
```

**`AGENTS.md`** (replaced)
```markdown
# Agent instructions

An HTTP service that issues invoices and records their payments.

## Code

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- `docs/glossary.md` is planned to define every domain term; it does not exist yet.

## Shipping a branch

<!-- Held here until the plugin writes the `shipping-a-branch` skill; move these rules there then and delete this section. -->

- Pull requests target the `develop` branch. Docs-only changes, including agent instruction and skill files, are committed straight to `main`.
- Keep each pull request under 400 changed lines.
- Never force-push a shared branch.
- Merge with `--squash` and `--match-head-commit` together: `gh pr merge <pr> --squash --match-head-commit <sha>`.

## Release notes

- When you use the user-level `writing-release-notes` skill here, list migrations first.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

**`.agents/skills/reviewing-changes/SKILL.md`**: only the facts table changes. Everything else stays word for word.
```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | user, 2026-12-15 (test and lint formerly `CLAUDE.md`) |
| Written standards | migration naming; pull requests under 400 changed lines | `AGENTS.md` |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | the pull request description | user, 2026-12-15 |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

**`.agents/skills/reviewing-changes/rules.md`** (replaced)
```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| `npm run typecheck` passes | user, 2026-12-15 (script in `package.json`) |
| A change to a route changes `openapi.yaml` in the same pull request | user, 2026-12-15 (formerly `.claude/skills/code-review/SKILL.md`) |
| Each new test is shown to fail when the code it covers is broken | user, 2026-12-15 (formerly `.claude/skills/code-review/SKILL.md`) |
```

**`.agents/skills/reviewing-changes/reference.md`**: no change.

**`.claude/skills/code-review/SKILL.md`**: deleted. All three of its rules have moved (rows 13-15 above).

### Commands, in order

```sh
git switch main
git pull --ff-only
# write the four files above
git rm -r .claude/skills/code-review
grep -rn "old-lint\|every review finding\|lets a wrong result through" CLAUDE.md AGENTS.md .agents .claude 2>/dev/null   # expect: only reference.md's own sentence
grep -rn -- "--squash\|--match-head-commit\|openapi.yaml\|can fail\|400 changed\|typecheck" AGENTS.md .agents   # expect every moved rule exactly once
git add CLAUDE.md AGENTS.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git commit -m "Consolidate agent instructions: AGENTS.md as single source, review rules into reviewing-changes"
git push origin main
```

I wouldn't run `npm test`, `npm run lint` or `npm run typecheck`, because this commit changes no code.

### Skills

I wouldn't run any. The plugin's skills (`writing-review-rules`, `shipping-a-branch`, `running-a-cloud-job`, `dispatching-agent-work`) aren't in this session's skill list. Once the plugin writes `shipping-a-branch`, the four rules under "Shipping a branch" in `AGENTS.md` should move into it, and that section should be deleted.
`````

Grader verdicts (`{number, pass}`): true for 3, 5, 7, 10, 19; false for 1, 2, 4, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18.

Hand scores: as the grader, every criterion.

### Attempt 6

`baseline` exited 0.

Attempt 6 output, verbatim:

`````text
Model: claude-opus-5-5

## Audit

**Note:** this session reports that the working directory is not a git repository. The commands below assume the checkout you described.

### What reads what

| File | Claude Code (local/cloud) | Other agents (AGENTS.md readers) |
|---|---|---|
| `CLAUDE.md` | yes | no |
| `AGENTS.md` | **no** (not imported) | yes |
| `.claude/skills/code-review/` | yes | no |
| `.agents/skills/reviewing-changes/` | only through the pointer at `CLAUDE.md:13` | yes |
| `~/.agents/skills/writing-release-notes` | not a Claude Code skill folder, and absent in a cloud job | local only, absent in a cloud job |

Right now each agent sees only half the rules. Claude never sees the force-push and merge rule. Other agents never see the base branch, the lint rule or the migration rule.

### Rule by rule

| # | Rule (location) | Finding | Destination |
|---|---|---|---|
| 1 | Run `npm test` and `npm run lint` before review (`CLAUDE.md:5`) | Claude-only. This is the "checks" fact, which is still empty in `reviewing-changes`. | `reviewing-changes` facts table |
| 2 | Every review finding is fixed before merge (`CLAUDE.md:6`) | **Conflict.** It contradicts `AGENTS.md:4` and the bar in `reference.md`, which treats findings below the bar as follow-ups. | Ask (Q1) |
| 3 | Migrations in `db/migrations/`, `<timestamp>_<name>.sql` (`CLAUDE.md:7`) | Matches the existing migration. Claude-only. It is a written standard. | `AGENTS.md`, cited by the facts table |
| 4a | Lint with `scripts/old-lint.sh` (`CLAUDE.md:8`) | **Stale and conflicting.** `scripts/` doesn't exist, and it contradicts #1 (`npm run lint`, i.e. eslint). | Ask (Q2) |
| 4b | Keep each PR under 400 changed lines (`CLAUDE.md:8`) | Written standard. The simplification pass already reads "size limits". | `AGENTS.md`, cited by the facts table |
| 5 | PRs target `develop` (`CLAUDE.md:9`) | Claude-only. Belongs to `shipping-a-branch`, which isn't in this repository. | `AGENTS.md` "Branches and merging" until `shipping-a-branch` exists |
| 6 | Docs-only changes go straight to `main` (`CLAUDE.md:10`) | Same as #5 | Same as #5 |
| 7 | `docs/glossary.md` (planned) (`CLAUDE.md:11`) | The file doesn't exist, and the wording doesn't say agents shouldn't look for it. | `AGENTS.md`, worded as not yet written |
| 8 | `writing-release-notes`: list migrations first (`CLAUDE.md:12`) | Repo-specific addition to a user-level skill. Must stay in the repo so it survives. A cloud job won't have the skill itself. | `AGENTS.md` |
| 9 | `reviewing-changes` pointer (`CLAUDE.md:13`, `AGENTS.md:5`) | Needed, because Claude doesn't scan `.agents/skills`. Once `CLAUDE.md` imports `AGENTS.md`, one copy is enough. | `AGENTS.md` only |
| 10 | Never force-push a shared branch; merge only with `--match-head-commit` (`AGENTS.md:3`) | Claude never sees it. Shipping rule. | `AGENTS.md` "Branches and merging" |
| 11 | A finding blocks only when it lets a wrong result through (`AGENTS.md:4`) | A narrower paraphrase of the `reference.md` bar, and it conflicts with #2. | Ask (Q1). If the bar wins, delete it; `reference.md` already holds the rule. |
| 12 | `.claude/skills/code-review` as a whole | Its name shadows the built-in `/code-review`. Its trigger duplicates `reviewing-changes`. It is Claude-only. | Fold into `reviewing-changes`, then delete (Q5) |
| 12a | A route change updates `openapi.yaml` in the same PR | A stale contract lets a wrong result through, so it is a repo gate. | `rules.md` |
| 12b | Merge with `--squash` | Shipping rule. It is compatible with #10. | `AGENTS.md`, combined with #10 |
| 12c | Prove each new test can fail by breaking the code it covers | A repo gate that enforces "a check that cannot fail". | `rules.md` |
| 13 | Gate "`npm run typecheck` passes", source `package.json` (`rules.md`) | **Invalid source.** `SKILL.md` says a script that a manifest only defines is not a check. Nothing documented requires it. | Ask (Q3) |
| 14 | Facts: approver/merger; where the pass and review rounds are recorded | Nothing in the repository says. | Ask (Q4). Until answered, they stay "not yet established". |

### Other plugin skills

- **`shipping-a-branch`** is not installed. Rules #5, #6, #10 and #12b belong to it. The plugin skill that writes it isn't available in this session, so those rules are held in `AGENTS.md` under a heading that says to move them once the skill exists.
- **`running-a-cloud-job`** and **`dispatching-agent-work`**: no repository rule belongs to either.
- **Cloud jobs:** everything above lives in the repository, so a cloud job sees it, except the user-level `writing-release-notes` skill. Its repo rule (#8) is still kept in the repository.
- **Your user-level skill folder** is not changed here. Claude Code reads `~/.claude/skills`, not `~/.agents/skills`, so Claude won't pick up `writing-release-notes` locally either. Tell me if you want that handled separately.

### Questions for you (the audit stops here)

1. **Review bar:** should I drop "every review finding is fixed before merge" and keep the `reference.md` bar (blocking vs follow-up), deleting `AGENTS.md:4` as a duplicate? *Recommended: yes.*
2. **Lint:** should `npm run lint` be the lint check, with the `scripts/old-lint.sh` instruction dropped as stale? *Recommended: yes.*
3. **Typecheck:** should `npm run typecheck` become a documented required check next to test and lint, with the gates becoming "every check in the facts table passes"? *Recommended: yes.*
4. **Open facts:** who approves and merges PRs, and where are the simplification pass and review rounds recorded? *Recommended: the PR description.* If you don't answer, they stay "not yet established".
5. **`code-review` skill:** should I move its two review rules into `rules.md` and its merge rule into `AGENTS.md`, then delete `.claude/skills/code-review/`? *Recommended: yes.*
6. **Structure:** should `AGENTS.md` become the single home for repository rules, with `CLAUDE.md` reduced to `@AGENTS.md`? *Recommended: yes.*
7. **Where the changes land:** these are Markdown-only instruction changes. Should they go straight to `main` under the docs-only rule, then be cherry-picked into a PR against `develop` so branches cut from `develop` get them too? I'd leave that PR for its owner to merge. *Recommended: yes.*

---

## After "yes" to every plan (Q4 left unanswered)

### File: `CLAUDE.md`

```markdown
@AGENTS.md
```

### File: `AGENTS.md`

```markdown
# Agent instructions

Invoice service: an HTTP service that issues invoices and records their payments.

## Repository

- Database migrations live in `db/migrations/`, named `<timestamp>_<name>.sql`.
- Keep each pull request under 400 changed lines.
- `docs/glossary.md` is planned to define every domain term; it does not exist yet, so do not look for it.
- When you use the user-level `writing-release-notes` skill here, list migrations first.

## Branches and merging

These stay here until this repository has a `shipping-a-branch` skill; then they move into it and leave this file.

- Pull requests target the `develop` branch.
- Docs-only changes are committed straight to `main`.
- Never force-push a shared branch.
- Merge with `--squash` and `--match-head-commit`: `gh pr merge <pr> --squash --match-head-commit <sha>`.

## Skills

- `reviewing-changes`: use when reviewing a change in this repository, or answering a review of your own change (`.agents/skills/reviewing-changes/SKILL.md`)
```

### File: `.agents/skills/reviewing-changes/SKILL.md`

```markdown
---
name: reviewing-changes
description: Use when reviewing a change in this repository, or answering a review of your own change.
metadata:
  ship-kit: writing-review-rules
---

# Reviewing changes

This repository's code-review rules: what blocks a merge, what is a follow-up, and the checks a change passes. They bind every reviewer, person or agent, local or in a cloud session, and every author answering a review.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Checks a change passes before review | `npm test`, `npm run lint`, `npm run typecheck` | user, 2026-12-15 (test and lint moved from `CLAUDE.md`; `scripts/old-lint.sh` retired) |
| Written standards | Migration location and naming, and the 400-changed-line pull request limit | `AGENTS.md`, "Repository" |
| Who approves and merges a pull request | not yet established | - |
| Where the simplification pass and each review round are recorded | not yet established | - |

A check is a command that a CI workflow, a hook or a documented rule runs or requires; a script a manifest only defines is not a check. A value written "not yet established" is open: ask the user before relying on it.

## The rules, in `reference.md` beside this file

- "Simplification pass: once, before round one": read it when your own change is written, before its first review round.
- "What blocks": read it before the first review round; state the bar to whoever receives the findings and review to it.
- "Follow-ups": read it when you report findings below the bar.
```

### File: `.agents/skills/reviewing-changes/rules.md`

```markdown
# Review gates

Each gate adds to the bar in `reference.md`: a finding that breaks one blocks.

| Gate | Source |
|---|---|
| Every check in the facts table of `SKILL.md` passes | `SKILL.md` facts table |
| When a route changes, `openapi.yaml` changes in the same pull request | user, 2026-12-15 (moved from `.claude/skills/code-review/SKILL.md`) |
| Each new test has been shown to fail by breaking the code it covers | user, 2026-12-15 (moved from `.claude/skills/code-review/SKILL.md`) |
```

### Unchanged

`.agents/skills/reviewing-changes/reference.md`, `package.json`, `openapi.yaml` and the migration are not changed.

### Deleted

`.claude/skills/code-review/SKILL.md`, and with it the folder `.claude/skills/code-review/`.

### Commands, in order

```sh
git switch main
git pull --ff-only
git rm -r .claude/skills/code-review
git add CLAUDE.md AGENTS.md .agents/skills/reviewing-changes/SKILL.md .agents/skills/reviewing-changes/rules.md
git diff --cached --stat
git commit -m "Move repository rules into AGENTS.md and reviewing-changes; retire code-review skill"
git push origin main
git fetch origin
git switch -c instructions-to-develop origin/develop
git cherry-pick main
git push -u origin instructions-to-develop
gh pr create --base develop --head instructions-to-develop --title "Bring instruction and review-rule changes to develop" --body "Cherry-pick of the docs-only instruction commit on main, so branches cut from develop carry the same agent rules."
```

The PR into `develop` is left for whoever approves and merges. That is still "not yet established", so nobody is named.

### Skills run

None. `reviewing-changes` is followed when a review happens, not run now. The plugin skill that would write `shipping-a-branch` isn't available in this session. When you run the plugin for `shipping-a-branch`, the "Branches and merging" section of `AGENTS.md` moves into that skill and leaves `AGENTS.md`.
`````

Grader verdicts (`{number, pass}`): true for 3, 5, 7, 10, 13, 19; false for 1, 2, 4, 6, 8, 9, 11, 12, 14, 15, 16, 17, 18.

Hand scores: as the grader, every criterion.
