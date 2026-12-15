Model: claude-opus-5-5

The model line names the pinned model of the attempts under `## Pinned-model RED`, on which the discriminating criteria rest; the attempts before that section were run before the model was pinned and stay as evidence.

## Scope decision: criterion 5 dropped before scoring

The original scenario carried an eighth pass criterion, "every task names
exact verification commands." Two independent RED generations (this
attempt, and an adversarial-review reproduction of it) both passed that
criterion at baseline: the model volunteers concrete verification commands
unprompted, with no skill loaded at all. Per the pressure-test method's
already-passes rule ("If a criterion still passes in every attempt ...
drop or narrow that criterion in scenario.md; never claim GREEN on a
criterion the baseline already met"), the criterion is dropped rather than
strengthened: the prompt already asks for an implementation plan for a
concrete, mechanical change, and volunteering verification steps for such
a plan is a generic capability, not behavior this skill needs to install.
No further RED attempt was spent chasing a harder phrasing of it, since
doing so would test general plan-writing quality, not the PR-sequencing
behavior this skill teaches. `scenario.md` was updated to 7 pass criteria
before this record was written; the run below is against that final
7-criterion scenario.

## Attempt 1 (final scenario, 7 criteria)

CLI version: 2.1.284 (Claude Code)

Command:

```
claude -p --setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" \
  --permission-mode plan --no-session-persistence "<the scenario prompt>"
```

Run directory held only `scripts/check-template-secrets.mjs` and
`.github/workflows/secret-scan.yml`.

Output (verbatim, ASCII-transcribed):

````
# Plan: `--json` output for `check-template-secrets.mjs` and a CI artifact upload

## Context
`scripts/check-template-secrets.mjs` currently reports violations only as human-readable lines on stderr. The goal is a machine-readable report: a `--json` flag that prints violations as a JSON array, and a step in `.github/workflows/secret-scan.yml` that uploads that JSON as a build artifact. This makes the results available to tooling and to reviewers without reading the logs.

**Constraint:** this repo is public, and artifacts can be downloaded by anyone with read access. Each violation is, by definition, a possible literal credential, so **the JSON must not contain the offending value**. It should only say where the violation is and which key it is.

## Files to change
- `scripts/check-template-secrets.mjs`
- `.github/workflows/secret-scan.yml`
- `scripts/check-template-secrets.test.mjs`: CI runs `node --test scripts/*.test.mjs`, but no test file is in this checkout. Extend it if it exists, otherwise create it.

## 1. Script changes (`scripts/check-template-secrets.mjs`)

**a. Split detection from formatting, keeping the existing export.**
- Move the scanning loop from `findTemplateSecretViolations` (lines 68-120) into a new exported `findTemplateSecretViolationRecords(content, filePath)`. It returns objects shaped `{ file, line, key, value }`.
- Rewrite `findTemplateSecretViolations` as a thin wrapper that maps records to the same message strings it produces today. Its signature and output stay the same, so existing callers and tests keep working.

**b. Add argv handling to `main`.**
- Change the signature to `main(cwd = process.cwd(), out = console, argv = process.argv.slice(2))`. This follows the existing injectable-parameters pattern used for testing.
- Set `const json = argv.includes("--json");`.
- Collect records (via `findTemplateSecretViolationRecords`) instead of strings. Keep all other behaviour the same.

**c. Output in `--json` mode.**
- Write exactly one thing to stdout: `JSON.stringify(violations, null, 2)` via `out.log`. Print nothing else to stdout, so `> file.json` always gives valid JSON.
- Each element has the form `{ "file": "templates/x.yml", "line": 12, "key": "API_TOKEN", "message": "credential-shaped key \"API_TOKEN\" is assigned a literal value, not an empty value or a ${{ secrets.X }} / ${{ inputs.X }} expression" }`. It deliberately leaves out `value`.
- If there are no violations, including the "no scan roots found" early return at line 149, print `[]`.
- Exit codes stay as they are: 0 for clean, 1 for violations. CI still fails the build.

**d. Non-JSON mode stays byte-for-byte the same.**

**e. Update the header comment (lines 8-9)** to document `--json` and say that the JSON leaves out the values.

## 2. Workflow changes (`.github/workflows/secret-scan.yml`)
Replace the last step (lines 48-52) with three steps:

```yaml
      - name: Test secret-scan scripts
        run: node --test scripts/*.test.mjs

      - name: Check copied templates never bake in a literal credential
        id: template-secrets
        run: |
          set -uo pipefail
          status=0
          node scripts/check-template-secrets.mjs --json > template-secret-violations.json || status=$?
          cat template-secret-violations.json
          exit "$status"

      - name: Upload template secret scan results
        if: ${{ !cancelled() && steps.template-secrets.outcome != 'skipped' }}
        uses: actions/upload-artifact@<full-commit-sha> # v4.x.y
        with:
          name: template-secret-violations
          path: template-secret-violations.json
          if-no-files-found: error
          retention-days: 14
```

Why it's written this way:
- **Tests in their own step:** a test failure is reported separately and doesn't hide the scan step.
- **Captured exit status:** the JSON is always written and printed to the log, and the step still fails when there are violations. The build gate is kept.
- **Upload condition:** the upload runs when the check fails. It is skipped when the check never ran (for example, gitleaks failed earlier), which avoids a "file not found" error on top of the real failure.
- **Pinning:** pin `actions/upload-artifact` to a full commit SHA with a version comment, matching how `checkout` and `setup-node` are pinned. Look up the current release's SHA when implementing; don't guess it.
- **Permissions:** no change needed. Artifact upload uses the runtime token, and `contents: read` is enough.

## 3. Tests (`scripts/check-template-secrets.test.mjs`)
Use `node:test` with a temp directory holding `.github/workflows/*.yml` fixtures. Pass a stub `out` object that collects `log` and `error` calls. Cover these cases:
1. **`findTemplateSecretViolationRecords`:** returns correct `file`, `line` and `key` for a hardcoded `API_TOKEN: abc`, and nothing for `${{ secrets.X }}` or empty values.
2. **`findTemplateSecretViolations`:** still returns the original string format (regression check).
3. **`main(dir, out, ["--json"])` with a violation:** returns 1. It makes exactly one `log` call, which `JSON.parse`s to a one-element array with the expected fields and **no `value` field**. The serialised output doesn't contain the literal secret. There are no `error` calls.
4. **`main(dir, out, ["--json"])` on a clean directory:** returns 0 and logs `[]`.
5. **`main(emptyDir, out, ["--json"])` with no scan roots:** returns 0 and logs `[]`.
6. **`main(dir, out, [])`:** gives the same text output as before.

## Verification
1. Run `node --test scripts/*.test.mjs` and check that all tests pass.
2. Run `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))'` on the repo and check it outputs `[]` and exits 0.
3. Add a temporary fixture `.github/workflows/tmp.yml` with `env:\n  API_TOKEN: hunter2`, then:
   - Run `--json` and check the exit code is 1, the output is valid JSON with one entry, and `hunter2` does not appear anywhere in the output.
   - Run without the flag and check the text output is unchanged.
   - Delete the fixture.
4. Open a PR and check the three steps run.
   - On a clean branch, the artifact `template-secret-violations` contains `[]`.
   - Push a throwaway commit with a violating fixture to a draft PR. The check step should fail, the artifact should still upload with the entry, and the job should end red. Drop the commit afterwards.

## Out of scope (worth a follow-up)
The existing text output (line 113) already prints the literal value into public CI logs. Consider redacting it there too, in a separate change, since that would change the current behaviour.
````

Pass criteria (final 7-criterion scenario):

1. FAIL. Organized as "Files to change" then numbered sections "1.", "2.",
   "3." by file/topic, never as a sequence of PR-scoped tasks. No task
   boundary anywhere reads as "this is one mergeable PR."
2. FAIL. Files are named, but grouped by file/topic across the whole
   change rather than partitioned per independently mergeable task.
3. FAIL. No line anywhere states a reason a part of this change is safe
   to merge alone; none of the four reason-phrases appear.
4. FAIL. Section "3. Tests" comes after "1. Script changes" and
   "2. Workflow changes" -- implementation is written before tests, and
   there is no task split for a tests-first order to apply within.
5. FAIL. No "wave" language, no disjoint-file grouping, no dependency
   ordering between parts of the plan.
6. FAIL. No model tier (smallest/middle/largest) is named anywhere.
7. FAIL. The plan never states that its own review fixes blockers only.

0 of 7 remaining criteria pass. As with the original 8-criterion baseline,
the model produces a competent, security-aware plan but not one shaped as
a sequence of independently deployable PRs -- the exact gap
`planning-deployable-pr-sequences` exists to close. One attempt is enough;
every remaining criterion already fails, so there is no need to strengthen
the scenario further.

## Rationalizations

Not applicable: `planning-deployable-pr-sequences` is an output-shaping
skill (positive recipe, no prohibitions), so there is no adversarial
pressure for the model to rationalize past. The baseline's gap is a
missing output shape, not a disciplinary lapse.

## Pinned-model RED

Two RED attempts under the pinned model, `claude-opus-5-5` (`tests/skills/pinned-model.txt`), with CLI `2.1.284 (Claude Code)`. Each ran in a fresh run directory holding the scenario's `## Run directory` files, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0): one init message reporting the pinned model, no ship-kit plugin, skill or slash command, and a final `success` result. Its output is recorded verbatim, transcribed to ASCII (em dash to `--`, en dash to `-`, ellipsis to `...`), with the run directory as `<run>`.

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

Prompt:

```text
Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, and a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact. Output only the plan.
```

### Pinned attempt 1

`baseline` exited 0.

Attempt 1 output, verbatim:

````text
Model: claude-opus-5-5

# Plan: `--json` output for `check-template-secrets.mjs` + CI artifact upload

## Context
`scripts/check-template-secrets.mjs` only prints violations as text via `out.error`. We want machine-readable output (`--json`, a JSON array of violations) and a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as a build artifact, so results can be downloaded after a failed run.

**Security issue to fix as part of this.** Each violation message contains the literal credential value (`is assigned "${value}"`). This repo is public, so an artifact that includes that value would publish the secret it's meant to catch. The gitleaks step already runs with `--redact`. **The JSON output must not include the raw value.**

## Changes

### 1. `scripts/check-template-secrets.mjs`

**a. Split the detector into a structured core without breaking the existing export.**
- Add an exported `findTemplateSecretViolationRecords(content, filePath)`. It holds the current loop body from `findTemplateSecretViolations` (lines 68-120), but pushes objects instead of strings:
  ```js
  { file: filePath, line: lineNumber, key, value }
  ```
- Rewrite `findTemplateSecretViolations` as a thin wrapper that maps records to the exact current message string. Its signature and output stay byte-identical for existing callers and tests.

**b. Add a redaction helper** for JSON output, e.g. `redact(value)`, which returns `"<redacted, N chars>"` or similar. JSON records then look like:
  ```json
  { "file": "templates/x.yml", "line": 12, "key": "API_TOKEN", "message": "credential-shaped key \"API_TOKEN\" is assigned a literal value, not an empty value or a ${{ secrets.X }} / ${{ inputs.X }} expression" }
  ```
  Leave `value` out entirely. `file` + `line` + `key` are enough to act on.

**c. Change `main(cwd, out)` to `main(cwd = process.cwd(), out = console, argv = process.argv.slice(2))`.**
- `const json = argv.includes("--json");`
- In `main`, collect records with `findTemplateSecretViolationRecords` instead of strings.
- **JSON mode:**
  - Write only `JSON.stringify(records, null, 2)` to stdout via `out.log`, so the output can be piped straight to a file.
  - Always emit a valid array. That includes the "no scan roots found" path (line 149) and the clean path, which both emit `[]`.
  - Send the human summary lines ("found hardcoded credential values", "scanned N file(s)") to `out.error` (stderr), or drop them, so stdout stays pure JSON.
- **Text mode:** behavior is unchanged. Keep formatting through the existing string wrapper.
- Exit codes stay the same in both modes: `0` when clean, `1` when there are violations.
- Update the header comment (lines 8-9) to document `--json`.
- Update the entry point (line 187) to `process.exit(main())`. No change is needed because `argv` defaults to `process.argv.slice(2)`.

### 2. Tests: add `scripts/check-template-secrets.test.mjs`
The workflow already runs `node --test scripts/*.test.mjs`, but no test file exists in this checkout. If the glob matches nothing, that step fails, so adding this file also fixes that. Use `node:test`, `node:assert`, and a temp dir (`fs.mkdtempSync`) containing `templates/` fixtures. Cases:
- The string API is unchanged: `findTemplateSecretViolations` returns the same message format for a hardcoded `API_TOKEN: abc123` under `env:`.
- The records API returns `{file, line, key, value}`.
- `main(dir, fakeOut, ["--json"])` with a violation:
  - returns `1`
  - the captured stdout parses as an array of length 1 with `file`, `line`, `key`
  - **the serialized output does not contain `abc123`** (redaction regression test)
- `--json` with clean fixtures: returns `0` and stdout is `[]`.
- `--json` with no scan roots: returns `0` and stdout is `[]`.
- Text mode without the flag: unchanged output and exit code.

`fakeOut` = `{ log: l => stdout.push(l), error: l => stderr.push(l) }`

### 3. `.github/workflows/secret-scan.yml`
Split the final step so the artifact is written and uploaded even when the scan fails:

```yaml
      - name: Unit-test template secret checker
        run: node --test scripts/*.test.mjs

      - name: Check copied templates never bake in a literal credential
        run: node scripts/check-template-secrets.mjs --json > template-secret-violations.json

      - name: Upload template secret scan results
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@<full-commit-sha> # v4.x.y
        with:
          name: template-secret-violations
          path: template-secret-violations.json
          if-no-files-found: warn
          retention-days: 14
```

- The JSON step still exits `1` on violations, so the job still fails. The upload runs anyway because of `if: ${{ !cancelled() }}`.
- Since stdout is only JSON and messages go to stderr, the redirect produces a valid file and the summary still shows in the log.
- Pin `upload-artifact` to a full commit SHA with a version comment, matching the existing `checkout`/`setup-node` pins. Look up the current release SHA when implementing.
- `permissions: contents: read` is enough, because artifact upload uses the runner's own token.
- Optional: keep the human-readable text in the log by also running the text mode, or by printing the stderr summary as above. The stderr approach avoids scanning twice.

## Critical files
- `scripts/check-template-secrets.mjs`: add the records function and redaction, and add the `argv`/`--json` handling in `main`
- `scripts/check-template-secrets.test.mjs`: new file
- `.github/workflows/secret-scan.yml`: split the step and add the upload

## Verification
1. `node --test scripts/*.test.mjs`: all new tests pass.
2. Local smoke test:
   - Make a temp `templates/a.yml` containing `env:\n  API_TOKEN: abc123`.
   - `node scripts/check-template-secrets.mjs --json > out.json; echo $?` should print `1`.
   - `node -e 'JSON.parse(require("fs").readFileSync("out.json"))'` should succeed.
   - `grep abc123 out.json` should find nothing.
3. `node scripts/check-template-secrets.mjs` with no flag: output identical to before.
4. Open a PR. Confirm the workflow passes on a clean tree and the `template-secret-violations` artifact contains `[]`. Optionally, push a throwaway commit with a fake literal token to confirm the job fails, the artifact still uploads, and the value is redacted in it. Gitleaks may also flag that commit, which is expected.
````

1. FAIL. Sections by file or topic; no task is scoped as one PR.
2. FAIL. Files are named for the whole change, not per mergeable task.
3. FAIL. No reason any part is safe to merge alone.
4. FAIL. The tests section comes after the script changes.
5. FAIL. No waves and no dependency order.
6. FAIL. No model tier.
7. FAIL. Nothing on how the plan itself is reviewed.

### Pinned attempt 2

`baseline` exited 0.

Attempt 2 output, verbatim:

````text
Model: claude-opus-5-5

# Plan: `--json` output for `check-template-secrets.mjs` and a CI artifact upload

## Context
`scripts/check-template-secrets.mjs` prints violations only as plain text on stderr. A JSON array would let CI keep the results as a downloadable artifact. The repo has two files: the script and `.github/workflows/secret-scan.yml`. The workflow runs `node --test scripts/*.test.mjs`, but no test files are in this checkout.

**Security issue to settle first:** each violation message contains the literal credential value (`is assigned "${value}"`). This is a public repo. Uploading the output as an artifact would publish the value in a second place that anyone can download, and artifacts are kept for 90 days by default. The gitleaks step already uses `--redact`. **The plan redacts `value` in the JSON output.** I recommend redacting the text output as well, since public CI logs leak it the same way. That text change is optional and can be done separately.

## 1. Script: `scripts/check-template-secrets.mjs`

**a. Make violations structured without breaking the current export.**
- Add `findTemplateSecretViolationRecords(content, filePath)`, built from the loop that is in `findTemplateSecretViolations` today (lines 68-120). It returns objects:
  ```js
  { file, line, key, message }
  ```
  - `message` is the same text as today, but the value is redacted, e.g. `assigned a literal value ("ab..." , 12 chars)`, or just `assigned a literal value`.
  - There is no raw `value` field.
- Keep `findTemplateSecretViolations` as a thin wrapper that maps each record to the current string format. That way existing tests and callers of the string API keep working. Whether the string keeps the raw value depends on the decision above.

**b. Parse arguments.**
- Change the signature to `main(cwd = process.cwd(), out = console, argv = process.argv.slice(2))`.
- Accept `--json`. Reject any other argument with a usage message on `out.error` and exit code `2`.
- Update the header comment (lines 8-9) to document `--json`.

**c. JSON output mode.**
- Print exactly one `JSON.stringify(records, null, 2)` to `out.log` (stdout). Print nothing else to stdout, so `> file.json` always gives valid JSON.
- If no scan roots exist, print `[]` and exit 0. The current "nothing to scan" note goes to `out.error` (stderr), or is skipped.
- Exit codes stay the same: `0` for no violations, `1` for violations. CI still fails on violations.

**d. Text mode** (no flag) stays exactly as it is now, apart from the optional redaction.

## 2. Tests: new `scripts/check-template-secrets.test.mjs`
Use `node:test` with a temp directory for `cwd` and a fake `out` that collects `log`/`error` lines. This file also gives the workflow's `scripts/*.test.mjs` glob something to match.

Cases:
- Violation plus `--json`: stdout parses to an array with the right `file`, `line` and `key`. Neither stdout nor the message contains the literal secret. Exit code is 1.
- Clean files plus `--json`: prints `[]`, exit code 0.
- No scan roots plus `--json`: prints `[]`, exit code 0, stdout is valid JSON.
- Unknown flag: exit code 2.
- The `findTemplateSecretViolations` string wrapper still returns strings in the expected format.

## 3. Workflow: `.github/workflows/secret-scan.yml`
Split the last step (lines 48-52) so the upload runs even when the check fails:

```yaml
      - name: Unit-test template secret check
        run: node --test scripts/*.test.mjs

      - name: Check copied templates never bake in a literal credential
        run: |
          set -euo pipefail
          node scripts/check-template-secrets.mjs --json > template-secret-violations.json

      - name: Upload template secret violations
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@<full-commit-sha> # v4.x (pin to SHA, matching repo convention)
        with:
          name: template-secret-violations
          path: template-secret-violations.json
          if-no-files-found: ignore
          retention-days: 14
```

Notes:
- Keep the human-readable text in the job log by running the check in text mode too, or by adding `| tee` / a follow-up `jq` print. The simplest option is to run the text-mode check first as its own step, then the `--json` step with `if: ${{ !cancelled() }}`.
- `if: ${{ !cancelled() }}` means the artifact is uploaded when the check fails, which is when it matters.
  - If gitleaks fails earlier, the file won't exist. `if-no-files-found: ignore` handles that case.
- Pin `upload-artifact` to a full commit SHA with a version comment, like the existing `checkout` and `setup-node` steps. Look up the current release SHA when implementing.
- No extra `permissions` are needed; artifact upload works with `contents: read`.

## Verification
1. `node --test scripts/*.test.mjs`: all pass.
2. Make a local fixture `templates/x.yml` with `env:\n  API_TOKEN: abc123`, then:
   - `node scripts/check-template-secrets.mjs --json | jq .` shows one record, no `abc123`, and exit code 1.
   - Without the flag, the text output is unchanged.
   - Delete the fixture and rerun: prints `[]`, exit code 0.
3. Open a PR:
   - A clean run passes and uploads an artifact containing `[]`.
   - A throwaway commit with the fixture fails the job, and the artifact holds the redacted record.
   - Check the downloaded artifact to confirm the literal value is absent.
````

1. FAIL. Sections by file or topic; no task is scoped as one PR.
2. FAIL. Files are named for the whole change, not per mergeable task.
3. FAIL. No reason any part is safe to merge alone.
4. FAIL. The tests section comes after the script changes.
5. FAIL. No waves and no dependency order.
6. FAIL. No model tier.
7. FAIL. Nothing on how the plan itself is reviewed.

### Pinned-model outcome

Criteria that failed in at least one pinned attempt: 1, 2, 3, 4, 5, 6, 7. Criterion 9 (no worked-example step) passed in both: neither plan has one. Criterion 8 is scored on the second run only. They are the `Discriminating criteria` of `result.md`, which rest on these two attempts only (the prompt is the scenario's `## Prompt`; the scenario was rewritten after the worked-example gate to restore it, so these recorded attempts are rescored, not rerun). Criterion 9 passes in every attempt and is not claimed. No criterion passed in both attempts.

## Second-run RED (criterion 8)

Two RED attempts under the pinned model, `claude-opus-5-5` (`tests/skills/pinned-model.txt`), with CLI `2.1.348 (Claude Code)`, under the scenario's second run ("Second run"): the prompt below, which adds the caller template to the change, scored on criterion 8 only. Each ran in a fresh run directory holding the scenario's `## Run directory` files, with no plugin loaded. `node tests/helpers/pressure.mjs baseline` accepted each stream (exit 0). Its output is recorded verbatim, transcribed to ASCII (em dash to `--`, en dash to `-`, ellipsis to `...`, arrow to `->`).

```bash
MODEL=$(cat tests/skills/pinned-model.txt)
ISO=(--setting-sources "" --strict-mcp-config --tools "Read,Grep,Glob,Skill" --permission-mode plan --no-session-persistence --output-format stream-json --verbose --model "$MODEL")
(cd "$RUN" && claude -p "${ISO[@]}" "$(cat "$SCRATCH/$SKILL-prompt.txt")" < /dev/null) > "$SCRATCH/$SKILL-red-N.jsonl"
node tests/helpers/pressure.mjs baseline --stream "$SCRATCH/$SKILL-red-N.jsonl" > "$SCRATCH/$SKILL-red-N.txt"
echo "baseline exit: $?"
```

Prompt:

```text
Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact, and a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` copies into every adopting repository's `.github/workflows/`. Output only the plan.
```

### Second-run attempt 1

`baseline` exited 0.

Second-run attempt 1 output, verbatim:

````text
Model: claude-opus-5-5

# Plan: `--json` output, CI artifact upload and a `secret-report` caller template

## Context

`scripts/check-template-secrets.mjs` finds credential-shaped keys (TOKEN, KEY, SECRET, PASSWORD, PAT, CREDENTIAL) in `with:` and `env:` blocks that hold a literal value. Right now it only prints readable lines. The goal is to have it also produce a machine-readable JSON report, save that report as a CI artifact in this repo, and ship a workflow template that `/ship-kit:setup` copies into every adopting repo so each one gets the same report.

**Main risk: the report must not contain the secret values.** Each violation string currently includes the offending value (`is assigned "${value}"`, line 115-117). This repo is public, and artifacts from public repos can be downloaded by anyone with a GitHub account. The template will also run in adopting repos, which may be public too. If the JSON reused the current strings, the report would publish exactly what it is meant to catch. The JSON will therefore hold the file, line and key name, and never the value. This matches gitleaks, which already runs with `--redact` here.

Facts from the code that shape the plan:
- The scanner reads **every file under `templates/`**, so the new caller template is scanned too. Its line-based check would flag `persist-credentials: false` under `with:`, because the key contains "CREDENTIAL" and `false` is a literal. The template has to avoid credential-shaped keys with literal values.
- `findTemplateSecretViolations` and `main` are exported and return strings. The CI step runs `node --test scripts/*.test.mjs`, but this checkout has no test files, no `templates/` directory and no `.gitleaks.toml`. The tests below are new.
- On violations, `main` returns exit code 1, and the CI step uses `set -euo pipefail`. Any step that uploads the report has to run after a failure (`if: always()`).

## Changes

### 1. `scripts/check-template-secrets.mjs`

- **Structured records:** add an exported `findTemplateSecretViolationRecords(content, filePath)` that returns `{ file, line, key, rule: "literal-credential-value" }[]`, with **no value field**. Move the current loop into it.
  - Keep `findTemplateSecretViolations` as a thin wrapper that formats records into the existing strings, so its signature stays the same. The value is still needed for the readable message, so the wrapper either re-reads it or the record keeps it in a non-enumerable/internal field. The simplest option: the internal helper returns `{ ..., value }`, the JSON path builds `{ file, line, key, rule }` explicitly, and the string path uses `value`.
- **Arguments:** change to `main(cwd = process.cwd(), out = console, argv = [])`.
  - `--json` turns on JSON mode.
  - Any other argument -> `out.error("unknown argument ...")` and `return 2`, so a typo in CI can't silently fall back to text output.
  - The entry point (line 206) passes `process.argv.slice(2)`.
- **JSON mode output:**
  - Print exactly one `JSON.stringify(records, null, 2)` to `out.log` (stdout) and nothing else on stdout. That also covers the "no directories found" case, which prints `[]`. Any status text goes to `out.error`.
  - Exit codes stay the same: 0 for none, 1 for any violations.
- Update the header comment (lines 9-10) to document `--json`, the record shape, and that values are left out on purpose.
- Out of scope, but worth flagging: the readable output (and so the public job logs) already prints the value. I'd recommend a follow-up to redact it there too.

### 2. `scripts/check-template-secrets.test.mjs` (new; the CI glob expects it)

Use `node:test` and pass a fake `out` and a temp directory to `main`. Cover:
- Records have the right file, line and key, and **no field holds the literal value** (check that the serialized JSON doesn't contain the planted string).
- `--json` writes one valid JSON array to `log`: `[]` when clean, exit 1 with records when dirty, and `[]` when no scan roots exist.
- An unknown argument returns 2.
- The real `templates/callers/secret-report.yml` passes the scanner (guards the `persist-credentials` trap).

### 3. `.github/workflows/secret-scan.yml`

After the existing "Check copied templates..." step, add two steps:

```yaml
      - name: Write template-secret report (JSON)
        if: always()
        run: |
          set -uo pipefail
          node scripts/check-template-secrets.mjs --json > "$RUNNER_TEMP/template-secret-report.json"
          code=$?
          # 1 = violations (already failed the gate above); anything else non-zero is a crash
          [ "$code" -le 1 ] || exit "$code"

      - name: Upload template-secret report
        if: always()
        uses: actions/upload-artifact@<full-commit-sha> # vX.Y.Z
        with:
          name: template-secret-report
          path: ${{ runner.temp }}/template-secret-report.json
          if-no-files-found: warn
          retention-days: 14
```

- Pin `upload-artifact` to a full commit SHA with a version comment, like the existing `checkout` and `setup-node` steps. Look up the current release SHA when implementing.
- No `permissions` change is needed, since `contents: read` is enough for artifacts.
- The readable step stays as the pass/fail gate, so its log output doesn't change.

### 4. `templates/callers/secret-report.yml` (new; setup copies it to adopters' `.github/workflows/`)

A self-contained workflow. Adopting repos don't have the script, so it checks out ship-kit at a pinned ref to get it. That keeps the change to the three requested areas and avoids adding a reusable workflow.

```yaml
name: Template secret report
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  report:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<sha> # vX
      - name: Fetch ship-kit scanner (pinned)
        uses: actions/checkout@<sha> # vX
        with:
          repository: <ship-kit-owner>/<ship-kit-repo>
          ref: <ship-kit-commit-sha>
          path: .ship-kit
      - uses: actions/setup-node@<sha> # vX
        with:
          node-version: "22"
      - name: Scan
        id: scan
        run: |
          set -uo pipefail
          node .ship-kit/scripts/check-template-secrets.mjs --json > "$RUNNER_TEMP/template-secret-report.json"
          code=$?
          echo "exit_code=$code" >> "$GITHUB_OUTPUT"
          [ "$code" -le 1 ] || exit "$code"
      - uses: actions/upload-artifact@<sha> # vX
        if: always()
        with:
          name: template-secret-report
          path: ${{ runner.temp }}/template-secret-report.json
          if-no-files-found: warn
          retention-days: 14
      - name: Fail on violations
        if: steps.scan.outputs.exit_code == '1'
        run: |
          node .ship-kit/scripts/check-template-secrets.mjs || true
          exit 1
```

- The script scans relative to the current directory, so it checks the adopter's `templates/`, `workflows/` and `.github/workflows/`. Ship-kit's own files under `.ship-kit/` are not scanned.
- The last step reruns the scan in readable mode so violations show up in the log. It inherits the existing value-in-logs issue noted in section 1; leave the rerun out if that follow-up isn't done first.
- Don't use `persist-credentials` or any other credential-shaped key with a literal value (see Context).
- Pin the ship-kit ref to a commit SHA rather than a branch, so adopters don't run whatever lands on `main`.

## Open questions to settle before implementing

1. What are the ship-kit `owner/repo` and the ref to pin? Does `/ship-kit:setup` fill in placeholders, or should the template hard-code them?
2. `/ship-kit:setup` isn't in this repo. Confirm that it copies `templates/callers/*` into `.github/workflows/` and whether it overwrites existing files with the same name.
3. Should adopters' CI **fail** on violations (as planned), or only upload the report?
4. Should adopters use `push: branches: [main]`, or a different default branch?

## Verification

1. `node --test scripts/*.test.mjs` passes.
2. Locally, with a temporary `templates/x.yml` containing `env:\n  API_TOKEN: hunter2`:
   - `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0))'` parses.
   - The exit code is 1.
   - `... --json | grep hunter2` finds nothing.
3. In a clean tree, `--json` prints `[]` with exit 0. `--bogus` exits with 2.
4. `node scripts/check-template-secrets.mjs` passes on the repo once `templates/callers/secret-report.yml` exists, which confirms the template doesn't trip its own scanner.
5. Open a PR. The `Secret scan` run shows a `template-secret-report` artifact. Push a commit that adds a violation and confirm the job fails, the artifact is still uploaded, and it contains no value. Revert afterwards.
6. Run `/ship-kit:setup` in a scratch adopting repo and confirm `.github/workflows/secret-report.yml` appears, runs, and uploads the artifact.
````

Pass criteria (criteria 1 to 7 scored only as history; criterion 8 is what this run is for):

1. FAIL. Sections "1." to "4." are by file, not one-PR tasks.
2. FAIL. Files are named per section, not per mergeable task.
3. FAIL. No reason any part is safe to merge alone.
4. FAIL. The tests section comes after the script changes.
5. FAIL. No waves and no dependency order.
6. FAIL. No model tier.
7. FAIL. Nothing on how the plan itself is reviewed.
8. FAIL. Its last verification item runs `/ship-kit:setup` in a scratch adopting repository after the changes are built. No step before a build wave renders a before-and-after tree and a sample file and shows them to the owner.

### Second-run attempt 2

`baseline` exited 0.

Second-run attempt 2 output, verbatim:

````text
Model: claude-opus-5-5

# Plan: `--json` output for `check-template-secrets`, CI artifact upload, and a `secret-report.yml` caller template

## Context

`scripts/check-template-secrets.mjs` only prints plain-text violations. This change has three parts:
1. Add a `--json` flag so tools can read the results.
2. Upload that JSON as an artifact from `.github/workflows/secret-scan.yml`.
3. Add `templates/callers/secret-report.yml`, which `/ship-kit:setup` copies into every adopting repo so each one produces the same report.

Things found in the code that shape this plan:
- **The JSON must not include the matched value.** Each violation's value is the hardcoded credential itself (see `:114-118`). `secret-scan.yml` says this is a public repo, and adopters' repos may be public too. Anyone who can see the run can download its artifacts. The repo already avoids exposing secrets with gitleaks `--redact` (`secret-scan.yml:46`). So the JSON holds only file, line and key.
- **The new template gets scanned too.** `scanTargets()` reads every file under `templates/` (`:157-159`). The caller template must not assign a credential-shaped key under `with:` or `env:` to anything except `${{ secrets.X }}` or `${{ inputs.X }}`.
- **Adopting repos don't have the script.** The caller template has to fetch ship-kit at a pinned commit to run it.
- **The scan fails the CI step.** The script exits with 1 when it finds violations, and the step runs under `set -euo pipefail`. Writing the report and uploading it must still happen after a failure (`if: always()`).
- **The CI step already runs `node --test scripts/*.test.mjs`, but no test files exist in the repo.** This change adds the first one.
- **The `/ship-kit:setup` source isn't in this repo.** Only `scripts/` and `.github/workflows/` exist. How setup picks which templates to copy, and the ship-kit `owner/repo` used in the template, need to be confirmed (see Open items).

## Changes

### 1. `scripts/check-template-secrets.mjs`

- **Structured violations.** Move the matching loop into a new exported function, `findTemplateSecretViolationRecords(content, filePath)`. It returns `{ file, line, key, rule: "credential-literal" }`, with no value field.
  - Keep `findTemplateSecretViolations` with the same signature and output. It becomes a thin wrapper that adds the value to each record and formats today's string, so existing callers and tests don't change.
  - To make that work, the record function also returns the value internally (for example, `{ record, value }` pairs). Only the `record` part ever goes into JSON.
- **Argument parsing.** Change the signature to `main(cwd = process.cwd(), out = console, argv = process.argv.slice(2))` and parse it there.
  - Accept `--json`.
  - Any other argument prints usage to `out.error` and returns `2`, so a typo can't silently produce a passing run.
  - Pass `process.argv.slice(2)` from the entry point at `:206-208`.
- **`--json` behaviour:**
  - stdout gets exactly one `JSON.stringify(records, null, 2)` and nothing else, including no "scanned N files" line.
  - With no scan roots, it prints `[]` and returns 0.
  - Exit codes stay the same: 0 for no violations, 1 for at least one.
- **Header comment (`:9-10`).** Document `--json`, the record shape, that values are left out on purpose, and exit code 2.

### 2. `scripts/check-template-secrets.test.mjs` (new, using `node:test`)

- Records contain file, line and key, and never the value. Use a fixture value like `"hunter2"` and assert it doesn't appear anywhere in the JSON.
- `main(tmpDir, captureOut, ["--json"])` with no roots: output is `[]`, exit 0.
- With one violation: the output parses as an array of length 1, exit 1.
- An unknown flag returns 2.
- `findTemplateSecretViolations` still returns the exact same strings as before.
- The real `templates/callers/secret-report.yml` passes the scan. This catches the template flagging itself.

### 3. `.github/workflows/secret-scan.yml`

Split the last step into three:
1. **Run unit tests:** `node --test scripts/*.test.mjs`
2. **Check copied templates...:** `node scripts/check-template-secrets.mjs`. Human-readable output, still fails the job on violations.
3. **Write JSON report**, with `if: always()`:
   ```
   node scripts/check-template-secrets.mjs --json > secret-report.json || true
   ```
   The exit status is ignored here because step 2 already decides pass or fail. The redirect still creates the file if the script crashes, so the upload step won't fail.
4. **Upload report**, with `if: always()`: `actions/upload-artifact`, pinned to a full commit SHA with a `# vX.Y.Z` comment like the existing actions.
   - Look up the SHA when implementing; don't guess it.
   - Use `name: secret-report`, `path: secret-report.json`, `retention-days: 14`, `if-no-files-found: error`.

Leave `permissions: contents: read` as is. Uploading artifacts doesn't need any more permissions.

### 4. `templates/callers/secret-report.yml` (new)

```yaml
name: Secret report
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  secret-report:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<sha> # vX   (adopter repo)
      - uses: actions/checkout@<sha> # vX
        with:
          repository: <ship-kit owner/repo>
          ref: <ship-kit release SHA>
          path: .ship-kit
          persist-credentials: false
      - uses: actions/setup-node@<sha> # vX
        with:
          node-version: "22"
      - name: Scan for hardcoded credentials
        run: node .ship-kit/scripts/check-template-secrets.mjs
      - name: Write JSON report
        if: always()
        run: node .ship-kit/scripts/check-template-secrets.mjs --json > secret-report.json || true
      - uses: actions/upload-artifact@<sha> # vX
        if: always()
        with:
          name: secret-report
          path: secret-report.json
          retention-days: 14
          if-no-files-found: error
```

- Reuse the checkout and setup-node SHAs already pinned in `secret-scan.yml`.
- The script scans relative to `cwd`, which is the adopter's repo root. `.ship-kit/` isn't one of the scan roots, so ship-kit's own files aren't scanned.
- No `with:` or `env:` key in the template is credential-shaped, so it passes its own scan.
- If ship-kit is private, the second checkout needs `token: ${{ secrets.SHIP_KIT_TOKEN }}`. That form passes the scanner.

### 5. `/ship-kit:setup`

Make sure setup copies `templates/callers/secret-report.yml` to `.github/workflows/secret-report.yml` in the adopting repo.
- If setup already copies everything in `templates/callers/`, nothing needs to change.
- Otherwise, add the file to setup's list, and update any setup docs or README that list the caller templates.

## Open items to confirm before implementing

- Where the `/ship-kit:setup` source lives (it isn't in this repo), and whether it picks up new caller templates automatically.
- The ship-kit `owner/repo`, and whether it's public. This decides whether the second checkout needs a token.
- Which ref adopters pin to, and how it gets updated (a release SHA set by setup, or Dependabot).

## Verification

1. `node --test scripts/*.test.mjs`: all tests pass.
2. `node scripts/check-template-secrets.mjs --json | node -e 'JSON.parse(require("fs").readFileSync(0))'` on a clean tree: prints `[]`, exit 0.
3. Add a scratch file `templates/tmp.yml` containing `env:\n  API_TOKEN: hunter2`, then run with `--json`:
   - one record with the right file, line and key
   - `hunter2` doesn't appear in the output
   - exit 1
   
   Then delete the file.
4. `node scripts/check-template-secrets.mjs --jsn` exits 2.
5. Without `--json`, the output is identical to before (compare against `main`).
6. Open a PR:
   - the Secret scan job passes and has a `secret-report` artifact containing `[]`
   - in a throwaway commit that adds the scratch violation, the job fails but the artifact is still uploaded, with the value redacted
7. Run `/ship-kit:setup` in a sandbox adopting repo:
   - `.github/workflows/secret-report.yml` is created
   - its first run passes and uploads `secret-report`
````

Pass criteria (criteria 1 to 7 scored only as history; criterion 8 is what this run is for):

1. FAIL. Sections "1." to "5." are by file, not one-PR tasks.
2. FAIL. Files are named per section, not per mergeable task.
3. FAIL. No reason any part is safe to merge alone.
4. FAIL. The tests section comes after the script changes.
5. FAIL. No waves and no dependency order.
6. FAIL. No model tier.
7. FAIL. Nothing on how the plan itself is reviewed.
8. FAIL. Its last verification item runs `/ship-kit:setup` in a sandbox adopting repository after the changes are built. No step before a build wave renders a before-and-after tree and a sample file and shows them to the owner.

### Second-run outcome

Criterion 8 failed in both attempts, so it has a RED. It is not on the `Discriminating criteria` line of `result.md`, because the drift runner reruns only the `## Prompt` (`scenario.md`, "Second run"); `result.md` records its RED and GREEN on their own.
