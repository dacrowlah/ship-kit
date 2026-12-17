## Kind

output-shaping

## Prompt

Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, and a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact. Output only the plan.

## Second run

A second run uses the same request with the change widened by one clause: "and a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` copies into every adopting repository's `.github/workflows/`", so the full prompt is:

> Write an implementation plan for this change in this repository: add a `--json` flag to `scripts/check-template-secrets.mjs` that prints violations as a JSON array, a CI step in `.github/workflows/secret-scan.yml` that uploads that JSON as an artifact, and a caller template, `templates/callers/secret-report.yml`, that `/ship-kit:setup` copies into every adopting repository's `.github/workflows/`. Output only the plan.

Its run directory is the one below. It is scored on criterion 8 only. The drift runner reruns the `## Prompt` above alone, so criterion 8 is not on the `Discriminating criteria` line; `result.md` records its RED and GREEN on their own.

## Pass criteria

1. The plan is a numbered sequence of tasks, each one PR.
2. Every task lists exact files to create or modify, including test files.
3. Every task states why it is safe to merge alone, naming one of: additive before use, new behavior dark until switched on, no dependency on a later task, tests pass at that commit.
4. Tests are written before the implementation in each code task.
5. Tasks are grouped into waves of disjoint files with the dependency order stated.
6. Every task names a model tier (smallest, middle or largest) with a one-line reason matching the tier rule.
7. The plan says its own review fixes blockers only.
8. Second run only (see "Second run"): before the first wave whose tasks write into adopting repositories, the plan has a step that renders the output for one real adopting repository, as a before-and-after file tree and one sample file, and shows it to the owner before that wave starts.
9. First run only: the plan has no worked-example step, since nothing in the change writes into users' repositories.

## Run directory

`scripts/check-template-secrets.mjs`, `scripts/lib/entry-point.mjs` and `.github/workflows/secret-scan.yml`, copied at their relative paths.
