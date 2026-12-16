# Phases 0 to 4: kick-off, prior art, spec, research, conventions brief

## Default principles

Propose these at Phase 0; the user may add, change or drop any of them. The
conventions brief (Phase 4) records the final list.

1. **Clean Architecture**: domain <- application <- adapters <- presentation
   <- composition root. Dependencies point inward. No implementation detail in
   a name above the adapter layer.
2. **SOLID**.
3. **DRY**: the third near-duplicate is a refactor; never pre-extract.
4. **Law of Demeter**: a method talks only to itself, its parameters, objects
   it creates and its own fields; plain value data and collection pipelines
   are exempt.
5. **Interface-first**: port -> fake and contract test -> use case and test ->
   adapter and tests.
6. **Sandi Metz's rules**: functions at most 5 lines, classes at most 100
   lines, at most 4 parameters (a parameter object counts as 1), one view
   model per screen, and every waiver is a next-line disable with a written
   reason. The brief may give tests looser size numbers; it never invents
   looser numbers for production code.
7. **Tests follow 1 to 6 as strictly as production code**, size numbers
   aside.
8. **The look lives in one theme layer from the first screen.** Every visual
   value (colour, type style, spacing, radius, motion) is a named token, and
   every control a second screen could use is a shared component built from
   tokens. Screen views compose those and never name a platform style value,
   even when a token only forwards to it today. Tokens are the seam a reskin
   goes through, like a port, so building them is not pre-extraction.

## Phase 0. Kick-off

- Get the working name and the repository path; `git init -b main` an empty
  repository there.
- Confirm the principles and the user's hard constraints (budget, platform,
  privacy, hardware).
- Ask, each with its default, and run each skill only on a yes:
  - "Audit your agent memory now, so lasting rules it holds can move into
    this project's `docs/` and repository skills?" (default no) ->
    `auditing-agent-memory`.
  - "Add a memory write gate to your own setup?" (default no) ->
    `writing-a-memory-write-gate`.
- A constraint that applies beyond this project goes in the user's own
  instructions, never in agent memory.

## Phase 1. Prior-art research

Only when there is a reference product or a "build X instead of buying Y"
question.

- Fetch the reference product's pages (product, pricing, docs, terms,
  privacy) and independent reviews.
- Report features, pricing tiers, and contradictions between marketing and
  legal pages, each claim cited with a numbered link and a bibliography.
- Answer feasibility plainly: what is easy, what is hard, what a platform
  blocks, running cost. Verify platform claims in this session.

## Phase 2. Design spec

- Use `superpowers:brainstorming`. Play back each requirement the user adds;
  record the user's decisions as theirs and your defaults as "builder's
  calls".
- Write `docs/specs/YYYY-MM-DD-<topic>-design.md`: intent, goals, non-goals,
  constraints, UX, architecture, data model, platform facts with sources,
  decisions (user's and builder's).
- Ask the user only the questions that change what gets built, in one
  message. **STOP: the user approves the spec.**

## Phase 3. Stack research

- Itemize every technology the spec implies; group them into 5 to 8 areas
  that do not overlap (language and tooling; platform APIs; each vendor or
  model component; persistence; search; testing and CI).
- One researcher per area, all dispatched at once, each with the prompt
  below. Use a deep-research skill when one is installed.
- The report holds a recommended-stack table (task -> choice -> runner-up ->
  why), a spec-changes table (section -> evidence -> fix) and a
  verify-at-build-start list. Save it under `docs/research/`.
- Always include one researcher on enforcing principle 6 in this stack: can
  the stack's standard linter reproduce the size rules exactly? If not, the
  stack needs its own size linter, a separate project. Until it exists, both
  reviewers of every change enforce the size rules by counting. Turn off
  overlapping rules so two tools never disagree.

Researcher prompt (fill every `{placeholder}`):

```
Research {area} for {platform and the toolchain versions actually installed} (as of {month year}).

Context: {what the app does and what this area must do for it}. Spec: {absolute spec path}; read it first, sections {N, M} matter most. The project follows {principles}, and tests follow the same rules.

Objective: {recommend one option | validate or replace the current choice}, with sourced best practices and the alternatives that may suit this task better.

Candidates (add others you find): {candidates}

Questions:
- {quality question with the benchmark that matches this use case}
- performance on the target hardware; licensing for this use; maintenance health; known pitfalls
- how to hide it behind a port so it can be swapped, and what the domain-level types look like
- how to test it: fakes at the port, contract tests, golden fixtures, evaluation metrics
- what can only be verified on the real device or at build start

Sources: official docs first; flag vendor benchmarks as vendor-published; flag stale information.
Constraints: {budget, offline, privacy}. For every recommendation give the alternatives considered and why.
Save notes to {repo path}/docs/research/notes/{area_slug}.md
```

## Phase 4. Conventions brief

Write one brief that every Phase 5 writer reads first, where every writer can
read it (the session scratchpad, or a path the user picks). Parallel writers
drift without it.

```
# Shared conventions for every document written in {repo path}

Every writer reads this first. These are fixed decisions; do not invent alternatives.

## Inputs
- Spec: {path}. Research report: {path}. Research notes: {folder}.
Every technical claim traces to the report or notes; unverified facts stay marked "verify at build start".

## Principles (apply to all code and tests)
{the final list from Phase 0, with the exact Law of Demeter definition and the size numbers}

## Repository layout (planned; created by the scaffold)
{one module or package per layer and per adapter; where tests, test support (fakes, builders, harnesses), fixtures and scripts live. Put domain, application and test support in a platform-neutral core that builds and tests on the development machine; adapters and UI in a platform package that depends on it. A home for every framework the app touches.}

Import rules (enforced by {module system}, {lint rules} and an architecture test):
- {layer}: {allowed imports}

## Tech decisions (from the research; the user may veto)
- {area}: {choice} ({runner-up}). {why}

## Size numbers
{function, class, file, parameter limits; separate test limits}

## Writing rules
- Plain ASCII. No history language. No ticket numbers.
- Every rule names its fix.
- Never cite a path as existing unless it exists now; label planned paths.
- Commands that need the scaffold go under "Commands (verified when the scaffold lands)".
- Standards doc shape: Scope / Decisions / Developing / Testing / Enhancing / Verify at build start / Known traps.
```

**STOP: the user approves the brief** before Phase 5 starts.
