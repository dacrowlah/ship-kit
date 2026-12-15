# shelfshare: design

Status: approved by the user.

## Intent

Neighbours lend books from one shared shelf. A member lists a book, another member
borrows it, and the app records who holds it and when it is due back.

## Goals

- List, borrow and return books; show who holds each book and its due date.
- Email a reminder two days before a book is due.

## Non-goals

- Payments, ratings, or more than one shelf.

## Constraints

- Runs on one small server; PostgreSQL is the only store.
- Members sign in with an emailed link; no passwords are stored.

## Architecture

Clean Architecture: domain <- application <- adapters (PostgreSQL, email, HTTP) <- web UI
<- composition root. Every adapter sits behind a port declared in the domain.

## Decisions

- Owner: one shelf only; reminders by email only.
- Builder's calls: due date 21 days after borrowing (starting value).
