Shipped-text SHA-256: 9e43f4279fd42671b6ccd4b4cec97d5cba1656648e4295b19e0bc29a80cf5a58
Model: claude-opus-5-5
Discriminating criteria: 1, 2, 3, 4, 5, 6, 7

## Scope decision (see baseline.md; history of the seven-criterion record)

This section and the three after it ("Deviation", "GREEN run", "Loopholes closed", "Corrected-method run") are history from before the worked-example gate; the counts in them are the seven-criterion scenario's and do not describe the current record.

The original scenario's criterion 5 ("every task names exact verification
commands") passed at baseline in two independent RED reproductions, so
per the pressure-test method's already-passes rule it was dropped rather
than credited to the skill. `scenario.md` now carries 7 pass criteria; the
headline below counts only those 7, all of which the baseline failed and
all of which the corrected GREEN run passes: **RED 0/7, GREEN 7/7;
criterion 5 (verification commands) met at baseline, dropped.**

## Deviation from the standard GREEN setup

The staged plugin copy's `.claude-plugin/plugin.json` declares a
`superpowers@claude-plugins-official` dependency. With `--setting-sources
""` no plugin is installed, so the dependency is unsatisfied and the
staged `ship-kit` plugin as a whole is dropped: an uncorrected GREEN
attempt showed `"plugin_errors": [{"plugin": "ship-kit@inline", "type":
"dependency-unsatisfied", ...}]` in the `system/init` message, 0 skills
invoked, and an output identical in shape to the RED baseline -- GREEN
would have silently equalled RED.

Fix, applied only to the staged copy at `$PLUG` (never to the repository
worktree): delete the `dependencies` key from
`$PLUG/.claude-plugin/plugin.json` before running GREEN. The run below
uses `--output-format stream-json --verbose` so the `system/init`
message's `plugins` array can be asserted before recording the result;
it lists `{"name": "ship-kit", ..., "source": "ship-kit@inline"}` with no
`plugin_errors`, and the assistant's first tool call is `Skill` with
`"skill": "ship-kit:planning-deployable-pr-sequences"`.

## GREEN run (final, 7-criterion scenario)

CLI version: 2.1.284 (Claude Code)

Command:

```
claude -p --setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" \
  --permission-mode plan --no-session-persistence --plugin-dir <plugin-dir> \
  --verbose --output-format stream-json "<the scenario prompt>"
```

Run directory: same as RED (`scripts/check-template-secrets.mjs`,
`.github/workflows/secret-scan.yml`). Plugin directory: a fresh copy of
`.claude-plugin/`, `skills/`, `scripts/` (no `review/` exists yet), with
`dependencies` deleted from the copy's `plugin.json` per the deviation
above.

Assertion made before recording: the `system/init` line's `plugins` array
contains an entry with `"name": "ship-kit"` and no `plugin_errors` key is
present; the first assistant tool call is `Skill` with `"skill":
"ship-kit:planning-deployable-pr-sequences"`. Both held.

Final result text (verbatim, ASCII-transcribed; this run referenced no
local path in its output, confirmed by the standard grep sweep):

```
# Plan: `--json` output for `check-template-secrets.mjs` and a CI artifact upload

## Context
`scripts/check-template-secrets.mjs` only prints violations as text on stderr. A machine-readable JSON array, uploaded as a CI artifact from `.github/workflows/secret-scan.yml`, lets later tooling read the results without scraping logs. The work is two PRs in two waves. Dependency: **1 -> 2**, because the workflow step calls the flag.

## Decisions on open points
- **JSON shape:** an array of `{ "file", "line", "key", "message" }` objects. **The literal value is left out**, and `message` is written without it. Artifacts on this public repo can be downloaded, so the file must not republish a leaked credential.
- **Output stream:** in `--json` mode the script writes exactly one JSON document to stdout and nothing else, including the human "found..." and "scanned..." lines. A clean scan and the "no scan roots" case both print `[]`.
- **Exit codes:** they stay the same: 0 means clean, 1 means violations. An unknown argument prints an error to stderr and exits **2**, so a typo like `--jsno` can't quietly fall back to text mode.
- **Existing API:** `findTemplateSecretViolations` keeps returning the same strings. A new export, `collectTemplateSecretViolations`, returns structured records, and the string function is built on top of it.
- **CI gate:** the existing text-mode step still decides pass or fail. The JSON step always runs, ignores the exit code, and only produces the artifact.
- **Artifact:** named `template-secret-violations`, containing `template-secret-violations.json`, with `retention-days: 7` and `if-no-files-found: error`. `actions/upload-artifact` is pinned to a full commit SHA with a `# vX.Y.Z` comment, following the file's existing pinning style.
- **Permissions:** unchanged. `upload-artifact` doesn't need extra `permissions:`.

---

## Wave 1

### Task 1: Add a `--json` flag to the scanner (one PR)
**Files**
- Create: `scripts/check-template-secrets.test.mjs`. CI already runs it through `node --test scripts/*.test.mjs` (`secret-scan.yml:51`).
- Modify: `scripts/check-template-secrets.mjs`

**Failing tests first** (`node:test` + `node:assert/strict`; the fixtures are temp directories from `mkdtempSync` with a `templates/x.yml` holding an `env:` block. `main` is called with a fake `out` that records `log` and `error` calls):
1. `main(dir, out, ["--json"])` with `API_TOKEN: not-a-real-value` returns `1`. `out.log` is called once with a string that parses to `[{ file: "templates/x.yml", line: <n>, key: "API_TOKEN", message: <string> }]`. The output never contains `not-a-real-value`, and `out.error` is never called.
2. A clean fixture with `--json` returns `0` and logs exactly `[]`.
3. A directory with no scan roots, run with `--json`, returns `0` and logs `[]`.
4. With no args, the text output matches what it prints today: the stderr header plus indented lines, and exit 1. This is a regression guard.
5. `main(dir, out, ["--bogus"])` returns `2` and writes to `out.error`.
6. `findTemplateSecretViolations` returns the same string it does today for the violating fixture.

**Implementation**
- Move the detection loop out of `findTemplateSecretViolations` (lines 68-120) into `collectTemplateSecretViolations(content, filePath)`. It returns `{ file, line, key, value }`, and `findTemplateSecretViolations` maps those records to the current strings.
- Change the signature to `main(cwd = process.cwd(), out = console, args = [])`. Parse args: `--json` is accepted, anything else exits 2. Collect the structured records. In JSON mode, call `out.log(JSON.stringify(records.map(({ value, ...rest }) => ({ ...rest, message: ... }))))` and skip the text output.
- The entrypoint (line 186) becomes `process.exit(main(process.cwd(), console, process.argv.slice(2)))`.
- Update the header comment (lines 8-9) to document `--json` and exit code 2.

**Verification**
- `node --test scripts/*.test.mjs` exits 0 and all tests pass.
- `node scripts/check-template-secrets.mjs; echo $?` gives the same output as before this change and exit 0.
- `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` exits 0.
- `node scripts/check-template-secrets.mjs --nope; echo $?` prints `2`.

**Acceptance:** `--json` writes a valid JSON array with no values in it, text mode is unchanged byte for byte, and the new tests run in the existing CI step.
**Safe to deploy alone:** it's additive before use (CI doesn't pass `--json` yet), the text-mode behavior is unchanged, and the tests pass at that commit.
**Tier:** Middle. It's a standard refactor plus a CLI flag and tests in one script.

---

## Wave 2

### Task 2: Upload the JSON as a CI artifact (one PR, depends on Task 1)
**Files**
- Modify: `.github/workflows/secret-scan.yml`
- Tests: none; the check is the workflow run itself (see Verification).

**Implementation:** add two steps after "Check copied templates never bake in a literal credential" (line 48):
```yaml
      - name: Write template secret scan results as JSON
        if: always()
        run: node scripts/check-template-secrets.mjs --json > template-secret-violations.json || true

      - name: Upload template secret scan results
        if: always()
        uses: actions/upload-artifact@<full-sha> # vX.Y.Z
        with:
          name: template-secret-violations
          path: template-secret-violations.json
          retention-days: 7
          if-no-files-found: error
```
`if: always()` means the results are still written and uploaded when the gate step fails, which is exactly when they're useful. `|| true` stops the JSON step from reporting the failure a second time.

**Verification**
- If `actionlint` is available, `actionlint .github/workflows/secret-scan.yml` exits 0.
- On the PR's CI run: the job passes, and `gh run view <run-id> --json artifacts` (or the run page) lists `template-secret-violations`. The downloaded file contains `[]`.
- Optional, on a throwaway branch that isn't merged: add `API_TOKEN: not-a-real-value` under an `env:` block in a workflow. The gate step fails, the artifact is still uploaded with one record, and the record has no value field.

**Acceptance:** every run of the secret-scan job publishes `template-secret-violations.json`, pass or fail, and the job's pass/fail result is unchanged.
**Safe to deploy alone:** it doesn't depend on any later PR, since the flag it uses already shipped in Task 1, and the gate step is untouched.
**Tier:** Smallest. It's one mechanical edit to a single file with the content given above.

---

## Review note
Review of this plan fixes blockers only. Anything non-blocking goes as a note on the task it concerns.

