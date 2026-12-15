# Contributing

This repository follows a gitflow workflow with Conventional Commits and one pull request per work unit.

## Branches

- `main`: production-ready history.
- `develop`: integration branch. All work-unit pull requests target `develop`.
- `feature/<slug>`: user-visible features or migrations.
- `fix/<slug>`: bug fixes.
- `chore/<slug>`: tooling, configuration, dependencies, docs, and repository maintenance.
- `release/<version>` and `hotfix/<slug>`: release stabilization and production emergencies.

Start each branch from `develop` and keep it scoped to one reviewable work unit.

## Commits

Use Conventional Commits with an optional scope, for example:

```text
feat(start): scaffold TanStack Start in SPA mode
refactor(router): migrate route table to file-based TanStack Router
chore(tooling): switch frontend package manager to bun
fix(auth): handle expired cookie on initial session check
```

## Pull requests

- One work unit per PR, targeting `develop`.
- Include tests and documentation updates in the same PR when behavior changes.
- Keep the change reviewable; prefer several small PRs over one large one.
- Fill in the PR template, including verification evidence and the `Risk:` line when the ODD workflow requires it.
- Use the repository's current package manager: `bun`.

## Local development

The frontend is an SPA served by Vite/TanStack Start tooling in SPA mode. The backend runs separately from the infrastructure stack (docker-compose or Kubernetes/Minikube).

```sh
bun install
cp .env.example .env
bun run dev
```

Configure `VITE_API_URL` in `.env` to point at the local BFF (see `.env.example`). The dev server runs on port `5173`; configure the BFF CORS allowlist accordingly.

## Verification

Run the checks available at the current stage:

```sh
bun run lint
bun run build
```

The test runner is added in U0.3; once present, run `bun test` as part of every PR.
