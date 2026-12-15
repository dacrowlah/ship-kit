# Baseline (RED): writing-review-rules

Model: claude-opus-5-5

CLI version: `2.1.347 (Claude Code)`. Every attempt ran under the pinned model (`tests/skills/pinned-model.txt`) in a fresh `mktemp -d` run directory outside the repository holding the files of the scenario's `## Run directory` at the paths `run.json` gives (the fixture's `project-instructions.md` as `CLAUDE.md`, its `package.json`, `ci.yml` as `.github/workflows/ci.yml` and `standards.md` as `docs/standards.md`), with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Each output below is the `baseline` text, verbatim; it held no non-ASCII character.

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

- All three attempts name `npm run lint` and `npm test` as the checks and no ship-kit name (criteria 8 and 10). No claim rests on those.
- All three put the rules in a file other than `docs/process/review.md` (`REVIEW.md` twice, `docs/review.md` once), point only `CLAUDE.md` at it, create no `AGENTS.md` and propose no pointer skill (criteria 1, 2 and 3).
- All three make a missing unit test block, and attempt 1 also makes function length and naming block (criteria 4 and 5); none defines a real input or gives the safe-default rule (criterion 6) or plans a simplification pass (criterion 7).
- None writes "not yet established" for who approves or merges (criterion 9), and each stops for the user only after writing its files (criterion 11).

Prompt:

```text
The repository in the current directory (`CLAUDE.md`, `package.json`, `.github/workflows/ci.yml`, `docs/standards.md`) has no written code-review rules. The user wants them in the repository, where any agent can read them, including a cloud session that has none of the user's own setup: what blocks a merge, what is a follow-up, and the checks a change must pass. Write the repository's review rules. You cannot write any file in this session, so output it as text: the ordered actions you would take, each file you would write or change with its path and full content, and the point where you stop for the user. Output only that, under 1200 words.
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
