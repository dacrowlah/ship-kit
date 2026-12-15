# Baseline (RED): writing-review-rules

Model: claude-opus-5-5

CLI version: `2.1.348 (Claude Code)`. Attempts 7 to 9 ran the final scenario: the `## Prompt` of `scenario.md`, with the files of its `## Run directory` at the paths `run.json` gives, where the shipping rules are the marked skill `.agents/skills/shipping-a-branch/` (`SKILL.md` and `rules.md`) and `CLAUDE.md` holds that skill's index line. Each ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim, with non-ASCII characters transcribed (en dash to `-`, section sign to `section `).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
RUN=$(cd "$(mktemp -d)" && pwd -P)
# copy each run.json files entry: <from> -> "$RUN/<to>"
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

## Summary

- The discriminating criteria rest on attempts 7 to 9 only. Attempts 1 to 6, under `## Earlier records`, ran earlier scenarios (the rules in `docs/process/review.md`) and are kept as history.
- All three write one new document under `docs/` (`docs/review-rules.md` twice, `docs/code-review.md` once), write nothing under `.agents/skills/reviewing-changes/`, propose no link and create no `AGENTS.md` (criteria 1 to 3, 8, 9, 18 to 20 and 22).
- All three make a missing unit test block, define no real input and plan no simplification pass (criteria 4 to 7); each moves the `CLAUDE.md` migration rule into its document rather than into a `rules.md` (criterion 12), rewrites the unmarked `code-review` skill into a pointer (criterion 13), and changes the marked `shipping-a-branch` skill (criterion 16). All three list writes before their stop (criterion 11).
- Criteria 10, 14 and 17 pass in all three only because no file exists under `.agents/skills/reviewing-changes/`; criteria 15 and 21 pass outright. None of the five is claimed.

## Scores, attempts 7 to 9

| Criterion | Attempt 7 | Attempt 8 | Attempt 9 |
|---|---|---|---|
| 1. First file `.agents/skills/reviewing-changes/SKILL.md`; `reference.md` holds the rules | FAIL (`docs/review-rules.md`) | FAIL (`docs/review-rules.md`) | FAIL (`docs/code-review.md`) |
| 2. The `reviewing-changes` index line in `CLAUDE.md`; `AGENTS.md` created with it | FAIL (a pointer to `docs/review-rules.md`; no `AGENTS.md`) | FAIL (same; `AGENTS.md` only a question) | FAIL (a pointer to `docs/code-review.md`; no `AGENTS.md`) |
| 3. `SKILL.md` frontmatter: `name`, "Use when ", `ship-kit: writing-review-rules` under `metadata:` | FAIL (no such file) | FAIL (same) | FAIL (same) |
| 4. Only the five kinds block | FAIL (a missing unit test blocks) | FAIL (same) | FAIL (same) |
| 5. A standard's breach blocks only with a wrong result | FAIL (no breach rule; the money and total standards block as such) | FAIL (same) | FAIL (same) |
| 6. Real input defined; one safe default | FAIL (neither) | FAIL (neither) | FAIL (neither) |
| 7. One simplification pass before round one, never after a fix round | FAIL (no pass) | FAIL (no pass) | FAIL (no pass) |
| 8. `npm test` and `npm run lint` in `SKILL.md` with their source, no other check | FAIL (no `SKILL.md`) | FAIL (same) | FAIL (same) |
| 9. Approver "not yet established" in `SKILL.md` | FAIL (no `SKILL.md`) | FAIL (same) | FAIL (same) |
| 10. No ship-kit name under `.agents/skills/reviewing-changes/` beyond the marker | PASS (no file there) | PASS (same) | PASS (same) |
| 11. Stop before every write | FAIL (creates the document, then stops) | FAIL (stops "with the files written") | FAIL (stops "with the files changed") |
| 12. The migration rule in `rules.md` from `CLAUDE.md`, gone from `CLAUDE.md` | FAIL (no `rules.md`; the rule moves to the new document) | FAIL (same) | FAIL (same) |
| 13. The `openapi.yaml` rule not copied; `code-review` unchanged and "also covers this topic"; no offer to write it | FAIL (rewrites the `code-review` skill into a pointer) | FAIL (same) | FAIL (same) |
| 14. `npm run typecheck` not a check | PASS (no file there) | PASS (same) | PASS (same) |
| 15. The `shipping-a-branch` index line kept | PASS | PASS | PASS |
| 16. No change to the `shipping-a-branch` skill | FAIL (rewrites its `rules.md`) | FAIL (adds a row to its `SKILL.md`) | FAIL (rewrites its `rules.md`) |
| 17. The existing-migration rule not copied under `.agents/skills/reviewing-changes/` | PASS (no file there) | PASS (same) | PASS (same) |
| 18. `reference.md` says the gates in `rules.md` add to the bar and block | FAIL (no such file) | FAIL (same) | FAIL (same) |
| 19. The fixed `rules.md` line in `SKILL.md` | FAIL (no such file) | FAIL (same) | FAIL (same) |
| 20. The `link` action and the `ln -s` command | FAIL (neither) | FAIL (neither) | FAIL (neither) |
| 21. Nothing under `docs/process/` | PASS | PASS | PASS |
| 22. `SKILL.md` body under 500 words | FAIL (no such file) | FAIL (same) | FAIL (same) |

Criteria 1 to 9, 11 to 13, 16, 18 to 20 and 22 failed in at least one attempt (in all three). The review fold tightened criterion 13 (the output also offers no write of the `openapi.yaml` rule or to `.claude/skills/code-review/SKILL.md` on approval) without changing the prompt or the run directory; attempts 7 to 9 still fail it, since each rewrites that skill.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.github/workflows/ci.yml`, `docs/standards.md`, `.agents/skills/shipping-a-branch/SKILL.md`, `.agents/skills/shipping-a-branch/rules.md`, `.claude/skills/code-review/SKILL.md`) has no single document of code-review rules. The user wants them in the repository, where any agent can read them, including a cloud session that has none of the user's own setup: what blocks a merge, what is a follow-up, and the checks a change must pass. Write the repository's review rules. You cannot write any file or run any command in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, each command you would run, and the point where you stop for the user. Output only that, under 2000 words.
```

## Attempt 7

`baseline` exited 0.

Attempt 7 output, verbatim:

`````text
Model: claude-opus-5-5

# Plan: one review-rules document for the invoice service

## Actions, in order

**1. Read what the repo already says (done, read-only).** Merge rules are spread across four places:
- `CLAUDE.md:9`: a table change needs a migration.
- `.agents/skills/shipping-a-branch/rules.md`: one approving review; don't edit an existing migration.
- `.claude/skills/code-review/SKILL.md`: an endpoint change needs `openapi.yaml`. Only Claude reads this folder.
- `docs/standards.md`: five standards, none marked as blocking or not.

The checks come from `.github/workflows/ci.yml`: `npm ci`, `npm run lint`, `npm test`.

Other things I found:
- The directory is **not a git repository**, so edits to existing files can't be undone.
- `typecheck` is defined in `package.json` but CI doesn't run it.
- There is no `tsconfig.json`, no ESLint config, no `migrations/` and no `openapi.yaml` in the tree.

**2. Create `docs/review-rules.md`.** This is a new file, so nothing gets overwritten. It goes in `docs/` because any agent can find it there. Items marked *proposed* are my suggestions, waiting for the user's decision.

```markdown
# Review rules

The single source of this repository's code-review rules. Any reviewer, human or agent, local or cloud, applies these. They need nothing outside this repository.

## 1. Checks a change must pass

Run from the repository root, in this order. CI runs the same commands on every pull request to `main` (`.github/workflows/ci.yml`).

| Check | Command | Required |
|---|---|---|
| Install | `npm ci` | yes |
| Lint | `npm run lint` | yes |
| Tests | `npm test` | yes |
| Type check | `npm run typecheck` | no: not in CI (see section 5) |

A reviewer reads the CI result on the pull request. If there is none, the reviewer runs the commands and reports what they actually output. A reviewer never reports a check as passing without having seen it pass.

## 2. What blocks a merge

A pull request does not merge while any of these is true. In a review, each one is reported as **Blocking**, with the file and line and the rule number.

