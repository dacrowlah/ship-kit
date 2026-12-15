# Dispatching rules of this repository

Each rule this repository adds to the dispatch steps, with the file it came from.

| Rule | Source |
|---|---|
| CI installs Chromium with `npx playwright install --with-deps chromium` before it runs the preflight. | `.github/workflows/ci.yml` |
| A local implementer's brief tells it to run the review rounds itself. | moved from `CONTRIBUTING.md` |
