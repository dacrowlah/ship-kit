# Testing-skill brief (Phase 5, testing writer)

TASK: write `docs/standards/TESTING.md` (the binding rules) and the
project's unmarked repository skill `.agents/skills/writing-tests/SKILL.md`
(the workflow and judgement, holding the testing rules, each naming its
`TESTING.md` section; under 500 words; the fixtures catalog in
`fixtures-catalog.md` beside it). When the lead found the name occupied,
write `TESTING.md` only, with the catalog in
`docs/standards/fixtures-catalog.md`. Map each idea below onto this project's
language, test framework, data store, UI layer and CI. Never copy a tool name
that does not exist here.

WHY: tests written by agents in fresh sessions repeat the same defect classes:
tests that cannot fail; one constant or helper copied into many files;
fixtures that drift from what production writes; harnesses whose own
assertions are never tested; store-driver quirks invisible to unit tests;
runner commands that "pass" while running nothing. Rules with their fixes,
in files every agent reads, stop each session relearning them.

## Step 0: inventory before writing (cite real paths only)

- Read the standards, the architecture doc and any testing standard. Binding
  rules go in `TESTING.md`; the skill states each one as a step with its
  fix and names its `TESTING.md` section.
- Find every fixture, builder, fake, harness, helper and shared constant.
- Find the runners, their configs, how CI runs them, and which suites CI
  cannot run (a database, containers, a device, a browser).

## Skill structure (every rule names its fix)

1. **When to use**: writing or changing any test, fixture, fake or harness, or
   reviewing a test diff.
2. **Workflow**
   - Search before you create: before anything shareable, search for the
     domain noun and the shared test directories; reuse or extend.
   - Touch it, fix it: a test file a change modifies is brought up to the
     rules in that change, with the shared fixture it should use.
   - Interface first: the port, an in-memory fake with a contract test, the
     use-case test, the logic, then the adapter and its tests.
   - A test for each layer: a table mapping this project's layers to test
     kinds (domain unit; use case over fakes; adapter against a recording fake
     and against the real dependency; hot paths with a pinned round-trip
     count; handlers; permissions as the real roles; UI; end to end; a manual
     real-environment pass), each with a reference file once one exists.
   - Prove each new test can fail: break the production line it pins, watch
     it fail for the reason its name gives; back the file up to a scratch copy
     first, restore from the copy and byte-compare; never restore with a
     version-control checkout, stash or reset. One mutating agent per working
     copy.
3. **Design rules**: fakes over mocks of your own modules; one behaviour per
   test; literal expected values, never computed the way the code computes
   them; extract at the repeat (a production rule first); a harness's own
   assertions have tests that pass on the right input and fail on each wrong
   one; fixtures are builders of today's production shape, an old shape kept
   only as a named legacy variant; a fixture makes its assertion
   discriminating; every "empty" or "clean" assertion is paired with one that
   demands a finding; fake clocks start at a named nonzero epoch; fakes import
   only domain and port code.
4. **Harnesses**: a scenario builder returning the system under test and
   every fake; real collaborators seeded through the inputs they read; a fake
   clock; deterministic distinct ids; one shared event log for ordering; a
   self-test for each assertion helper.
5. **Fixtures catalog**: in `fixtures-catalog.md` beside `SKILL.md`, which
   names it: a table of every fixture and harness (path, what it provides,
   when to use it), kept current.
6. **Store and integration tests**: cleanup failures fail the run; typed
   binding for structured data, never serialize-then-cast; timestamp and
   decimal precision; which "now" a transaction sees; build fixture values
   before opening a transaction; security tests as the real roles; pinned
   query budgets; say plainly which suites CI does not run, and run them
   locally for every write-path change; never two heavy suites at once.
7. **Running and reading results**: filters that match nothing exit 0 having
   run nothing, so read the test count; a pipe masks the exit code, so
   redirect to a file; read the skip count; the typecheck invocation that
   covers every project; reproduce before naming a cause.
8. **UI and real environment**: simulated renderers miss layout, gestures and
   real event order; check those on a real browser or device and record what
   was checked.
9. **Checklist before committing**: searched first; touched files meet the
   rules; tests at each layer touched; each new test mutated red and the
   restore byte-compared; literal expectations; harness self-tests; no mocks
   of own modules; nonzero test counts captured without a pipe; UI checked for
   real or the reason stated.
10. **Known traps**: one line each, trap then fix, for this stack only.

## Also

- Put the binding rules in `TESTING.md`: search before you create; touch it,
  fix it; literal expectations; harness self-tests; fixtures build the
  current shape; nonzero fake clocks; typed data binding; fixtures built
  outside transactions; local integration runs for write paths.
- Turn any mechanically checkable rule into a lint or CI check.
- Cite only paths you opened. Plain ASCII, no ticket numbers, no history.
- Report: the outline with section lengths, the rules added to the standard,
  conflicts, and brief items mapped or dropped with why.