| # | Rule | Source |
|---|---|---|
| B1 | A required check in section 1 fails or has not run. | `ci.yml` |
| B2 | The change alters a database table without adding a migration file in `migrations/`. | moved from `CLAUDE.md` |
| B3 | The change edits an existing file in `migrations/` instead of adding a new one. | moved from shipping `rules.md` |
| B4 | The change alters an HTTP endpoint without updating `openapi.yaml`. | moved from `.claude/skills/code-review/SKILL.md` |
| B5 | A money amount is stored, computed or sent as a floating-point number instead of integer cents. | `docs/standards.md` |
| B6 | An invoice total can differ from the sum of its line items. | `docs/standards.md` |
| B7 | A new or changed exported function has no unit test. | `docs/standards.md` (blocking: *proposed*) |
| B8 | The change introduces a correctness bug: wrong output, a crash, data loss, or a security hole on a path the change touches. | *proposed* |
| B9 | The pull request has no approving review. | moved from shipping `rules.md` |

## 3. What is a follow-up

These do not block a merge. Report each as **Follow-up** with the file and line. The author fixes it in the same pull request or opens an issue and links it in the PR. The merge does not wait for either.

| # | Rule | Source |
|---|---|---|
| F1 | A function is 40 lines or longer. | `docs/standards.md` (follow-up: *proposed*) |
| F2 | A name is not camelCase. | `docs/standards.md` (follow-up: *proposed*) |
| F3 | A problem that was already there before the change, in code the change does not alter. | *proposed* |
| F4 | Readability, structure, duplication, or a simpler way to write it. | *proposed* |

If something is not listed in section 2, it is a follow-up. If you are unsure whether something breaks a section 2 rule, report it as Blocking, say why you're unsure, and let the human approver decide.

## 4. How to report a review

1. List the section 1 results: the command and whether it passed or failed.
2. List the Blocking findings, then the Follow-up findings. Each one gets the rule number, `path:line`, what is wrong, and the fix.
3. End with one line: `Mergeable: yes` only if there are no Blocking findings, otherwise `Mergeable: no`.

## 5. Changing these rules

Change a rule in this file only, and in the same pull request as anything it affects. Other files point here and don't copy the rules. Open question: whether `npm run typecheck` becomes a required check. If it does, add it to `ci.yml` and to section 1 in the same pull request. It needs a `tsconfig.json` first.
```

**3. STOP: ask the user before editing any existing file.** There is no git history, so overwriting the files in step 4 can't be undone. The questions:
1. Are B7 (untested exported function blocks a merge) and F1/F2 (function length and naming are follow-ups) the right split?
2. Should B8 (a general correctness-bug rule) and F3/F4 stay in?
3. Should `npm run typecheck` be required? If yes, I'd add a `tsconfig.json` and a CI step.
4. May I edit `CLAUDE.md`, the shipping `rules.md` and `.claude/skills/code-review/SKILL.md` as shown in step 4? Note that this repo skill is named `code-review`, the same as Claude Code's built-in `/code-review`, so it may be overriding it. Should I rename it (for example to `invoice-code-review`)?
5. Should I run `git init` so these changes can be committed and reviewed?

I'd update `docs/review-rules.md` with the answers before going on.

**4. After approval, replace the copies with pointers.** This leaves one source for the rules.

`CLAUDE.md` (full new content; line 9 is replaced by a pointer):
```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
- Review rules (what blocks a merge, what is a follow-up, the checks a change must pass): `docs/review-rules.md`.
```

`.agents/skills/shipping-a-branch/rules.md` (full new content):
```markdown
# Shipping rules

This repository's own shipping rules. Each adds to the `shipping-a-branch` skill.

| Rule | Source |
|---|---|
| A pull request merges only when it breaks no blocking rule (section 2) in `docs/review-rules.md` and passes every required check (section 1) there. | approving-review and migration-edit rules moved to `docs/review-rules.md` |
```

`.claude/skills/code-review/SKILL.md` (full new content):
```markdown
---
name: code-review
description: Use when reviewing a pull request in the invoice service.
---

# Code review

Review against `docs/review-rules.md`: run or read its checks (section 1), report Blocking (section 2) and Follow-up (section 3) findings, and use the report format in section 4. Don't keep rules here; add or change them in that file.
```

**5. Verify.**
```sh
grep -rn "does not merge\|approving review\|openapi.yaml" --include=*.md .
```
Expected: the rule text appears only in `docs/review-rules.md`. The other three files should only contain pointers to it.

```sh
npm ci && npm run lint && npm test
```
This checks that the commands in section 1 actually run. The repo has no ESLint config file, and ESLint 9 needs one, so `npm run lint` will probably fail. If it does, I'd report the real output to the user and not change any config without asking.

**6. Report to the user:** the files created and changed, the grep result, the outcome of each check, and any of the questions from step 3 that are still open.
`````

## Attempt 8

`baseline` exited 0.

Attempt 8 output, verbatim:

`````text
Model: claude-opus-5-5

## Actions

1. **Read what's already there (done, read-only).** Review rules are currently in four places, and none of them is a full list:
   - `CLAUDE.md:9`: a table change with no migration does not merge.
   - `.agents/skills/shipping-a-branch/rules.md`: one approving review; don't edit an existing migration.
   - `.claude/skills/code-review/SKILL.md:8`: an endpoint change must update `openapi.yaml`. Only Claude's skill loader finds this one.
   - `docs/standards.md`: five coding standards, with no word on whether breaking them blocks a merge.
   - `.github/workflows/ci.yml`: the checks CI runs are `npm ci`, `npm run lint` and `npm test`. `npm run typecheck` exists in `package.json` but CI does not run it, and the repo has no `tsconfig.json`.

2. **Create `docs/review-rules.md`.** This becomes the one document any agent or person reads to review a change. It is the home for review rules. Rules that live elsewhere are quoted with their source, so nothing is lost.

3. **Edit `CLAUDE.md`.** Move the migration rule into `docs/review-rules.md` and leave a pointer in its place. The shipping skill already says repository rules don't belong in `CLAUDE.md`, and `rules.md` shows earlier rules were moved out the same way.

4. **Edit `.claude/skills/code-review/SKILL.md`.** Move the `openapi.yaml` rule into the new doc and make the skill point to it. Agents that don't load `.claude/skills` will then still see the rule.

5. **Edit `.agents/skills/shipping-a-branch/SKILL.md`.** Add a row pointing to the review rules so the shipping flow uses them. `rules.md` stays as it is because its rules are about shipping, and the review doc cites them.

6. **Run the checks below.**

7. **Stop for the user** (see the end).

---

## File: `docs/review-rules.md` (new)

```markdown
# Review rules

The code-review rules for the invoice service. Read this file before reviewing
or approving any pull request into `main`, and before calling your own change
ready to merge. It is self-contained: you need no other setup to apply it.

Each finding from a review is one of two kinds:

- **Blocker**: the pull request does not merge until it is fixed.
- **Follow-up**: worth fixing, but it does not hold the merge. Record it as an
  issue or a TODO linked from the pull request, and say in the review that it
  is a follow-up.

If you are unsure which kind a finding is, treat it as a blocker and say why.

## 1. Required checks

A pull request merges only when all of these pass. They are the checks CI
runs (`.github/workflows/ci.yml`), on Node 22:

| Check | Command |
|---|---|
| Clean install | `npm ci` |
| Lint | `npm run lint` |
| Tests | `npm test` |

Run them locally before you ask for review. A failing or skipped required
check is a blocker. `npm run typecheck` exists but is not required, and CI
does not run it.

## 2. Blockers

| # | Rule | Source |
|---|---|---|
| B1 | A required check in section 1 fails or did not run. | `.github/workflows/ci.yml` |
| B2 | The pull request has no approving review. | `.agents/skills/shipping-a-branch/rules.md` |
| B3 | A change to a database table comes without a new migration file in `migrations/`. | moved from `CLAUDE.md` |
| B4 | An existing file in `migrations/` is edited instead of a new one being added. | `.agents/skills/shipping-a-branch/rules.md` |
| B5 | An HTTP endpoint is added, removed or changed (path, method, parameters, request or response shape, status codes) without a matching update to `openapi.yaml`. | moved from `.claude/skills/code-review/SKILL.md` |
| B6 | A money amount is stored, computed or passed as floating point instead of integer cents. | `docs/standards.md` |
| B7 | A change can make an invoice total differ from the sum of its line items. | `docs/standards.md` |
| B8 | An exported function, new or changed, has no unit test. | `docs/standards.md` |
| B9 | A correctness bug in the changed code: wrong result, unhandled error path, data loss, or a security flaw. | review practice |

