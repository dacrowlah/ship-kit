# Phases 5 to 7: the doc set, its review, the hand-off

Every lasting rule this phase group writes goes under `docs/`. `CLAUDE.md` and
`AGENTS.md` only point there.

## Phase 5. Write the doc set

Steps in this order.

1. **Dispatch the writers in one message**, each owning distinct files, with
   the prompts in `writer-prompts.md`. Writers do not commit.
   - Core standards: `docs/standards/README.md` (index, principles, the task
     -> docs table), `CLEAN_ARCHITECTURE.md` (layers, import rules and how
     each is enforced, a ports-and-adapters example, SOLID, DRY and Law of
     Demeter with examples), the language doc, the UI doc with its Theme
     section (principle 8: token catalog, shared component catalog, where
     both live, the ban on platform style values in screen views and the
     lint rule that enforces it, a preview catalog, how a reskin works),
     `PERSISTENCE.md`, `TOOLING.md` (gate stack, draft lint config,
     commands), and `WORKING.md` (before claiming anything works, platform
     facts, scope: never move core scope to later without the user).
   - Component standards: one doc per Phase 3 area, in the brief's shape.
     Every rule names its fix.
   - Testing: `docs/standards/TESTING.md` (binding rules) and
     `.claude/skills/writing-tests/SKILL.md` (workflow and judgement, pointing
     to `TESTING.md` for the rules), from `testing-skill-brief.md`, mapped to
     this stack.
   - Spec fold-in: apply the report's spec-changes table to the spec; state
     the current design only; tech changes listed as builder's calls.
2. **Write `CLAUDE.md` and `AGENTS.md` yourself** from `index-template.md`.
   They are indexes: one line per `docs/` file, no rule text.
3. **Ask the review question**, then act on the answer: "Write this
   project's review rules into `docs/process/review.md`? (default yes)". On
   a yes, run `writing-review-rules`; it adds its own index line to both
   files. On a no, write nothing for review.
4. **Ask the shipping question**, then act on the answer: "Write this
   project's shipping rules (branches, pre-push gate, pull requests, CI,
   merging) into `docs/process/shipping.md`? (default yes)". On a yes, run
   `writing-shipping-rules`. Its commands are "not yet established" until the
   scaffold lands; Phase 8 reruns it to fill them.

Each writer skill stops for the user's approval of its files, as its own text
says; approve, then continue.

## Phase 6. Rule on conflicts, review the doc set

1. **Rulings file.** Every writer reports conflicts (between the research,
   the brief and sibling docs) and amendments it needs in docs it does not
   own. Write one numbered rulings file deciding each one. Parallel writers
   cannot see each other: a proposed amendment is applied only through a
   ruling.
2. **Dual review.** Dispatch two reviewers at once, a general one and an
   adversarial one, with the review prompt in `writer-prompts.md`, over the
   whole set: the spec, `docs/standards/`, `docs/process/`, `CLAUDE.md`,
   `AGENTS.md` and `.claude/skills/`. Run the budget of
   `reviewing-design-documents`: dual rounds until PASS/PASS, one fold by the
   one fixer, one scoped confirmation round on the folded text; remaining
   non-blocking findings become notes in the rulings file. Add a ruling for
   every finding that needs a decision.
3. **One fixer** gets the rulings file and both reviews; one fixer keeps the
   set consistent. It ends with mechanical checks: non-ASCII grep, every
   link resolves, a grep for every renamed identifier, no rule text in
   `CLAUDE.md` or `AGENTS.md`.
4. A finding about rule text a writer skill took from its template is not
   fixed in the project's copy (a rerun would restore it): record it in the
   rulings file and report it against the writer skill. The fixer changes
   only filled-in values in `docs/process/`.
5. A defect class that repeats means redesigning the rule, not patching
   sites.

**STOP: the doc-set review gate.** Show the user the rulings, both reviews'
verdicts and the fixer's changes. The user confirms or changes the rulings.
Committing: as the project's `agents.commitAndPush` allows; with no
`.ship-kit/config.json`, list the files to stage by name and the commit is
the user's step.

## Phase 7. Owner hand-off

Send a short summary: what was produced (paths), the tech changes the research
forced, the builder's calls to check, the riskiest verify-at-build-start items,
and which optional parts were declined.

**STOP: the owner hand-off.** Nothing is scaffolded, planned or dispatched
until the user approves the spec and the standards.
