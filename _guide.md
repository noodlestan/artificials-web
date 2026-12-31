# Guide: Artificials Web

> Host the Artificials websites source code and content.

Monorepo containing source code of Artificials websites. Planning artefacts are maintained in the `artificials` repository at `plan/artificials-web/`.

## Recommended Reading

Agents SHOULD scan these files for relevant clarifications when faced with ambiguity or omissions that may result from missing definitions.

- `_guide.md` — this file: system overview, layout, setup, verification.

## Repository Layout

```
_guide.md    — this file
_records/    — records (repository, namespace, license)
apps/        — application packages
knowledge/   — implementation knowledge documentation
```

## Applications

| Application    | Guide                       | Path               |
| -------------- | --------------------------- | ------------------ |
| Art MD Website | `apps/art-md-web/_guide.md` | `apps/art-md-web/` |

## Records Management

Records are co-located with the resources they describe in `_records/` directories:

- **Repository:** `_records/repository.art`
- **Namespace:** `_records/namespace.art`
- **License:** `_records/license.art`

The project record lives on the planning side: `artificials/plan/artificials-web/_records/project.art`.

## Tooling

Shared configuration from Noodlestan workspace-tooling:

- `@noodlestan/eslint-config` — shared ESLint rules.
- `@noodlestan/tsconfig` — shared TypeScript configurations.
- `@noodlestan/prettier-config` — shared Prettier rules, selected from the root `package.json` with the `prettier` field.

The field resolves the package through Node module resolution, so no Prettier configuration file lives in this repository. Files left unformatted are listed in `.prettierignore`. `apps/art-md-web` overrides it with `@noodlestan/prettier-config-astro` for `.astro` files.

Toolchain: `vitest` (tests), `turbo` (task orchestration), `lefthook` (pre-commit hooks).

## Conventions

This repository follows strict conventions.

Read the installed convention indexes listed below and follow them when planning and executing work.

The following conventions apply to all packages in this repository:

- `./node_modules/@noodlestan/conventions-project-repository/art/index.md` — Project Repository conventions.
- `./node_modules/@noodlestan/conventions-repository/art/index.md` — Repository conventions.
- `./node_modules/@noodlestan/conventions-npm-manifest/art/index.md` — NPM Manifest conventions.
- `./node_modules/@noodlestan/conventions-package/art/index.md` — Package conventions.
- `./node_modules/@noodlestan/conventions-knowledge/art/index.md` — Knowledge conventions.
- `./node_modules/@noodlestan/conventions-typescript/art/index.md` — TypeScript conventions.
- `./node_modules/@noodlestan/conventions-unit-tests/art/index.md` — Unit Test conventions.

In case of ambiguity or conflict applying conventions, follow links from the convention indexes to extended convention files and read the examples there for what to follow and what to avoid.

## Workflows

Projects in this repository use the following workflows:

| Workflow / Path                                                            | Purpose                                                                                           |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Planning Work** `$DOMAINS/work/workflows/planning-work/workflow.art`     | Create and manage work item lifecycles, collecting operational instructions according to context. |
| **Delegating Work** `$DOMAINS/work/workflows/delegating-work/workflow.art` | Organize work delegation to sub-agents with validation, execution, and verification.              |
| **Executing Work** `$DOMAINS/work/workflows/executing-work/workflow.art`   | Organize work execution by sub-agents to produce completed, verified outcomes and feedback.       |
| **Deploying** `$DOMAINS/deployments/workflows/deploying/workflow.art`      | Organizes deployment of artefacts in operations.                                                  |

### Roadmapping and Planning Work

Planning artefacts for this repository are maintained in the `artificials` repository at `plan/artificials-web/`, with its own `_roadmap/` and `_backlog/`.

## Operating Instructions

### Operating Instructions: Setting Up

**Instructions:**

Run from the repository root (monorepo):

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Verifying Completion

**Instructions:**

Runs automatically on pre-commit hook (from the repository root):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```
