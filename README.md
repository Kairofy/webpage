# Kairofy Frontend

Frontend web application for Kairofy, built with React, TypeScript, Vite, Tailwind CSS, TanStack Query, and TanStack Start (SPA mode) with file-based TanStack Router.

## Requirements

- [Bun](https://bun.sh) (package manager and script runner)

## Local development

The frontend runs independently from the backend stack. Start the backend with the infrastructure repository's docker-compose or Kubernetes/Minikube setup, then configure the API URL and start the dev server.

```sh
bun install
cp .env.example .env
# Set VITE_API_URL to the local BFF, e.g. http://localhost:3000/api
bun run dev
```

The dev server listens on port `5173`. Make sure the BFF CORS allowlist includes the frontend origin.

## Scripts

```sh
bun run dev          # TanStack Start dev server (SPA mode)
bun run build        # TanStack Start production build
bun run typecheck    # TypeScript typecheck
bun run lint         # ESLint
bun run test          # Vitest test suite
bun run test:watch    # Vitest watch mode
bun run preview      # Preview the production build
```

## Environment

| Variable | Description | Local example |
|---|---|---|
| `VITE_API_URL` | Base URL of the BFF API | `http://localhost:3000/api` |

## Contributing

Follow gitflow branching (`feature/*`, `fix/*`, `chore/*`), Conventional Commits, and one pull request per work unit. Work is delivered incrementally.
