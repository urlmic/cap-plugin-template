# Architecture

The starter demonstrates a CAP runtime plugin with a small, independently testable core and a thin CAP adapter. Extend the structure when the plugin's behavior requires additional boundaries.

## Current implementation

```mermaid
flowchart TD
    CAP["CAP runtime"] --> Entry["cds-plugin.js"]
    Entry --> Adapter["src/plugin.ts"]
    Adapter --> Config["src/config.ts"]
    Adapter --> Request["CAP request and HTTP response"]
```

CAP discovers the installed package and loads its root entrypoint. The compiled adapter reads the configuration, validates it using `parseConfig`, and registers a READ handler on application services when enabled. That handler sets a response header when an HTTP response is available.

Configuration parsing is independent of CAP. The sample has no separate policy module because enabling a fixed header requires no additional decision logic.

## Dependency boundaries

| Concern | Responsibility |
| --- | --- |
| Entry point | Expose the compiled plugin to CAP. |
| CAP adapter | Load runtime configuration, select lifecycle hooks and services, map requests to plain data, execute CAP-specific effects. |
| Configuration | Validate external inputs and produce explicit, typed settings. |
| Decision logic (when needed) | Derive outcomes from plain data and configuration. |
| Effect implementation (when needed) | Perform database, messaging, network or other I/O using the appropriate runtime and transaction context. |

Keep CAP types, CQN, service instances, request objects and I/O out of independent decisions. Pass relevant actor facts, time and other external inputs explicitly when they influence an outcome. Use ordinary functions and data structures by default.

## Configuration contracts

The starter uses a small, pure parsing function with a typed result. This is a reasonable default when configuration has only a few scalar settings.

| Need | Approach |
| --- | --- |
| Few simple settings | Keep a direct parser and explicit defaults. |
| Nested structures, variants or many validation rules | Consider a runtime schema library, such as Zod or Valibot, and infer the TypeScript type from the schema. |
| Machine-readable contract shared by several tools or languages | Consider JSON Schema and a compatible runtime validator. |
| CAP configuration editor support | Consider [CAP's configuration schema contribution mechanism](https://cap.cloud.sap/docs/node.js/cds-plugins), currently documented as beta. Keep runtime validation explicit. |

A schema can become worthwhile when configuration validation, documentation, editor completion or generated forms can all consume the same contract. Choose one authoritative definition and derive dependent representations where practical. Avoid maintaining equivalent types, schemas and validators independently.

Whichever approach is chosen, distinguish missing and invalid values, define defaults and the intended handling of unknown keys, and test the configuration boundary without starting CAP. The starter adds no schema dependency; introduce one when it reduces complexity for a concrete plugin.

## Evolving a plugin

For a simple runtime extension (such as adding a response header), `plugin.ts` and `config.ts` are sufficient.

A plugin with a configurable audit policy might grow to the following structure.

```text
src/
  plugin.ts   CAP lifecycle, request mapping and coordination
  config.ts   validated settings
  policy.ts   pure audit decisions
  audit.ts    audit event persistence or publication
```

The adapter extracts relevant request facts and calls the policy with those facts and the validated configuration. The policy returns whether to audit and any event data. If the policy calls for an audit, the adapter invokes the effect. Dependencies run from the adapter to the policy, configuration and effect implementation; the policy has no dependency on the adapter or effect implementation. Policy tests can exercise included and excluded events without starting CAP.

Add a module when a concern has its own meaningful responsibility, changes independently, or benefits from isolated verification. Introduce ports or an application use case when orchestration and replaceable effects justify them. When an effect participates in a business transaction or crosses a system boundary, make its consistency requirements explicit and design for failure and retries as appropriate.

The template does not prescribe a directory hierarchy for every plugin type. Model extensions, build plugins and service implementations may need different CAP entry points and adapters.

## Design considerations for growing plugins

A plugin shares the host application's runtime, request path and service lifecycle. As its scope expands, consider the following aspects when they become relevant.

| Concern | Design guidance |
| --- | --- |
| Lifecycle | Select the hook based on when the required model, service or request context is available. Define what initializes once and what registers per service. Prevent duplicate registration when initialization can repeat. |
| Scope | Define which services, entities, operations and tenants the plugin affects. Prefer explicit selection and narrow defaults where appropriate. Test an excluded operation as well as an included one. |
| Composition | Check interactions with existing handlers and other plugins, including changes to the same data, response headers or events. Limit dependence on registration order. Document and test necessary ordering constraints. |
| State | Distinguish process, service, tenant and request lifetimes. Avoid sharing mutable request or tenant data through process-wide state. If caching is needed, define its key, scope and invalidation. |
| Failure handling | Decide which configuration or operational failures prevent startup, reject a request or allow it to continue. Make the choice explicit and test it. Consider the consequences of continuing after a failure, especially for security or mandatory audit behavior. |
| Consistency | Determine which effects belong to the host transaction and which occur independently. Consider duplicate delivery, retries and partial failure when interacting with external systems. |
| Performance | Identify work repeated per request, including queries, network calls and allocations. Move safe, invariant work to initialization and measure significant overhead against the host application's baseline. |
| Observability | Provide enough evidence to identify activation, effects and failures. Use the host's logging facilities and add metrics or tracing where useful. Avoid logging secrets or unnecessary request data. |
| Evolution | Treat configuration, observable behavior and public exports as compatibility contracts. Align peer dependency ranges and compatibility tests with the CAP and Node.js versions supported by the plugin. Document intentional breaking changes. |

For example, an audit plugin that reads tenant-specific policy must keep tenant context separate, handle an unavailable audit destination according to its consistency requirements, and verify its behavior when another handler modifies the same request. Add tests for these risks when they arise.

## Verification by boundary

| Test | What it establishes |
| --- | --- |
| Configuration unit test | Missing, valid and invalid settings are distinguished. |
| Decision unit tests (when needed) | Examples, counterexamples and edge cases for the plugin policy. |
| CAP integration test | Lifecycle registration, request mapping and observable behavior within CAP. |
| Consumer test | The compiled npm tarball installs and is discovered by a separate CAP application. |

The current consumer test also serves as the CAP integration test. It exercises the enabled and disabled configurations through HTTP without injecting the plugin entry point. Add targeted adapter or integration tests when new behavior warrants them.

See [CONTRIBUTING.md](../CONTRIBUTING.md) for the runnable verification commands.
