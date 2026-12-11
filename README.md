# CAP plugin template

A minimal TypeScript starter for SAP CAP Node.js runtime plugins. The example adds a response header to READ requests when explicitly enabled.

## Start development

Requires Node.js 24 and npm. Optionally run `mise install` first.

```sh
npm ci
npm test
npm run test:watch
npm run ci
```

The unit tests run without CAP. The consumer test packs the compiled plugin, installs it as a dependency of a separate CAP application, and exercises its HTTP API with the plugin enabled and disabled. It uses a virtual entity and requires no database.

## Configure in a consuming CAP project

The starter is private to prevent accidental publication. Rename it and choose a publication policy before releasing a derived plugin.

Build and create a tarball with `npm run build && npm pack`. Install the tarball in a CAP 9 project and add the following to its package.json.

```json
{
  "cds": {
    "capPluginTemplate": {
      "enabled": true
    }
  }
}
```

A successful READ through an HTTP adapter now carries the header `x-cap-plugin-template: enabled`. The plugin is disabled by default. Invalid values for `enabled` fail during initialization.

## Structure

See [Architecture](docs/architecture.md) for the dependency boundaries, extension guidance and testing strategy.

| File | Responsibility |
| --- | --- |
| `cds-plugin.js` | CAP auto-discovery entrypoint |
| `src/plugin.ts` | CAP configuration access and lifecycle adapter |
| `src/config.ts` | Pure configuration validation |
| `test/unit/` | Unit tests independent of CAP |
| `test/consumer/` | Real npm package consumer and CAP integration test |

CAP is a peer dependency. The template targets CAP 9 and Node.js 24. CI verifies the version resolved in the lockfile; the consumer uses the same CAP version. There is no public programmatic API. Add exports only when a plugin needs them.

## Derive a plugin

1. Create a repository from this starter and select a unique npm package name.
2. Update the configuration key, header/example and consumer assertions for the intended plugin.
3. Replace the fixture with a minimal consumer that proves the intended behavior. Add pure functions for independent decisions when needed.
4. Update package metadata and the lockfile with `npm install`; run `npm run ci`.
5. Decide license, supported versions and publishing configuration before removing `private: true`.

See the [CAP plugin documentation](https://cap.cloud.sap/docs/node.js/cds-plugins) and [CONTRIBUTING.md](CONTRIBUTING.md).
