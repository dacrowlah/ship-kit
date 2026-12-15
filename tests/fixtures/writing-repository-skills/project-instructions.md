# Parcel tracker

A web service that tracks parcels from pickup to delivery, with a Postgres database.

- Pull requests target `main`.
- The gate is `npm test` and `npm run lint`.
- Deploying: run `npm run deploy:staging`, check `/healthz` on staging returns 200, then run `npm run deploy:production`. Deploy to production only from `main`.
- Migrations: create one with `npm run migrate:new -- <name>`; apply them locally with `npm run migrate`. A migration that has reached `main` is never edited: write a new one. Every migration has a down step, and `npm run migrate:down` must succeed on a copy of the local database before the pull request opens.
