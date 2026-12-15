# Routes

TanStack Start uses file-based routing. Every `.tsx` file in this directory defines a route or layout.

## Conventions

| File | URL |
| --- | --- |
| `index.tsx` | `/` |
| `login.tsx` | `/login` |
| `dashboard/planes.tsx` | `/dashboard/planes` |
| `chat/$id.tsx` | `/chat/:id` |
| `$.tsx` | `/*` splat |
| `_protected.tsx` | pathless layout route |
| `__root.tsx` | app shell wrapping every page |

- Pathless layouts such as `_protected.tsx` render children through `<Outlet />` and run guards in `beforeLoad`.
- Route files stay thin: validate search params, declare `loaderDeps` and `loader` with `context.queryClient.ensureQueryData(...)`, set `pendingComponent`/`errorComponent`/`head`, then render the feature page with `useSuspenseQuery` where applicable.
- Put feature logic, services, DTOs and query options under `src/features/<feature>/`.
- `routeTree.gen.ts` is generated automatically; do not edit it by hand.
