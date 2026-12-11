# Repository template

A minimal, technology-neutral starting point for repositories maintained by people and agents. It defines where project knowledge lives and how contributors discover local rules. It does not impose a language, runtime, build system, license or agent framework.

## Start a project

Use GitHub's template feature once enabled, or copy the starter files selectively into an existing repository. Replace this README with the project's purpose, scope, entry points and actual setup instructions. Tailor [AGENTS.md](AGENTS.md) to the project's constraints and [CONTRIBUTING.md](CONTRIBUTING.md) to its real workflow. Review the PR template and editor/ignore defaults. Do not copy over existing project rules without reviewing them.

No tooling or checks are configured in this starter. Do not claim that a project has passed verification until applicable checks exist and have run.

## Project knowledge conventions

| Location | Responsibility | Create when |
|---|---|---|
| README.md | Purpose, scope and getting started | Always |
| AGENTS.md | Project-specific invariants and conditional reading pointers | Always |
| CONTRIBUTING.md | Shared contribution, verification and integration rules | Always |
| GLOSSARY.md | Stable domain terminology and distinctions | Shared terms need clarification |
| docs/adr/NNNN-slug.md | Durable decision, rationale and consequences | A decision is consequential or otherwise likely to be misunderstood |
| docs/architecture.md | Current system structure, boundaries and ownership | Useful for understanding the system |
| ROADMAP.md | Intended outcomes, milestones and progress | Multi-step work needs durable coordination |

One authoritative source per concern. Link rather than repeat; use existing authoritative locations when adopting the conventions. Do not create empty optional documents.

A glossary entry gives the term, precise meaning, and a useful example or contrast when necessary. Label proposed meanings as provisional until accepted; separate unresolved questions from established terminology.

An ADR needs a title, status (Proposed, Accepted, Rejected or Superseded), date, context, decision, rationale and consequences. Add decision authority, alternatives, evidence and revisit conditions when material. Link superseding decisions and preserve the original status history. A proposal or implementation is not proof of approval.

Architecture describes the actual system; clearly label intended changes. A roadmap describes planned outcomes, not proof of delivery. Use an existing tracker instead when it is authoritative.

## Verification interface

Document the actual runnable commands in CONTRIBUTING.md. Where useful, expose native commands through a task runner (mise is optional).

| Task | Meaning |
|---|---|
| setup | Prepare the development environment |
| check | Fast static or structural checks; document any smoke checks |
| test | Behavioral verification |
| build | Produce reproducible deliverables |
| ci | Applicable local integration gate; disclose checks only available elsewhere |

Implement only applicable tasks. No successful no-op checks or fictitious commands. Use native tooling and existing locked dependencies. For Python projects using uv, let uv own the project Python version and environment; mise may provide uv globally. Other project toolchains remain local decisions.

## Adoption and evolution

The template is a starting snapshot, not an automatically inherited policy. Preserve existing project contracts, tool ownership and documented decisions when adopting updates. Apply changes through reviewed diffs; migrate old decision logs only when useful and preserve status and provenance. General engineering guidance and explicit workflow prompts live outside individual repositories.

The template's own development record is kept on the separate `template-development` branch; do not include that branch when initializing a new project.
