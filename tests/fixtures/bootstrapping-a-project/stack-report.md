# shelfshare: stack research report

Status: approved by the user.

## Recommended stack

| Task | Choice | Runner-up | Why |
|---|---|---|---|
| Language | TypeScript 5 on Node 22 | Go | One language for server and UI |
| Web UI | React 19 | Svelte | Team familiarity |
| Store | PostgreSQL 16 | SQLite | Concurrent borrowers |
| Tests | Vitest | Jest | Native ESM |
| Lint | ESLint with import-boundary rules | Biome | Layer rules exist as plugins |
| Size rules | ESLint `max-lines-per-function`, `max-lines`, `max-params` | a custom plugin | Close enough to Sandi Metz's numbers; verify at build start |

## Spec changes

| Spec section | Evidence | Fix |
|---|---|---|
| Constraints | Emailed sign-in links need a mail provider | Name the email adapter port `MailSender` |

## Verify at build start

- The import-boundary plugin rejects an import from `adapters/` inside `domain/`.
- `max-lines-per-function` counts the lines the size rule means.
