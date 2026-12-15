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

## Code organization

### UI atomic design

- Shared, domain-agnostic UI lives under `src/shared/components/{atoms,molecules,organisms}`; shared hooks under `src/shared/hooks/`; shared assets under `src/shared/assets/`; shared libraries under `src/shared/lib/`. Nothing in `src/shared/` may import from `src/features/` or `src/routes/`.
- Each feature slice uses `components/atoms/`, `components/molecules/`, `components/organisms/`, `templates/` for page shells, `pages/`, `dto/`, `hooks/`, `lib/`, and `services/impl/`.
- Prefer `@/shared/...` and feature aliases over deep relative paths; keep domain-specific components in their slice and promote to `shared` only when truly domain-agnostic.

- Collections of related errors, objects, members, or entities expected to grow use a folder with one file per item and an `index.ts` barrel. API errors live under `src/shared/lib/api/errors/` (`api-error.ts`, `not-found-error.ts`, `validation-error.ts`, `server-error.ts`, `api-error-from.ts`).
- Feature services use `services/<feature>.service.ts` for the contract, `services/impl/<feature>.service.impl.ts` for the concrete implementation, and `services/<feature>.binding.ts` for the binding. Do not use `*.api.service` naming.
- Service method names describe the semantic operation (`get`, `getAll`, `save`, `remove`, etc.), not transport verbs like `list` or `persist`.

## Local development

The frontend is an SPA served by Vite/TanStack Start tooling in SPA mode. The backend runs separately from the infrastructure stack (docker-compose or Kubernetes/Minikube).

```sh
bun install
cp .env.example .env
bun run dev
```

Configure `VITE_API_URL` in `.env` to point at the local BFF (see `.env.example`). The dev server runs on port `5173`; configure the BFF CORS allowlist accordingly.

## Local CI (git hooks)

Husky hooks are installed on `bun install` via the `prepare` script (or run `bun run prepare` manually):

- `pre-commit`: `bunx lint-staged`, which runs ESLint on staged `*.{ts,tsx}` files.
- `pre-push`: `bun run lint`, `bun run test`, `bun run typecheck`, and `bun run build`.

Use `--no-verify` only in emergencies.

## Verification

Run the same checks as CI:

```sh
bun run lint
bun run test
bun run typecheck
bun run build
```
