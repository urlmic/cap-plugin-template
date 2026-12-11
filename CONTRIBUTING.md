# Contributing

## Development

Use Node.js 24 and npm. With mise, run `mise install`.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked development dependencies |
| `npm run check` | Lint, formatting and type checks |
| `npm test` | Fast unit tests, no CAP server |
| `npm run test:watch` | Re-run unit tests on changes |
| `npm run build` | Compile the plugin into `dist/` |
| `npm run test:consumer` | Build, pack, install and test an isolated CAP app |
| `npm run ci` | Run checks, unit tests, build and consumer test |

Use the smallest relevant checks during development. Run the consumer test when changing the CAP boundary or package contract. CI runs the complete gate. Report checks actually executed, including any failures or unavailable checks.

## Git and integration

Inspect status and the intended diff before committing. Group commits by coherent intent. Respect branch protections and avoid publishing unrelated changes. Use the [PR template](.github/pull_request_template.md) for pull requests.

## Maintaining project knowledge

Use the README for purpose and setup, AGENTS.md for local invariants, and additional documentation when a material decision or architectural concern warrants it. Record accepted decisions separately from proposals. Do not duplicate authoritative sources.
