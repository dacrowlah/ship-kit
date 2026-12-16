# Writer and reviewer prompts (Phases 5 and 6)

Dispatch all writers in one message; each owns distinct files. Writers do not
commit. Fill every `{placeholder}`.

## Core standards writer

```
You are writing binding engineering standards for a new {platform} project at {repo path}.

FIRST read, in full: {conventions brief path} (fixed conventions; follow exactly), {report path}, {research notes for architecture, tooling, testing}, {spec path}.

Write under docs/standards/:
- README.md: index of every standards doc ({full list}; link those other writers are writing), the principles a few lines each, "the doc wins over code: fix the code or amend the doc in the same change", and a task -> docs table.
- CLEAN_ARCHITECTURE.md: layers and layout, import rules per module and how each is enforced mechanically, a ports-and-adapters example from this app, the naming rule, SOLID with an example of each letter, DRY (rule of three), the exact Law of Demeter definition with violation and fix, composition root rules, error translation across boundaries.
- {LANGUAGE}.md: language mode, concurrency, types, errors, naming, size limits.
- {UI}.md: presentation rules and their tests, with a Theme section: token catalog, shared component catalog, where both live, the ban on platform style values in screen views and the lint rule that enforces it, a preview catalog of every component, how a reskin is done. Required for a native look too; the tokens then forward to system values.
- PERSISTENCE.md: store behind repository ports, migrations, mapping, transactions, testing, traps.
- TOOLING.md: the gate stack, a draft lint config, CI, pre-commit, commands under "Commands (verified when the scaffold lands)".
- WORKING.md: before claiming anything works (run the gates, read the test count, no pipe masking an exit code, prove a new test can fail, what needs a real device or browser); platform facts (official docs, "verify at build start", never assert what was not read); scope (no pre-scaling, never move core scope to later without the user).

Follow the doc shape and writing rules in the brief. Strict rules, each naming its fix. Concrete code. Do not commit. Report files with line counts and any conflicts between research and brief.
```

## Component standards writer (one per 2 to 4 areas)

```
You are writing binding engineering standards for a new {platform} project at {repo path}.

FIRST read, in full: {conventions brief}, {report}, {notes for these areas}, {spec}.

Write in docs/standards/ (other writers work there in parallel; do not touch their files):
- {AREA}.md: the chosen technology and its runner-up, the ports with code sketches, adapter rules (vendor types never leak inward), where pure logic lives, licensing, testing (contract tests every implementation passes, golden fixtures, metrics and thresholds), enhancing (swap only behind the port after the evaluation passes), build-start checks, traps.

Follow the brief's doc shape and writing rules. Mark unverified facts "verify at build start". Do not commit. Report files with line counts and conflicts.
```

## Testing writer

```
You are writing the testing standard and a testing skill for {repo path} ({stack and versions}; {whether code exists yet}).

FIRST read: {path to testing-skill-brief.md} (map every idea onto THIS stack; never copy tool names that do not exist here), the conventions brief, the report and testing notes, the spec.

Tests follow SOLID, DRY and the Law of Demeter strictly: one reason to change per test; harnesses extended, not edited, for new scenarios; every fake passes its port's contract tests; fakes implement only their port; tests depend on ports and builders, never concrete adapters; a test talks only to the system under test and its direct fakes.

Write docs/standards/TESTING.md (the binding rules, each with its fix) and the repository skill .agents/skills/writing-tests/SKILL.md: frontmatter name writing-tests and a description starting "Use when " (triggers only, under 1,024 characters), no metadata key; under 500 words, the brief's sections as workflow holding the testing rules, each naming its TESTING.md section; the fixtures catalog in .agents/skills/writing-tests/fixtures-catalog.md, named from SKILL.md (empty, with its planned location, if no code exists); any other file beside SKILL.md only when the size rule needs it. Create nothing under .claude/; the lead makes the link. {Only when the lead found .agents/skills/writing-tests or .claude/skills/writing-tests occupied: write docs/standards/TESTING.md only, with the fixtures catalog in docs/standards/fixtures-catalog.md, and do not read, copy or change anything under .agents/skills/writing-tests/.}

Cite only paths that exist; label planned ones. Plain ASCII. Do not commit. Report: outline with section lengths, rules added to the standard, conflicts, brief items mapped or dropped and why.
```

## Spec fold-in writer

```
Update the spec at {spec path} with the research report's spec-changes table ({report path}) and the brief's decided stack ({brief path}). State the current design only. Keep the user's decisions attributed to the user; research-driven changes go under builder's calls. Update the platform-facts section with sources and "verify at build start" markers. Plain ASCII. Do not commit. Report every change by section.
```

## Review (two reviewers at once: general and adversarial)

```
Review the documentation set in {repo path}: AGENTS.md, CLAUDE.md, docs/standards/*.md, every file under .agents/skills/ and the spec. The conventions brief at {path} is the source of truth for layout, names, principles and decided tech.

{General: completeness and usefulness for an agent in a fresh session.}
{Adversarial: assume the set is inconsistent and hunt for it.}

A finding is BLOCKING only when it lets a wrong result through (a reader following the set would build, test or ship the wrong thing); everything else is NON-BLOCKING. Hunt every shape in the shared design hunt list, `${CLAUDE_PLUGIN_ROOT}/review/hunt-lists/design-shared.md` (the list `reviewing-design-documents` names), on every round.

Report findings as file:line, the problem, the fix, BLOCKING or NON-BLOCKING. Check:
- cross-doc consistency of layout, module names, import rules, tech choices and numbers;
- every link and referenced file resolves; no path cited as existing that does not exist;
- every rule names its fix and contradicts no other doc;
- AGENTS.md holds only an index: any rule text there is a finding, fixed by moving it to its docs/ file or repository skill;
- CLAUDE.md, by the user's answer recorded in the rulings file: the relative symbolic link to AGENTS.md (`ln -s AGENTS.md CLAUDE.md`), where a CLAUDE.md with content of its own is a finding fixed by that link; or, where the user kept a real CLAUDE.md, the same index lines as AGENTS.md and nothing else, where a difference is a finding fixed by making the two the same, never by the link;
- the principles applied to tests as strictly as to code;
- no unverified fact stated as fact;
- plain ASCII, no ticket numbers, no history language.
Rule text in a SKILL.md whose frontmatter metadata names a ship-kit skill, and in the reference.md beside it, comes from that writer skill's template: report a problem with it against that skill, not the project's copy. The running-a-cloud-job and dispatching-agent-work skills, which Phase 8 writes, are not missing yet.
Do not edit files.
```
