# Shared conventions for every document written in shelfshare

Status: approved by the user. Every writer reads this first.

## Inputs

- Spec: `docs/specs/2026-12-10-shelfshare-design.md`
- Research report: `docs/research/stack-report.md`

## Principles (apply to code and tests)

Clean Architecture, SOLID, DRY (rule of three), Law of Demeter, interface-first,
Sandi Metz's size rules: functions at most 5 lines, classes at most 100 lines,
at most 4 parameters.

## Repository layout (planned; created by the scaffold)

```
src/domain/        entities and ports
src/application/   use cases
src/adapters/      postgres/, mail/, http/
src/ui/            React views, theme/ (tokens and shared components)
src/main.ts        composition root
test/support/      fakes, builders, harnesses
```

Import rules: domain imports nothing; application imports domain; adapters import
domain and application; ui imports application; main imports everything.

## Standards doc shape

Scope / Decisions / Developing / Testing / Enhancing / Verify at build start / Known traps.

## Writing rules

Plain ASCII. Every rule names its fix. Planned paths are labelled planned.
Commands that need the scaffold go under "Commands (verified when the scaffold lands)".