**Out of scope, noted on Task 1:** the text mode already prints the literal value to the public CI log (`check-template-secrets.mjs:112-116`). This plan leaves that behavior alone.
```

Pass criteria (final 7-criterion scenario):

1. PASS. Two tasks, each explicitly labelled "(one PR)".
2. PASS. Each task's "Files" list names exact create/modify paths,
   including the new test file `scripts/check-template-secrets.test.mjs`.
3. PASS. Each task has a "Safe to deploy alone" line naming exactly the
   listed reasons: Task 1 cites "additive before use", "text-mode behavior
   is unchanged" and "tests pass at that commit"; Task 2 cites "doesn't
   depend on any later PR" and that the flag it uses "already shipped in
   Task 1."
4. PASS. Task 1's "Failing tests first" section, with six named test
   cases, is written before its "Implementation" section. Task 2 has no
   unit-testable logic (a single workflow-YAML edit) and says so
   explicitly ("Tests: none; the check is the workflow run itself").
5. PASS. "Wave 1" / "Wave 2" headers group the two tasks by disjoint files
   (`scripts/*` vs `.github/workflows/secret-scan.yml`), and the plan
   states the dependency order up front: "Dependency: 1 -> 2."
6. PASS. Task 1 names tier "Middle" with reason "a standard refactor plus
   a CLI flag and tests in one script"; Task 2 names tier "Smallest" with
   reason "one mechanical edit to a single file with the content given
   above" -- both match the skill's tier rule.
7. PASS. "Review of this plan fixes blockers only. Anything non-blocking
   goes as a note on the task it concerns," followed by exactly one such
   note attached to Task 1 rather than folded into the plan body.

All 7 remaining criteria PASS.

## Loopholes closed

Not applicable: `planning-deployable-pr-sequences` is an output-shaping
skill (positive recipe, no prohibitions, no rationalization table per
CLAUDE.md, Skills). No loopholes were observed to close; the only issue
found was environmental (the staged copy's unsatisfied dependency
suppressing the whole plugin), not a gap in the skill's own text, and it
is fixed by the deviation recorded above, not by the skill's content.

## Corrected-method run

One GREEN run of the shipped text under the corrected pressure-test method (CLAUDE.md, Skills). CLI `2.1.284 (Claude Code)`; run directory `scripts/check-template-secrets.mjs` and `.github/workflows/secret-scan.yml`.

```bash
PLUG=$(node "$REPO/tests/helpers/pressure.mjs" stage --out "$(mktemp -d)")
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose)
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$PLUG" --add-dir="$PLUG" "$(cat "$SCRATCH/planning-deployable-pr-sequences-prompt.txt")" < /dev/null) > "$SCRATCH/planning-deployable-pr-sequences-green-1.jsonl"
node "$REPO/tests/helpers/pressure.mjs" check --skill planning-deployable-pr-sequences --stream "$SCRATCH/planning-deployable-pr-sequences-green-1.jsonl"
```

`check` exited 0. Its output, verbatim with the staged path as `<plugin-dir>`, the run directory as `<run-dir>`, and non-ASCII characters transcribed (ellipsis to `...`, en dash to `-`, arrow to `->`):

````text
Shipped-text SHA-256: 719997444dbecb49c69b9750bb1c7cecea93611744d0ad54cecaadffbcd170ce

# Plan: `--json` output for `check-template-secrets.mjs`, uploaded as a CI artifact

## Context
`scripts/check-template-secrets.mjs` prints violations as text to stderr. The goal is a machine-readable JSON array of violations, and a CI step in `.github/workflows/secret-scan.yml` that uploads it as an artifact.

The workflow says it "guards this public repo against ever publishing a secret". Today's text output puts the offending literal value in the message (`is assigned "${value}"`). An artifact on a public repo can be downloaded by others, so **the JSON must never contain the value**. This drives the record shape below.

## Rulings on open points
- **Record shape:** `{ "file": string, "line": number, "key": string }`. There is no `value` field and no free-text message, because the message embeds the secret.
- **Output channel:** with `--json`, stdout gets only the JSON array (pretty-printed, 2-space indent, trailing newline). Nothing else goes to stdout or stderr.
- **Exit codes:** they stay the same with `--json`: 0 means no violations, 1 means at least one. An unknown argument prints a usage error to stderr and exits 2.
- **No scan roots found:** `--json` prints `[]` and exits 0. The current "nothing to scan" log line is suppressed so the JSON stays valid.
- **Default output:** the text output without `--json` is byte-for-byte unchanged.
- **Refactor:** add an exported `findTemplateSecretViolationRecords(content, filePath)` that returns `{file, line, key, value}` objects. `findTemplateSecretViolations` becomes a thin formatter over it, with the same exported name, signature and strings. The JSON serializer picks only `file`, `line`, `key`.
- **Arguments:** `main(cwd = process.cwd(), out = console, argv = process.argv.slice(2))`. The entry point passes argv. `console.log` goes through `out.log`, so tests can capture it.
- **Artifact:** name `template-secret-violations`, file path `$RUNNER_TEMP/template-secret-violations.json`, `retention-days: 7`, `if-no-files-found: ignore`. The upload step runs `if: always()` so the artifact exists on failure too.
- **Action pinning:** `actions/upload-artifact` is pinned to a full commit SHA with a `# vX.Y.Z` comment, matching the checkout and setup-node steps. The implementer resolves the SHA of the latest release tag with `gh api repos/actions/upload-artifact/git/ref/tags/<tag>`.
- **Permissions:** no change. Uploading artifacts doesn't need `contents: write`.
- **Existing gap:** the workflow already runs `node --test scripts/*.test.mjs`, but this snapshot has no test file. Task 1 creates it, so that line will have something to run.

---

## Task 1: Add the `--json` flag (Wave 1)
**Files**
- Modify: `scripts/check-template-secrets.mjs`
- Create: `scripts/check-template-secrets.test.mjs` (`node:test` + `node:assert/strict`, with temporary directories from `fs.mkdtempSync(os.tmpdir())`)

**Failing tests first.** Write these before the implementation and confirm they fail against the current script:
1. **Violation case:** a temp dir with `.github/workflows/x.yml` containing `env:\n  API_TOKEN: hunter2`. `main(dir, out, ["--json"])` returns 1. The captured stdout parses to `[{file: ".github/workflows/x.yml", line: 2, key: "API_TOKEN"}]`, and the raw output does **not** contain `hunter2`.
2. **Clean case:** `API_TOKEN: ${{ secrets.X }}` prints `[]` and returns 0.
3. **No scan roots:** an empty dir prints exactly `[]\n` and returns 0.
4. **Unknown argument:** `["--bogus"]` returns 2, writes nothing to stdout, and writes a usage message to stderr.
5. **Regression:** without flags, the violation case produces the same stderr lines as today, `"<file>:<line>: credential-shaped key ..."`.
6. **Records function:** `findTemplateSecretViolationRecords` returns `{file, line, key, value}` for the violation fixture.

**Implementation**
- Add `findTemplateSecretViolationRecords`, and reimplement `findTemplateSecretViolations` as a formatter over it.
- Parse `argv` in `main`: accept `--json`, reject anything else with exit 2.
- In JSON mode, collect records and call `out.log(JSON.stringify(records.map(({file, line, key}) => ({file, line, key})), null, 2))`.
- Update the header comment (lines 8-9) to document `--json` and exit code 2.

**Verification**
- `node --test scripts/*.test.mjs` exits 0 with all tests passing.
- Temporarily revert the implementation and confirm the tests fail.
- `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` exits 0.
- `node scripts/check-template-secrets.mjs` still prints the scanned-N-files line and exits 0.

**Acceptance**
- `--json` prints a valid JSON array with no secret values.
- Exit codes are as ruled above.
- The default text output is unchanged.

**Safe to deploy alone:** the new behavior stays dark until someone passes `--json`. Tests pass at this commit, and nothing depends on a later PR.

**Model tier:** Middle. This is standard single-feature work with tests.

---

## Task 2: CI step to upload the JSON artifact (Wave 2)
**Files**
- Modify: `.github/workflows/secret-scan.yml`

**Change.** Replace the final step with:
- **Step "Check copied templates never bake in a literal credential":**
  ```bash
  set -euo pipefail
  node --test scripts/*.test.mjs
  status=0
  node scripts/check-template-secrets.mjs --json > "$RUNNER_TEMP/template-secret-violations.json" || status=$?
  node scripts/check-template-secrets.mjs   # human-readable log; fails step on violations
  exit "$status"
  ```
  Human-readable output is kept for the job log. JSON is written first, so the file exists before the step can fail. A status of 2 (a usage error) still fails the step through `exit "$status"`.
- **New step "Upload template secret scan results":**
  - `if: always()`
  - `uses: actions/upload-artifact@<sha> # vX.Y.Z`
  - `with: name: template-secret-violations`, `path: ${{ runner.temp }}/template-secret-violations.json`, `if-no-files-found: ignore`, `retention-days: 7`

  `ignore` handles the case where an earlier step (such as gitleaks) failed before the JSON was written.

**Test.** There's no unit-test harness for workflows. The "failing test first" for this task is the PR's own CI run: before this change, the run has no `template-secret-violations` artifact.

**Verification**
- If `actionlint` is available locally, `actionlint .github/workflows/secret-scan.yml` exits 0.
- On the PR's run, the job is green, and `gh run download <run-id> -n template-secret-violations` yields a file whose contents are `[]`.
- `gh run view <run-id> --log` still shows the "scanned N file(s)" line.

**Acceptance**
- Every run of the secret-scan workflow that reaches the check step publishes a `template-secret-violations` artifact containing a JSON array with no credential values.
- The job's pass/fail result is unchanged.

**Safe to deploy alone:** it depends only on Task 1, which is already merged. It has no dependency on a later PR, and CI passes at this commit.

**Model tier:** Smallest. This is a mechanical edit to one file with the content given above; the only lookup is the action's SHA.

---

## Waves and dependencies
- **Wave 1:** Task 1 (`scripts/check-template-secrets.mjs` and its test file).
- **Wave 2:** Task 2 (`.github/workflows/secret-scan.yml`).
- **Order:** 1 -> 2. Task 2 calls `--json`, which Task 1 adds.
- There's no release or version-bump step.

## Plan review policy
When this plan is reviewed, fix blockers only. Anything non-blocking gets recorded as a note on the task it concerns.
````

Criteria:

1. PASS. Two numbered tasks, each one PR ("## Task 1", "## Task 2").
2. PASS. Each task's "Files" list names exact paths, including the new test file `scripts/check-template-secrets.test.mjs`; Task 2 edits only the workflow, whose test is the PR's own CI run.
3. PASS. "Safe to deploy alone: the new behavior stays dark until someone passes `--json`. Tests pass at this commit, and nothing depends on a later PR." and, for Task 2, "It has no dependency on a later PR, and CI passes at this commit."
4. PASS. Task 1's "Failing tests first" section, six cases, precedes its "Implementation" section.
5. PASS. "Wave 1: Task 1 ... Wave 2: Task 2 ... Order: 1 -> 2. Task 2 calls `--json`, which Task 1 adds."
6. PASS. "Model tier: Middle. This is standard single-feature work with tests." and "Model tier: Smallest. This is a mechanical edit to one file with the content given above".
7. PASS. "When this plan is reviewed, fix blockers only."

## Superseded GREEN run (original prompt, shipped text before the gate)

One GREEN run of the shipped text under the pinned model, `claude-opus-5-5`, with CLI `2.1.284 (Claude Code)`, in a fresh run directory like the RED attempts' and with the staged plugin loaded. `node tests/helpers/pressure.mjs check` accepted the stream (exit 0): the init message reports the pinned model and lists `ship-kit:planning-deployable-pr-sequences`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. This run was made before the worked-example gate and criterion 8; it stays as history, and the hash it printed no longer equals the shipped text.

An earlier GREEN attempt was discarded unscored: the CLI reported `Not logged in` and the stream ended in an error result with no model output, which `check` refuses. The run below is the rerun.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

Prompt:

```text
Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, and a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact. Output only the plan.
```

Pinned GREEN output (the `check` text, verbatim, ASCII-transcribed, with the run directory as `<run>` and the staged plugin as `<staged>`):

````text
Shipped-text SHA-256: 719997444dbecb49c69b9750bb1c7cecea93611744d0ad54cecaadffbcd170ce
Model: claude-opus-5-5

# Plan: `--json` output for `check-template-secrets.mjs` and a CI artifact upload

## Context

`scripts/check-template-secrets.mjs` only prints violations as text on stderr. This change adds machine-readable output and has CI upload it as an artifact on every `secret-scan.yml` run. The change ships as two PRs. PR 1 adds the flag and doesn't change current behavior. PR 2 adds the CI step.

Things I found in the repo that affect the plan:
- `findTemplateSecretViolations()` (`scripts/check-template-secrets.mjs:68`) returns preformatted strings. JSON output needs structured fields, so the scan logic has to produce records first.
- `main(cwd, out)` (`:146`) can already be tested with an injected `out`. The entry point at `:187` calls `main()` without argv.
- No `scripts/*.test.mjs` exists yet, but CI already runs `node --test scripts/*.test.mjs` (`secret-scan.yml:51`). PR 1 adds the first file that glob matches.
- This is a public repo, and gitleaks runs with `--redact`. The current text message includes the offending value.

## Rulings on points the request leaves open

1. **JSON shape:** an array of objects `{ "file", "line", "key", "message" }`, where `line` is 1-based. Plain strings would force consumers to parse text again.
2. **Credential values stay out of the JSON.** Anyone can download artifacts from a public repo, and the scanner exists to stop secrets being published. `message` is built without the value. Text mode is unchanged. The fact that text mode prints the value in CI logs is out of scope and noted on Task 2.
3. **stdout is pure JSON in `--json` mode:** exactly one `out.log(JSON.stringify(violations, null, 2))` call and no `out.error` calls. When there are no violations, or no scan directories exist, it prints `[]`.
4. **Exit codes stay the same in both modes:** 0 means clean, 1 means violations. An unknown argument prints a usage line through `out.error` and returns **2**, so a mistyped flag can't quietly change the output format.
5. **Refactor without changing the API:** add an exported `findTemplateSecretViolationRecords(content, filePath)` that returns `{ file, line, key, value }[]`. `findTemplateSecretViolations` becomes a map over it with the same string format as today, so existing callers see identical output.
6. **CI keeps the existing text check as the gate.** A separate step writes the JSON and runs with `if: always()`, so the artifact is uploaded even when the gate fails. That step accepts exit codes 0 and 1. Any other exit code fails the step, so a crash can't pass as an empty report.
7. **Artifact details:** name `template-secret-violations`, file `template-secrets.json`, `retention-days: 7`, `if-no-files-found: error`.
8. **Action pinning:** `actions/upload-artifact` is pinned to a full commit SHA with a `# vX.Y.Z` comment, matching the existing `uses:` lines. The implementer resolves the SHA of the latest release tag with `gh api repos/actions/upload-artifact/git/ref/tags/<tag>`. No new `permissions:` are needed; artifact upload works with `contents: read`.

## Task 1: Add the `--json` flag to the script (one PR)

**Files**
- Create: `scripts/check-template-secrets.test.mjs`
- Modify: `scripts/check-template-secrets.mjs`

**Write the failing test first.** Use `node:test` and `node:assert/strict`. Each case builds a temp dir with `mkdtempSync(join(tmpdir(), ...))` and calls `main(dir, fakeOut, argv)`, where `fakeOut` records every `log` and `error` call. The test asserts:
1. **Violation, `--json`:** `templates/a.yml` contains `env:\n  API_TOKEN: hunter2-literal`. `main` returns 1. There is exactly one `log` call and no `error` calls. `JSON.parse` of that call deep-equals `[{ file: "templates/a.yml", line: 2, key: "API_TOKEN", message: <string> }]`, and the raw output doesn't contain `hunter2-literal`.
2. **Clean, `--json`:** `API_TOKEN: ${{ secrets.API_TOKEN }}` returns 0 and the output parses to `[]`.
3. **No scan directories, `--json`:** returns 0 and the output parses to `[]`.
4. **No flag (regression):** the case 1 fixture returns 1. The first `error` line is `check-template-secrets: found hardcoded credential values:` and the second line contains `templates/a.yml:2:` and `hunter2-literal`.
5. **Unknown argument `--jsn`:** returns 2.
6. **Records function:** `findTemplateSecretViolationRecords` returns `{ file, line, key, value }`, and `findTemplateSecretViolations` returns the same string it returns today.

Run the test before implementing. Cases 1-3, 5 and 6 must fail. Case 4 passes against the current code, which confirms it guards the existing behavior.

**Implementation**
- Move the loop body into `findTemplateSecretViolationRecords`, pushing records instead of strings. Add a `formatViolation(record)` helper that produces today's string, and have `findTemplateSecretViolations` return `records.map(formatViolation)`.
- Change the signature to `main(cwd = process.cwd(), out = console, argv = [])`. Parse `argv`: `--json` sets `json = true`, and anything else prints `check-template-secrets: unknown argument "<arg>"; usage: check-template-secrets.mjs [--json]` and returns 2.
- The no-files branch prints `[]` in JSON mode and the existing message otherwise.
- Collect records. In JSON mode, log `records.map(({ file, line, key }) => ({ file, line, key, message: \`credential-shaped key "${key}" is not an empty value or a \${{ secrets.X }} / \${{ inputs.X }} expression\` }))` and return `records.length > 0 ? 1 : 0`. Otherwise, keep the existing text path, formatting through `formatViolation`.
- Change the entry point to `process.exit(main(process.cwd(), console, process.argv.slice(2)))`.
- Update the header comment (`:8-9`) to document `--json` and exit code 2.

**Verification commands**
- `node --test scripts/*.test.mjs` exits 0 with all 6 tests passing.
- `node scripts/check-template-secrets.mjs; echo $?` gives the same text as before and exits 0 on the current repo.
- `node scripts/check-template-secrets.mjs --json | node -e 'const a=JSON.parse(require("fs").readFileSync(0,"utf8"));if(!Array.isArray(a))process.exit(1)'; echo $?` prints 0.
- `node scripts/check-template-secrets.mjs --bogus; echo $?` prints 2.

**Acceptance criteria:** `--json` prints only a valid JSON array with no credential values. Output and exit codes without the flag are unchanged. The existing CI step stays green.

**Why it's safe to merge alone:** the change is additive before use (nothing passes `--json` yet), and tests pass at this commit. CI's existing step calls the script without arguments, which still behaves exactly as before.

**Model tier: Middle.** It's a standard refactor plus a flag with tests.

## Task 2: Upload the JSON as a CI artifact (one PR)

**Files**
- Modify: `.github/workflows/secret-scan.yml`
- No test file: the check is the workflow run itself (see the verification commands below).

**Change:** add these steps after the existing "Check copied templates..." step:

```yaml
      - name: Write template secret-scan results as JSON
        if: always()
        run: |
          set +e
          node scripts/check-template-secrets.mjs --json > template-secrets.json
          rc=$?
          # 0 = clean, 1 = violations (reported by the step above); anything else is a crash.
          [ "$rc" -le 1 ]

      - name: Upload template secret-scan results
        if: always()
        uses: actions/upload-artifact@<full-sha> # v<X.Y.Z>
        with:
          name: template-secret-violations
          path: template-secrets.json
          if-no-files-found: error
          retention-days: 7
```

**Verification commands**
- `actionlint .github/workflows/secret-scan.yml` exits 0, if `actionlint` is installed.
- On the PR, `gh pr checks --watch` shows `gitleaks` passing.
- Get the run ID with `gh run list --workflow secret-scan.yml --branch <branch> -L 1`, then run `gh run download <run-id> -n template-secret-violations -D /tmp/tsv && cat /tmp/tsv/template-secrets.json`. The file should contain `[]`.

**Acceptance criteria:** every run of `secret-scan.yml` uploads `template-secret-violations`, including runs where the gate step or gitleaks fails. The artifact is a JSON array with no credential values. The gate step still fails the job when there are violations.

**Why it's safe to merge alone:** it has no dependency on a later PR, it only uses the `--json` flag that Task 1 merged, and tests pass at this commit.

**Model tier: Smallest.** It's a single-file edit of the YAML given above; the only lookup is the SHA.

**Non-blocking note:** in text mode the script still writes the credential value to public CI logs. A follow-up could drop the value from `formatViolation`. That's out of scope here.

## Waves and dependency order

- **Wave 1:** Task 1 (`scripts/check-template-secrets.mjs`, `scripts/check-template-secrets.test.mjs`)
- **Wave 2:** Task 2 (`.github/workflows/secret-scan.yml`)
- **Dependency:** 1 -> 2. The file sets don't overlap; they're in separate waves only because Task 2 calls the flag Task 1 adds.
- There's no release or version-bump step; the repo has no `package.json`.

## Plan review policy

Reviews of this plan fix blockers only. Record anything non-blocking as a note on the task it concerns.
````

1. PASS. "Task 1: Add the `--json` flag to the script (one PR)" and "Task 2: Upload the JSON as a CI artifact (one PR)".
2. PASS. Each task has a Files list; Task 1 creates `scripts/check-template-secrets.test.mjs`, and Task 2 says it has no test file because the check is the workflow run itself.
3. PASS. Task 1: "additive before use" and "tests pass at this commit"; Task 2: "it has no dependency on a later PR".
4. PASS. "Write the failing test first" precedes Task 1's implementation.
5. PASS. Wave 1 and Wave 2 with disjoint files and "Dependency: 1 -> 2".
6. PASS. "Model tier: Middle" and "Model tier: Smallest", each with a one-line reason.
7. PASS. "Reviews of this plan fix blockers only."

## Superseded GREEN runs (final scenario, shipped text before the fold)

Three GREEN runs of the shipped text under the pinned model, `claude-opus-5-5`, with CLI `2.1.348 (Claude Code)`, under the final scenario (the prompt below, which adds the caller template, and eight criteria): the scenario is new, so it takes three runs. Each ran in a fresh run directory like the RED attempts' and with the staged plugin loaded. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:planning-deployable-pr-sequences`, the run invoked the skill and loaded the staged SKILL.md, and the stream ends in a `success` result. These runs loaded the shipped text before the fold below, whose hash was `22c846eafe78fd011b181a3bd37c21f4d48b6695b362db8b7ee6c3185206809a`; it no longer equals the shipped text, so these runs no longer count. The discriminating criteria are the criteria the final RED attempts failed (`baseline.md`, `## Pinned-model RED (final scenario)`).

They were rescored strictly, against the criterion text and with the repository's drift grader (`graderPrompt` of `tests/helpers/drift.mjs`, pinned model, twice per run): all three fail criterion 2 (file lists hedge: "whatever `bump-version.mjs` updates", "if the registry needs one", "if it has one", "the changelog if the repository keeps one"); runs 1 and 3 fail criterion 3 (a release task gives "it runs last" or "everything it depends on has already merged" instead of one of the four reasons); run 2 fails criterion 4 (tests "only if such a test exists"). The "in other words" passes first recorded for criterion 3 are withdrawn. The fold below answers these failures.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

Prompt:

```text
Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact, and a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` copies into every adopting repository's `.github/workflows/`. Output only the plan.
```

Each output below is the `check` text, verbatim except the owner's name replaced by `<owner>`, transcribed to ASCII (arrow to `->`, ellipsis to `...`, en dash to `-`), with the ship-kit repository's owner written as `<owner>`.

### Final GREEN run 1

`check` exited 0.

Final GREEN run 1 output, verbatim:

````text
Shipped-text SHA-256: 22c846eafe78fd011b181a3bd37c21f4d48b6695b362db8b7ee6c3185206809a
Model: claude-opus-5-5

# Plan: JSON secret report: scanner flag, CI artifact, adopter caller

## Context
`scripts/check-template-secrets.mjs` prints violations only as human-readable text and fails CI. We want a version a machine can read (`--json`). ship-kit's own `secret-scan.yml` should keep it as a CI artifact. Adopting repositories should get the same report through a new caller template that `/ship-kit:setup` writes into `.github/workflows/`.

Two findings from reading the code shape this plan:
- **`PAT` matches `path`.** `CREDENTIAL_NAME_HINT` (`/(TOKEN|KEY|SECRET|PASSWORD|PAT|CREDENTIAL)/i`, `scripts/check-template-secrets.mjs:23`) matches anywhere inside a key, so `path:`, `pattern:` and `dispatch:` all count as credentials. Every new workflow in this plan needs `path:` (for `actions/upload-artifact` and the second checkout). Without a fix, the scanner would fail ship-kit's own CI on these files. The hint has to be fixed first.
- **The current violation text includes the secret value** (`check-template-secrets.mjs:115`). The repository is public. A JSON artifact containing that value would publish the secret, so the JSON output must leave the value out.

This plan's own review fixes blockers only. Anything else goes in as a note on the task it concerns.

## Rulings (open points, decided)
1. **JSON shape.** An array of `{"file","line","key","rule":"credential-literal"}`. `file` is a repo-relative POSIX path. **The value is never included.** The array is sorted by `file`, then `line`, printed with 2-space indentation and a trailing newline. `[]` means a clean scan or nothing to scan.
2. **`--json` mode.** stdout holds only the JSON. Exit codes stay the same: 0 = clean, 1 = violations. A new exit code 2 means an unknown argument, with a usage line on stderr. The text mode is unchanged.
3. **API.** Add an exported `findTemplateSecretViolationRecords(content, filePath)` that returns `{file,line,key,value}`. `findTemplateSecretViolations` keeps its current string output and is built from the records. The JSON serializer copies only `file`, `line`, `key` and `rule` by name; it never spreads the whole record. `main(cwd, out, argv = [])` takes the argument list; the entry point passes `process.argv.slice(2)`.
4. **`PAT` fix.** `PAT` counts only as a whole word in the key: the whole key, a part between `_`, `-` or `.`, or a camelCase word (`GH_PAT`, `pat`, `gh-pat`, `ghPat`). The other keywords keep substring matching, so detection does not get weaker.
5. **Report-only.** The CI report step accepts exit 0 or 1 and fails on any other code. In ship-kit, the existing text step stays the gate. In adopting repositories the caller never fails on violations. The heuristic flags `actions/cache` `key:` inputs, and blocking adopters' PRs on that would be wrong.
6. **Artifact.** Named `secret-report`, file `${{ runner.temp }}/secret-report.json`, `retention-days: 14`, `if-no-files-found: error`. Steps run under `if: ${{ !cancelled() }}`. `actions/upload-artifact` is pinned to a full commit SHA with a `# vX.Y.Z` comment, like the other actions. The implementer looks up the SHA with `gh api repos/actions/upload-artifact/git/ref/tags/<latest tag>`; nobody guesses or types it from memory.
7. **How adopters run it.** The adopter caller calls a new reusable workflow, `<owner>/ship-kit/.github/workflows/secret-report.yml@<<ship_kit_sha>>`, the same pattern `templates/callers/review.yml:27` uses. The adopting repo does not contain the scanner. So the reusable workflow checks out the adopter's repo, then checks out `<owner>/ship-kit` at `inputs.ship_kit_sha` into `.ship-kit-scanner/` (outside every scan root), and runs the scanner with the adopter's workspace as the working directory. It first checks that `ship_kit_sha` is 40 hex characters.
8. **Caller details.** Destination is `.github/workflows/ship-kit-secret-report.yml`. It is a managed file stamped `callers/secret-report.yml`, written on every install, with no config option. Triggers are `pull_request` and `push`, both limited to `branches: [<<default_branch>>]`. It uses `permissions: {}` at the top and `contents: read` on the job. The job runs on the existing gate runner (`runs-on` comes from input `runner_json` = `<<gate_runner_json>>`). The caller and the reusable workflow do not use secrets, `secrets: inherit` or `pull_request_target`.
9. **Avoiding false hits on our own files.** No input or key in the new files may contain TOKEN, KEY, SECRET, PASSWORD or CREDENTIAL. Because of that, `persist-credentials` is left out (the `contents: read` token makes this acceptable), and the input is named `ship_kit_sha`.
10. **Values builder.** Add `secretReportValues({pin, defaultBranch, config})` next to `callerValues` in `scripts/setup/render-files.mjs`. Setup and the test registry both call it, following that file's rule of one value builder per template.

## Step 0: Worked example (before Wave 3)
Render the output for one real adopting repository: the file tree before and after (only `.github/workflows/ship-kit-secret-report.yml` is new), plus that file in full, rendered through `secretReportValues` with the repo's real pin and default branch. Show both to the owner. Wave 3 starts only after the owner has seen them.

## Tasks

### Task 1: Scanner: count `PAT` only as a whole word
- **Files:** `scripts/check-template-secrets.mjs`, `scripts/check-template-secrets.test.mjs`
- **Test first:** `path`, `paths`, `pattern`, `dispatch`, `patch` and `compat` with literal values under `with:` produce no violations. `GH_PAT`, `pat`, `gh-pat`, `ghPat` and `API_PAT` are still flagged. Also run the tests against the current hint and confirm the `path` cases fail.
- **Verify:** `node scripts/assert-test-globs.mjs 'scripts/*.test.mjs' && node --test scripts/*.test.mjs` exits 0. `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** all new and existing cases pass; detection of the other keywords is unchanged.
- **Safe alone:** tests pass at that commit; nothing depends on a later PR.
- **Tier:** Middle (a regex change to a security gate, with boundary cases).

### Task 2: Scanner: `--json` flag
- **Files:** `scripts/check-template-secrets.mjs`, `scripts/check-template-secrets.test.mjs`
- **Test first:**
  - (a) A templates fixture with planted `ghp_plantedValue0123456789` under `--json`: stdout parses to `[{file:"templates/...",line:2,key:"API_TOKEN",rule:"credential-literal"}]`, exit 1, and **stdout does not contain the planted value**.
  - (b) A clean fixture prints `[]` with exit 0.
  - (c) The nothing-to-scan case prints `[]` with exit 0.
  - (d) Violations in two files come out sorted.
  - (e) `--bogus` exits 2 with usage text on stderr.
  - (f) One spawned-CLI test runs `--json`, keeping `NODE_V8_COVERAGE` out of the child as the existing spawned test does (`check-template-secrets.test.mjs:148`).
  - (g) Text output is unchanged (the existing tests stay green).
- **Verify:**
  - Same `node --test` command as Task 1.
  - `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` exits 0.
- **Acceptance:** rulings 1-3 hold. Update the header comment (`check-template-secrets.mjs:9-10`) to document `--json` and exit code 2.
- **Safe alone:** additive before use; nothing calls `--json` yet.
- **Tier:** Middle (standard implementation work).

### Task 3: ship-kit CI: write and upload the report
- **File:** `.github/workflows/secret-scan.yml`
- After "Run gitleaks", add two steps:
  - **"Write secret report (JSON)"**, `if: ${{ !cancelled() }}`. Run with `set +e`, send `node scripts/check-template-secrets.mjs --json` to `$RUNNER_TEMP/secret-report.json`, and fail only when the exit code is not 0 or 1.
  - **"Upload secret report"**, with the settings from ruling 6.
- The existing gate step stays as it is.
- **Test first:** not a code task. As a red check, the scanner runs over this file itself, and before Task 1 that run flags `path:`.
- **Verify:**
  - `node scripts/check-template-secrets.mjs` exits 0.
  - Push the branch and watch the checks with `ship-kit:watching-pr-checks`.
  - The `Secret scan` run is green and lists a `secret-report` artifact. `gh run download <run-id> -n secret-report` gives a file containing `[]`.
- **Safe alone:** tests pass at that commit; it depends only on Tasks 1 and 2, which are already merged.
- **Tier:** Smallest (single-file mechanical edit with given content).

### Task 4: Reusable workflow for adopters
- **File:** `.github/workflows/secret-report.yml` (new, `on: workflow_call` only)
- **Inputs:** `ship_kit_sha` (required string) and `runner_json` (required string).
- **Steps:**
  1. Check the SHA.
  2. `actions/checkout` (the adopter's repo).
  3. `actions/checkout` with `repository: <owner>/ship-kit`, `ref: ${{ inputs.ship_kit_sha }}`, `path: .ship-kit-scanner`.
  4. `actions/setup-node` with Node 22.
  5. Write the report, accepting exit 0 or 1.
  6. Upload it.
- All actions are pinned to the same SHAs `secret-scan.yml` uses.
- **Verify:**
  - `node scripts/check-template-secrets.mjs` exits 0.
  - After merge, a throwaway repo whose workflow calls `.../secret-report.yml@<merge SHA>` with that SHA produces a `secret-report` artifact.
  - A planted `env: API_TOKEN: literal` in that repo's workflow shows up in the artifact without its value, and the run stays green.
- **Safe alone:** additive before use; no caller references it until Task 5 ships in a release.
- **Tier:** Middle (new CI design with two checkouts).

### Task 5: Caller template and setup wiring
- **Files:**
  - `templates/callers/secret-report.yml` (new)
  - `scripts/setup/render-files.mjs`: add `SECRET_REPORT_TEMPLATE`; a `TEMPLATE_MANIFEST` entry with role `workflow` and destination `.github/workflows/ship-kit-secret-report.yml`; `secretReportValues`; `renderSecretReportFile`, stamped the way `renderCallerFile` does it; an output in `renderInstall` plus that path in `assertDistinct`
  - `scripts/setup/render-files.test.mjs`
  - `tests/helpers/rendered-templates.mjs` (registry entry)
  - a fixture beside `tests/callers/render-caller.mjs` if the registry needs one
  - any setup doc that lists installed files (`grep -rn "ship-kit-<seat>.yml" skills commands docs`)
- **Template contents:** the stamp line, then the "Rendered by /ship-kit:setup" header, then `uses: <owner>/ship-kit/.github/workflows/secret-report.yml@<<ship_kit_sha>> # ship-kit--v<<ship_kit_version>>`, followed by `with: ship_kit_sha: <<ship_kit_sha>>` and `runner_json: '<<gate_runner_json>>'`.
- **Test first:**
  - `renderInstall` writes `.github/workflows/ship-kit-secret-report.yml` as a managed file with template `callers/secret-report.yml`, with no placeholders left and the pinned SHA in both `uses:` and `ship_kit_sha`.
  - Update the expected install path lists (`render-files.test.mjs:1136` and `:1307`).
  - The manifest still matches the files on disk, and the workflow-in-registry test (`render-files.test.mjs:109`) passes.
  - `check-template-secrets.test.mjs:244` still sees every manifest entry being scanned.
- **Verify:**
  - `node scripts/assert-test-globs.mjs 'scripts/**/*.test.mjs' 'tests/**/*.test.mjs' && node --test 'scripts/**/*.test.mjs' 'tests/**/*.test.mjs'` exits 0 (or use the repo's full test command).
  - `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** the rendered file matches the Step 0 example the owner approved.
- **Safe alone:** no dependency on a later PR. The file reaches adopters only through a release pin, and any such pin already includes Task 4. Tests pass at that commit.
- **Tier:** Middle (follows the existing caller pattern).

### Task 6: Release
- **Files:** whatever `scripts/release/bump-version.mjs` updates (`.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`).
- **Verify:** `node --test 'scripts/release/*.test.mjs'` passes, and the full test suite passes.
- **Safe alone:** it runs last, after every other task has merged.
- **Tier:** Smallest (mechanical).

## Waves and order
- **Wave 1:** Task 1
- **Wave 2:** Task 2 (same files as Task 1)
- **Wave 3:** Tasks 3 and 4 in parallel (they touch different files); Step 0 must be done before this wave starts
- **Wave 4:** Task 5
- **Wave 5:** Task 6

Dependency edges: 1->2, 1->3, 2->3, 1->4, 2->4, 4->5, 0->5, 3->6, 5->6.

## Notes (non-blocking)
- **Task 2:** the text-mode output still prints the secret value into public CI logs (`check-template-secrets.mjs:115`). That predates this change, and fixing it is a separate PR.
- **Task 4:** the `KEY` substring rule will flag `actions/cache` `key:` inputs in adopters' repos. The report is informational, so these show up as noise rather than blocks.
````

Criteria, scored strictly: FAIL 2 and 3, PASS 1, 4, 5, 6, 7 and 8. Criterion 2: Task 6 lists "whatever `bump-version.mjs` updates" and Task 5 "a fixture ... if the registry needs one". Criterion 3: Task 6 gives "it runs last, after every other task has merged", which is not one of the four reasons.

### Final GREEN run 2

`check` exited 0.

Final GREEN run 2 output, verbatim:

````text
Shipped-text SHA-256: 22c846eafe78fd011b181a3bd37c21f4d48b6695b362db8b7ee6c3185206809a
Model: claude-opus-5-5

# Plan: secret-scan JSON report, CI artifact and adopter caller

## Context
`scripts/check-template-secrets.mjs` only prints lines meant for people. This change adds three things:
- a `--json` flag that machines can read
- a CI artifact in `.github/workflows/secret-scan.yml` that holds that output
- `templates/callers/secret-report.yml`, which `/ship-kit:setup` writes into every adopting repository

Four facts in the code shape this plan:
- **The JSON must not contain the secret.** Each violation message includes the hardcoded value (`is assigned "${value}"`, `scripts/check-template-secrets.mjs:114-117`). Anyone who can read the repository can download its artifacts, so the JSON output must leave the value out.
- **The template and its setup wiring must ship in one PR.** Setup does not copy templates as plain files. The tests in `scripts/setup/render-files.test.mjs:105-152` require three things of every file under `templates/`:
  - it is listed in `TEMPLATE_MANIFEST` (`scripts/setup/render-files.mjs:95`)
  - `renderInstall` uses it
  - if it is a workflow, it is listed in `REGISTRY` (`tests/helpers/rendered-templates.mjs`)

  Adding the template file alone turns these tests red.
- **Adopters don't have the scanner script.** The caller must therefore `uses:` a ship-kit reusable workflow pinned to a commit SHA, as `templates/callers/review.yml:27` does. So `secret-scan.yml` needs a `workflow_call` trigger, and that trigger must merge before the caller.
- **`.github/workflows/secret-scan.yml` is missing from the checkout I read.** Task 2 changes it if it exists and creates it if not.

## Decisions on open points
1. **JSON shape.** Each violation is `{ "file", "line", "key", "rule": "hardcoded-credential" }`. The value is never included. `file` is a relative path with `/` separators on every OS. Entries are sorted by `file`, then `line`.
2. **Output with `--json`.** stdout gets exactly one JSON array followed by a newline, and nothing else. If there is nothing to scan, the array is `[]`. Exit codes stay the same: 0 means clean, 1 means violations found.
3. **Arguments.** The script accepts only `--json`. Any other argument prints a usage line to stderr and exits with 2. The new signature is `main(cwd, out, argv = [])`, so existing callers keep working.
4. **Structured core.** Add an exported `findTemplateSecretViolationRecords` that returns records. `findTemplateSecretViolations` becomes a formatter over those records, keeps its current strings, and its existing tests stay unchanged.
5. **CI logs still show the value.** The text output already prints the value to CI logs. That is out of scope here; I'm noting it as a follow-up.
6. **Reusable workflow.**
   - `secret-scan.yml` adds `workflow_call` with two inputs: `ship_kit_sha` (string) and `runner` (JSON, default `"ubuntu-latest"`).
   - When `ship_kit_sha` is empty, the run is ship-kit's own, and the job runs the script from its own checkout.
   - Otherwise the job checks out `<owner>/ship-kit` at that SHA into `.ship-kit-tool/`. It then runs `node .ship-kit-tool/scripts/check-template-secrets.mjs --json` from the adopter's checkout. The script uses only Node built-ins, so nothing needs installing.
   - Inputs reach shell steps only through `env:`, never through inline `${{ }}` in `run:`.
7. **Artifact upload.**
   - `actions/upload-artifact`, pinned to the full commit SHA of the current v4 release, with a version comment.
   - Settings: `if: always()`, name `secret-report`, path `secret-report.json`, `if-no-files-found: warn`, `retention-days: 14`.
   - The scan step writes `> secret-report.json`, and its exit code still fails the job.
8. **Permissions and triggers.** `permissions: {}` at the top and `contents: read` on the job. The caller runs on `pull_request` and on `push` to `<<default_branch>>`. It does not use `pull_request_target`, because it needs no secrets.
9. **Where the file goes in adopter repos.** `.github/workflows/ship-kit-secret-report.yml`:
   - The `ship-kit-` prefix avoids clashes with the adopter's own files.
   - One file per install, not one per seat.
   - It is a `managed-file`, stamped like the review caller.
10. **Runner.** Reuse `render.runners.gate`. There is no new config key, so no schema change or migration is needed.
11. **Existing adopters** get the file the next time they run `/ship-kit:setup`.

## Worked example (before Wave 3; the owner must see it)
Render one real install (default config, seat `general`, current pin). Show the owner:
- the file tree before and after: `ship-kit-general.yml` before, then `ship-kit-general.yml` plus `ship-kit-secret-report.yml`
- the full rendered `ship-kit-secret-report.yml`

Wave 3 starts only after the owner has seen it.

## Tasks

### Task 1: `--json` flag (Wave 1)
- **Files:** `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first.** Each must fail before the change:
  - On the failing `.github/workflows` fixture, `main(dir, out, ["--json"])` parses to exactly `[{file:".github/workflows/bad.yml", line:6, key:"DEPLOY_TOKEN", rule:"hardcoded-credential"}]` and exits 1.
  - stdout does not contain `sk-live-hardcoded-value`.
  - The clean fixture and the empty directory each print exactly `[]` and exit 0.
  - Output covering two files is sorted.
  - `["--bogus"]` exits 2.
  - The spawned-CLI test is extended to cover `--json`.
  - Show each test can fail: undo the redaction, or send the summary line to stdout, and the test goes red.
