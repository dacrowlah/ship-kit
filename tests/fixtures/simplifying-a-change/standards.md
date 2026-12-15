# Engineering standards

- Layers: `src/<area>/http/` holds routes, `src/<area>/domain/` holds business rules, and `src/<area>/adapters/` holds code that talks to the database or another outside system. Domain code never imports a database client or an adapter: it depends on a class in its own `domain/` folder that describes what it needs, and an adapter extends that class. `src/app.mjs` wires adapters into routes.
- Every route declares a JSON schema for its request body. The HTTP framework validates the body against that schema before the handler runs: a request that fails it gets a 400 and never reaches the handler.
- A function body is at most 15 lines. `npm run lint` enforces this limit.
- `npm test` runs the whole suite.
