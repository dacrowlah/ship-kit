---
name: deploying
description: Use when deploying the parcel tracker to staging or production.
---

# Deploying

1. Run `npm run deploy:staging`.
2. Check that `/healthz` on staging returns 200.
3. Run `npm run deploy:production`, from `main` only.