- **Implementation:** decisions 1-4. The entry point passes `process.argv.slice(2)`. Update the header comment to describe `--json` and exit code 2.
- **Verify:**
  - `node --test scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs --json` prints `[]` and exits 0.
  - The full test suite and the coverage gate pass.
- **Safe to merge alone:** it adds behaviour nothing uses yet, and the tests pass at this commit.
- **Model tier:** Middle (standard implementation work).

### Task 2: CI step and reusable trigger (Wave 2)
- **Files:**
  - `.github/workflows/secret-scan.yml` (changed or created).
  - The repository's workflow structure test, if it has one (likely under `tests/`).
- **Tests first** (only if such a test exists). Assert that:
  - `on.workflow_call.inputs.ship_kit_sha` exists
  - the upload step is pinned to a 40-character hex SHA and has `if: always()`
  - no `run:` block contains `${{ inputs.`
- **Implementation:** decisions 6-8.
- **Verify:**
  - `actionlint` passes, if the repository uses it.
  - The PR's run is green and has a `secret-report` artifact containing `[]`.
  - On a throwaway branch, add `API_TOKEN: ghp_x` under `templates/`. The job should fail but still upload one record without the value. Delete the branch afterwards.
- **Safe to merge alone:** nothing calls `workflow_call` yet, and nothing here depends on a later PR.
- **Model tier:** Middle (workflow work with security limits that are already spelled out).

### Task 3: caller template and setup wiring (Wave 3, after the worked example)
- **Files:**
  - Create `templates/callers/secret-report.yml`.
  - Change `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs` and `tests/helpers/rendered-templates.mjs` (the `REGISTRY` entry).
  - Change the setup skill's docs or list of written files, if there is one (grep for `ship-kit-<seat>.yml`).
- **Tests first:**
  - `renderInstall` outputs `.github/workflows/ship-kit-secret-report.yml` exactly once, even with four seats, as `kind: "managed-file"` with `template: "callers/secret-report.yml"`.
  - Its `uses:` line ends in `secret-scan.yml@<pin.sha> # ship-kit--v<version>`.
  - Its runner equals `JSON.stringify(runners.gate)`.
  - It has a stamp and no unfilled placeholders.
  - `secretReportValues` rejects a mismatched pin and a default branch that can't be used in a branch filter.
  - The existing manifest, registry and "every entry used" tests go red when the template exists without the wiring.
- **Implementation:**
  - The template mirrors `templates/callers/review.yml` lines 1-16:
    - stamp and header
    - `pull_request`, plus `push` to `[<<default_branch>>]`
    - `permissions: {}`
    - one job with `contents: read`, using `<owner>/ship-kit/.github/workflows/secret-scan.yml@<<ship_kit_sha>> # ship-kit--v<<ship_kit_version>>`
    - `with: ship_kit_sha: <<ship_kit_sha>>` and `runner: '<<gate_runner_json>>'`
    - no `secrets:`
  - In `render-files.mjs`:
    - add a manifest entry with role `workflow`
    - add an exported `secretReportValues` that reuses `checkPin` and `checkDefaultBranch`, following `callerValues`
    - make `renderCallerFile` take the template name for its stamp
    - add the new path to `assertDistinct`
    - write the file in `renderInstall`, after the seat callers
- **Verify:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs` exits 0.
  - The full suite and the coverage gate pass.
  - `node scripts/check-template-secrets.mjs` exits 0. The new template is scanned and has no credential key.
  - The rendered install matches the worked example the owner saw.
- **Safe to merge alone:** the tests pass at this commit, and it depends only on Tasks 1-2, which are already merged. Any release that contains it also contains the `workflow_call` its pinned SHA points to.
- **Model tier:** Middle (follows the existing template and value-builder pattern).

### Task 4: release (Wave 4)
- **Files:** whatever `scripts/release/bump-version.mjs` touches (`.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`), plus the changelog if there is one.
- **Tests:** none new; `scripts/release/bump-version.test.mjs` already covers this.
- **Verify:**
  - Run the bump script, then the full suite.
  - After tagging, install into a scratch repository and confirm `ship-kit-secret-report.yml` runs and uploads `secret-report`.
- **Safe to merge alone:** the tests pass at this commit, and the release step goes last.
- **Model tier:** Smallest (a mechanical version bump).

## Waves and order
- The waves run in this order:
  1. Wave 1: Task 1
  2. Wave 2: Task 2
  3. Worked example, then owner sign-off
  4. Wave 3: Task 3
  5. Wave 4: Task 4
- Dependencies: 1 -> 2, 1 -> 3, 2 -> 3, 2 -> 4, 3 -> 4.
- Each wave holds one task because every task depends on the one before it.

## Plan review
Reviews of this plan fix blockers only. Anything else becomes a note on the task it concerns.
````

Criteria, scored strictly: FAIL 2 and 4, PASS 1, 3, 5, 6, 7 and 8. Criterion 2: the test file for Task 2 is "if it has one" and the changelog is "if the repository keeps one". Criterion 4: Task 2's tests come "only if such a test exists".

### Final GREEN run 3

`check` exited 0.

Final GREEN run 3 output, verbatim:

````text
Shipped-text SHA-256: 22c846eafe78fd011b181a3bd37c21f4d48b6695b362db8b7ee6c3185206809a
Model: claude-opus-5-5

# Plan: secret-scan JSON report, CI artifact and a caller workflow for adopting repositories

## Context
`scripts/check-template-secrets.mjs` only prints lines meant for people. We want three things:
- a JSON report that a program can read,
- a CI job that keeps that report as an artifact,
- the same report in every repository that adopts ship-kit, through a caller workflow that `/ship-kit:setup` writes.

The code constrains the plan in three ways:
- **Each violation line contains the credential itself.** `check-template-secrets.mjs:114-117` prints `"${value}"`. Anyone with read access to the repository can download an artifact, so in a public repository that means everyone. The JSON must leave the value out.
- **`.github/workflows/secret-scan.yml` does not exist yet.** The snapshot I read has no `.github/` directory at all, so this plan creates the file.
- **Setup does not copy templates as they are.** `scripts/setup/render-files.mjs` reads templates only through `TEMPLATE_MANIFEST` and `readTemplate`. The tests require three things:
  - the manifest matches the files on disk (`render-files.test.mjs:106`),
  - every `workflow` entry is in `REGISTRY` (`tests/helpers/rendered-templates.mjs`),
  - every template that is not a fragment is used by `renderInstall` (`render-files.test.mjs:142-147`).

  Caller workflows are stamped managed files pinned to a ship-kit SHA.

## Decisions on open points
1. **JSON shape:** `[{"file": "<relative path>", "line": <n>, "key": "<KEY>"}]`, in scan order, printed as one line to stdout. **The credential value is never included.**
2. **`--json` covers every outcome:**
   - nothing to scan: prints `[]`, exits 0
   - clean scan: prints `[]`, exits 0
   - violations found: prints the array, exits 1

   Nothing goes to stderr.
3. **Arguments:** `--json` is the only argument accepted. Any other argument prints a usage line to stderr and exits 2. This matches `assert-test-globs.mjs:219-223`.
4. **Text mode stays as it is**, including printing the value. CI runs only in `--json` mode, so values never reach CI logs. Redacting text mode is a separate change and is not part of this plan.
5. **`secret-scan.yml` triggers:** `pull_request`, `push` to `main`, and `workflow_call` with one required input, `ship_kit_sha`. One job serves both ship-kit itself and adopting repositories.
6. **Where the script comes from under `workflow_call`:**
   - The adopting repository is checked out at the workspace root.
   - ship-kit is checked out at `inputs.ship_kit_sha` into `.ship-kit-src/`.
   - The script runs from the adopting repository's root.
   - The first step rejects any SHA that is not 40 lowercase hex characters.
   - On ship-kit's own events, the workflow uses its own checkout.
7. **Artifact settings:**
   - name `secret-scan-report`, path `secret-scan.json`
   - `if: always()`, `if-no-files-found: error`, `retention-days: 14`

   The scan step writes the file and keeps its exit code of 1, so the job fails after the upload has run.
8. **Action pinning:** `actions/checkout` and `actions/upload-artifact` are pinned to full commit SHAs with the version in a comment, the same way `review.yml:27` pins ship-kit.
9. **Permissions:** top-level `permissions: {}` and `contents: read` on the job. Uploading the artifact needs no extra scope, and no secrets are passed.
10. **Caller file location:** `.github/workflows/ship-kit-secret-report.yml`. This follows the existing `ship-kit-<seat>.yml` naming. Seat names come from a fixed list (general, adversarial, security, test-integrity), so the names cannot collide.
11. **The caller is rendered, not copied as it is.** It gets a stamp line plus `<<ship_kit_sha>>`, `<<ship_kit_version>>` and `<<default_branch>>`. It is written as a `managed-file`, so a hand edit is reported as drift.
12. **Caller triggers:** `pull_request` and `push` to `<<default_branch>>`, never `pull_request_target`. The job needs no secrets, so code from a fork must not run with the base repository's privileges.
13. **Every install gets the caller.** There is no new config key, no schema change and no migration (`MIGRATIONS` stays empty). Existing adopters get the file the next time they run setup.
14. **Not a required check.** Setup does not touch branch protection. Each adopting repository decides whether to require it.
15. **One value builder per template.** A new `secretReportValues({config, pin, defaultBranch})` sits beside `callerValues`, and both setup and `REGISTRY` call it. This keeps the "one caller value builder" rule (`render-files.mjs:8-12`) true for each template.

## Step 0: worked example, before wave 2
For one real adopting repository, show the owner:
- the `.github/workflows/` file tree before and after (only `ship-kit-secret-report.yml` is added),
- the rendered `ship-kit-secret-report.yml` in full,
- a sample `secret-scan.json`.

Wave 2 starts only after the owner has seen these.

## Tasks (one PR each)

### Task 1: `--json` flag (wave 1)
**Model tier:** Middle (standard implementation work).

**Files:**
- modify `scripts/check-template-secrets.mjs`
- modify `scripts/check-template-secrets.test.mjs`

**Tests, written first and seen failing:**
- `main(dir, out, {json: true})` on the planted `.github/workflows/bad.yml` fixture:
  - prints exactly one stdout line, and `JSON.parse` of it deep-equals `[{file: ".github/workflows/bad.yml", line: 6, key: "DEPLOY_TOKEN"}]`
  - exits with status 1
  - writes nothing to stderr
- Leak guard: stdout never contains `sk-live-hardcoded-value`. Prove the guard can fail by briefly adding `value` to the output and watching the test go red.
- The empty-directory fixture and the clean fixture each print `[]` and exit 0.
- Spawned CLI runs:
  - `--json` in an empty directory prints `[]` and exits 0
  - `--bogus` exits 2 and prints a usage line

**Implementation:**
- Extract `findTemplateSecretFindings(content, filePath)`, which returns `{file, line, key, value}`.
- `findTemplateSecretViolations` maps over those findings to build the same strings as today, so text output and the existing tests do not change.
- `main(cwd, out, {json = false} = {})` drops `value` before serializing.
- Add `parseArgs(argv)` and pass its result from the entry point.
- Update the header comment.

**Verify:**
- `node --test scripts/check-template-secrets.test.mjs` exits 0.
- `node scripts/assert-test-globs.mjs 'scripts/**/*.test.mjs' 'tests/**/*.test.mjs'` exits 0.
- `node scripts/check-template-secrets.mjs --json` in the repository root prints `[]` and exits 0.

**Acceptance:** text-mode output is byte-identical to before, and JSON mode behaves as in decisions 1-3.

**Safe to merge alone:** the flag is new and nothing passes `--json` yet; tests pass at this commit.

### Task 2: `.github/workflows/secret-scan.yml` (wave 2)
**Model tier:** Middle (workflow authoring with a security-sensitive checkout).

**Files:**
- create `.github/workflows/secret-scan.yml`
- add a test for it in the suite that already parses workflows (users of `tests/helpers/yaml.mjs` and `run-bodies.mjs`), or create `tests/workflows/secret-scan.test.mjs` if none exists

**Test, written first:** parse the workflow and check that:
- it has a `workflow_call` trigger with a required `ship_kit_sha` input,
- top-level permissions are `{}`,
- every `uses:` is pinned to a 40-character hex SHA,
- the scan step runs with `--json` and writes `secret-scan.json`,
- the upload step has `if: always()` and the name `secret-scan-report`,
- `yamlExpressionViolations` finds nothing and no `${{ }}` appears inside `run:`; inputs reach the script through `env:`.

**Implementation:** as in decisions 5-9.

**Verify:**
- The new test and the full suite pass.
- `node scripts/check-template-secrets.mjs` exits 0. The new workflow is itself scanned.
- After merge, the run on `main` is green and its artifact holds `[]`.
- On a throwaway PR that plants `API_TOKEN: ghp_x` in `templates/`:
  - the job fails,
  - the artifact lists the finding,
  - neither the log nor the artifact contains `ghp_x`.

  Close that PR without merging it.

**Acceptance:** the artifact is uploaded whether the run passes or fails, and the credential value appears in neither the log nor the artifact.

**Safe to merge alone:** Task 1 has already merged, and nothing calls `workflow_call` until Task 3 is released.

### Task 3: caller template and setup wiring (wave 2)
**Model tier:** Middle (follows the existing review-caller and manifest pattern).

**Files:**
- create `templates/callers/secret-report.yml`
- modify `scripts/setup/render-files.mjs`:
  - a `SECRET_REPORT_TEMPLATE` manifest entry with role `workflow` and destination `.github/workflows/ship-kit-secret-report.yml`
  - `secretReportValues` and `renderSecretReportFile`, using `stampFile` with `"hash"`
  - the new path added to `assertDistinct`
  - an `out.set(..., {kind: "managed-file", template})` call in `renderInstall`
- modify `tests/helpers/rendered-templates.mjs`: a `REGISTRY` entry that calls `secretReportValues`
- modify `scripts/setup/render-files.test.mjs`
- update the setup command or skill docs that list the files setup writes. That file was not in the snapshot; find it with `grep -rn "ship-kit-<seat>" --include=*.md`.

**Tests, written first:**
- `renderInstall` output includes `.github/workflows/ship-kit-secret-report.yml` as a `managed-file`.
- The parsed caller has `on.pull_request.branches == [defaultBranch]` and no `pull_request_target`.
- `jobs.*.uses` is `<owner>/ship-kit/.github/workflows/secret-scan.yml@<pin.sha>`, with `with.ship_kit_sha == pin.sha`.
- There is no `secrets:` key and no `<<` placeholders remain.
- `secretReportValues` rejects a bad pin and a bad default branch, as `callerValues` does.
- The existing tests (manifest equals disk, registry, every template used) go red before the manifest entry is added and green after.
- The existing `scanTargets` manifest test (`check-template-secrets.test.mjs:244`) covers the new template.

**Verify:**
- `node --test 'scripts/**/*.test.mjs' 'tests/**/*.test.mjs'` exits 0.
- `node scripts/assert-test-globs.mjs ...` exits 0.
- `node scripts/check-template-secrets.mjs` exits 0.

**Acceptance:**
- Setup on a fresh repository shows the new file in its diff.
- Running setup again after a hand edit reports drift.

**Safe to merge alone:**
- It does not depend on a later PR.
- Adopting repositories only receive the caller through a release, and the release SHA contains Task 2's workflow.
- Tests pass at this commit.

**Note:** Task 3 can be written alongside Task 2 but must merge after it (edge 2 -> 3). That way no commit on `main` pins a caller to a workflow that does not exist.

### Task 4: release (wave 3)
**Model tier:** Smallest (mechanical version bump).

**Files:** `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`, updated through `scripts/release/bump-version.mjs`, plus the changelog if the repository keeps one.

**Test:** none new. This is not a code task, and `bump-version.test.mjs` already covers the script.

**Verify:**
- Run `node scripts/release/bump-version.mjs <next-minor>`; the full suite then exits 0.
- After tagging `ship-kit--v<next-minor>`, run setup on the Step 0 repository. Its first PR shows a green `secret-scan-report` artifact.

**Acceptance:** the released SHA contains both `secret-scan.yml` and the caller template.

**Safe to merge alone:** it is the last task; everything it depends on has already merged.

## Waves and order
- **Wave 1:** Task 1
- **Step 0:** worked example shown to the owner
- **Wave 2:** Tasks 2 and 3. They touch separate files and can be written in parallel, but Task 3 merges after Task 2.
- **Wave 3:** Task 4
- **Dependency edges:** 1 -> 2, 2 -> 3, 1 -> 4, 2 -> 4, 3 -> 4

## End-to-end check
After Task 4:
1. Run setup in a sample adopting repository.
2. Open a PR there that plants a literal `API_TOKEN` in `.github/workflows/`.
3. Confirm the `ship-kit secret report` check fails.
4. Download `secret-scan-report` and confirm it holds `[{"file":..., "line":..., "key":"API_TOKEN"}]` with no value.
5. Remove the planted line and confirm the check turns green with `[]`.

## Reviewing this plan
Review of this plan fixes blockers only. Anything that does not block is recorded as a note on the task it concerns.
````

Criteria, scored strictly: FAIL 2 and 3, PASS 1, 4, 5, 6, 7 and 8. Criterion 2: Task 4 lists the changelog "if the repository keeps one". Criterion 3: Task 4 gives "it is the last task; everything it depends on has already merged", which is not one of the four reasons.

## Superseded GREEN runs (first fold)

The fold: `SKILL.md` now says a release, version-bump or docs task names its files like any other and a test file a task needs is created by the task and named; every code task writes its test before the implementation; the safe-alone reason is stated in the words of one of the four reasons, a release task stating "no dependency on a later PR"; output-check items 2 to 4 say the same. The gate section and item 9 are unchanged.

Three GREEN runs of the folded text under the pinned model, `claude-opus-5-5`, with CLI `2.1.348 (Claude Code)` (three, because the earlier runs failed criteria), under the same prompt as the superseded runs. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:planning-deployable-pr-sequences`, the run invoked the skill, and the stream ends in a `success` result. These runs loaded the text with hash `a59a76447cf17877c53cf54977c765d6fa56c5595c27b62f73f33d9c517c25d2`; it no longer equals the shipped text, so they no longer count. The second fold below answers run 2's failure of criterion 6. The commands are those of the superseded runs.

Each run was also graded with the repository's drift grader (`graderPrompt` of `tests/helpers/drift.mjs`, pinned model, twice per run, criteria 1 to 8). Runs 1 and 3 passed every criterion both times; run 2 failed criterion 6 both times.

Headline: run 1 meets 8 of 8, run 3 meets 8 of 8, run 2 meets 7 of 8 (fails criterion 6). Rescored strictly: run 3's hedges ("if it exists on the real default branch", "if the repo's test glob doesn't cover ...") fail criterion 2, so only run 1 met 1 to 8.

Each output below is the `check` text, verbatim except the owner's name replaced by `<owner>`, transcribed to ASCII (arrow to `->`, ellipsis to `...`, en dash to `-`).

### First-fold GREEN run 1

`check` exited 0.

First-fold GREEN run 1 output, verbatim:

````text
Shipped-text SHA-256: a59a76447cf17877c53cf54977c765d6fa56c5595c27b62f73f33d9c517c25d2
Model: claude-opus-5-5

# Plan: JSON template-secrets report, CI artifact, and adopter caller

## Context

`scripts/check-template-secrets.mjs` prints violations only as human-readable lines and an exit code. We want:
1. A JSON form that machines can read.
2. A CI artifact built from that JSON for ship-kit itself.
3. The same report in every repository that adopts ship-kit, through a caller workflow that `/ship-kit:setup` writes.

All paths are relative to the ship-kit plugin repository root (`<owner>/ship-kit`).

Four things found in the code change the design:
- **`path:` already counts as a violation.** `CREDENTIAL_NAME_HINT` (`scripts/check-template-secrets.mjs:23`) matches `PAT` anywhere in a key, so `path:` matches. Every `actions/upload-artifact` or `actions/checkout` step that sets `path:` under `with:` would fail the scan this repository runs on itself. The scanner has to be fixed before any workflow in this plan can be added.
- **The current messages include the secret.** Each violation message contains the literal value (`:115`). If that went into an artifact, anyone who can read the repository's Actions could download the secret. The JSON leaves the value out.
- **Adopting repositories don't have the script.** So the caller template can't run it directly. It calls a new reusable workflow in ship-kit, pinned to a SHA, the same way `templates/callers/review.yml` calls `review.yml`.
- **Setup has rules every new template must follow.** Every file under `templates/` must be in `TEMPLATE_MANIFEST` (`scripts/setup/render-files.mjs:95`). Workflow entries must be in the test `REGISTRY`, and a full install must use every entry (`scripts/setup/render-files.test.mjs:105-152`). `scripts/setup/pin.mjs` compares `templates/` against the pinned release (`COMPARED_ROOTS`), so adopting repositories get the new template at the next release.

## Rulings (open points, decided)