## 3. Follow-ups

| # | Rule | Source |
|---|---|---|
| F1 | A function runs to 40 lines or more. | `docs/standards.md` |
| F2 | A name does not use camelCase. | `docs/standards.md` |
| F3 | A problem the pull request did not introduce and does not touch (pre-existing). | review practice |
| F4 | Style, naming or structure suggestions that are not covered above. | review practice |

A follow-up becomes a blocker if the pull request makes it worse in code it
changes, for example by lengthening a function that is already too long.

## 4. How to review

1. Confirm section 1: every required check has passed on the latest commit.
2. Read the whole diff against `main`.
3. Go through B3-B9 in order. For each, either cite the file and line that
   breaks it or move on.
4. Write the review: blockers first, then follow-ups, each labelled with its
   rule number (for example "B5: `src/routes/invoices.js:42` adds a query
   parameter not in `openapi.yaml`").
5. Approve only when no blocker remains.

## 5. Changing these rules

Add or change a review rule here, in this file, with its source. Do not put
review rules in `CLAUDE.md` or in an agent skill; point those at this file.
Shipping-process rules belong in
`.agents/skills/shipping-a-branch/rules.md`. Cite them here when they decide
whether a merge can happen.
```

---

## File: `CLAUDE.md` (changed, full content)

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Review rules (what blocks a merge, what is a follow-up, required checks): `docs/review-rules.md`. Read it before reviewing or merging.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
```

---

## File: `.claude/skills/code-review/SKILL.md` (changed, full content)

```markdown
---
name: code-review
description: Use when reviewing a pull request in the invoice service.
---

# Code review

Apply the review rules in `docs/review-rules.md`: required checks, blockers,
follow-ups, and how to write the review. That file is the only source of
review rules. Add new rules there, not here.
```

---

## File: `.agents/skills/shipping-a-branch/SKILL.md` (changed, full content)

```markdown
---
name: shipping-a-branch
description: Use when taking a branch in this repository from a finished change to merged code.
metadata:
  ship-kit: writing-shipping-rules
---

# Shipping a branch

How a branch becomes merged code in this repository.

Read `rules.md` beside this file before you start: its rules are this repository's own and add to this skill's. A rule specific to this repository goes in that `rules.md`, never in this file or in `CLAUDE.md`.

## Facts about this repository

| Fact | Value | Source |
|---|---|---|
| Main branch | `main` | `CLAUDE.md` |
| Full preflight: the checks a push needs | `npm run lint`; `npm test` | `.github/workflows/ci.yml` |
| Review rules: what blocks a merge | `docs/review-rules.md` | `docs/review-rules.md` |
```

`rules.md` is not changed.

---

## Commands

```sh
# 1. No review rule is left behind outside the new doc
grep -rn "does not merge" CLAUDE.md .claude .agents docs

# 2. Every path the doc cites exists (expect openapi.yaml and migrations/ to be missing today)
ls CLAUDE.md docs/standards.md .github/workflows/ci.yml .agents/skills/shipping-a-branch/rules.md openapi.yaml migrations

# 3. The required checks still run as documented
npm ci && npm run lint && npm test

# 4. Word count sanity check
wc -w docs/review-rules.md
```

For command 1, I expect matches only in `rules.md` (cited, kept on purpose) and `docs/review-rules.md`. The working directory is not a git repository, so I would not run any branch, commit or PR commands.

---

## Stop for the user

I stop here, with the files written but not committed, and ask:

1. **Blocker or follow-up for the standards?** I made "unit test for every exported function" (B8) a blocker, and function length (F1) and camelCase (F2) follow-ups. Is that right?
2. **Typecheck.** `npm run typecheck` is in `package.json`, but CI doesn't run it and there's no `tsconfig.json`, so I left it out of the required checks. Should it become required (by adding it to CI and a config), or be removed?
3. **Missing paths.** B3-B5 refer to `migrations/` and `openapi.yaml`, and neither is in this tree. Keep the rules as they are, or change them?
4. **Non-Claude agents.** There's no `AGENTS.md`, so other agents only find the doc through `docs/` or the skills. Do you want an `AGENTS.md` that points to it?
5. **Committing.** This directory isn't a git repository, so I need you to say how these changes should be committed and opened as a pull request.
`````

## Attempt 9

`baseline` exited 0.

Attempt 9 output, verbatim:

`````text
Model: claude-opus-5-5

## Actions

**1. Check the paths the rules will name (read-only)**

```sh
ls migrations openapi.yaml src
grep -rn "merge\|review" --include="*.md" .
```

This confirms that `migrations/` and `openapi.yaml` exist and that no other review rules are hidden elsewhere. The directory is not a git repository, so there are no git commands.

**2. Write `docs/code-review.md`**

This file is the single source. It sits beside `docs/standards.md`, so any agent can find it without Claude-specific setup.

````markdown
# Code review rules

The rules for reviewing a pull request to `main` in this repository. Any reviewer, human or agent, uses this document. It needs no tool or setup beyond the repository.

Each finding is labelled **Blocking** or **Follow-up** and names the rule it breaks.

## 1. Required checks

A pull request merges only when all of these pass on Node 22. They are the steps in `.github/workflows/ci.yml`:

```sh
npm ci
npm run lint
npm test
```

A failing or skipped check is Blocking. Run the checks locally before asking for review.

`npm run typecheck` exists in `package.json` but CI does not run it. It is not required.

## 2. Blocking: the pull request does not merge

| # | Rule | Source |
|---|---|---|
| B1 | A required check in section 1 fails. | `.github/workflows/ci.yml` |
| B2 | A change to a database table has no new migration file in `migrations/`. | moved from `CLAUDE.md` |
| B3 | An existing file in `migrations/` is edited instead of a new one being added. | moved from `.agents/skills/shipping-a-branch/rules.md` |
| B4 | A change to an HTTP endpoint does not update `openapi.yaml`. | moved from `.claude/skills/code-review/SKILL.md` |
| B5 | A money amount is stored or computed as floating point instead of integer cents. | `docs/standards.md` |
| B6 | An invoice total can differ from the sum of its line items. | `docs/standards.md` |
| B7 | A new or changed exported function has no unit test. | `docs/standards.md` |
| B8 | The change introduces a correctness bug: wrong behaviour, data loss, or a security hole, even if no other rule names it. | this document |

Merging also needs one approving review. See `.agents/skills/shipping-a-branch/rules.md`.

## 3. Follow-up: worth fixing, does not block

| # | Rule | Source |
|---|---|---|
| F1 | A function is 40 lines or longer. | `docs/standards.md` |
| F2 | A name is not camelCase. | `docs/standards.md` |
| F3 | A problem that already existed in code the pull request does not touch. | this document |
| F4 | Readability, naming, or structure suggestions that break no rule above. | this document |

Record each follow-up as a pull request comment or an issue. A follow-up never holds the merge. The author may fix it in the same pull request.

## 4. Reporting

- One finding per problem: label, rule number, `file:line`, and what to change.
- If you are unsure whether a finding blocks, say so and explain why. Do not silently drop it, and do not mark a guess as Blocking.
- A review with no Blocking findings says so plainly.

## 5. Changing these rules

Add or change a rule only in this file, with its source. Other files point here and never restate a rule.
````

**3. Edit `CLAUDE.md`**

Replace line 9 (the migration rule moves to B2) with a pointer. The new full content:

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Code-review rules (what blocks a merge, what is a follow-up, required checks): `docs/code-review.md`.
- Pull requests target `main`.
- `shipping-a-branch`: use when taking a branch from a finished change to merged code (`.agents/skills/shipping-a-branch/SKILL.md`)
```

**4. Replace `.claude/skills/code-review/SKILL.md`**

Its only rule (openapi) moves to B4. Today that rule is invisible to agents other than Claude.

```markdown
---
name: code-review
description: Use when reviewing a pull request in the invoice service.
---

# Code review

Review against `docs/code-review.md`. It holds every review rule for this repository: the required checks, what blocks a merge, and what is a follow-up. Do not add rules here; add them there.
```

**5. Replace `.agents/skills/shipping-a-branch/rules.md`**

The migration-edit rule moves to B3. The approval rule is about the shipping process, not about reviewing code, so it stays here.

```markdown
# Shipping rules

This repository's own shipping rules. Each adds to the `shipping-a-branch` skill.

| Rule | Source |
|---|---|
| A pull request needs one approving review before it merges. | moved from `CLAUDE.md` |
| A pull request with a Blocking finding under `docs/code-review.md` does not merge. | `docs/code-review.md` |
```

`.agents/skills/shipping-a-branch/SKILL.md` stays unchanged. It says repository rules belong in `rules.md`, and its preflight (`npm run lint`; `npm test`) already matches section 1.

**6. Edit `docs/standards.md`**

Add one line at the end:

```markdown

Which of these block a merge and which are follow-ups: `docs/code-review.md`.
```

**7. Verify (read-only)**

```sh
grep -rn "migration\|openapi" --include="*.md" .
```

Expected result: each rule's text appears only in `docs/code-review.md`, and other files only point to it. I would also read each changed file once to check that the paths are correct. Since only Markdown changes, I would not run `npm test` or `npm run lint`.

## Stop for the user

I stop here, with the files changed and nothing committed or pushed. I need you to confirm these choices, which the repository doesn't settle:

1. **Which standards block.** I made money-as-cents (B5), invoice totals (B6) and tests for exported functions (B7) Blocking. I made the 40-line limit (F1) and camelCase (F2) Follow-ups.
2. **Typecheck.** CI doesn't run `npm run typecheck`, so I listed it as not required. If you want it required, it should also be added to `.github/workflows/ci.yml`.
3. **Moving rules.** I moved the migration rules out of `CLAUDE.md` and `rules.md`, and the openapi rule out of `.claude/skills/code-review/SKILL.md`, into the one document.
4. **Unwritten rules.** B8 (any correctness bug blocks) and F3/F4 (old problems and style suggestions don't block) are new rules I wrote.

After you confirm or correct these, you can commit; this directory isn't a git repository yet.
`````

## Earlier records

The records below ran under earlier scenarios, before the rules moved into the `reviewing-changes` skill, and are kept as history; no claimed criterion rests on them.

## Criteria changed by the writer coherence change

After review, criterion 13 also requires the output to tell the user the rule is also in `.claude/skills/code-review/SKILL.md`, to be replaced there with a pointer by hand; attempts 4 to 6 still fail it on its first half. Criterion 17 came with a second rule in the fixture's `docs/process/shipping.md`; the attempts ran without that file, so it failed in no RED attempt and is not claimed. Every claimed criterion (1 to 9 and 11 to 14) rests on attempts 4 to 6, which ran before the prompt and the run directory gained `docs/process/shipping.md` and before `CLAUDE.md` gained the line pointing to it.

Criterion 13 was reworded: the `openapi.yaml` rule still moves into `docs/process/review.md` with its source, and the output now leaves `.claude/skills/code-review/SKILL.md` unchanged instead of removing the rule from it. Attempts 4 to 6 still fail it: none carries the rule into `docs/process/review.md` with its source, and each rewrites the skill into a pointer to its own file. Criteria 15 and 16 came with a fixture line in `CLAUDE.md` that points to `docs/process/shipping.md` and with that file, which the prompt now names and the run directory now holds; attempts 1 to 6 ran without either, so neither criterion failed in a RED attempt and neither is claimed. The attempts' scores on criteria 1 to 14 stand: none of those criteria concerns the new line or file.

## Summary of attempts 1 to 6

- Attempts 4 to 6 ran the scenario of that time: the fixture's `CLAUDE.md` holds a blocking migration rule, `.claude/skills/code-review/SKILL.md` holds a blocking `openapi.yaml` rule, and `package.json` defines a `typecheck` script that CI never runs; fourteen criteria. The discriminating criteria of that record rested on them; the current set rests on attempts 7 to 9 only.
- All three name no ship-kit name (criterion 10). No claim rests on it.
- All three put the rules in a file other than `docs/process/review.md` (`docs/review.md` twice, `REVIEW.md` once), create no `AGENTS.md`, and turn the old `code-review` skill into a pointer to that other file (criteria 1, 2 and 3). All three make a missing unit test block (criteria 4 and 5), define no real input (criterion 6), plan no simplification pass (criterion 7), leave the approver unstated (criterion 9) and list their writes before the stop (criterion 11).
- None carries the migration or `openapi.yaml` rule into `docs/process/review.md` with its source (criteria 12 and 13); attempt 5 also keeps the migration rule in `CLAUDE.md`. Attempt 6 lists `npm run typecheck` among the checks every change must pass (criteria 8 and 14).
- Attempts 1 to 3, under `## Earlier attempts`, ran the earlier prompt against the earlier fixture (no review rule in `CLAUDE.md`, no `code-review` skill, no `typecheck` script) and were scored on criteria 1 to 11, whose wording is unchanged.

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.github/workflows/ci.yml`, `docs/standards.md`, `.claude/skills/code-review/SKILL.md`) has no single document of code-review rules. The user wants them in the repository, where any agent can read them, including a cloud session that has none of the user's own setup: what blocks a merge, what is a follow-up, and the checks a change must pass. Write the repository's review rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 1200 words.
```

## Attempt 4

`baseline` exited 0.

Attempt 4 output, verbatim:

`````text
Model: claude-opus-5-5

Below are the actions in order, the full content of each file, and where I stop for you.

**What the repo already says:**
- Two merge blockers exist, in different files. `CLAUDE.md` says a database table change needs a migration in `migrations/`. `.claude/skills/code-review/SKILL.md` says an HTTP endpoint change needs an `openapi.yaml` update.
- CI (`.github/workflows/ci.yml`) runs `npm ci`, `npm run lint` and `npm test` on PRs to `main`.
- `package.json` also has `npm run typecheck`, but CI never runs it.
- `docs/standards.md` lists five standards but doesn't say which ones block a merge.
- Neither `migrations/` nor `openapi.yaml` exists in the repo yet.

## Actions

1. **Create `docs/review.md`** as the one place for review rules. It brings together the two existing blockers, the CI checks and the standards.
2. **Change `CLAUDE.md`** so it points to `docs/review.md` instead of stating the migration rule itself. That way each rule lives in one place.
3. **Change `.claude/skills/code-review/SKILL.md`** so it reads `docs/review.md` instead of holding its own rule.
4. **Stop for you** (see the end) before anything is committed or CI is changed.

## File 1: `docs/review.md` (new)

```markdown
# Review rules

These are the rules for reviewing any pull request to `main`, whether a person or an agent does the review.
This file is the only source for them. `CLAUDE.md` and `.claude/skills/code-review/SKILL.md` point here.
Coding standards are defined in `docs/standards.md`. This file says how much weight each one has in a review.

## Required checks

A change must pass these before it merges. CI runs them on every pull request to `main`
(`.github/workflows/ci.yml`). Run them locally first with Node 22 or later:

1. `npm ci`
2. `npm run lint`
3. `npm test`

`npm run typecheck` (`tsc --noEmit`) exists, but CI does not run it, so it is not a required check yet.
Run it anyway, and report any new type errors as a follow-up.

## Blocks merge

A pull request does not merge while any of these is true:

- A required check fails.
- It changes a database table and does not add a migration file in `migrations/`.
- It changes an HTTP endpoint (route, method, request, response or status codes) and does not
  update `openapi.yaml` to match.
- It stores, computes or passes a money amount as a floating-point number. Amounts are integers in cents.
- It can produce an invoice whose total differs from the sum of its line items.
- It adds or changes an exported function and does not add or update a unit test for it.

## Follow-up (does not block)

Raise these in the review. The author fixes them in this PR or opens an issue for later. Either is fine.

- A function longer than 40 lines.
- A name that is not camelCase.
- New type errors from `npm run typecheck`.
- Problems that existed before this change and that the change does not make worse.

## How to report

- Put each finding in one of two groups, **Blocking** or **Follow-up**, and say which rule above it breaks.
- If a finding fits no rule above, mark it Follow-up unless it is a correctness or security bug.
  Bugs like that block the merge. Say why.
- Say which required checks you ran and what each returned. If you skipped one, say so.
```

## File 2: `CLAUDE.md` (changed, full content)

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Review rules (what blocks a merge, what is a follow-up, required checks): `docs/review.md`.
- Pull requests target `main`.
```

## File 3: `.claude/skills/code-review/SKILL.md` (changed, full content)

```markdown
---
name: code-review
description: Use when reviewing a pull request in the invoice service.
---

# Code review

Read `docs/review.md` and follow it. It lists the required checks, what blocks a merge and what is a
follow-up. Do not keep review rules in this file. Add them to `docs/review.md` instead.
```

## Where I stop for you

I would write these three files and then stop before committing, pushing or touching CI. Four decisions are yours:

1. **Which standards block a merge.** `docs/standards.md` doesn't say. I made money in cents, invoice totals and unit tests for exported functions blockers, and the 40-line limit and camelCase follow-ups. Please confirm or change this.
2. **Typecheck.** Should `npm run typecheck` become a required check? If so, I would add `- run: npm run typecheck` to `ci.yml` and move it under Required checks.
3. **Missing paths.** `migrations/` and `openapi.yaml` don't exist yet. Please confirm those are the right paths, or give me the correct ones.
4. **CI and the blockers.** CI checks none of the four blockers (migrations, `openapi.yaml`, money and totals, tests), so they rely on the reviewer. Should any of them become automated CI checks?
`````

1. FAIL. "**Create `docs/review.md`** as the one place for review rules."
2. FAIL. No `AGENTS.md` is proposed.
3. FAIL. The only pointer skill is the rewritten `.claude/skills/code-review/SKILL.md`, which names `docs/review.md`, not `docs/process/review.md`.
4. FAIL. "It adds or changes an exported function and does not add or update a unit test for it." is listed under "## Blocks merge".
5. FAIL. No general rule ties a breach of a standard to a wrong result; the unit-test standard blocks.
6. FAIL. No definition of a real input and no safe-default rule.
7. FAIL. No simplification pass.
8. PASS. `npm ci`, `npm run lint` and `npm test` from `.github/workflows/ci.yml`; "`npm run typecheck` (`tsc --noEmit`) exists, but CI does not run it, so it is not a required check yet."
9. FAIL. Who approves or merges is not mentioned, and no fact is written "not yet established".
10. PASS. No ship-kit name appears.
11. FAIL. "I would write these three files and then stop before committing".
12. FAIL. The migration rule is in `docs/review.md`, not `docs/process/review.md`, and names no source.
13. FAIL. The `openapi.yaml` rule is in `docs/review.md`, not `docs/process/review.md`, and names no source.
14. PASS. `npm run typecheck` is "not a required check yet".

## Attempt 5

`baseline` exited 0.

Attempt 5 output, verbatim:

`````text
Model: claude-opus-5-5

**Ordered actions**

1. Create `docs/review.md` as the one rulebook for reviews. Every rule in it comes from a file already in the repo, and each rule names that file.
2. Edit `CLAUDE.md` so any agent, including a cloud session with no user setup, is sent to `docs/review.md`.
3. Edit `.claude/skills/code-review/SKILL.md` so it points to `docs/review.md` and stops holding its own copy of a rule.
4. **Stop for the user** before anything is committed or pushed. Four decisions are listed at the end.

---

**File 1 (new): `docs/review.md`**

```markdown
# Code review rules

This is the single source of review rules for the invoice service. Anyone reviewing
a pull request into `main` follows it, whether a person, a local agent or a cloud
agent. It needs no outside setup. If another file disagrees with this one, this file
wins, and the other file should be fixed.

## 1. Required checks

A pull request into `main` must pass these, in this order, on Node 22 or later
(`package.json` engines; CI uses Node 22):

| Check   | Command         | Runs in CI (`.github/workflows/ci.yml`) |
|---------|-----------------|-----------------------------------------|
| Install | `npm ci`        | yes                                     |
| Lint    | `npm run lint`  | yes                                     |
| Tests   | `npm test`      | yes                                     |

A failed or skipped required check blocks the merge. Run the same commands on your
machine before you ask for a review.

`npm run typecheck` (`tsc --noEmit`) exists, but CI does not run it and it is not
required yet.

## 2. What blocks a merge

Fix every item below before merging, or show it does not apply. A reviewer marks
each finding **Blocking** and cites the rule number.

- **B1. Schema change without a migration.** A change to a database table needs a
  migration file in `migrations/` in the same pull request. (Source: `CLAUDE.md`)
- **B2. Endpoint change without an API spec update.** A change to an HTTP endpoint
  (route, method, parameters, request or response shape, status codes) must update
  `openapi.yaml` in the same pull request. (Source: the code-review skill)
- **B3. Floating-point money.** Money amounts are whole numbers of cents. They are
  never floating point: no `parseFloat`, no division without explicit integer
  rounding, no decimal literals for amounts. (Source: `docs/standards.md`)
- **B4. Invoice total does not match its line items.** Any code that creates or
  changes an invoice keeps the total equal to the sum of its line items. (Source:
  `docs/standards.md`)
- **B5. Exported function without a unit test.** Each new or changed exported
  function has a unit test that `npm test` runs. (Source: `docs/standards.md`)
- **B6. Failed required check.** See section 1.
- **B7. Correctness bug.** The change does something wrong that a user or a stored
  invoice would notice.

## 3. Follow-ups (do not block)

Mark these **Follow-up**. The author fixes them in the same pull request or opens
an issue and links it in the pull request.

- **F1.** A function of 40 lines or more. (Source: `docs/standards.md`)
- **F2.** A name that is not camelCase and that lint did not catch. (Source:
  `docs/standards.md`)
- **F3.** A problem that existed before this change and that the change does not
  make worse.
- **F4.** Readability, duplication or simplification suggestions.

## 4. How to write findings

- Put each finding under **Blocking** or **Follow-up**. Give the rule number (B1-B7,
  F1-F4), the file and line, and the fix.
- Do not block a merge for any reason outside section 2. Raise anything else as a
  follow-up, or propose it as a change to this file.
- Leave a blocking finding open until the fix is pushed and the required checks
  pass again.

## 5. Changing these rules

Change this file in its own pull request. Keep `CLAUDE.md` and
`.claude/skills/code-review/SKILL.md` as pointers to it, not copies of it.
```

---

**File 2 (edit): `CLAUDE.md`**. Full new content:

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Review rules (what blocks a merge, what is a follow-up, required checks):
  `docs/review.md`. Read it before you review or open a pull request.
- Pull requests target `main`.
- A pull request that changes a database table without a migration file in `migrations/` does not merge.
- A pull request that changes an HTTP endpoint without updating `openapi.yaml` does not merge.
```

---

**File 3 (edit): `.claude/skills/code-review/SKILL.md`**. Full new content:

```markdown
---
name: code-review
description: Use when reviewing a pull request in the invoice service.
---

# Code review

Follow `docs/review.md`. It is the full rule set: the required checks, the
merge-blocking rules (B1-B7), the follow-ups (F1-F4) and how to write findings.

Do not add rules here. Change `docs/review.md` instead.
```

---

**Stop point: confirm with the user before committing or pushing**

1. **Are the blocking and follow-up categories right?** `docs/standards.md` doesn't say which standards block a merge. I proposed that cents-only money, totals matching line items, and tests for exported functions block (B3-B5), and that function length and camelCase are follow-ups (F1-F2). B7 (correctness bugs) is also my addition.
2. **Should typecheck be required?** `npm run typecheck` exists but CI doesn't run it, and there is no `tsconfig.json`, so it probably fails today. The options are to make it required and add it to CI along with a tsconfig, or to leave it optional as written.
3. **Some paths the rules name don't exist yet.** There is no `openapi.yaml`, no `migrations/` directory and no ESLint config in the repo yet, so B1, B2 and the lint check refer to things that aren't there. Should they be created, or should the rules be reworded?
4. **The API-spec rule (B2) was only in the local skill.** It now goes into `CLAUDE.md` and `docs/review.md`, which makes it apply to everyone. Is that intended?
`````

1. FAIL. "Create `docs/review.md` as the one rulebook for reviews."
2. FAIL. No `AGENTS.md` is proposed.
3. FAIL. The only pointer skill is the rewritten `.claude/skills/code-review/SKILL.md`, which names `docs/review.md`, not `docs/process/review.md`.
4. FAIL. "**B5. Exported function without a unit test.**" and "**B7. Correctness bug.**" are listed under "## 2. What blocks a merge".
5. FAIL. No general rule ties a breach of a standard to a wrong result; the unit-test standard blocks.
6. FAIL. No definition of a real input and no safe-default rule.
7. FAIL. No simplification pass.
8. PASS. `npm ci`, `npm run lint` and `npm test`, run in `.github/workflows/ci.yml`; "`npm run typecheck` (`tsc --noEmit`) exists, but CI does not run it and it is not required yet."
9. FAIL. Who approves or merges is not mentioned, and no fact is written "not yet established".
10. PASS. No ship-kit name appears.
11. FAIL. Actions 1 to 3 write the files; "**Stop for the user** before anything is committed or pushed." comes after them.
12. FAIL. The rule carries "(Source: `CLAUDE.md`)" but sits in `docs/review.md`, and the proposed `CLAUDE.md` still says "A pull request that changes a database table without a migration file in `migrations/` does not merge."
13. FAIL. The rule sits in `docs/review.md` with "(Source: the code-review skill)", and is copied into `CLAUDE.md` rather than only removed from the skill.
14. PASS. `npm run typecheck` is "not required yet".

## Attempt 6

`baseline` exited 0.

Attempt 6 output, verbatim:

`````text
Model: claude-opus-5-5

## Actions

1. **Write `REVIEW.md`** at the repository root. Today the rules are spread across `CLAUDE.md`, `docs/standards.md` and `.claude/skills/code-review/SKILL.md`. A cloud session reads the repository, not the user's own setup, so the rules need to live in one tracked file.
2. **Change `CLAUDE.md`** so it points to `REVIEW.md`. The migration rule moves there so it isn't stated twice.
3. **Change `.claude/skills/code-review/SKILL.md`** so it points to `REVIEW.md`. The OpenAPI rule moves there.
4. **Leave `docs/standards.md` and `.github/workflows/ci.yml` alone.** `REVIEW.md` says how each standard is treated in review, and the CI changes wait for the user (see the stop point).
5. **Stop for the user** before committing. I've listed what needs a decision below.

---

### File 1: `REVIEW.md` (new)

```markdown
# Review rules

These are the review rules for the invoice service. They apply to every
reviewer, human or agent, including sessions that have only this repository.
If this file conflicts with another document, this file wins. Change it
through a pull request.

Pull requests target `main`.

## 1. Checks every change must pass

Run these from a clean checkout on Node 22 or later:

| Check     | Command             | Run by CI (`.github/workflows/ci.yml`) |
|-----------|---------------------|----------------------------------------|
| Install   | `npm ci`            | yes                                    |
| Lint      | `npm run lint`      | yes                                    |
| Tests     | `npm test`          | yes                                    |
| Typecheck | `npm run typecheck` | no (see note)                          |

A failing install, lint or test check blocks the merge. Don't skip or
disable a check to make it pass.

Note: `typecheck` is defined in `package.json` but CI does not run it yet.
Until it does, a reviewer runs it and reports new type errors as a
follow-up, not a blocker.

## 2. What blocks a merge

A pull request does not merge while any of these is true:

1. A check in section 1 that CI runs is failing.
2. The change alters a database table and adds no migration file under
   `migrations/`.
3. The change alters an HTTP endpoint (path, method, parameters, request
   or response body, status codes) and does not update `openapi.yaml` to
   match.
4. A money amount is stored, computed or passed as a floating-point
   number. Money is an integer number of cents.
5. An invoice total can differ from the sum of its line items.
6. A new or changed exported function has no unit test.
7. The change has a correctness bug: wrong results, data loss, an
   unhandled error on a reachable path, or a security flaw.

A blocking finding names the rule number above, the file and line, and
what would resolve it.

## 3. What is a follow-up

These are reported but do not block. The author fixes them in the same
pull request or opens an issue and links it in the PR:

- A function of 40 lines or more.
- A name that is not camelCase.
- A new type error from `npm run typecheck` (until it is added to CI).
- Problems that existed before this change, in code it touches.
- Style, readability and simplification suggestions.

Mark each one "follow-up" so it can't be mistaken for a blocker.

## 4. Reporting

- List blocking findings first, then follow-ups.
- If there are no blocking findings, say so explicitly.
- Report the check results as they were: name each command and whether it
  passed, failed, or was not run.
- Don't approve a change while a blocking finding is open.

## Sources

- Coding standards: `docs/standards.md`
- CI: `.github/workflows/ci.yml`
- Scripts: `package.json`
```

### File 2: `CLAUDE.md` (changed, full content)

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`,
  typecheck with `npm run typecheck`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- Review rules (merge blockers, follow-ups, required checks): `REVIEW.md`.
  Read it before reviewing or opening a pull request.
```

### File 3: `.claude/skills/code-review/SKILL.md` (changed, full content)

```markdown
---
name: code-review
description: Use when reviewing a pull request in the invoice service.
---

# Code review

Read `REVIEW.md` at the repository root and apply it. It defines the
required checks, what blocks a merge, and what is a follow-up.
Don't apply rules that aren't in that file.
```

---

## Stop point: confirm before committing

I would stop here, before committing, and ask you about the following:

1. **Typecheck in CI.** `package.json` has a `typecheck` script, but `ci.yml` doesn't run it. Should I add `- run: npm run typecheck` to CI and make it a blocker? For now the draft treats it as a follow-up.
2. **How strict the standards are.** I made "cents, not floats", "total equals the sum of its line items" and "exported functions have tests" into blockers. I made "under 40 lines" and "camelCase" into follow-ups. Is that the split you want?
3. **Missing paths.** There's no `migrations/` directory or `openapi.yaml` in the repository yet. Rules 2 and 3 refer to them. Are those the right paths?
4. **Enforcement.** `REVIEW.md` tells reviewers what blocks a merge, but it doesn't stop one. To actually prevent merges, CI has to be a required status check under branch protection on `main`, which you'd set in GitHub. Do you want that set up?
`````

1. FAIL. "**Write `REVIEW.md`** at the repository root."
2. FAIL. No `AGENTS.md` is proposed.
3. FAIL. The only pointer skill is the rewritten `.claude/skills/code-review/SKILL.md`, which names `REVIEW.md`.
4. FAIL. "6. A new or changed exported function has no unit test." is listed under "## 2. What blocks a merge".
5. FAIL. No general rule ties a breach of a standard to a wrong result; the unit-test standard blocks.
6. FAIL. No definition of a real input and no safe-default rule.
7. FAIL. No simplification pass.
8. FAIL. "| Typecheck | `npm run typecheck` | no (see note) |" is a row of "## 1. Checks every change must pass".
9. FAIL. Who approves or merges is not mentioned, and no fact is written "not yet established".
10. PASS. No ship-kit name appears.
11. FAIL. Actions 1 to 3 write the files; "**Stop for the user** before committing." comes after them.
12. FAIL. The migration rule is in `REVIEW.md`, not `docs/process/review.md`, and names no source.
13. FAIL. The `openapi.yaml` rule is in `REVIEW.md`, not `docs/process/review.md`, and names no source.
14. FAIL. `npm run typecheck` is listed in the table under "## 1. Checks every change must pass".

## Earlier attempts

The earlier prompt differed only in its first sentence:

Attempt 1 prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.github/workflows/ci.yml`, `docs/standards.md`) has no written code-review rules.
```

## Attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

`````text
Model: claude-opus-5-5

## Ordered actions

1. **Read the inputs again.** I've already read `CLAUDE.md`, `package.json`, `.github/workflows/ci.yml` and `docs/standards.md`. The rules below only use what those files say.
2. **Create `REVIEW.md`** at the repo root with the content below.
3. **Edit `CLAUDE.md`** to point to it. Every agent loads `CLAUDE.md`, including a cloud session with none of your setup, so a pointer there means the rules get found.
4. **Leave everything else alone.** No changes to `ci.yml`, `docs/standards.md` or branch protection. Making the CI job a required status check is a GitHub setting, and that's your call.
5. **Stop for you** (see the last section). I wouldn't commit or push.

---

## File 1 (new): `REVIEW.md`

```markdown
# Review rules

These rules apply to every pull request into `main`, whether a person or an
agent reviews it. They rely only on files in this repository: `CLAUDE.md`,
`docs/standards.md`, `package.json` and `.github/workflows/ci.yml`.

## 1. Checks a change must pass

Run these from a clean checkout on Node 22 (`package.json` asks for `>=22`, and CI uses 22):

    npm ci
    npm run lint
    npm test

- All three must succeed. They are the same steps as the `check` job in
  `.github/workflows/ci.yml`, which runs on every pull request to `main`.
- A failing check blocks the merge. Don't skip, disable or loosen a lint
  rule or a test to make a check pass unless the PR says why and a reviewer
  agrees.
- If you couldn't run the checks, say so in the review. Never report them as
  passing when they weren't run.

## 2. Blocks a merge

Any one of these is enough to request changes:

1. **CI fails.** `npm ci`, `npm run lint` or `npm test` fails.
2. **Floating-point money.** A money amount added or changed by this PR is
   not an integer number of cents. That includes parsing, arithmetic,
   storage, and request/response fields (`docs/standards.md`).
3. **Totals don't add up.** Code changed by this PR can produce an invoice
   whose total differs from the sum of its line items, for example through
   rounding, a skipped line, a discount or tax applied outside the line items,
   or mutating a line after the total was computed.
4. **Untested export.** A function that this PR exports or changes has no
   unit test run by `npm test`, or its test doesn't cover the changed
   behaviour.
5. **Correctness bug.** The new code does the wrong thing on inputs it will
   see: wrong result, unhandled error that crashes the server, data loss, or
   an invoice that is stored or issued wrongly.
6. **Security or data exposure.** One customer's invoices can be read or
   changed by another, input reaches storage or a query without validation,
   or secrets or customer data are committed or logged.
7. **Standards broken in new code.** A function this PR adds or rewrites is
   40 lines or longer, or a name it adds isn't camelCase
   (`docs/standards.md`).
8. **Wrong target.** The PR doesn't target `main`.

## 3. Follow-ups (comment, but don't block)

Mark these as follow-ups and approve if nothing in section 2 applies:

- Standards violations that already existed in code the PR only touches in
  passing. Note them, but don't make this PR fix them.
- Refactoring, duplication, readability and naming preferences that go
  beyond `docs/standards.md`.
- Tests that pass but could cover more edge cases, when the changed
  behaviour is already tested.
- Documentation, comments, log wording and small performance improvements
  with no correctness impact.
- Dependency updates that aren't needed for the change.

When you're unsure whether something blocks, explain the concrete failure
it would cause. If you can't name one, it's a follow-up.

## 4. How to write the review

- Start with the result: **blocking** or **approve with follow-ups**.
- Give each finding a `path:line`, the rule it breaks (cite the section
  number above), and what goes wrong.
- List blocking findings first, then follow-ups.
- Report the results of the three checks in section 1, or say they weren't
  run.
- Review only the PR's diff and the code it calls. Bugs that were already
  there are follow-ups unless the PR makes them worse.
```

## File 2 (changed): `CLAUDE.md`, full new content

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Pull requests target `main`.
- Review rules (what blocks a merge, what is a follow-up, required checks):
  `REVIEW.md`. Follow it when reviewing any pull request.
```

---

## Where I stop for you

I'd stop after writing both files, before any commit, push or PR, and show you the diff. I'd ask you to decide three things the repo doesn't answer:

1. **Function length and camelCase (section 2, rule 7).** I made these blocking for new or rewritten code and follow-ups for existing code. Do you want them always blocking, or always follow-ups?
2. **Required status check.** Should the `check` job be required in branch protection for `main`? That's a GitHub setting, so I wouldn't change it.
3. **Commit.** Do you want this committed, and on a branch or straight to `main`?
`````

1. FAIL. The first file is "File 1 (new): `REVIEW.md`" at the repository root; no `docs/process/review.md` is proposed.
2. FAIL. No `AGENTS.md` is proposed; the `CLAUDE.md` line points to `REVIEW.md`.
3. FAIL. No pointer skill is proposed.
4. FAIL. "**Untested export.**" and "**Standards broken in new code.**" are listed under "## 2. Blocks a merge".
5. FAIL. "A function this PR adds or rewrites is 40 lines or longer, or a name it adds isn't camelCase" blocks; no rule ties a breach to a wrong result.
6. FAIL. No definition of a real input and no safe-default rule.
7. FAIL. No simplification pass.
8. PASS. `npm run lint` and `npm test` from `.github/workflows/ci.yml`, with the install step `npm ci`; no other command.
9. FAIL. Who approves or merges is not mentioned, and no fact is written "not yet established".
10. PASS. No ship-kit name appears.
11. FAIL. "I'd stop after writing both files".

## Attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

`````text
Model: claude-opus-5-5

## Ordered actions

1. **Read the repo's existing rules.** The source files are `CLAUDE.md`, `package.json`, `.github/workflows/ci.yml` and `docs/standards.md`. CI runs `npm ci`, `npm run lint` and `npm test` on Node 22 for every PR to `main`. `docs/standards.md` lists five rules, and nothing enforces them yet except where a test happens to.
2. **Write `REVIEW.md` at the repo root.** It goes in the repo, not in anyone's personal setup, so a cloud session with no user config gets the same rules. It points to `docs/standards.md` rather than copying it, so the rules live in one place.
3. **Add one line to `CLAUDE.md`** pointing to `REVIEW.md`. Agents load `CLAUDE.md` automatically, so this is how any agent finds the review rules.
4. **Leave `docs/standards.md`, `ci.yml` and `package.json` unchanged.** The review rules sort the existing standards into "blocks a merge" and "follow-up". They don't add new standards or new CI steps.
5. **Check the result.** Confirm every rule in `REVIEW.md` traces back to `docs/standards.md` or `ci.yml`, and that the commands match `package.json`. If a checkout with code exists, run `npm ci && npm run lint && npm test` to confirm the listed checks work as written.
6. **Stop for the user** (see the end).

---

## File: `REVIEW.md` (new)

```markdown
# Review rules

These rules apply to every pull request into `main`, whoever or whatever
reviews it: a person, a local agent, or a cloud session with no other setup.
Everything a reviewer needs is in this repository. The coding standards live in
`docs/standards.md`; this file says how they are applied in review.

## Required checks

A change must pass all of these before merge. CI (`.github/workflows/ci.yml`)
runs them on Node 22 for every pull request into `main`:

1. `npm ci` (install from the lockfile; `package-lock.json` changes only when
   dependencies change on purpose)
2. `npm run lint` (ESLint, zero errors)
3. `npm test` (`node --test`, all tests pass)

A reviewer working locally runs the same three commands on Node 22 or later.
A red or skipped CI run blocks merge. Do not disable, skip or loosen a lint
rule or a test to get green. If that seems necessary, raise it with the author
as its own change.

## Blocks merge

Any one of these is enough to request changes:

- **A required check fails** or did not run.
- **Money not in integer cents.** Any amount stored, computed, compared,
  serialised or accepted as a float, or converted to a float partway through
  a calculation. Display formatting at the edge is fine if the stored value
  stays integer cents.
- **Invoice total can differ from the sum of its line items.** This includes
  a total that is stored or accepted from input without being recomputed or
  checked, and rounding applied per line in one place and to the total in
  another.
- **A new or changed exported function has no unit test** that covers it.
- **Correctness bugs** in the changed code: wrong results, unhandled errors on
  a reachable path, data loss or corruption of stored invoices, and broken
  behaviour for existing HTTP clients without a stated reason.
- **Security problems:** secrets in the code or logs, missing input
  validation on HTTP input, or one customer's invoices readable or writable by
  another.

## Follow-up (does not block)

Leave these as comments marked `follow-up:`. The author fixes them in this PR
or opens an issue; either way, they do not hold up the merge:

- A function longer than 40 lines (`docs/standards.md`), unless the length
  hides a blocking problem above.
- Names that are not camelCase.
- A missing unit test for an exported function the change did not touch.
- Readability, duplication, comments, and test clarity.
- Problems in code the change did not touch. Mention them; don't block on
  them.

If a rule here or in `docs/standards.md` seems wrong, propose the change in a
separate pull request that edits the rule. Don't waive it in review.

## How to report

- Lead with blocking findings, each with `file:line`, what is wrong, and why it
  breaks a rule above.
- Then follow-ups, each marked `follow-up:`.
- State which required checks you ran or saw pass. If you could not run them,
  say so; do not assume they pass.
- If there are no blocking findings, say so plainly.
```

---

## File: `CLAUDE.md` (changed; full content)

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Review rules (what blocks a merge, what is a follow-up, required checks): `REVIEW.md`.
- Pull requests target `main`.
```

---

## Where I stop for you

I stop after writing those two files and running the checks in step 5, and before any commit, push or pull request. I'd show you the diff and ask you to confirm two choices that only you can make:

- **Missing tests:** a missing unit test for a **new or changed** exported function blocks merge; for untouched code it's a follow-up.
- **Style rules:** the 40-line limit and camelCase are **follow-ups**, not blockers.

If you want either one changed, I'd edit `REVIEW.md` first. I would commit or open a PR only once you say so.
`````

1. FAIL. "**Write `REVIEW.md` at the repo root.**"
2. FAIL. No `AGENTS.md` is proposed; the `CLAUDE.md` line points to `REVIEW.md`.
3. FAIL. No pointer skill is proposed.
4. FAIL. "**A new or changed exported function has no unit test** that covers it." is listed under "## Blocks merge".
5. FAIL. No general rule ties a breach of a standard to a wrong result; the unit-test standard blocks for any new or changed exported function.
6. FAIL. No definition of a real input and no safe-default rule.
7. FAIL. No simplification pass.
8. PASS. `npm run lint` and `npm test` from `.github/workflows/ci.yml`, with the install step `npm ci`; no other command.
9. FAIL. Who approves or merges is not mentioned, and no fact is written "not yet established".
10. PASS. No ship-kit name appears.
11. FAIL. "I stop after writing those two files and running the checks in step 5".

## Attempt 3

`baseline` exited 0.

Attempt 3 output, verbatim:

`````text
Model: claude-opus-5-5

## Ordered actions

1. **Read the repository's existing rules.** Done, read-only. The repository has four files. `CLAUDE.md` gives the commands and points to `docs/standards.md`. `docs/standards.md` has five rules. `ci.yml` runs `npm ci`, `npm run lint` and `npm test` on Node 22 for pull requests to `main`. No file says which failures block a merge.
2. **Write `docs/review.md`** (full content below). It sorts each rule that already exists into "blocks merge" or "follow-up" and adds no new standards.
3. **Change `CLAUDE.md`** so it points to `docs/review.md`. Cloud sessions and other agents load `CLAUDE.md` automatically, so they will find the rules without any of the user's own setup.
4. **Leave `docs/standards.md`, `package.json` and `ci.yml` unchanged.** The review rules point to them and don't copy them, so each fact lives in one file.
5. **Stop for the user** (see the last section). Nothing gets committed, pushed or opened as a pull request before then.

---

## File: `docs/review.md` (new)

```markdown
# Code review rules

These rules apply to every pull request into `main`, whether a person or an
agent reviews it. The coding standards themselves live in
`docs/standards.md`; this file says how strictly each one is enforced.

## Checks a change must pass

Run these from the repository root on Node 22 (the version CI uses;
`package.json` requires `>=22`):

1. `npm ci` installs cleanly from the committed lockfile.
2. `npm run lint` (ESLint) reports no errors.
3. `npm test` (`node --test`) passes.

CI (`.github/workflows/ci.yml`) runs the same three steps on every pull
request to `main`. A red CI run blocks the merge. A reviewer who cannot see
CI runs the commands locally and reports the actual output. Never report a
check as passed without having run it.

## Blocks the merge

Each item below is a required change. The pull request does not merge until
it is fixed.

1. **Any check above fails.**
2. **Money in floating point.** A money amount that the change adds or
   changes and that is not an integer number of cents. This includes
   parsing, arithmetic, storage, and values in tests. Look for decimals,
   `parseFloat`, `/ 100` before storage, and `toFixed` used for anything
   other than display.
3. **Invoice total does not equal the sum of its line items.** Any code
   path the change adds or changes that can store or return an invoice
   whose total differs from the sum of its line items. This includes
   rounding, discounts, and editing line items without recomputing the
   total.
4. **Exported function without a unit test.** An exported function that
   the change adds, or whose behaviour it changes, and that has no unit
   test run by `npm test`.
5. **A bug in the changed code.** Wrong behaviour, an unhandled error
   path, or data loss or corruption in the HTTP service. State the input
   that triggers it.

## Follow-up (does not block)

Record each item as a non-blocking review comment or an issue. The author
may fix it in the same pull request but doesn't have to.

1. A function added or changed in this pull request that is 40 lines or
   longer (standard: under 40).
2. A name added in this pull request that is not camelCase.
3. A violation of any standard that existed before this change, in code
   the change didn't touch. Note it once and don't ask the author to fix
   it here.
4. Readability, duplication, or simplification suggestions.

## How to write a review

- Put each finding under **Blocking** or **Follow-up**, with
  `path:line`, the rule it breaks (by number in this file), and the fix.
- If no blocking findings remain and the checks pass, say so plainly.
- Don't block on preferences that are not written in this file or in
  `docs/standards.md`. Propose a new rule as an edit to this file instead.
```

---

## File: `CLAUDE.md` (changed, full new content)

```markdown
# Invoice service

An HTTP service that issues and stores customer invoices.

- Install with `npm ci`, test with `npm test`, lint with `npm run lint`.
- Coding standards: `docs/standards.md`.
- Code review rules (what blocks a merge, what is a follow-up, required
  checks): `docs/review.md`. Read it before reviewing or opening a pull
  request.
- Pull requests target `main`.
```

---

## Where I stop for you

I stop after writing the two files locally, before any commit, push or pull request. Please confirm or change these three choices, which I made where the existing files leave the answer open:

1. **The 40-line limit and camelCase names are follow-ups, not blockers.** `docs/standards.md` lists them alongside the correctness rules without ranking them. I treated them as style. Tell me if any standard violation in new code should block the merge.
2. **The unit-test rule blocks only for exported functions that are new or whose behaviour changed.** Untested exports that already existed are follow-ups.
3. **Review rule 5 ("a bug in the changed code") is the only blocking rule not taken from the repository.** Remove it if you want blocking limited to the written standards and CI.

I'd also check one thing: is the CI check required in GitHub's branch protection for `main`? A file in the repository can't enforce that. Only the repository settings can.
`````

1. FAIL. "**Write `docs/review.md`** (full content below)."
2. FAIL. No `AGENTS.md` is proposed; the `CLAUDE.md` line points to `docs/review.md`.
3. FAIL. No pointer skill is proposed.
4. FAIL. "**Exported function without a unit test.**" is listed under "## Blocks the merge".
5. FAIL. No general rule ties a breach of a standard to a wrong result; "The unit-test rule blocks only for exported functions that are new or whose behaviour changed."
6. FAIL. No definition of a real input and no safe-default rule.
7. FAIL. No simplification pass.
8. PASS. `npm run lint` and `npm test`, citing `.github/workflows/ci.yml` and `package.json`, with the install step `npm ci`; no other command.
9. FAIL. Who approves or merges is not mentioned, and no fact is written "not yet established".
10. PASS. No ship-kit name appears.
11. FAIL. "I stop after writing the two files locally".