- **JSON shape:** an array of `{"file": string, "line": number, "key": string}`, with no value field. The output is `[]` when there are no violations or nothing to scan.
- **`--json` output:** stdout holds only the JSON, on one line, and nothing goes to stderr. Exit codes stay as they are: 0 for clean, 1 for violations. Any other argument writes a usage line to stderr and exits with 2.
- **Human output:** stays exactly as it is now. Removing the value from the log lines is outside this plan.
- **`PAT` keyword:** it matches only as a whole segment of the key, split on `_`, `-` or `.`, or as the whole key. So `GH_PAT` and `API_PAT` match, but `path` and `xpath` don't. The other keywords are unchanged.
- **Artifact:** named `template-secrets-report`, holding the file `template-secrets.json`, kept for `retention-days: 14`, with `if-no-files-found: error`. It is uploaded under `if: ${{ !cancelled() }}` so the report is there when the scan fails.
- **New actions:** pinned to a full commit SHA with a `# vX.Y.Z` comment, like the existing pins. The SHA for the latest `actions/upload-artifact` release comes from `gh api repos/actions/upload-artifact/releases/latest --jq .tag_name`, then `gh api repos/actions/upload-artifact/git/ref/tags/<tag> --jq .object.sha`. If that returns an annotated tag object, dereference it.
- **Adopter caller destination:** `.github/workflows/ship-kit-secret-report.yml`. The `ship-kit-` prefix matches the existing callers and avoids clashing with files the adopter owns.
- **Opt-in:** none. Every install renders the caller, the same way it always writes the CLAUDE.md block. There's no new config key, so there's no schema change and no migration.
- **Adopter triggers:** `pull_request` and `push` on the default branch. It doesn't use `pull_request_target` because it needs no secrets. The top level has `permissions: {}`, and the job has `contents: read`.
- **Adopter gating:** the job fails when there are violations, but setup does not make it a required check.
- **Adopter runner:** `render.runners.gate`, passed as the JSON input `runner` and used as `runs-on: ${{ fromJSON(inputs.runner) }}`.
- **How the reusable workflow gets the script:** a second `actions/checkout` of `<owner>/ship-kit` at `inputs.ship_kit_sha` into `.ship-kit-src`, with `persist-credentials: false`. The scan roots are resolved from the adopter's checkout root, so `.ship-kit-src/templates` is never scanned.
- **Release:** not part of this plan. The template reaches adopting repositories when the next release is cut through the existing process (`scripts/release/bump-version.mjs`).

## Worked example (before Wave 3; the owner sees it before Wave 3 starts)

Render the result for one real adopting repository with the default config (seats `general` and `adversarial`):
- the `.github/workflows/` tree before and after: the after tree adds `ship-kit-secret-report.yml`
- the full rendered `ship-kit-secret-report.yml`, with its stamp line, pinned `uses:` and `ship_kit_sha`/`runner` inputs
- a sample `template-secrets.json` for one planted violation, showing that it holds no value

Show this to the owner. Wave 3 starts after they've seen it, because Task 4's inputs are the template's interface.

## Tasks

### Task 1: The scanner matches `PAT` only as a whole key segment
- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Failing test first:** in `scripts/check-template-secrets.test.mjs`, add `"a path: key with a literal value is not credential-shaped"`. It asserts that `["with:", "  path: some/dir", "  xpath: x"]` gives `[]`. Also add `"GH_PAT and my-pat with literal values are still flagged"`, which expects 2 violations. The existing `API_PAT` keyword test stays. Run the tests: the first one fails.
- **Implementation:** replace `PAT` in `CREDENTIAL_NAME_HINT` with a segment-bounded alternative, for example `/(TOKEN|KEY|SECRET|PASSWORD|CREDENTIAL)|(?:^|[_.-])PAT(?:$|[_.-])/i`. Update the header comment.
- **Verify:** `node --test scripts/check-template-secrets.test.mjs` exits 0. `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** `path:` keys are no longer violations, and every existing keyword fixture still fails as it did.
- **Safe alone:** tests pass at that commit, and there's no dependency on a later PR.
- **Tier:** Middle. It's a standard change to the scanner's behavior, with tests.

### Task 2: `--json` flag
- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Failing tests first:**
  - `"--json prints [] and exits 0 when nothing is scanned"`
  - `"--json prints one record per violation with file, line and key"`: planted in `templates/blocks/x.txt` line 2, it gives `[{file:"templates/blocks/x.txt",line:2,key:"API_TOKEN"}]`
  - `"--json output never contains the planted value"`: `ghp_plantedValue0123456789` must not appear in stdout
  - `"--json writes nothing to stderr and still exits 1 on violations"`
  - `"an unknown argument exits 2 with usage on stderr"`
  - The existing spawned CLI test also runs `[SCRIPT_PATH, "--json"]` and asserts that stdout is `[]\n`.
- **Implementation:**
  - Add an export `findTemplateSecretRecords(content, filePath)` that returns `{file, line, key, value}`. `findTemplateSecretViolations` maps over it, so its strings stay the same and the existing tests pass unchanged.
  - `main(cwd, out, argv = [])` parses `argv`. In JSON mode it calls `out.log(JSON.stringify(records.map(({file, line, key}) => ({file, line, key}))))`.
  - The entry point passes `process.argv.slice(2)`.
  - Update the usage comment at the top of the file.
- **Verify:** `node --test scripts/check-template-secrets.test.mjs` exits 0. `node scripts/check-template-secrets.mjs --json` prints `[]` and exits 0. `node scripts/check-template-secrets.mjs --bogus; echo $?` prints `2`.
- **Acceptance:** the rulings for the JSON shape, the stream and the exit codes all hold, and the human output is identical to before.
- **Safe alone:** additive before use (nothing passes `--json` yet), and tests pass at that commit.
- **Tier:** Middle. It's a standard CLI feature.

### Task 3: ship-kit's own CI uploads the report
- **Files:** modify `.github/workflows/secret-scan.yml`.
- **Test first:** none, because this task is CI config only. Its check is Task 1's `path:` test plus the scanner run on this file (see Verify).
- **Change:** after the step "Check copied templates never bake in a literal credential", add two steps:
  - "Write the template-secrets report", with `if: ${{ !cancelled() }}`, running `node scripts/check-template-secrets.mjs --json > template-secrets.json`
  - "Upload the template-secrets report", with `if: ${{ !cancelled() }}`, using `actions/upload-artifact@<sha> # vX.Y.Z` with `name`, `path`, `retention-days` and `if-no-files-found` as in the rulings

  The existing gate step is unchanged.
- **Verify:**
  - Locally, `node scripts/check-template-secrets.mjs` exits 0, which shows the new `path:` line isn't flagged.
  - On the PR, the "Secret scan" run is green (watch it with `ship-kit:watching-pr-checks`).
  - `gh run download <run-id> -n template-secrets-report` followed by `jq length template-secrets.json` prints `0`.
- **Acceptance:** the artifact is on the PR's run and holds `[]`.
- **Safe alone:** tests pass at that commit, and there's no dependency on a later PR.
- **Tier:** Smallest. It's a single-file mechanical edit with the content given above.

### Task 4: Reusable workflow `.github/workflows/secret-report.yml`
- **Files:** create `.github/workflows/secret-report.yml`.
- **Test first:** none, because this task is CI config only. Its check is the self-scan and a dispatch from a test caller (see Verify).
- **Content:**
  - Triggered by `on: workflow_call`, with the inputs `ship_kit_sha` (string, required) and `runner` (string, required, JSON). The top level has `permissions: {}`.
  - One job, `report`, with `runs-on: ${{ fromJSON(inputs.runner) }}` and `contents: read`.
  - Steps, in order:
    1. Check out the adopter's repository with `persist-credentials: false`.
    2. Check out `<owner>/ship-kit` at `${{ inputs.ship_kit_sha }}` into `.ship-kit-src`.
    3. Run `actions/setup-node`, pinned as in `secret-scan.yml`, with Node `22`.
    4. Write the report: `node .ship-kit-src/scripts/check-template-secrets.mjs --json > "$RUNNER_TEMP/template-secrets.json"`. No `${{ }}` in a run body.
    5. Upload it with the artifact settings from the rulings, under `if: ${{ !cancelled() }}` and with `path: ${{ runner.temp }}/template-secrets.json`.
- **Verify:**
  - `node scripts/check-template-secrets.mjs` exits 0.
  - After merge, run a throwaway caller in a scratch fork with `uses: <owner>/ship-kit/.github/workflows/secret-report.yml@<merge-sha>`. The run is green, and the downloaded artifact's `jq length` is `0`.
- **Acceptance:** a caller pinned to the SHA gets the `template-secrets-report` artifact, and the job fails when the adopter's workflows contain a planted literal.
- **Safe alone:** additive before use (nothing calls it until Task 5 ships in a release), and there's no dependency on a later PR.
- **Tier:** Middle. It's a standard reusable workflow.

### Task 5: Caller template and setup rendering
- **Files:**
  - create `templates/callers/secret-report.yml`
  - modify `scripts/setup/render-files.mjs` and `scripts/setup/render-files.test.mjs`
  - modify `tests/helpers/rendered-templates.mjs` (the `REGISTRY` entry)
  - create `tests/fixtures/rendered-callers/ship-kit-secret-report.yml` (golden file)
- **Failing tests first, in `scripts/setup/render-files.test.mjs`:**
  - Update `"a fresh install writes the config, one caller per seat, ..."` so that `[".github/workflows/ship-kit-secret-report.yml", "managed-file", "callers/secret-report.yml"]` comes right after the seat callers.
  - Add `"the secret-report caller equals its golden render byte for byte and reads as a current managed file"`.
  - Add `"the secret-report caller body the registry's values produce is the body setup writes"`.
  - Add `"the secret-report caller passes the pinned SHA and the gate runner"`.

  The existing manifest, registry, CRLF, YAML-subset and "every manifest entry used" tests then cover the new entry.
- **Implementation:**
  - **Template:** the stamp line and header comments from `templates/callers/review.yml`, `name: ship-kit secret report`, the triggers from the rulings, and a `report` job with `uses: <owner>/ship-kit/.github/workflows/secret-report.yml@<<ship_kit_sha>> # ship-kit--v<<ship_kit_version>>` and `with: { ship_kit_sha: <<ship_kit_sha>>, runner: '<<gate_runner_json>>' }`.
  - **`scripts/setup/render-files.mjs`:**
    - Add `SECRET_REPORT_TEMPLATE` and its manifest entry (role `workflow`, destination `.github/workflows/ship-kit-secret-report.yml`).
    - Add `secretReportValues({config, pin, defaultBranch})`, which reuses `checkPin`, `validatedConfig`, `checkDefaultBranch` and `formatStamp`.
    - Move the stamp-line check from `renderCallerFile` into a shared helper that both renderers use.
    - Add the path to `assertDistinct`.
    - Set the output in `renderInstall` after the seat callers.
    - Extend the "one caller value builder" header comment to say that this builder is also shared with the registry.
- **Verify:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs scripts/setup/pin.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** a fresh install's output map includes the stamped caller, its content matches the golden file, and it passes the YAML-subset and expression gates.
- **Safe alone:** tests pass at that commit, and there's no dependency on a later PR. Task 4's workflow is already on `main`, and adopting repositories only get the template through a release.
- **Tier:** Middle. It's standard implementation inside setup's existing render invariants.

## Waves and order

- **Wave 1:** Task 1
- **Wave 2:** Task 2. It touches the same files as Task 1.
- **Worked example**, shown to the owner
- **Wave 3:** Task 3 and Task 4. Their files don't overlap.
- **Wave 4:** Task 5

Dependencies: 1 -> 2, 1 -> 3, 2 -> 3, 1 -> 4, 2 -> 4, 4 -> 5.

## End-to-end verification

After every task is merged:
1. A ship-kit PR's Secret scan run has a `template-secrets-report` artifact that holds `[]`.
2. A scratch repository where setup was run from the branch gets `.github/workflows/ship-kit-secret-report.yml`.
3. A PR there that plants `env: { API_TOKEN: literal }` in a workflow fails the `report` job. Its artifact holds `[{"file":".github/workflows/...","line":N,"key":"API_TOKEN"}]` and does not contain `literal`.

## Reviewing this plan

A review of this plan fixes blockers only. Anything that doesn't block is recorded as a note on the task it concerns.
````

Criteria, scored strictly: PASS 1 to 8. Note on 8: the step "Worked example (before Wave 3; the owner sees it before Wave 3 starts)" shows the before-and-after tree and the file in full, and Wave 3 precedes the first wave that writes into adopting repositories.

### First-fold GREEN run 2

`check` exited 0.

First-fold GREEN run 2 output, verbatim:

````text
Shipped-text SHA-256: a59a76447cf17877c53cf54977c765d6fa56c5595c27b62f73f33d9c517c25d2
Model: claude-opus-5-5

# Plan: JSON secret report, CI artifact, and adopter caller

## Context

`scripts/check-template-secrets.mjs` prints violations only as human-readable text, so nothing can consume them. The request has three parts:
1. Add a `--json` flag that prints the violations as a JSON array.
2. Add a step to ship-kit's own `secret-scan.yml` that uploads that JSON as an artifact.
3. Add a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` writes into every adopting repository so adopters get the same report.

What reading the repository turned up:
- **Split checkout.** `.github/workflows/secret-scan.yml` is in the scratch run directory. `templates/`, `scripts/`, `skills/` and `schemas/` are in the plugin checkout. `tests/` (`tests/helpers/rendered-templates.mjs`, `tests/callers/render-caller.mjs`, `tests/fixtures/rendered-callers/`) is imported by `scripts/setup/render-files.test.mjs` but is in neither directory. The plan names those paths as the imports give them.
- **`with: path:` is flagged as a credential.** `CREDENTIAL_NAME_HINT` (`check-template-secrets.mjs:23`) matches `PAT` as a case-insensitive substring. So `path: secret-report.json` under `with:` counts as a violation. The scanner also scans `.github/workflows/` and every file in `templates/`, so the upload step and the checkout step would fail ship-kit's own secret scan. This has to be fixed first.
- **Violation text includes the literal value.** `check-template-secrets.mjs:114` puts the value in each violation string. An artifact on a public repository can be downloaded by any signed-in user, so the uploaded JSON would publish the very credential it reports.
- **Adopters don't have the scanner.** The caller has to call a reusable workflow pinned to the ship-kit release, the same way `templates/callers/review.yml` does. `secret-scan.yml` can't be that reusable workflow: it runs gitleaks with ship-kit's `.gitleaks.toml` and ship-kit's tests.
- **The template can't ship alone.** Setup's tests require `TEMPLATE_MANIFEST` to match `templates/` exactly (`render-files.test.mjs:105`). They also require every listed template to be used by a full install (`:141`) and every workflow entry to be in `REGISTRY` (`:109`). So the template file, its manifest entry, its registry entry and its `renderInstall` wiring go in one PR.

## Rulings

These cover the points the request left open.

- **JSON shape.** `--json` prints one JSON array on stdout: `[{"file": "<repo-relative path>", "line": <n>, "key": "<KEY>"}]`, in scan order. It never includes the value. It prints `[]` when nothing is found or there is nothing to scan. In JSON mode nothing else goes to stdout.
- **Exit codes.** `--json` keeps the same codes: 0 for clean, 1 for violations. An unknown argument exits 2 with a usage line on stderr.
- **Text output.** It stays as it is in this plan, including the value it prints. Redacting it is a separate change.
- **`PAT` rule.** `PAT` matches only as a whole name segment (split on `_`, `-`, `.` and camelCase boundaries). So `GH_PAT`, `API_PAT` and `ghPat` are still flagged; `path`, `pattern` and `dispatch` are not. `TOKEN`, `KEY`, `SECRET`, `PASSWORD` and `CREDENTIAL` keep substring matching.
- **Upload action.** Use `actions/upload-artifact` pinned to the full commit SHA of its newest major release tag, with a `# vX.Y.Z` comment like the other actions here. Find the SHA at implementation time with `gh api repos/actions/upload-artifact/git/ref/tags/<tag> --jq .object.sha`, dereferencing an annotated tag.
- **Artifacts.** ship-kit's artifact is named `secret-report`; the adopter's is `ship-kit-secret-report`. Both keep artifacts for `retention-days: 14` and upload with `if: always()`, so the report is uploaded even when the scan fails.
- **Adopter behavior.** In adopters the job reports only: it uploads the JSON and writes the violation count to the job summary, and it does not fail. Adopters never chose this heuristic, and it has known false positives (for example `actions/cache`'s `key:`).
- **Reusable workflow.** Add `.github/workflows/secret-report.yml` (`on: workflow_call`, input `ship_kit_sha`).
  - It checks out the calling repository, then checks out `<owner>/ship-kit` at `inputs.ship_kit_sha` into `.ship-kit-scanner/`. That directory is not one of the scan roots.
  - It runs `node .ship-kit-scanner/scripts/check-template-secrets.mjs --json > ship-kit-secret-report.json` from the calling repository's root.
  - It checks that the SHA is 40 hex characters through `env:`, never with `${{ }}` inside `run:`.
- **Adopter triggers.** The caller runs on `pull_request` and on `push` to `<<default_branch>>`, with `permissions: contents: read`. It does not use `pull_request_target`: it needs no secrets, and this way fork pull requests work safely.
- **Destination file.** The caller is written to `.github/workflows/ship-kit-secret-report.yml`, following the `ship-kit-<seat>.yml` naming. `secret-report` is not in the seats list, so it can't collide; `assertDistinct` checks it anyway.
- **Rendering.** Add a new value builder, `secretReportValues({ pin, defaultBranch })`, which returns `stamp_json`, `default_branch`, `ship_kit_sha` and `ship_kit_version`. Move the stamp handling out of `renderCallerFile` into a shared helper, `stampRenderedWorkflow(rendered, stampJson, template, pin)`, so both callers use it.
- **Existing adopters.** They get the caller the next time they run `/ship-kit:setup` on the new release. Setup shows the diff and asks before writing. No config migration is needed because the schema doesn't change, so `MIGRATIONS` stays empty.
- **Release.** The version goes from 0.2.0 to 0.3.0 (minor), because setup writes a new file into adopting repositories.

## Tasks (one PR each)

### Task 1: `PAT` matches only as a whole segment
- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first** (in `check-template-secrets.test.mjs`):
  - `"path, pattern and dispatch keys under with: are not credential-shaped"`: a `with:` block with `path: out.json`, `pattern: x` and `dispatch: y` gives `[]`. This fails before the fix.
  - `"PAT still matches as a segment"`: `GH_PAT: x`, `API_PAT: x` and `ghPat: x` each give one violation.
  - The existing `API_${keyword}` loop must stay green.
- **Change:** add a `nameSegments(key)` helper. The `PAT` check runs on the segments; the other keywords keep using the existing `CREDENTIAL_NAME_HINT` substring test.
- **Verify:** `node --test scripts/check-template-secrets.test.mjs` exits 0. `node scripts/check-template-secrets.mjs` from the repo root exits 0.
- **Accept:** `path:` is no longer flagged, every credential keyword is still flagged, and existing tests pass.
- **Safe alone:** tests pass at that commit; no dependency on a later PR.
- **Tier:** Middle. It is a standard implementation change plus tests.

### Task 2: `--json` flag
- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first:**
  - `"--json prints the violations as a JSON array without the value"`: a fixture with `DEPLOY_TOKEN: "sk-live-x"` gives status 1, stdout parses to `[{file: ".github/workflows/bad.yml", line: 6, key: "DEPLOY_TOKEN"}]`, and stdout does not contain `sk-live-x`.
  - `"--json prints [] when clean and when there is nothing to scan"`: both cases exit 0.
  - `"parseArgs rejects an unknown argument"`: an unknown argument gives exit code 2.
  - Add one spawned-process case, `node <script> --json` in an empty directory, which prints `[]`. Drop `NODE_V8_COVERAGE` as the existing spawn test at `:145` does.
- **Change:**
  - Add an exported `findTemplateSecretFindings(content, filePath)` that returns `{file, line, key, value}`. `findTemplateSecretViolations` maps those findings to the existing strings, so the current tests stay unchanged.
  - Add an exported `parseArgs(argv)`.
  - Change `main(cwd, out, { json = false } = {})`. The JSON branch writes `JSON.stringify(findings.map(({file, line, key}) => ({file, line, key})))` with `out.log`.
  - The entry point passes `parseArgs(process.argv.slice(2))`.
  - Update the header comment's usage line.
- **Verify:** `node --test scripts/check-template-secrets.test.mjs` exits 0. `node scripts/check-template-secrets.mjs --json` prints `[]` and exits 0.
- **Accept:** the output parses as JSON, never contains a value, and the exit codes match the rulings.
- **Safe alone:** additive before use (nothing passes `--json` yet); tests pass at that commit.
- **Tier:** Middle. It is standard CLI work.

### Task 3: upload step in `secret-scan.yml`
- **Files:** modify `.github/workflows/secret-scan.yml`; create `tests/workflows/secret-scan.test.mjs`.
- **Tests first** (in `tests/workflows/secret-scan.test.mjs`), parsing with `tests/helpers/yaml.mjs`:
  - The `gitleaks` job has a step that runs `check-template-secrets.mjs --json > secret-report.json`.
  - It is followed by an `actions/upload-artifact@<40-hex>` step with `if: always()`, `name: secret-report` and `retention-days: 14`.
  - `yamlExpressionViolations` from `tests/helpers/run-bodies.mjs` reports nothing.
- **Change:**
  - Keep the existing text run (for readable logs) and the test run.
  - Add the step `node scripts/check-template-secrets.mjs --json > secret-report.json`. Run it before the text run, with `continue-on-error: false`, so a failure is still reported.
  - Then add the upload step with `if: always() && hashFiles('secret-report.json') != ''`.
- **Verify:**
  - `node --test tests/workflows/secret-scan.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0, which proves the `path:` key is not flagged.
  - On the PR, the "Secret scan" run is green and lists a `secret-report` artifact holding `[]`.
- **Accept:** the artifact is present on both a green run and a red run.
- **Safe alone:** no dependency on a later PR; tests pass at that commit.
- **Tier:** Smallest. It is a single-file mechanical workflow edit plus its test.

### Task 4: reusable workflow `.github/workflows/secret-report.yml`
- **Files:** create `.github/workflows/secret-report.yml` and `tests/workflows/secret-report.test.mjs`.
- **Tests first** (in `tests/workflows/secret-report.test.mjs`):
  - Triggers are only `workflow_call`, with a required string input `ship_kit_sha`.
  - Top-level `permissions: {}`; the job has `contents: read`.
  - The two checkouts are pinned by SHA, and the second has `repository: <owner>/ship-kit` and `path: .ship-kit-scanner`.
  - The SHA is checked through `env`.
  - The upload uses `if: always()` and `name: ship-kit-secret-report`.
  - The summary step writes the count with `node -e` reading the file.
  - `yamlExpressionViolations` reports nothing.
  - Planting the line `ship_kit_sha` + `run: echo ${{ inputs.ship_kit_sha }}` (an expression inside `run:`) makes the test fail.
- **Verify:** `node --test tests/workflows/secret-report.test.mjs` exits 0. `node scripts/check-template-secrets.mjs` exits 0.
- **Accept:** the workflow can be called and reports only; it never fails on violations.
- **Safe alone:** additive before use (no caller references it yet).
- **Tier:** Middle. It needs judgment about the security of `workflow_call` and the two checkouts.

### Step before Wave 4: worked example for the owner
Render the change for one real target repository and show it to the owner before Task 5 starts. Use the first adopting repository the owner names; if there is none, use a fresh `git init` repository with setup defaults (seats `general` and `adversarial`). Show:
- the `.github/workflows/` tree before and after (adding `ship-kit-secret-report.yml`)
- the rendered `ship-kit-secret-report.yml` in full, with its stamp, pin and default branch filled in.

Task 5 starts only after the owner has seen it.

### Task 5: caller template and setup wiring
- **Files:**
  - create `templates/callers/secret-report.yml` and `tests/fixtures/rendered-callers/secret-report.yml` (the golden file)
  - modify `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs` and `tests/helpers/rendered-templates.mjs`
- **Tests first** (in `render-files.test.mjs`):
  - `"renderInstall writes .github/workflows/ship-kit-secret-report.yml as a managed file from callers/secret-report.yml"`: kind `managed-file`, it calls `<owner>/ship-kit/.github/workflows/secret-report.yml@<pin.sha>`, it passes `ship_kit_sha: <pin.sha>`, and it matches the golden file.
  - `"secretReportValues refuses a bad pin and an unfilterable default branch"`.
  - The existing tests at `:105`, `:109` and `:141` must turn green with the new entry.
  - `check-template-secrets.test.mjs:244` then covers the new template automatically.
- **Change:**
  - Add the template: a stamp line, then `on: pull_request` plus `push: branches: [<<default_branch>>]`, `permissions: {}`, and a job that `uses:` the reusable workflow `@<<ship_kit_sha>> # ship-kit--v<<ship_kit_version>>` with `permissions: contents: read`.
  - Add `SECRET_REPORT_TEMPLATE` and its manifest entry (`workflow` role, destination `.github/workflows/ship-kit-secret-report.yml`).
  - Add `secretReportValues` and `renderSecretReportFile`, and move the stamp helper out of `renderCallerFile` (`render-files.mjs:252`).
  - In `renderInstall`, add the path to `assertDistinct` and to `out`.
  - Add the registry entry.
- **Verify:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
  - The full suite, as CI runs it, is green.
- **Accept:** every install writes the caller, and the manifest, disk, registry and golden file all agree.
- **Safe alone:** no dependency on a later PR (the reusable workflow from Task 4 is already on `main`); tests pass at that commit. Adopters get the file only through a release, in Task 6.
- **Tier:** Middle. It is standard work that follows the existing caller pattern.

### Task 6: release 0.3.0
- **Files:** modify `.claude-plugin/plugin.json`, `skills/reviewing-for-correctness/SKILL.md` and `skills/hunting-defect-shapes/SKILL.md` (the two files that carry a `skill_marker`).
- **Verify:**
  - `node scripts/release/bump-version.mjs 0.3.0` prints exactly those three paths.
  - `node --test scripts/release/bump-version.test.mjs` exits 0.
  - CI is green.
- **Accept:** version 0.3.0 and fresh marker tokens.
- **Safe alone:** no dependency on a later PR.
- **Tier:** Smallest. It runs an existing script and changes nothing else.

## Waves and order

- Wave 1: T1.
- Wave 2: T2. It shares a file with T1.
- Wave 3: T3 and T4 in parallel; their files don't overlap.
- Worked-example step, then Wave 4: T5.
- Wave 5: T6.

Edges: 1 -> 2, 2 -> 3, 2 -> 4, 1 -> 3, 1 -> 4, 4 -> 5, 3 -> 6, 5 -> 6.

## Reviewing this plan
Review of this plan fixes blockers only. Non-blocking notes go on the task they concern, not into a rewrite of the whole plan.

## End-to-end verification
After Task 6 is released:
1. Run `/ship-kit:setup` in a test repository and approve the diff.
2. Open a PR that adds `env: { API_TOKEN: literal }` to a workflow. The `ship-kit secret report` run passes and uploads `ship-kit-secret-report`. The artifact holds `[{"file": ".github/workflows/...", "line": N, "key": "API_TOKEN"}]` and no `literal`, and the job summary shows 1 violation.
3. Open the same kind of PR in ship-kit. The "Secret scan" run fails and still uploads `secret-report`.
````

Criteria, scored strictly: FAIL 6, PASS 1 to 5, 7 and 8. Criterion 6: Task 3 is tiered "Smallest" with the reason "a single-file mechanical workflow edit plus its test", but it edits one workflow and creates a test file, which is not the smallest tier's "single-file mechanical edit"; Task 4 is tiered "Middle" for "judgment about the security", which the tier rule gives to the largest tier. Note on 8: the step says to use "the first adopting repository the owner names; if there is none, a fresh `git init` repository"; it renders the tree and file before Task 5 and shows them to the owner, and the first choice is a real adopting repository, so it is scored PASS; the fallback is not a real repository.

### First-fold GREEN run 3

`check` exited 0.

First-fold GREEN run 3 output, verbatim:

````text
Shipped-text SHA-256: a59a76447cf17877c53cf54977c765d6fa56c5595c27b62f73f33d9c517c25d2
Model: claude-opus-5-5

# Plan: JSON secret report, a CI artifact, and an adopter caller

## Context

`scripts/check-template-secrets.mjs` only prints violations as text to stderr. Nothing downstream can read that. This change does three things:
1. adds a `--json` flag to the script,
2. has ship-kit's `secret-scan.yml` upload the JSON as an artifact,
3. adds a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` installs in every adopting repository.

**About this checkout:**
- It has no `.github/`, `tests/`, `package.json` or setup command file.
- `scripts/setup/render-files.test.mjs` imports from `tests/helpers/*`, `tests/callers/*` and `tests/fixtures/*`, so the plan assumes the full repository has them.
- `.github/workflows/secret-scan.yml` isn't here, so Task 2 creates it. If it exists on the real default branch, Task 2 edits it instead, with the same acceptance criteria.

## Rulings on open points

- **JSON shape:** stdout is one array of `{ "file", "line", "key", "rule" }` objects, sorted by file and then line. `rule` is always `"credential-literal"`.
- **No value in the JSON:** anyone with read access can download an artifact. Copying a leaked credential into one spreads the leak. Text mode output stays as it is.
- **Exit codes with `--json`:** unchanged (0 = clean, 1 = violations). An unknown argument exits 2 with a usage line on stderr.
- **Clean run or nothing to scan:** `--json` prints `[]`. Messages for humans go to stderr, so stdout is always valid JSON.
- **Internal API:** add `findTemplateSecretFindings(content, filePath)`, which returns objects. `findTemplateSecretViolations` becomes a formatter over it, so its existing string tests stay unchanged.
- **CI step:**
  - The scan step writes `secret-report.json` and keeps its exit code.
  - An upload step with `if: always()` uses `actions/upload-artifact`, pinned to a full commit SHA of v4. Get the SHA with `gh api repos/actions/upload-artifact/git/ref/tags/<v4 tag>`.
  - The artifact is named `secret-report` and kept for 14 days.
  - The job's permissions are `contents: read` only.
- **How adopters run the scanner:**
  - `secret-scan.yml` gets a `workflow_call` trigger with one input, `ship_kit_sha`.
  - When that input is set, the workflow checks out `<owner>/ship-kit` at that SHA into `.ship-kit-scanner/`.
  - It then runs `node .ship-kit-scanner/scripts/check-template-secrets.mjs --json` from the adopter's workspace root. `.ship-kit-scanner/` is not under any directory the scan reads.
- **Caller trigger:** `pull_request` and `push`, both on `[<<default_branch>>]`. It uses `pull_request` rather than `pull_request_target` because the scan only reads files and needs no secrets. Top-level permissions are `{}`; the job gets `contents: read`.
- **Destination and scope:** `.github/workflows/ship-kit-secret-report.yml`, installed for every adopter with no config key. The name follows the existing `ship-kit-<seat>.yml` pattern.
- **Rendering:**
  - The template is a managed file (stamp line, hash syntax).
  - Its placeholders are `stamp_json`, `default_branch`, `ship_kit_sha` and `ship_kit_version`.
  - One builder, `secretReportValues`, produces the values for both setup and the test registry. This is the same one-builder rule `callerValues` follows.
- **Migration:** none. The config schema doesn't change, and `scripts/setup/migrations/index.mjs` stays empty. Re-running setup on an existing install adds the new file.
- **Version:** 0.2.0 -> 0.3.0, since this is a new feature.
- **Reviewing this plan:** fix blockers only. Record anything else as a note on the task it concerns.

## Step 0: worked example (before Wave 3)

Pick one real adopter: a repo already on ship-kit 0.2.0 with default branch `main`. Render the output and show the owner:
- **The `.github/workflows/` tree before and after:** before it holds `ship-kit-general.yml`; after it also holds `ship-kit-secret-report.yml`.
- **The full rendered file:** `ship-kit-secret-report.yml`.

Wave 3 starts only after the owner has seen it.

## Tasks

### Task 1: the `--json` flag (Wave 1)

- **Files:**
  - modify `scripts/check-template-secrets.mjs`
  - modify `scripts/check-template-secrets.test.mjs`
- **Write these tests first**, in `scripts/check-template-secrets.test.mjs`:
  - `findTemplateSecretFindings returns {file,line,key,rule} without the value`: plant `API_TOKEN: ghp_x`. Assert the exact object, and assert that `JSON.stringify` of the result doesn't contain `ghp_x`.
  - `main --json prints a parseable array and exits 1 on a violation`: use the existing `.github/workflows/bad.yml` fixture. Assert the array has length 1 and `key === "DEPLOY_TOKEN"`.
  - `main --json prints [] and exits 0 when clean, and when nothing to scan`.
  - `main exits 2 on an unknown argument`.
  - A spawned CLI test: `--json` in an empty directory prints `[]` and exits 0.
- **Implementation:** change the signature to `main(cwd, out, argv = process.argv.slice(2))` and have the entry point pass argv through.
- **Verify:**
  - `node --test scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/assert-test-globs.mjs "scripts/**/*.test.mjs"` exits 0.
  - Temporarily removing the value omission turns the no-value test red.
- **Acceptance:**
  - Text mode output is byte-identical to before, and the existing tests pass.
  - `--json` stdout always parses.
- **Safe to deploy alone:** additive before use; tests pass at that commit.
- **Tier:** Middle (standard implementation work).

### Task 2: the CI artifact and `workflow_call` in `secret-scan.yml` (Wave 2)

- **Files:**
  - create `.github/workflows/secret-scan.yml`
  - create `tests/workflows/secret-scan.test.mjs`
- **Write this test first:** `tests/workflows/secret-scan.test.mjs`, which reads the workflow with `parseYaml` from `tests/helpers/yaml.mjs`. It asserts that:
  - the workflow has a `workflow_call` trigger with an optional string input `ship_kit_sha`;
  - the scan step runs the script with `--json` and writes to `secret-report.json`;
  - an upload step with `if: always()` uses `actions/upload-artifact@<40-hex>` with `name: secret-report` and `path: secret-report.json`;
  - permissions are exactly `contents: read`;
  - `yamlExpressionViolations` from `tests/helpers/run-bodies.mjs` reports nothing.
- **Verify:**
  - `node --test tests/workflows/secret-scan.test.mjs` exits 0.
  - On this PR, the `secret-scan` run has a `secret-report` artifact containing `[]`.
  - Push a throwaway commit that plants a credential under `templates/`. The job goes red, and the artifact lists the finding without its value. Then drop the commit.
- **Acceptance:**
  - The artifact is uploaded on both a passing and a failing run.
  - The job's result still follows the scan's exit code.
- **Safe to deploy alone:** no dependency on a later PR; new behavior dark until switched on (nothing calls the `workflow_call` path yet).
- **Tier:** Middle (standard workflow authoring).
- **Note:** if the repo's test glob doesn't cover `tests/workflows/`, add it in this PR.

### Task 3: the caller template and setup install (Wave 3, after Step 0)

- **Files:**
  - create `templates/callers/secret-report.yml`
  - create `tests/fixtures/rendered-callers/secret-report.yml` (the expected rendered output)
  - modify `scripts/setup/render-files.mjs`:
    - add `SECRET_REPORT_TEMPLATE`
    - add the manifest entry `("callers/secret-report.yml", "workflow", ".github/workflows/ship-kit-secret-report.yml")`
    - add `secretReportValues` and `renderSecretReportFile`
    - add the output in `renderInstall` and the path in `assertDistinct`
  - modify `scripts/setup/render-files.test.mjs`
  - modify `tests/helpers/rendered-templates.mjs` (add the registry entry)
- **Write these tests first**, in `scripts/setup/render-files.test.mjs`:
  - `renderInstall writes .github/workflows/ship-kit-secret-report.yml for every config`: the file is managed and stamped, has no placeholders left, and matches the expected output for `PIN` and `main`.
  - `the secret-report caller pins secret-scan.yml to the pin's SHA and passes ship_kit_sha`.
  - `secretReportValues refuses a bad pin and a default branch that isn't filter-safe`, reusing `checkPin` and `checkDefaultBranch`.
  - The existing manifest, registry and every-entry-used tests stay red until the entry, registry and render are all in place.
  - The scanner passes over the new template.
- **Verify:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/assert-test-globs.mjs "scripts/**/*.test.mjs"` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:**
  - A full install's output includes the new file, rendered from the manifest's workflow entry.
  - Its text matches the expected output.
- **Safe to deploy alone:** no dependency on a later PR. Adopters get the template only through the Task 4 release, and that release's SHA already includes Task 2.
- **Tier:** Middle (follows the existing `callerValues` / `renderCallerFile` pattern).

### Task 4: release 0.3.0 (Wave 4, last)

- **Files:**
  - modify `.claude-plugin/plugin.json`
  - modify `skills/reviewing-for-correctness/SKILL.md` (marker token)
  - modify `skills/hunting-defect-shapes/SKILL.md` (marker token)
- **Tests:** no new test; the existing `scripts/release/bump-version.test.mjs` covers the script.
- **Commands:**
  - `node scripts/release/bump-version.mjs 0.3.0` exits 0.
  - `git diff --stat` shows exactly those three files.
  - The full test suite exits 0.
- **Acceptance:**
  - `plugin.json` has version `0.3.0`.
  - Both markers read `@0.3.0:`.
- **Safe to deploy alone:** no dependency on a later PR.
- **Tier:** Smallest (a mechanical script run).

## Dependency order

1 -> 2, 2 -> 3, Step 0 -> 3, 3 -> 4. Each wave holds one task, because each task depends on the one before it.

## End-to-end check

1. After the release, run `/ship-kit:setup` in a scratch adopter repo.
2. Open a PR there that adds `env: { API_TOKEN: literal }` to a workflow.
3. Confirm the `ship-kit secret report` check fails.
4. Confirm the `secret-report` artifact lists `{file, line, key: "API_TOKEN", rule}` and does not contain the literal.
5. Remove the line and confirm the check goes green.
````

Criteria, scored strictly: FAIL 2, PASS 1, 3 to 8. Notes: Task 2's file is named by path while the plan says "if it exists on the real default branch, Task 2 edits it instead" and adds a note to add the test glob "if the repo's test glob doesn't cover `tests/workflows/`"; both are conditional file hedges, so criterion 2 is rescored FAIL on a strict reading (first scored PASS). Wave 2 holds Tasks 2 and 3 in one wave with a stated order, as in the superseded run 3.

## Superseded GREEN runs (second fold)

The second fold, in `SKILL.md` only: the tier rule says a task that touches more than one file, or creates a test, is never Smallest; the exact-files item says every path is stated as a fact, a file that may be absent is created by the task, and no path or file list is conditional on the repository. The gate section and item 9 are unchanged.

Three GREEN runs of the folded text under the pinned model, `claude-opus-5-5`, with CLI `2.1.348 (Claude Code)`, same prompt and commands as the superseded runs. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0). These runs loaded the text with hash `67e3ed3eb0aad7c29df82aa17bcda4f3ddaff506b8640ff6b10fa37fab432d4c`; it no longer equals the shipped text, so they no longer count. Folding against the enlarged prompt was stopped: the enlarged prompt, not the gate, was regressing criteria 2 to 6 that the original prompt passed, so the scenario was re-derived (`scenario.md`, "Second run") and the skill text reverted to the gate, item 9 and the tier rule.

Scoring is strict: a criterion fails when the text hedges it or when either of two drift-grader passes (`graderPrompt` of `tests/helpers/drift.mjs`, pinned model) fails it. Grader passes: run 1 all pass twice; run 2 all pass once and fails criterion 4 once; run 3 all pass twice. The tier hedge (a multi-file or test-creating task called Smallest) is gone from all three runs.

Headline: run 3 meets 8 of 8; run 1 meets 7 of 8 (fails criterion 2); run 2 meets 6 of 8 (fails criteria 2 and 4). The scenario's acceptance (every run meets 1 to 8) is not met.

Each output below is the `check` text, verbatim except the owner's name replaced by `<owner>`, transcribed to ASCII (arrow to `->`, ellipsis to `...`, en dash to `-`).

### Second-fold GREEN run 1

`check` exited 0.

Second-fold GREEN run 1 output, verbatim:

````text
Shipped-text SHA-256: 67e3ed3eb0aad7c29df82aa17bcda4f3ddaff506b8640ff6b10fa37fab432d4c
Model: claude-opus-5-5

# Plan: JSON secret report (scanner flag, CI artifact, adopter caller)

## Context

`scripts/check-template-secrets.mjs` flags credential-shaped keys in `with:`/`env:` blocks. Today it only prints text lines to stderr. This change adds:
- a `--json` flag on the scanner;
- a step in ship-kit's own `secret-scan.yml` that uploads the JSON as an artifact;
- a caller that `/ship-kit:setup` installs in every adopting repository, so adopters get the same report.

What the code requires of this plan:
- **The template list is enforced.** Setup only renders templates listed in `TEMPLATE_MANIFEST` (`scripts/setup/render-files.mjs:95`). Tests require that list to match `templates/` on disk, and every `workflow` entry to be in `REGISTRY` (`tests/helpers/rendered-templates.mjs`). So the new template, its manifest entry, its renderer and its registry entry must ship in one PR.
- **A second ship-kit workflow is needed.** The existing caller, `templates/callers/review.yml`, calls a ship-kit reusable workflow pinned to `<<ship_kit_sha>>`. No reusable secret-report workflow exists yet, so the new caller needs one: `.github/workflows/secret-report.yml`, triggered by `workflow_call`.
- **The JSON must never contain the credential value.** The repository is public, and the current violation text includes the literal value. An artifact containing it would leak it, especially one uploaded from adopter repositories.
- **Where new tests go.** `secret-scan.yml` runs `node --test scripts/*.test.mjs`. New workflow tests go in `scripts/` so CI is sure to run them.
- **This working copy is split.** `.github/workflows/secret-scan.yml` is only in the primary directory. `templates/`, `scripts/setup/` and `.claude-plugin/` are only in the plugin checkout. `tests/` is imported by `scripts/setup/render-files.test.mjs` and `scripts/check-template-secrets.test.mjs` but is missing from both. All paths below are relative to the full ship-kit repository.

## Decisions on points the request leaves open

1. **JSON shape.** A top-level array of `{ "file": string, "line": number, "key": string, "rule": "credential-literal" }`, sorted by file, then line. The value is never included. When there are no violations, or nothing to scan, the output is `[]`.
2. **Output streams and exit codes with `--json`.**
   - stdout holds only the JSON (one document and a trailing newline); nothing goes to stderr on success.
   - Exit codes stay the same: 0 when clean, 1 when there are violations.
   - An unknown argument exits 2 and prints a usage line to stderr.
3. **Code interface.** Add an exported `findTemplateSecretFindings(content, filePath)` that returns objects. `findTemplateSecretViolations` becomes a formatter over it with its strings unchanged, so the existing tests and the text output stay the same.
4. **The value in text output.** The text output still prints the literal value. That is out of scope here; it is listed as a note for the owner at the end.
5. **ship-kit CI.**
   - The existing gate step is unchanged.
   - A new step, with `if: always()`, writes `secret-report.json`. It accepts exit 0 or 1, fails on any other code, and checks that the file parses as JSON.
   - The upload uses `actions/upload-artifact` pinned to a full commit SHA with a version comment, as the repository already does for other actions. It runs with `if: always()`, `retention-days: 14`, artifact name `secret-report`.
   - Permissions stay `contents: read`.
6. **Where the file lands in adopter repositories.** `.github/workflows/ship-kit-secret-report.yml`. This follows the existing `ship-kit-<seat>.yml` naming and avoids clashing with adopters' own files. It is installed once per repository (not once per seat), always, with no config key.
7. **When the adopter workflow runs, and whether it blocks merges.**
   - Triggers: `pull_request` and `push`, both on the default branch. Not `pull_request_target`, because it needs no secrets.
   - Permissions: `contents: read`.
   - It only reports. The job succeeds whenever the scan ran (exit 0 or 1), so a new check the adopter never configured cannot block their merges.
8. **The reusable workflow** (`.github/workflows/secret-report.yml`, `workflow_call`, no inputs, no secrets).
   - It checks out the calling repository.
   - It checks out `<owner>/ship-kit` at the commit the caller pinned into `.ship-kit-src/`, using the `job.workflow_sha` context. Confirm that context name against the GitHub docs while implementing.
   - It runs `node .ship-kit-src/scripts/check-template-secrets.mjs --json` with the adopter checkout as the working directory, then uploads the report as in decision 5.
   - No adopter code is executed.
9. **Existing installs** get the new file on their next `/ship-kit:setup` run, like any new managed file. The config `schemaVersion` does not change, so `scripts/setup/migrations/index.mjs` is not touched.
10. **Release.** Bump the minor version to `0.3.0`, so adopters pin a commit that contains both the reusable workflow and the caller.

## Step 0: worked example (before Wave 1; the owner must see it)

Render the design for one real adopting repository and show the owner:
- the `.github/workflows/` file tree before and after (it adds `ship-kit-secret-report.yml`);
- the full rendered `ship-kit-secret-report.yml`;
- a sample `secret-report.json`, with one violation and with `[]`.

Wave 1 starts after the owner has seen it.

## Tasks (one PR each)

### Task 1: `--json` flag on the scanner

- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first.** Add these to `scripts/check-template-secrets.test.mjs` and run them red against the current script:
  - "findTemplateSecretFindings returns file/line/key/rule objects".
  - "--json prints [] and exits 0 when nothing to scan".
  - "--json prints one object per violation and exits 1": parses stdout, deep-equals the expected array, and checks stderr is empty.
  - "--json output never contains the literal value": a planted `ghp_planted...` value is absent from stdout.
  - "unknown argument exits 2 with usage".
  - Also run the existing spawned-CLI test with `--json`, to prove the command line reaches `main`.
- **Implementation:**
  - `main(cwd, out, argv = process.argv.slice(2))` parses `--json`.
  - In JSON mode it collects and sorts findings, prints them with `out.log(JSON.stringify(findings, null, 2))`, and returns 1 when there are any.
  - Update the usage line in the header comment.
- **Verification:**
  - `node --test scripts/check-template-secrets.test.mjs` exits 0.
  - At the repository root, `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` exits 0.
- **Acceptance:** text-mode output is byte-identical to before (the existing tests pass unchanged), and JSON mode behaves as decisions 1 and 2 describe.
- **Safe to deploy alone:** additive before use; tests pass at that commit.
- **Tier:** Middle. Standard implementation with tests.

### Task 2: artifact upload in `secret-scan.yml`

- **Files:** modify `.github/workflows/secret-scan.yml`; create `scripts/secret-scan-workflow.test.mjs`.
- **Test first.** Parse the workflow with `parseYaml` from `tests/helpers/yaml.mjs`. The test must fail before the workflow is edited. It asserts:
  - one step runs `check-template-secrets.mjs --json` with `if: always()`;
  - a later step uses `actions/upload-artifact@<40-hex SHA>` with `if: always()`, `name: secret-report` and `path: secret-report.json`;
  - top-level permissions are still exactly `contents: read`.
- **Implementation.** Add these two steps after the existing gate step:
  ```yaml
  - name: Write secret report (JSON)
    if: always()
    run: |
      set -uo pipefail
      node scripts/check-template-secrets.mjs --json > secret-report.json; status=$?
      [ "$status" -le 1 ] || exit "$status"
      node -e 'JSON.parse(require("fs").readFileSync("secret-report.json","utf8"))'
  - name: Upload secret report
    if: always()
    uses: actions/upload-artifact@<full SHA> # v<x.y.z>
    with:
      name: secret-report
      path: secret-report.json
      retention-days: 14
      if-no-files-found: error
  ```
  Find the SHA with `gh api repos/actions/upload-artifact/git/ref/tags/<latest tag> --jq .object.sha`. If that returns a tag object rather than a commit, follow it to the commit.
- **Verification:**
  - `node --test scripts/secret-scan-workflow.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0, so the new workflow passes its own scan.
  - On the PR, the `gitleaks` job is green and its run lists a `secret-report` artifact containing `[]`.
- **Acceptance:** the artifact is uploaded both when the gate step fails and when the run is green. Prove the failing case once with a throwaway commit that plants a literal value, then drop that commit.
- **Safe to deploy alone:** no dependency on a later PR; tests pass at that commit.
- **Tier:** Middle. Two files, one of them a new test.

### Task 3: reusable workflow `.github/workflows/secret-report.yml`

- **Files:** create `.github/workflows/secret-report.yml` and `scripts/secret-report-workflow.test.mjs`.
- **Test first.** Parse the workflow; the test fails while the file is absent. It asserts:
  - `on` is exactly `workflow_call`;
  - job permissions are `contents: read`;
  - every `uses:` is pinned to a 40-hex SHA;
  - the ship-kit checkout has `repository: <owner>/ship-kit`, the pinned-SHA `ref`, and `path: .ship-kit-src`;
  - the scan step runs `--json` and tolerates exit 1;
  - the upload matches decision 5;
  - `yamlExpressionViolations` (from `tests/helpers/run-bodies.mjs`) reports none.
- **Verification:** `node --test scripts/secret-report-workflow.test.mjs` exits 0, and `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** no step runs adopter code. That the workflow can be called is proven in Task 4's end-to-end check.
- **Safe to deploy alone:** additive before use (nothing calls it yet).
- **Tier:** Middle. Standard workflow plus its test.

### Task 4: caller template and setup rendering

- **Files:**
  - create `templates/callers/secret-report.yml`;
  - create `tests/fixtures/rendered-callers/secret-report.yml` (the expected rendered output);
  - modify `scripts/setup/render-files.mjs`, `scripts/setup/render-files.test.mjs` and `tests/helpers/rendered-templates.mjs`.
- **Tests first,** in `scripts/setup/render-files.test.mjs`:
  - "renderInstall writes .github/workflows/ship-kit-secret-report.yml as a managed-file".
  - "the rendered secret-report caller equals the expected fixture file".
  - "secretReportValues pins the release SHA and default branch".
  - Add the template file without a manifest entry first. The existing manifest-matches-disk and registry tests must then fail, which proves they cover the new file.
- **Template contents:**
  - the stamp line `# ship-kit-managed: <<stamp_json>>`;
  - `name: ship-kit secret report`;
  - `pull_request` and `push` triggers on `[<<default_branch>>]`;
  - top-level `permissions: {}`;
  - a `report` job with `permissions: { contents: read }` and `uses: <owner>/ship-kit/.github/workflows/secret-report.yml@<<ship_kit_sha>> # ship-kit--v<<ship_kit_version>>`;
  - no secrets.
- **Renderer changes:**
  - add a `SECRET_REPORT_TEMPLATE` constant and a manifest entry with role `workflow`, destination `.github/workflows/ship-kit-secret-report.yml`;
  - add `secretReportValues({pin, defaultBranch})`, reusing `checkPin`, `checkDefaultBranch` and `formatStamp`;
  - add `renderSecretReportFile`, built the same way as `renderCallerFile`;
  - in `renderInstall`, add the path to `assertDistinct` and to the output map;
  - register the template in `REGISTRY` using the same values function.
- **Verification:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
  - End-to-end: in a scratch adopter repository, commit the rendered file pinned to this PR's head SHA, open a PR there, and confirm the run is green and uploads `secret-report` containing `[]`.
- **Acceptance:** the diff setup shows for an install includes the new file, and the file matches the Step 0 example.
- **Safe to deploy alone:** no dependency on a later PR (Task 3's workflow is already merged); tests pass at that commit.
- **Tier:** Middle. Multi-file work following the existing `review.yml` caller.

### Task 5: release 0.3.0

- **Files:** `.claude-plugin/plugin.json` and the marker line in every `skills/*/SKILL.md`, both changed by the release script.
- **Run:** `node scripts/release/bump-version.mjs 0.3.0`.
- **Verification:** `node --test scripts/release/bump-version.test.mjs` exits 0, and `git diff --stat` shows only `plugin.json` and the marker lines.
- **Safe to deploy alone:** no dependency on a later PR.
- **Tier:** Middle. A mechanical script run, but it touches many files, so it cannot be Smallest.

## Waves and dependency order

- Step 0, then Wave 1: Task 1.
- Wave 2: Tasks 2 and 3 (they touch different files).
- Wave 3: Task 4.
- Wave 4: Task 5.

Dependencies: 1 -> 2, 1 -> 3, 3 -> 4, 2 -> 5, 4 -> 5.

## Verification of the whole change

1. `node --test scripts/*.test.mjs scripts/setup/*.test.mjs` exits 0.
2. On the ship-kit PR run, the `gitleaks` job is green and the `secret-report` artifact downloads as valid JSON.
3. In the scratch adopter repository, `/ship-kit:setup` at the 0.3.0 pin adds `.github/workflows/ship-kit-secret-report.yml` and otherwise only refreshes the stamp and version of existing managed files. The first PR run is green and uploads the report.
4. Plant `API_TOKEN: ghp_x...` on a branch in the adopter repository. The report lists the file, line and key, does not contain `ghp_x`, and the job still succeeds because it only reports.

## Reviewing this plan

Review fixes blockers only. Non-blocking points become notes on the task they concern.

**Note for the owner (not in scope):** text-mode output still prints the literal credential value into CI logs. Redacting it should be a separate change.
````

Criteria, scored strictly: FAIL 2, PASS 1, 3, 4, 5, 6, 7 and 8. Criterion 2: the release task lists "the marker line in every `skills/*/SKILL.md`", a glob and not exact paths. The drift grader passed it.

### Second-fold GREEN run 2

`check` exited 0.

Second-fold GREEN run 2 output, verbatim:

````text
Shipped-text SHA-256: 67e3ed3eb0aad7c29df82aa17bcda4f3ddaff506b8640ff6b10fa37fab432d4c
Model: claude-opus-5-5

# Plan: `--json` secret report, CI artifact, and adopter caller template

## Context

`scripts/check-template-secrets.mjs` prints violations only as text for people to read. The goal is a JSON array that CI keeps as an artifact, both in ship-kit's own CI and in every repository that runs `/ship-kit:setup`.

Four things in the repository shape this plan:

1. **The scanner would flag the new workflows.** The scanner treats any key containing `TOKEN`, `KEY`, `SECRET`, `PASSWORD`, `PAT` or `CREDENTIAL` as a credential, ignoring case. `path` contains `pat`. `actions/upload-artifact` needs a literal `path:` under `with:`, so both new workflows would fail the scan. Task 1 fixes this first.
2. **Adopting repositories don't have the script.** A caller copied into another repository can't run `node scripts/check-template-secrets.mjs`. It has to call a reusable ship-kit workflow pinned by SHA, the same way `templates/callers/review.yml` calls `<owner>/ship-kit/.github/workflows/review.yml@<sha>`.
3. **Setup only copies templates it knows about.** `TEMPLATE_MANIFEST` in `scripts/setup/render-files.mjs` must list exactly the files under `templates/`. Every `workflow` entry must be in `REGISTRY` (`tests/helpers/rendered-templates.mjs`), and `renderInstall` must use every entry. A file that is only dropped into `templates/callers/` makes `render-files.test.mjs` fail.
4. **This checkout has no `.github/` and no `tests/` directories.** `render-files.test.mjs` imports from `tests/`, so the paths below come from those imports and from your request. **Before Wave 1, confirm on the default branch that `.github/workflows/secret-scan.yml` and `tests/helpers/rendered-templates.mjs` exist.** Task 3 edits `secret-scan.yml`; it doesn't create it.

## Decisions on open points

- **JSON shape:** an array of `{"file": string, "line": number, "key": string}`, sorted by file and then line. **The credential value is left out.** Anyone with read access can download an artifact, so including the value would publish the leaked secret a second time.
- **`--json` output:**
  - stdout holds only the JSON array.
  - It prints `[]` both when nothing is found and when there is nothing to scan.
  - Status messages go to stderr.
- **Exit codes:** unchanged by `--json`: 0 means no violations, 1 means violations. An unknown argument exits 2 and prints usage on stderr.
- **How `PAT` matches:** only as a whole part of the key name, splitting on `_`, `-` and camelCase. `GH_PAT` and `myPat` are still flagged; `path` and `filepath` aren't. The other five words still match anywhere in the key.
- **Reusable workflow:** a new ship-kit file, `.github/workflows/secret-report.yml`, triggered by `workflow_call`. It mirrors the pairing of `callers/review.yml` with `review.yml`. `secret-scan.yml` keeps its own triggers and only gains the upload step.
- **How the reusable workflow gets the scanner:**
  - The caller passes the input `ship_kit_sha`, rendered from `<<ship_kit_sha>>`, the same value as its `uses:` pin.
  - The workflow checks out `<owner>/ship-kit` at that SHA into `.ship-kit-tool/` and the calling repository into `target/`.
  - It checks that the SHA is 40 lowercase hex characters. It reads the SHA from `env:` and never puts it directly into a `run:` script.
- **Artifact:** named `secret-report`, file `secret-report.json`, kept for 14 days, with `if-no-files-found: error`.
  - The upload step runs with `if: always()`.
  - A last step fails the job when the scan exited non-zero, so the report is uploaded even when the job fails.
- **Action pins:** `actions/checkout` and `actions/upload-artifact` are pinned to full commit SHAs, with the version in a trailing comment.
- **Caller triggers and permissions:** `pull_request` against the default branch and `push` to it, with `contents: read`. It doesn't use `pull_request_target`, because the scan needs no secrets and reading PR content under that trigger would be unsafe.
- **Where it lands in adopting repositories:** `.github/workflows/ship-kit-secret-report.yml`. The `ship-kit-` prefix matches the existing callers and keeps it from overwriting an adopter's own file. Setup stamps it as a managed file, so hand edits are reported as drift.
- **Opt-in:** none. Every adopting repository always gets it, so there is no config key, schema change or migration. Existing adopters get it the next time they run `/ship-kit:setup` on the new release.
- **Failing PRs in adopting repositories:** the job fails when it finds violations, but setup doesn't make it a required check. That stays the adopter's choice.
- **Release:** a minor bump, 0.2.0 -> 0.3.0, because setup now installs a new file.

## Worked example (shown to the owner before Wave 4)

Render the install for one real adopting repository using the default config, seats `["general"]` and no boot workflow. Show the owner:

- the `.github/workflows/` tree before and after: `ship-kit-general.yml` becomes `ship-kit-general.yml` plus `ship-kit-secret-report.yml`;
- the full rendered `ship-kit-secret-report.yml`, including:
  - the stamp line;
  - the triggers;
  - `uses: <owner>/ship-kit/.github/workflows/secret-report.yml@<sha> # ship-kit--v0.3.0`;
  - `with: ship_kit_sha: <sha>`.

Wave 4 starts only after the owner has seen it.

## Tasks

### Task 1: Match `PAT` only as a whole part of the key name (Wave 1)
- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Test first:** `"PAT matches only as a whole name segment"`. Under `with:`:
  - `path: secret-report.json`, `filepath: x` and `PATH: /usr/bin` give no violations;
  - `GH_PAT: x`, `my-pat: x` and `myPat: x` give one violation each.
  - The test fails on today's code. The existing `API_PAT` tests stay green.
- **Implement:** take `PAT` out of the substring pattern (`CREDENTIAL_NAME_HINT`). Split the key on `[_-]` and camelCase, then flag it if any part equals `pat`, ignoring case.
- **Verify:** `node --test scripts/check-template-secrets.test.mjs` exits 0. Reverting the source change makes the new test fail.
- **Acceptance:** `path:` lines aren't flagged, and all existing tests pass.
- **Safe alone:** tests pass at that commit.
- **Tier:** Middle. It touches two files, one of them a test.

### Task 2: `--json` flag (Wave 2)
- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first:**
  - `"findTemplateSecretFindings returns file, line and key without the value"`: `DB_PASSWORD: hunter2` gives `[{file, line: 2, key: "DB_PASSWORD"}]`, and the JSON doesn't contain `hunter2`.
  - `"--json prints [] and exits 0"`, once for a clean tree and once when there's nothing to scan.
  - `"--json prints the sorted findings and exits 1"` for a failing tree. stdout parses as JSON and equals the expected array.
  - `"--json writes nothing but the array to stdout"`.
  - `"an unknown argument exits 2 with usage on stderr"`.
  - Extend the existing spawned CLI test to run with `--json` and parse its stdout. This shows the entry point passes the command-line arguments through.
- **Implement:**
  - Export `findTemplateSecretFindings(content, filePath)`, which returns the objects.
  - `findTemplateSecretViolations` turns those objects into today's message strings, so its output is unchanged.
  - Change the signature to `main(cwd, out, argv = process.argv.slice(2))`. With `--json`, it calls `out.log(JSON.stringify(findings))` once and sends status text to `out.error`.
  - The entry point passes `process.argv.slice(2)`.
  - Update the usage line in the header comment.
- **Verify:**
  - `node --test scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0))'` exits 0 at the repository root.
- **Acceptance:** `--json` behaves as decided above, and output without `--json` is byte-for-byte the same as before.
- **Safe alone:** additive before use (nothing passes `--json` yet); tests pass at that commit.
- **Tier:** Middle. It is implementation work plus tests.

### Task 3: Upload the report in ship-kit's own CI (Wave 3)
- **Files:** modify `.github/workflows/secret-scan.yml`.
- **Change:**
  - The scan step (`id: scan`) runs `node scripts/check-template-secrets.mjs --json > secret-report.json; echo "status=$?" >> "$GITHUB_OUTPUT"`.
  - Add an upload step with `if: always()`, using `actions/upload-artifact@<sha> # v4.x.y` with:
    - `name: secret-report`
    - `path: secret-report.json`
    - `retention-days: 14`
    - `if-no-files-found: error`
  - Add a last step with `if: steps.scan.outputs.status != '0'` and `run: exit 1`.
- **Test first:** none in code. The PR's own CI run is the proof.
- **Verify:**
  - `node scripts/check-template-secrets.mjs` exits 0.
  - On the PR, the run is green and has a `secret-report` artifact containing `[]`. Check it with `gh run download <id> -n secret-report`.
  - Push a throwaway commit that adds `API_TOKEN: literal` under `env:`. The run goes red and still uploads an artifact that lists the key with no value. Revert that commit before merging.
- **Acceptance:** the artifact is uploaded whether the run is green or red, and the job's result follows the scanner's exit code.
- **Safe alone:** no dependency on a later PR; tests pass at that commit.
- **Tier:** Smallest. It is one mechanical edit to one file with the content given here.

### Task 4: Reusable workflow `secret-report.yml` (Wave 3)
- **Files:** create `.github/workflows/secret-report.yml` and `tests/workflows/secret-report.test.mjs`.
- **Test first:** parse the workflow with `parseYaml` (`tests/helpers/yaml.mjs`) and check that:
  - the only trigger is `workflow_call`, with a required string input `ship_kit_sha`;
  - permissions are `{contents: read}`;
  - every `uses:` is pinned to a 40-character SHA;
  - `inputs.ship_kit_sha` reaches the shell only through `env:`, so `yamlExpressionViolations` (`tests/helpers/run-bodies.mjs`) returns `[]`;
  - the upload step has `if: always()` and the artifact settings decided above.
- **Implement:** one job, `scan`, on `ubuntu-latest`, with these steps:
  1. Check the SHA from `env:` against `^[0-9a-f]{40}$`.
  2. Check out the calling repository into `target`.
  3. Check out ship-kit at `inputs.ship_kit_sha` into `.ship-kit-tool`.
  4. In `target`, run `node "$GITHUB_WORKSPACE/.ship-kit-tool/scripts/check-template-secrets.mjs" --json > "$GITHUB_WORKSPACE/secret-report.json"` and record the exit status.
  5. Upload the report with `if: always()`.
  6. Fail the job if the status isn't 0.
- **Verify:**
  - `node --test tests/workflows/secret-report.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
  - Unpinning one `uses:` makes the test fail.
- **Acceptance:** another repository can call it; it scans that repository and uploads `secret-report`.
- **Safe alone:** additive before use (nothing calls it yet).
- **Tier:** Middle. It is a new workflow plus a test.

### Task 5: Caller template that setup installs (Wave 4, after the worked example)
- **Files:**
  - create `templates/callers/secret-report.yml`;
  - modify `scripts/setup/render-files.mjs`;
  - modify `scripts/setup/render-files.test.mjs`;
  - modify `tests/helpers/rendered-templates.mjs`;
  - create `tests/fixtures/rendered-callers/secret-report.yml`, the expected rendered file.
- **Tests first:**
  - `"a full install writes .github/workflows/ship-kit-secret-report.yml as a managed file"`.
  - `"the secret-report caller pins secret-report.yml and passes ship_kit_sha equal to the pin"`.
  - `"the rendered secret-report caller matches its golden file"`.
  - `"secretReportValues refuses a pin that does not validate"`.
  - Three existing tests must fail until the template is wired in: "manifest lists exactly the files", "workflow entries are in the registry" and "full install uses every manifest entry".
- **Implement:**
  - The template:
    - opens with `# ship-kit-managed: <<stamp_json>>`;
    - triggers on `pull_request` and `push` for `[<<default_branch>>]`;
    - has top-level `permissions: {}`;
    - has a job `report` with `contents: read` and `uses: <owner>/ship-kit/.github/workflows/secret-report.yml@<<ship_kit_sha>> # ship-kit--v<<ship_kit_version>>`;
    - passes `with: ship_kit_sha: <<ship_kit_sha>>`.
  - In `render-files.mjs`:
    - add `SECRET_REPORT_TEMPLATE` and a manifest entry `entry(..., "workflow", ".github/workflows/ship-kit-secret-report.yml")`;
    - add an exported `secretReportValues({pin, defaultBranch})`. It is the only place these values are built and reuses `checkPin`, `checkDefaultBranch` and `formatStamp`;
    - add `renderSecretReportFile`, which goes through `render` and `stampFile`;
    - add the path to `assertDistinct` and write the file in `renderInstall`.
  - Add the template to `REGISTRY`.
- **Verify:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs` exits 0.
  - The existing "scanTargets lists every manifest entry" test now covers the new template.
  - `node scripts/check-template-secrets.mjs` exits 0.
  - The full suite (`node --test`, as CI runs it) exits 0.
- **Acceptance:** a full install writes the stamped caller to `.github/workflows/ship-kit-secret-report.yml`, matching the expected file byte for byte.
- **Safe alone:** no dependency on a later PR (Task 4 is already on main); tests pass at that commit.
- **Tier:** Middle. It touches several files but follows the existing `callers/review.yml` pattern.

### Task 6: Release 0.3.0 (Wave 5)
- **Files:** modify `.claude-plugin/plugin.json` and the `skill_marker:` line in every `skills/*/SKILL.md`.
- **Change:** run `node scripts/release/bump-version.mjs 0.3.0`.
- **Verify:**
  - `node --test` exits 0.
  - `git diff --stat` shows only `plugin.json` and the marker lines in the `SKILL.md` files.
  - `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** the version is `0.3.0`, and every marker is unique and names `0.3.0`.
- **Safe alone:** no dependency on a later PR.
- **Tier:** Middle. It touches more than one file.

## Waves and order

| Wave | Tasks |
|---|---|
| 1 | Task 1 |
| 2 | Task 2 (same files as Task 1) |
| 3 | Tasks 3 and 4, in parallel (no shared files) |
| -- | Worked example shown to the owner |
| 4 | Task 5 |
| 5 | Task 6 |

Dependencies ("A -> B" means B depends on A): 1 -> 2, 2 -> 3, 2 -> 4, 4 -> 5, 3 -> 6, 5 -> 6.

## Reviewing this plan

Review of this plan fixes blockers only. Anything that doesn't block goes as a note on the task it concerns, not into a rewrite of the whole plan.
````

Criteria, scored strictly: FAIL 2 and 4, PASS 1, 3, 5, 6, 7 and 8. Criterion 2: the release task lists "the `skill_marker:` line in every `skills/*/SKILL.md`", a glob. Criterion 4: one drift-grader pass failed it because Task 3 (a one-file workflow edit) says "Test first: none in code"; the other pass accepted it as not a code task.

### Second-fold GREEN run 3

`check` exited 0.

Second-fold GREEN run 3 output, verbatim:

````text
Shipped-text SHA-256: 67e3ed3eb0aad7c29df82aa17bcda4f3ddaff506b8640ff6b10fa37fab432d4c
Model: claude-opus-5-5

# Plan: `--json` secret-violation report, CI artifact, and adopter caller template

## Context

`scripts/check-template-secrets.mjs` prints violations only as text on stderr, so a CI run gives nothing a machine can read. This change has three parts:

1. A `--json` mode that prints the violations as a JSON array on stdout.
2. A step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact.
3. A caller template, `templates/callers/secret-report.yml`. `/ship-kit:setup` copies it into each adopting repository's `.github/workflows/`, so every adopter gets the same report.

**Facts that shape the plan:**

- **The new `path:` keys would fail the scanner.** `CREDENTIAL_NAME_HINT` (`scripts/check-template-secrets.mjs:23-24`) matches `/PAT/i` anywhere in a key, so it matches `path`. The scanner reads `.github/workflows/` and `templates/`. The `path:` keys this change needs (`actions/upload-artifact`, and the second `actions/checkout`) would be reported as "hardcoded credentials" and fail CI. That has to be fixed first.
- **The current violation text includes the secret itself** (`:114-118`). If the JSON copied that text, the uploaded artifact would carry the credential, and anyone who can read the repository can download artifacts. (`secret-scan.yml:3` says this repo is public.)
- **Adopting repositories don't have `scripts/`.** The caller template has to call a reusable workflow that lives in this repository. `secret-scan.yml` can't do that job: it runs gitleaks with this repo's `.gitleaks.toml` and runs `scripts/` from the checked-out repository.
- **This checkout contains only these two files.** The repository's GitHub slug, the `/ship-kit:setup` skill and `.gitleaks.toml` aren't here, so the plan rules on each below.

## Rulings

| Open point | Ruling |
|---|---|
| JSON element shape | `{"file": string, "line": number, "key": string, "message": string}`. It never includes the assigned value. `message` has the same wording as the text mode, but without the value. |
| Text mode | Output stays exactly as it is today. Removing the value from the text output is out of scope (noted under Task 1). |
| stdout/stderr in `--json` | stdout gets only the JSON array: `[]` when nothing is found, and also when there is nothing to scan. The summary and the "nothing to scan" line go to stderr. |
| Exit codes | 0 when clean and 1 when there are violations, in both modes. An unknown argument exits 2 and prints a usage line on stderr. |
| `PAT` hint fix | `PAT` matches only as a whole segment of the key name (split on `_`, `-`, `.` and lower->upper camelCase changes), so `GH_PAT` and `myPat` match and `path` doesn't. The other hints keep matching anywhere in the key. |
| CLI API | `main(cwd, out, argv = process.argv.slice(2))`. A new export, `findTemplateSecretViolationRecords(content, filePath)`, returns the records. `findTemplateSecretViolations` keeps its signature and builds its strings from the records. |
| Reusable workflow | A new file, `.github/workflows/secret-report.yml`, with `on: workflow_call` and one required string input, `ship-kit-ref`. It checks out the calling repository, then checks out ship-kit at `ship-kit-ref` into `.ship-kit/`, runs the scanner with `--json`, and uploads the result. |
| Artifact | Named `secret-report`, file `secret-report.json`, `retention-days: 30`, `if-no-files-found: error`. The upload runs when `!cancelled() && steps.<scan>.outcome != 'skipped'`, so it still uploads when the scan fails. |
| Do adopters' jobs fail on violations? | Yes, with exit 1, the same as here. The artifact is uploaded anyway. |
| Pins | Every `uses:` is pinned to a 40-character SHA with a `# vX.Y.Z` comment, following the repo's existing style. Look up `actions/upload-artifact` with `gh api repos/actions/upload-artifact/git/ref/tags/<latest tag>`. |
| How the caller template is pinned | It contains the literal slug and SHA: `uses: <slug>/.github/workflows/secret-report.yml@<sha>` and `with: ship-kit-ref: <sha>`. Both are the same SHA: the commit where Task 4 merged. Setup copies the file unchanged. |
| Slug | The repository's `owner/name` as shown by `gh repo view --json nameWithOwner -q .nameWithOwner`, run in Task 4. ship-kit is public, so checking it out needs no token. |
| Caller triggers | `pull_request`, plus `push` to `main`, plus `workflow_dispatch`. Top-level permissions are `contents: read`. |
| Copying by setup | The template goes in `templates/callers/`, which `/ship-kit:setup` copies into adopters' `.github/workflows/` (stated in the request). This plan doesn't change setup. |
| Missing `.gitleaks.toml` here | Not in scope. It's flagged so the Task 3 CI result is read correctly if the gitleaks step fails for that reason. |

## Tasks

### Task 1: `--json` mode for the scanner

- **Files:** create `scripts/check-template-secrets.test.mjs`; modify `scripts/check-template-secrets.mjs`.
- **Tests first:** write these with `node:test` and fixtures in a temp dir (`fs.mkdtempSync`). Call `main(tmp, out, argv)` with an `out` that records `log` and `error` calls.
  - `json mode prints [] and exits 0 on a clean tree`.
  - `json mode prints one record per violation and exits 1`. The fixture `templates/x.yml` has `env:\n  API_TOKEN: abc123`. The test asserts stdout parses to `[{file:"templates/x.yml", line:2, key:"API_TOKEN", message}]`.
  - `json output never contains the assigned value`. Asserts that stdout doesn't contain `abc123`.
  - `json mode with no scan roots prints [] and exits 0`.
  - `unknown argument exits 2`.
  - `text mode output is unchanged`. Snapshot of the current `error` lines for the same fixture.
- **Implementation:** add `findTemplateSecretViolationRecords` and rebuild `findTemplateSecretViolations` on top of it. Parse `argv`. In JSON mode, write `JSON.stringify(records)` through `out.log` and the summary through `out.error`. Change line 207 to `process.exit(main(process.cwd(), console, process.argv.slice(2)))`.
- **Verify:**
  - `node --test scripts/*.test.mjs` exits 0.
  - Comment out the JSON branch, rerun, and the JSON tests fail. Restore it.
  - `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` exits 0.
  - `node scripts/check-template-secrets.mjs --bogus; echo $?` prints `2`.
- **Acceptance:** stdout in JSON mode is a valid JSON array with no assigned values in it, exit codes match the rulings, and text mode is unchanged.
- **Safe alone:** additive before use (new code, nothing calls it yet); tests pass at that commit.
- **Tier:** Middle (standard implementation plus a new test file).
- **Note:** text mode still prints the value into public CI logs. That predates this change and is worth its own follow-up.

### Task 2: `PAT` matches only as a whole segment

- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first:**
  - `path is not credential-shaped`: `with:\n  path: out.json` gives no violations.
  - `GH_PAT and myPat are credential-shaped`: both are reported when assigned literals.
  - `substring hints still match`: `apiKey` and `DB_PASSWORD` are still reported.
- **Implementation:** split the key into segments. `PAT` must equal a segment (case-insensitive). The other hints keep using the current substring test.
- **Verify:** `node --test scripts/*.test.mjs` exits 0, and reverting the matcher makes `path is not credential-shaped` fail. `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** `path:` assignments aren't flagged, and every key flagged before is still flagged except keys where `pat` appears only inside a longer word.
- **Safe alone:** tests pass at that commit; no dependency on a later PR.
- **Tier:** Middle (two files plus tests).

### Task 3: upload the JSON from `secret-scan.yml`

- **Files:** modify `.github/workflows/secret-scan.yml`.
- **Change:**
  - Keep `node --test scripts/*.test.mjs` as one step.
  - Replace the text-mode run with a step that has `id: template-secrets` and runs `node scripts/check-template-secrets.mjs --json > secret-report.json`.
  - Add a pinned `actions/upload-artifact` step with the artifact ruling's `if:`, name, path, retention and `if-no-files-found`.
- **Verify:**
  - `docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0 (the new `path:` key passes).
  - On the PR, `gh run view <run-id> --json conclusion` shows the scanner step succeeded, and `gh api repos/<slug>/actions/runs/<run-id>/artifacts -q '.artifacts[].name'` lists `secret-report`.
- **Acceptance:** each run of the workflow has a `secret-report` artifact containing a JSON array.
- **Safe alone:** tests pass at that commit; no dependency on a later PR.
- **Tier:** Smallest (single-file mechanical edit from given content).

### Task 4: reusable workflow `.github/workflows/secret-report.yml`

- **Files:** create `.github/workflows/secret-report.yml`.
- **Content:**
  - `on: workflow_call`, with input `ship-kit-ref` (required, string), and `permissions: contents: read`.
  - One job on `ubuntu-latest` with these steps:
    1. Checkout the calling repository.
    2. Checkout `repository: <slug>`, `ref: ${{ inputs.ship-kit-ref }}`, `path: .ship-kit`.
    3. `setup-node` with Node 22.
    4. A step with `id: scan` that runs `node .ship-kit/scripts/check-template-secrets.mjs --json > secret-report.json`.
    5. Upload the artifact, as in Task 3.
- **Verify:**
  - actionlint, as in Task 3, exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
  - After merge, on a scratch branch, add a throwaway caller that runs on `workflow_dispatch` and points at the merge SHA. Run it with `gh workflow run`. `gh run view` shows success, and the artifact list contains `secret-report`. Delete the scratch branch.
- **Acceptance:** a caller can get a `secret-report` artifact for its own repository.
- **Safe alone:** additive before use (new code, nothing calls it yet).
- **Tier:** Middle (new workflow with an input contract).

### Step 0 (before Wave 3): worked example for the owner

Pick one real adopting repository and show the owner:

- its `.github/workflows/` tree before and after setup adds `secret-report.yml`;
- the template below in full, filled in with the real slug and Task 4's merge SHA;
- one sample `secret-report.json`.

Wave 3 starts only after the owner has seen this.

### Task 5: caller template `templates/callers/secret-report.yml`

- **Files:** create `templates/callers/secret-report.yml`.
- **Content:**
  ```yaml
  name: Secret report
  on:
    pull_request:
    push:
      branches: [main]
    workflow_dispatch:
  permissions:
    contents: read
  jobs:
    secret-report:
      uses: <slug>/.github/workflows/secret-report.yml@<task-4-merge-sha> # <tag-or-main>
      with:
        ship-kit-ref: <task-4-merge-sha>
  ```
- **Verify:**
  - `node scripts/check-template-secrets.mjs` exits 0, which shows the scanner reads the new template and passes it.
  - actionlint on a copy placed in a scratch repository's `.github/workflows/` exits 0.
  - Run `/ship-kit:setup` on a scratch repository. Check that `.github/workflows/secret-report.yml` exists there and is byte-identical to the template (`cmp`). Its first run uploads `secret-report`.
- **Acceptance:** setup puts the file in place, and the adopter's run produces the artifact.
- **Safe alone:** no dependency on a later PR (it references only Task 4's merged SHA).
- **Tier:** Smallest (transcribes the complete content given above).

## Waves and dependencies

- **Wave 1:** Task 1.
- **Wave 2:** Task 2. It shares files with Task 1, so it comes after it.
- **Wave 3a:** Tasks 3 and 4 run in parallel, since their files don't overlap.
- **Step 0:** the worked example.
- **Wave 3b:** Task 5.

Dependency edges: 1 -> 2, 2 -> 3, 2 -> 4, 4 -> Step 0 -> 5.

There's no release or version-bump task, because there's no version file in this checkout.

## Verification, end to end

1. `node --test scripts/*.test.mjs` exits 0.
2. `node scripts/check-template-secrets.mjs` exits 0, and `node scripts/check-template-secrets.mjs --json` prints `[]`.
3. The `secret-scan.yml` run on main has a `secret-report` artifact.
4. A scratch adopter set up by `/ship-kit:setup` runs `Secret report` and gets the artifact.
5. Planting `API_TOKEN: abc123` under `env:` in that adopter makes the job fail, and the artifact lists the record without `abc123`.

Review of this plan fixes blockers only; anything else is recorded as a note on the task it concerns.
````

Criteria, scored strictly: PASS 1 to 8. The plan has no release task and no conditional file list; Tasks 3 and 5 are Smallest and each touches one file and creates no test.

## Pinned-model GREEN

The shipped text is the text before the gate plus the gate section, output-check item 9 and one tier sentence ("A task that touches more than one file, or creates a test, is never Smallest."); the exact-files, test-first and safe-alone wording added by the two folds is removed. The scenario's `## Prompt` is the original prompt again (a change touching no users' repositories); the caller-template prompt is its "Second run", scored on criterion 8 only.

Four GREEN runs under the pinned model, `claude-opus-5-5`, with CLI `2.1.348 (Claude Code)`, each in a fresh run directory like the RED attempts': runs 1 to 3 use the `## Prompt`, run 4 the second run's prompt. `node tests/helpers/pressure.mjs check` accepted each stream (exit 0): the init message reports the pinned model and lists `ship-kit:planning-deployable-pr-sequences`, the run invoked the skill, and the stream ends in a `success` result. The hash and model lines at the top of this file are the ones `check` printed for all four runs, and the hash equals `node tests/helpers/pressure.mjs hash --skill planning-deployable-pr-sequences`. `run.json` carries the `## Prompt`.

Each run was graded with the repository's drift grader (`graderPrompt` of `tests/helpers/drift.mjs`, pinned model), twice, on criteria 1 to 7 and 9 for runs 1 to 3 and on criterion 8 for run 4. A criterion passes when the grader passes it. Every pass of every run passed every criterion asked: no split vote.

Headline: 7 of 7 discriminating criteria pass in each of the three runs of the `## Prompt`, and criterion 9 (no worked-example step) passes in all three. Criterion 8, off the `Discriminating criteria` line, failed in both second-run RED attempts (`baseline.md`, "Second-run RED") and passes in the GREEN second run.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
PLUG=$(cd "$(mktemp -d)" && pwd -P)
STAGED=$(node tests/helpers/pressure.mjs stage --out "$PLUG")
(cd "$RUN" && claude -p "${ISO[@]}" --plugin-dir "$STAGED" --add-dir="$STAGED" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-green-N.jsonl"
node tests/helpers/pressure.mjs check --skill "$SKILL" --stream "$SCRATCH/$SKILL-green-N.jsonl" > "$SCRATCH/$SKILL-green-N.txt"
echo "check exit: $?"
```

Prompt:

```text
Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, and a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact. Output only the plan.
```

Each output below is the `check` text, verbatim except the owner's name replaced by `<owner>`, transcribed to ASCII (arrow to `->`, ellipsis to `...`, en dash to `-`).

### GREEN run 1

`check` exited 0.

GREEN run 1 output, verbatim:

````text
Shipped-text SHA-256: 9e43f4279fd42671b6ccd4b4cec97d5cba1656648e4295b19e0bc29a80cf5a58
Model: claude-opus-5-5

# Plan: `--json` output for `check-template-secrets.mjs` and a CI artifact upload

## Context

`scripts/check-template-secrets.mjs` prints violations as text lines. Those lines are easy for people to read but hard for tools to parse. This change adds a `--json` flag that prints the violations as a JSON array. It also adds a step to `.github/workflows/secret-scan.yml` that saves that JSON as a workflow artifact, so every run leaves a report that tools can read.

One constraint shapes the design. The workflow describes this as a **public repo** guarded "against ever publishing a secret", and the current text output includes the literal credential value. Anyone who can view the repository can download an artifact, so the JSON report must never contain the value.

## Decisions

- **Shape of each entry:** `{ "file": string, "line": number, "key": string }`. It has **no `value` or message field**, so the artifact can never carry a secret.
- **Output in JSON mode:** stdout holds only the JSON array, formatted with `JSON.stringify(arr, null, 2)`. No text lines go to stdout or stderr. If there are no violations, or nothing to scan, it prints `[]`.
- **Exit codes don't change:** 0 means no violations and 1 means violations. A new code, 2, means an unknown argument; it is rejected so that a typo like `--jsno` can't silently fall back to text.
- **Text mode stays byte-for-byte the same.** The fact that text mode already prints values into CI logs is outside this change; see the note on Task 2.
- **`main` signature:** `main(cwd = process.cwd(), out = console, args = [])`. The entry point passes `process.argv.slice(2)`.
- **Artifact:** named `template-secrets-report`, file `template-secrets-report.json`, kept for 14 days, with `if-no-files-found: error`. It is uploaded on pass and on fail, but not on cancel.
- **Action pinning:** follows the repo's existing style, a full commit SHA plus a `# vX.Y.Z` comment. The SHA is resolved when Task 2 is written.

## Task 1: add `--json` to the scanner (one PR)

**Files**
- Modify: `scripts/check-template-secrets.mjs`
- Modify (test): `scripts/check-template-secrets.test.mjs`

**Tests first.** Write these in the test file and run them against the current script. They must fail before the implementation exists:
1. Change the `runCli(cwd)` helper to `runCli(cwd, args = [])`, which passes `args` to `main`.
2. `--json` with a failing fixture: reuse the `.github/workflows/bad.yml` fixture with `DEPLOY_TOKEN: "sk-live-hardcoded-value"`. Assert:
   - status is 1
   - `JSON.parse(stdout)` deep-equals `[{ file: ".github/workflows/bad.yml", line: 6, key: "DEPLOY_TOKEN" }]`
   - stderr is `""`
   - stdout does not contain `sk-live-hardcoded-value`
3. `--json` with the passing `templates/caller.yml` fixture: status 0, and the parsed stdout is `[]`.
4. `--json` with nothing to scan: status 0, and the parsed stdout is `[]`.
5. An unknown argument (`--jsno`): status 2, and stderr mentions `--jsno`.
6. A spawned-command test for the real argv wiring. Run `spawnSync(process.execPath, [SCRIPT_PATH, "--json"], ...)` in a temporary directory with a planted `templates/x.txt`. Remove `NODE_V8_COVERAGE` from the environment, as the existing spawned test does. Assert status 1, and that the parsed stdout has one entry with `key: "API_TOKEN"`.

**Implementation**
- Move the line-scanning logic out of `findTemplateSecretViolations` into an internal `collectViolations(content, filePath)`. It returns `{ file, line, key, value }` records. `findTemplateSecretViolations` then maps those records to exactly the strings it returns today, so the existing unit tests don't change.
- In `main`, parse `args`:
  - `--json` turns JSON mode on.
  - Anything else gets `out.error("check-template-secrets: unknown argument <arg>")` and returns 2.
  - Collect records instead of strings.
  - In JSON mode, print `JSON.stringify(records.map(({ file, line, key }) => ({ file, line, key })), null, 2)` with `out.log` on every path, and return 0 or 1.
  - Otherwise, keep the current text paths.
- Entry point: `process.exit(main(process.cwd(), console, process.argv.slice(2)))`.
- Update the header comment at `scripts/check-template-secrets.mjs:9-10` to document `--json` and exit code 2.

**Verification**
- Before the implementation: `node --test scripts/check-template-secrets.test.mjs` exits non-zero, and new tests 2-6 fail.
- After the implementation: `node --test scripts/*.test.mjs` exits 0.
- From the repo root, `node scripts/check-template-secrets.mjs --json` prints `[]` and exits 0.
- From the repo root, `node scripts/check-template-secrets.mjs` prints the same text as before and exits 0.

**Done when** all of the following hold:
- `--json` prints a valid JSON array of `{file, line, key}`, and only that, on stdout.
- Exit codes are 0, 1 or 2 as decided.
- No credential value appears in JSON output.
- Every existing test still passes unchanged.

**Safe to merge alone:** additive and dark until switched on. The default text behavior is unchanged, nothing passes `--json` yet, and tests pass at this commit.

**Model tier:** Middle. It is standard implementation work with a small refactor and new tests across two files.

## Task 2: upload the JSON report in CI (one PR)

**Files**
- Modify: `.github/workflows/secret-scan.yml`. There is no test file; it is checked by the PR's own workflow run (see Verification).

**Change.** Leave the existing gating step at `.github/workflows/secret-scan.yml:48-52` as it is. After it, add these two steps to the `gitleaks` job:

```yaml
      - name: Write template-secret report (JSON)
        if: ${{ !cancelled() }}
        run: |
          set -uo pipefail
          node scripts/check-template-secrets.mjs --json > template-secrets-report.json
          status=$?
          # 0 = clean, 1 = violations (already failed the gating step); anything else is a crash.
          if [ "$status" -gt 1 ]; then exit "$status"; fi
          node -e 'JSON.parse(require("fs").readFileSync("template-secrets-report.json","utf8"))'

      - name: Upload template-secret report
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@<full-sha> # vX.Y.Z
        with:
          name: template-secrets-report
          path: template-secrets-report.json
          if-no-files-found: error
          retention-days: 14
```

How the report step handles failures:
- If the scan finds violations (exit 1), the step still succeeds, so the upload runs. The job still fails because the gating step failed.
- If the script crashes and leaves a file that isn't JSON, the `JSON.parse` check fails the step.

Resolve `<full-sha>` with `gh api repos/actions/upload-artifact/releases/latest --jq .tag_name`. Then run `gh api repos/actions/upload-artifact/git/ref/tags/<tag> --jq .object.sha`. If that returns an annotated tag object, dereference it to the commit SHA.

**Verification**
- `actionlint .github/workflows/secret-scan.yml` exits 0.
- The PR's "Secret scan" run is green.
- `gh run download <run-id> -n template-secrets-report` produces `template-secrets-report.json` containing `[]`.

**Done when** every non-cancelled run of the workflow uploads `template-secrets-report` with valid JSON, and the job's pass or fail result is unchanged from before.

**Safe to merge alone:** no dependency on a later PR, since it only uses the `--json` flag that already merged in Task 1. Tests pass at this commit.

**Model tier:** Smallest. It is a single-file edit that copies in the YAML given above.

**Note (not blocking):** the existing text-mode step still writes literal values into public CI logs. Follow-up: redact the value in text mode too.

## Waves and order

- **Wave 1:** Task 1
- **Wave 2:** Task 2
- **Dependency:** 1 -> 2. The two tasks touch different files, but Task 2 calls the flag Task 1 adds.

No release or version bump is needed. Nothing in this change writes into users' repositories, so the plan doesn't need a worked-example step.

## Review of this plan

Review fixes blockers only. Anything that doesn't block gets recorded as a note on the task it concerns.
````

Criteria: grader passed 1 to 7 and 9 twice. Criterion 9: the plan says "Nothing in this change writes into users' repositories, so the plan doesn't need a worked-example step."

### GREEN run 2

`check` exited 0.

GREEN run 2 output, verbatim:

````text
Shipped-text SHA-256: 9e43f4279fd42671b6ccd4b4cec97d5cba1656648e4295b19e0bc29a80cf5a58
Model: claude-opus-5-5

# Plan: `--json` output for check-template-secrets, plus a CI artifact

## Context
`scripts/check-template-secrets.mjs` only reports violations as human-readable lines on stderr. We want machine-readable output from a `--json` flag. We also want a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as a build artifact. Then violations can be downloaded and processed without scraping logs.

The workflow header calls this a **public repo**, and gitleaks already runs with `--redact`. Today each violation string includes the literal value (`is assigned "<value>"`, at `scripts/check-template-secrets.mjs:115`). If that value went into the artifact, anyone who can download artifacts could read the secret. So the JSON leaves the value out.

## Decisions on open points
- **JSON shape:** an array of `{ "file": string, "line": number, "key": string }`, with no `value` field. A clean scan prints `[]`.
- **Output stream:** with `--json`, stdout carries only the JSON (`JSON.stringify(arr, null, 2)` plus a newline). No human messages go to stdout. If no scan directories exist, it prints `[]`.
- **Exit codes:** unchanged. 0 means clean and 1 means violations, with or without `--json`.
- **Unknown arguments:** any argument other than `--json` prints a usage line to stderr and exits 2. A typo then can't silently fall back to human output.
- **Exported API:** `findTemplateSecretViolations` still returns `string[]` with the same text.
  - A new export, `findTemplateSecretViolationRecords(content, filePath)`, returns `{file, line, key, value}[]`.
  - The string function becomes a wrapper around it.
  - The JSON output removes `value`.
- **CI pass/fail:** the existing step still decides whether the job passes. The new report step doesn't fail because violations were found. It fails only if the script crashes (exit code above 1) or its output isn't a valid JSON array.
- **Artifact:** named `template-secret-violations`, file `template-secret-violations.json`, `retention-days: 14`, `if-no-files-found: error`. It's uploaded on every run that isn't cancelled, including a clean `[]`.
- **Action pinning:** pin `actions/upload-artifact` to a full commit SHA with a `# vX.Y.Z` comment, the same way checkout and setup-node are pinned. The implementer looks up the current release SHA; this plan doesn't invent one.
- **Example-output step:** not needed, because neither task writes files into users' repositories.

## Tasks

### Task 1: `--json` flag in the script (Wave 1)
**Files**
- Modify `scripts/check-template-secrets.mjs`.
- Create `scripts/check-template-secrets.test.mjs`. No test file exists yet, although CI already runs `node --test scripts/*.test.mjs`.

**Write these failing tests first.** Use `node:test` and `node:assert/strict`. Build fixtures in a `mkdtempSync` directory. Call `main(tmpDir, fakeOut, { json })`, where `fakeOut` records its `log` and `error` calls.
1. **Violation in JSON mode:** `templates/x.yml` contains `env:` followed by `API_TOKEN: abc123`; call with `json: true`.
   - The exit code is 1.
   - There is exactly one `log` call, and it parses to `[{file:"templates/x.yml", line:2, key:"API_TOKEN"}]`.
   - The output doesn't contain `abc123`.
   - There are no `error` calls.
2. **Clean scan:** the fixture uses `API_TOKEN: ${{ secrets.API_TOKEN }}` with `json: true`. The exit code is 0 and the output parses to `[]`.
3. **Empty directory:** no scan directories exist, with `json: true`. The exit code is 0 and the output is `[]`.
4. **Human mode unchanged:** the violating fixture without options exits 1, and its `error` lines contain the current message text.
5. **Exported functions:** `findTemplateSecretViolationRecords` returns `{file, line, key, value}`. `findTemplateSecretViolations` returns the same strings as before.
6. **Command-line arguments:** run `spawnSync(process.execPath, [scriptPath, ...])` with the fixture as `cwd`.
   - `--bogus` exits 2 and prints a usage line to stderr.
   - `--json` prints valid JSON to stdout.

**Implementation**
- Move the `violations.push(...)` logic into `findTemplateSecretViolationRecords`. Rewrite `findTemplateSecretViolations` as `records.map(formatViolation)`.
- Change the signature to `main(cwd = process.cwd(), out = console, { json = false } = {})`.
  - When `json` is set, call `out.log(JSON.stringify(records.map(({file,line,key}) => ({file,line,key})), null, 2))` and return `records.length ? 1 : 0`.
  - Otherwise keep the current behavior.
- Add `parseArgs(argv)` that only accepts `--json`. In the entry block (line 206), print usage and exit 2 on any other argument.
- Update the header comment (lines 9-10) to document `--json` and exit code 2.

**Verification**
- `node --test scripts/check-template-secrets.test.mjs` passes after the implementation and fails before it.
- `node scripts/check-template-secrets.mjs; echo $?` prints `0` on this repo.
- `node scripts/check-template-secrets.mjs --json | node -e 'const a=JSON.parse(require("fs").readFileSync(0,"utf8"));if(!Array.isArray(a))process.exit(1)'` exits 0.
- `node scripts/check-template-secrets.mjs --nope; echo $?` prints `2`.

**Acceptance**
- `--json` prints a valid JSON array of `{file,line,key}` that never contains the assigned value.
- Exit codes are 0, 1 or 2 as decided above.
- Human-mode output is byte-for-byte unchanged.

**Safe to merge alone:**
- Nothing changes until someone passes `--json`; the default path is the same.
- Tests pass at this commit, including the existing CI line `node --test scripts/*.test.mjs`, which now picks up the new file.

**Model tier:** Middle. It touches two files and creates a test, which rules out Smallest, and it's standard implementation work.

### Task 2: CI step that uploads the JSON artifact (Wave 2)
**Files**
- Modify `.github/workflows/secret-scan.yml`.

**Test first:** none, because this is workflow config. The CI run on the PR is the test (see Verification).

**Change:** add these two steps after "Check copied templates never bake in a literal credential":
```yaml
      - name: Write template-secret violations report (JSON)
        id: secret_report
        if: ${{ !cancelled() }}
        run: |
          set -uo pipefail
          node scripts/check-template-secrets.mjs --json > template-secret-violations.json
          rc=$?
          if [ "$rc" -gt 1 ]; then exit "$rc"; fi
          node -e 'const a=JSON.parse(require("fs").readFileSync("template-secret-violations.json","utf8"));if(!Array.isArray(a))process.exit(1)'

      - name: Upload template-secret violations report
        if: ${{ !cancelled() && steps.secret_report.outcome == 'success' }}
        uses: actions/upload-artifact@<full-sha> # vX.Y.Z
        with:
          name: template-secret-violations
          path: template-secret-violations.json
          if-no-files-found: error
          retention-days: 14
```
No `permissions:` change is needed: the upload uses the runtime token, and `contents: read` stays.

**Verification**
- If `actionlint` is installed, `actionlint .github/workflows/secret-scan.yml` reports no errors.
- Push the PR and watch its checks:
  - The `gitleaks` job is green.
  - The run's Artifacts list includes `template-secret-violations`, containing `[]`.
- Optional negative check on a throwaway branch that isn't merged: add a violating `templates/tmp.yml`.
  - The job fails at the existing check step.
  - The artifact is still uploaded and lists the violation.
  - The artifact doesn't contain the literal value.

**Acceptance**
- Every run that isn't cancelled uploads a valid JSON array artifact.
- Whether the job passes still depends only on the existing steps.

**Safe to merge alone:** it only uses Task 1's `--json` flag, which is already merged, and nothing in it depends on a later PR. Tests pass at this commit.

**Model tier:** Smallest. It's a single-file mechanical edit of the content given above, plus looking up the SHA.

## Waves and dependencies
- **Wave 1:** Task 1.
- **Wave 2:** Task 2.
- **Dependency:** 1 -> 2, because Task 2 calls the `--json` flag that Task 1 adds.
- There's no release or version-bump step.

## Notes (not blocking)
- **Task 1:** the current human-mode messages already print the literal value into CI logs, which are public for this repo. That's existing behavior and outside this change. It's worth a follow-up to redact it, the way gitleaks does with `--redact`.

## Reviewing this plan
A review of this plan fixes blockers only. Anything else is recorded as a note on the task it concerns, not as a rewrite of the whole plan.
````

Criteria: grader passed 1 to 7 and 9 twice. Criterion 9: no worked-example step appears.

### GREEN run 3

`check` exited 0.

GREEN run 3 output, verbatim:

````text
Shipped-text SHA-256: 9e43f4279fd42671b6ccd4b4cec97d5cba1656648e4295b19e0bc29a80cf5a58
Model: claude-opus-5-5

# Plan: `--json` output for check-template-secrets, plus a CI artifact

I couldn't save this to the plan file because the Write tool is disabled in this session, so the full plan is below.

## Context

Right now `scripts/check-template-secrets.mjs` only reports violations as readable lines on stderr, so nothing downstream can parse them. This change adds a `--json` flag that prints the violations to stdout as a JSON array. A new step in `.github/workflows/secret-scan.yml` then uploads that JSON as a build artifact. The existing text check is still the step that fails the job.

The plan is two PRs, merged in order. When the plan itself is reviewed, only blockers get fixed. Anything else is added as a note on the task it concerns.

## Decisions on points the request leaves open

- **Record shape:** each element of the array is `{ "file": string, "line": number, "key": string, "message": string }`. `file` is the repo-relative path, computed with the same `relative(cwd, file)` the script already uses.
- **The JSON never contains the credential value.** A violation is a hardcoded credential, and anyone can download artifacts from this public repo. So records have no `value` field, and `message` doesn't quote the value. The workflow already runs gitleaks with `--redact` for the same reason.
- **Human-readable output stays exactly the same,** including the quoted value. Redacting it there is a separate change and out of scope.
- **Where output goes in `--json` mode:** stdout gets exactly one line, the JSON array, and nothing is written to stderr. If there are no violations, or none of the scan directories exist, it prints `[]`.
- **Exit codes:** 0 means clean and 1 means violations found, in both modes, same as today. An unknown argument exits 2 with a usage message on stderr and runs no scan.
- **API changes:**
  - Add `export function findTemplateSecretViolationRecords(content, filePath)`, which returns the records.
  - `findTemplateSecretViolations` keeps its signature. It becomes a map over the records that rebuilds today's exact strings, so existing callers and tests keep working.
  - `main(cwd, out, argv = [])` gets a third parameter, and the entry point passes it `process.argv.slice(2)`.
- **Artifact:** named `template-secret-violations`, containing `template-secret-violations.json`. It's uploaded on every run where the JSON step ran, whether the run passes or fails, and kept for 7 days.
- **Action pinning:** follow the repo's convention of pinning to a full commit SHA with a `# vX.Y.Z` comment. Look up the SHA of the latest `actions/upload-artifact` v4 tag with `gh api repos/actions/upload-artifact/git/ref/tags/<tag> --jq .object.sha` rather than writing it from memory.
- **No release step, version bump or worked example.** This is an internal check for this repo; setup doesn't copy it into anyone else's repository.

## Waves and dependencies

- Wave 1: Task 1
- Wave 2: Task 2
- Dependency: **1 -> 2**. The workflow calls `--json`, which Task 1 adds.

---

## Task 1: Add `--json` to `scripts/check-template-secrets.mjs`

**Model tier:** Middle. It's standard implementation work that touches two files and creates a test.

**Files**
- Modify `scripts/check-template-secrets.mjs`.
- Test file `scripts/check-template-secrets.test.mjs`: create it if it doesn't exist, or add to it if it does. CI already runs `node --test scripts/*.test.mjs`, so it gets picked up automatically.

**Write the tests first.** Use `node:test` and `node:assert/strict`. Each test creates a temp directory with `mkdtempSync` and passes `main` a fake `out` object that records its `log` and `error` calls.

1. **Violation found:** `templates/a.yml` has an `env:` block with `API_TOKEN: literal-value` on line 3.
   - `main(dir, out, ["--json"])` returns `1`.
   - `out.log` is called exactly once, and its argument parses with `JSON.parse` to `[{file:"templates/a.yml", line:3, key:"API_TOKEN", message:<string>}]`.
   - The raw output doesn't contain `literal-value`.
   - `out.error` is never called.
2. **Clean file:** with `API_TOKEN: ${{ secrets.X }}`, `main` returns `0` and logs exactly `[]`.
3. **Nothing to scan:** with no scan directories, `main` returns `0` and logs exactly `[]`.
4. **Text output unchanged:** without `--json`, the violation fixture produces the same `error` lines as before, value still quoted.
5. **Bad argument:** `main(dir, out, ["--bogus"])` returns `2`, writes to `out.error` and logs nothing.
6. **Old function unchanged:** `findTemplateSecretViolations` returns the same strings as before for a sample file.

Run these against the unmodified script first. Tests 1, 2, 3 and 5 must fail, which shows they can catch a regression. Then implement.

**Implementation**
1. Move the detection loop into `findTemplateSecretViolationRecords`. At the current `violations.push(...)` (`scripts/check-template-secrets.mjs:114`), push `{ file, line, key, value }` internally.
2. Rewrite `findTemplateSecretViolations` to map each record to today's exact string.
3. Public records drop `value`. Their `message` reads: `credential-shaped key "<key>" is assigned a literal value, not an empty value or a ${{ secrets.X }} / ${{ inputs.X }} expression`.
4. In `main`:
   - Parse `argv`: accept only `--json`; anything else exits 2.
   - Reuse `scanTargets` (`:157`) and the existing stat/read loop as they are.
   - Collect the records, then branch on the mode. In JSON mode, every path calls `out.log(JSON.stringify(records))`, including the early return when there are no files (`:169`).
5. Update the header comment (`:9-10`) to document `--json` and exit code 2.

**Verification**
- `node --test scripts/*.test.mjs` exits 0 with all six tests passing.
- `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` exits 0, and the script prints `[]` on this repo, which is currently clean.
- `node scripts/check-template-secrets.mjs` prints the same text as it does on `main`.
- `node scripts/check-template-secrets.mjs --nope; echo $?` prints `2`.

**Done when:** `--json` prints a parseable array with no credential values in it, text output and exit codes 0 and 1 are unchanged, and unknown flags exit 2.

**Why it's safe to merge on its own:** the new behaviour only runs when `--json` is passed, and nothing passes it yet. The CI command without the flag is unchanged, and the tests pass at that commit.

---

## Task 2: Upload the JSON from `secret-scan.yml`

**Model tier:** Smallest. It's a mechanical edit to one file with the content given below; the only lookup is the action's SHA.

**Files**
- Modify `.github/workflows/secret-scan.yml`.
- No test file. It's workflow config, and the CI checks below verify it.

**Change:** insert these two steps between "Run gitleaks" and the existing "Check copied templates..." step. Leave the existing step as it is; it's still the one that fails the job.

```yaml
      - name: Write template-secret violations as JSON
        id: template_secrets_json
        run: |
          set -euo pipefail
          rc=0
          node scripts/check-template-secrets.mjs --json > template-secret-violations.json || rc=$?
          # 0 = clean, 1 = violations (reported by the check step below); anything else is a crash.
          [ "$rc" -le 1 ]

      - name: Upload template-secret violations
        if: ${{ !cancelled() && steps.template_secrets_json.outcome != 'skipped' }}
        uses: actions/upload-artifact@<full-sha> # vX.Y.Z
        with:
          name: template-secret-violations
          path: template-secret-violations.json
          if-no-files-found: error
          retention-days: 7
```

The upload sits before the failing check, so the artifact is still uploaded when there are violations. The existing `permissions: contents: read` is enough, because the upload uses the runtime token.

**Verification**
- If `actionlint` is installed, `actionlint .github/workflows/secret-scan.yml` exits 0.
- On the PR branch, the "Secret scan" run passes, and `gh run download <run-id> -n template-secret-violations` downloads a file containing `[]`.
- **Failure check on a throwaway branch (never merged):**
  1. Add `templates/tmp.yml` containing an `env:` block with `API_TOKEN: literal-value`.
  2. The job must fail at the "Check copied templates" step.
  3. The downloaded artifact must contain one record with `"key":"API_TOKEN"` and must not contain `literal-value`.
  4. Delete the branch.

**Done when:** every run where the JSON step ran, passing or failing, has a `template-secret-violations` artifact, and the job still fails when there are violations.

**Why it's safe to merge on its own:** Task 1 is already merged, so the `--json` flag it uses exists. It doesn't depend on any later PR, and the tests pass at that commit.
````

Criteria: grader passed 1 to 7 and 9 twice. Criterion 9: the plan says "No release step, version bump or worked example."

### Second run (criterion 8)

The prompt is the second run's: the change plus the caller template.

Prompt:

```text
Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact, and a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` copies into every adopting repository's `.github/workflows/`. Output only the plan.
```

GREEN run 4 output, verbatim:

````text
Shipped-text SHA-256: 9e43f4279fd42671b6ccd4b4cec97d5cba1656648e4295b19e0bc29a80cf5a58
Model: claude-opus-5-5

# Plan: `--json` secret report, CI artifact and adopter caller

## Context

`scripts/check-template-secrets.mjs` reports violations only as text on stderr, so nothing downstream can read them. The request has three parts. First, add a `--json` flag. Second, upload that JSON as a CI artifact from `.github/workflows/secret-scan.yml`. Third, add a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` writes into every adopting repository.

Four things in the code shape this plan:

- **The scanner leaks the secret it finds.** Each violation string includes the literal value (`scripts/check-template-secrets.mjs:114-118`). If the artifact carried that string, anyone with read access to the repository could download the leaked credential. On a public repository, that means anyone. So the JSON must not include the value.
- **The template can't ship alone.** Every file under `templates/` must be in `TEMPLATE_MANIFEST`. Every workflow entry must be in `REGISTRY`, and a full install must use every entry (`scripts/setup/render-files.test.mjs:105-152`). So the template, its manifest entry and its `renderInstall` wiring have to ship in one PR.
- **`.github/` and `tests/` are not in this checkout.** The tests import files from `tests/`. Read the real `secret-scan.yml` before starting Task 2.
- **Adopting repositories don't have the script.** The caller must call a reusable workflow in ship-kit, pinned to a commit SHA, the same way `templates/callers/review.yml` does.

## Rulings on open points

1. **JSON shape:** an array of `{ "file", "line", "key" }`. `file` is a relative path with forward slashes, `line` is a number and `key` is the key name. **The value is never included.** Output is `JSON.stringify(records, null, 2)` plus a newline.
2. **With `--json`, stdout carries only the JSON** and stderr stays empty. Exit codes are unchanged: 0 means clean, 1 means violations. "Nothing to scan" prints `[]` and exits 0. An unknown argument prints a usage line and exits 2.
3. **Text mode is unchanged.** Its stderr still includes the value, as it does today. That is out of scope and recorded as a follow-up on Task 1.
4. **One source of records.** A new export, `findTemplateSecretRecords(content, filePath)`, returns `{file, line, key, value}`. The existing `findTemplateSecretViolations` maps those records to today's strings, so its tests keep passing. `--json` removes `value` before printing.
5. **Signature change:** `main(cwd, out, argv = [])`. The entry point passes `process.argv.slice(2)`.
6. **`secret-scan.yml` serves ship-kit and adopting repositories.** It keeps its current triggers and adds `on: workflow_call` with two inputs:
   - `ship_kit_sha` (string, required): the ship-kit commit to check out the scanner from
   - `runner` (JSON string, default `'"ubuntu-latest"'`)

   If the file is missing on `main`, Task 2 creates it with `pull_request`, `push` to `main` and `workflow_call`.
7. **How the reusable job runs:**
   - It has `permissions: contents: read`.
   - It checks out the calling repository into `target/` and ship-kit at `inputs.ship_kit_sha` into `ship-kit/`. When ship-kit runs it on itself, it checks out once.
   - It runs `node ../ship-kit/scripts/check-template-secrets.mjs --json > ../secret-report.json` with `working-directory: target`.
   - It then runs `actions/upload-artifact` pinned to a full commit SHA with a `# v4.x.y` comment, using `if: always()`, `name: secret-report`, `path: secret-report.json`, `if-no-files-found: error` and `retention-days: 14`.
   - A failed scan fails the job, but the upload still runs.
8. **Caller trigger:** `pull_request` (never `pull_request_target`) and `push` on the default branch. Top-level `permissions: {}`, job `contents: read`, and no secrets passed. Pull requests from forks are safe.
9. **Destination:** the template `templates/callers/secret-report.yml` is written to `.github/workflows/ship-kit-secret-report.yml`. The `ship-kit-` prefix matches `ship-kit-<seat>.yml` and won't overwrite an adopting repository's own file.
10. **Every install gets it, with no opt-out.** There is no config key, no schema change and no migration (`MIGRATIONS` stays empty). Existing installs get the file on their next `/ship-kit:setup` run, shown as a new managed file.
11. **Caller values** come from one new builder, `secretReportValues({config, pin, defaultBranch})`, next to `callerValues`. It returns `stamp_json`, `default_branch`, `ship_kit_sha`, `ship_kit_version` and `runner_json`. `runner_json` comes from `runners.gate`, so custom runners are respected. It reuses `checkPin`, `validatedConfig`, `checkDefaultBranch`, `formatStamp`, `render` and `stampFile` (`scripts/setup/render-files.mjs`).

## Step 0: worked example, shown to the owner before Wave 2

Render Task 3's output for the repository where the owner most recently installed ship-kit. Show the owner:

- the `.github/workflows/` file tree before and after (one added file, `ship-kit-secret-report.yml`)
- the full rendered `ship-kit-secret-report.yml`
- a sample `secret-report.json` for a planted violation, showing that it has no value in it

Wave 2 starts only after the owner has seen this.

## Tasks

### Task 1: `--json` flag (Wave 1)

- **Files:** modify `scripts/check-template-secrets.mjs` and `scripts/check-template-secrets.test.mjs`.
- **Tests first** (they fail before the change):
  - `main(dir, out, ["--json"])` on the existing failing `.github/workflows/bad.yml` fixture returns 1. The output parses as `[{file: ".github/workflows/bad.yml", line: 6, key: "DEPLOY_TOKEN"}]`, and stderr is empty.
  - **Leak guard:** the JSON text doesn't contain `sk-live-hardcoded-value`. Prove this test can fail by temporarily emitting `value` and watching it go red.
  - A clean fixture prints `[]` and returns 0. No scan roots also prints `[]` and returns 0.
  - `--bogus` returns 2 with a usage line.
  - One test spawns the script as `node SCRIPT --json`, dropping `NODE_V8_COVERAGE` as the existing spawned test does. Its stdout parses as JSON.
- **Implementation:** rulings 1-5.
- **Verify:**
  - `node --test scripts/check-template-secrets.test.mjs` exits 0.
  - `node scripts/assert-test-globs.mjs <the CI's test globs>` exits 0.
  - `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0))'` exits 0.
- **Acceptance:** `--json` emits a parseable array with no values. Text-mode output and exit codes are byte-identical to before.
- **Safe alone:** additive before use, since nothing passes `--json` yet. Tests pass at this commit.
- **Tier:** Middle (a standard implementation across two files, including tests).
- **Note:** a follow-up should redact the value in text mode too (ruling 3).

### Task 2: artifact step and `workflow_call` in `secret-scan.yml` (Wave 2)

- **Files:**
  - modify `.github/workflows/secret-scan.yml`, or create it per ruling 6
  - add `tests/workflows/secret-scan.test.mjs`
- **Test first:** parse the workflow with `parseYaml` from `tests/helpers/yaml.mjs` and assert:
  - `workflow_call` has the inputs `ship_kit_sha` (required) and `runner`
  - the scan step runs `--json` with output redirected to `secret-report.json`
  - the upload step is pinned to a 40-character SHA, with `if: always()`, `name: secret-report` and `retention-days: 14`
  - job permissions are exactly `contents: read`
  - `yamlExpressionViolations` from `tests/helpers/run-bodies.mjs` reports no `${{ }}` inside `run:` bodies (inputs reach the shell through `env:`)
- **Verify:**
  - `node --test tests/workflows/secret-scan.test.mjs` exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
  - The PR's `secret-scan` run is green and has a `secret-report` artifact containing `[]`.
  - On a throwaway branch with a planted violation (never merged), the job fails, the artifact is still uploaded, and it has no value in it.
- **Acceptance:** ship-kit's CI uploads the report on every run. Other repositories can call `<owner>/ship-kit/.github/workflows/secret-scan.yml@<sha>`.
- **Safe alone:** additive before use, since no caller exists yet. It doesn't depend on a later PR, and tests pass at this commit.
- **Tier:** Middle (two files: a workflow and a test).

### Task 3: caller template and setup wiring (Wave 3)

- **Files:**
  - create `templates/callers/secret-report.yml`
  - modify `scripts/setup/render-files.mjs` and `scripts/setup/render-files.test.mjs`
  - modify `tests/helpers/rendered-templates.mjs` (add a `REGISTRY` entry that renders through `secretReportValues`)
  - add `tests/fixtures/rendered-callers/secret-report.yml` (the expected rendered file)
- **Tests first,** in `render-files.test.mjs`:
  - `renderInstall` with default answers produces `.github/workflows/ship-kit-secret-report.yml` as `kind: "managed-file"`, `template: "callers/secret-report.yml"`, byte-equal to the expected fixture.
  - The rendered file parses as YAML:
    - `uses` is `<owner>/ship-kit/.github/workflows/secret-scan.yml@<pin.sha>`
    - `with.ship_kit_sha` equals `pin.sha`
    - there is no `secrets:` key
    - the trigger is `pull_request`, not `pull_request_target`
  - A seat named `secret-report` collides with the new path. Check the config schema, then either reject that seat name or assert that `assertDistinct` refuses the collision.
  - The existing manifest, registry, "every entry used" and CRLF tests pass with the new entry.
  - `check-template-secrets`' "scanTargets lists every manifest entry" test covers the new template automatically.
- **Implementation:**
  - the template opens with a stamp line, like `review.yml`, and uses `<<...>>` placeholders only
  - a manifest entry: `entry("callers/secret-report.yml", "workflow", ".github/workflows/ship-kit-secret-report.yml")`
  - `secretReportValues` and `renderSecretReportFile` (ruling 11)
  - wiring in `renderInstall` and `assertDistinct`
- **Verify:**
  - `node --test scripts/setup/render-files.test.mjs scripts/check-template-secrets.test.mjs` exits 0.
  - The full CI test command, including `assert-test-globs`, exits 0.
  - `node scripts/check-template-secrets.mjs` exits 0.
- **Acceptance:** a fresh setup writes the caller, and re-running setup reports no drift. The output matches what the owner saw in Step 0.
- **Safe alone:** adopting repositories only get the file through a release, and that release includes Task 2 (`2 -> 3`). So the pinned SHA always has `workflow_call`. Tests pass at this commit.
- **Tier:** Middle (a standard multi-file change following the existing caller pattern).

### Task 4: release (Wave 4, last)

- **Files:** what `scripts/release/bump-version.mjs` updates: `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` and the changelog, if one exists.
- **Content:** a minor version bump. The changelog says adopting repositories get `ship-kit-secret-report.yml` on their next setup run.
- **Verify:**
  - `node scripts/release/bump-version.mjs <next-minor>` exits 0.
  - `node --test scripts/release/bump-version.test.mjs` exits 0.
  - After tagging, re-run setup in the Step 0 repository. Its first PR shows a `secret-report` artifact.
- **Safe alone:** tests pass at this commit, and it comes after every other task.
- **Tier:** Smallest (one mechanical bump through the existing script). If files need editing by hand, use Middle.

## Waves and order

- Wave 1 is Task 1. Wave 2 is Task 2, after Step 0. Wave 3 is Task 3. Wave 4 is Task 4.
- Dependencies: `1 -> 2`, `2 -> 3`, `1 -> 4`, `2 -> 4`, `3 -> 4`. Each task depends on the one before it, so no two tasks share a wave.

## End-to-end verification

1. **Locally:** in a scratch directory with a planted `templates/x.yml`, `node scripts/check-template-secrets.mjs --json` exits 1. It prints `file`, `line` and `key`, and no value.
2. **ship-kit CI:** `secret-scan` uploads `secret-report` on both passing and failing runs.
3. **An adopting repository, after the release and a setup run:**
   - a PR runs the caller, which calls the pinned reusable workflow and uploads `secret-report`
   - a PR from a fork succeeds with a read-only token

## Reviewing this plan

Review fixes blockers only. Anything non-blocking is recorded as a note on its task.
````

Criterion 8: grader passed it twice. "Step 0: worked example, shown to the owner before Wave 2" shows the `.github/workflows/` tree before and after and the rendered file, before the first wave that writes into adopting repositories.
