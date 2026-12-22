# Copilot instructions

## Repository layout

- npm workspaces: `apps/backend` and `apps/frontend`.
- Backend is an Express 5 + tsoa + TypeORM API. It uses Auth0 JWT bearer authentication and PostgreSQL by default, with MySQL and MSSQL configuration support.
- Frontend is React 19 + Vite. Auth0 supplies browser authentication and access tokens; Vite proxies `/api` to the backend in local development.
- Database schema changes belong in TypeORM migrations under `apps/backend/src/database/migrations/`; `synchronize` is disabled.

## Build and run commands

Run workspace commands from the repository root.

```powershell
npm ci --include=optional

npm run dev --workspace=@approval-workflow/backend
npm run dev --workspace=frontend
```

- Backend default port: `3000`; Swagger UI is at `http://localhost:3000/api/docs`.
- Frontend is fixed to `http://localhost:5173`.
- `apps/backend/.env` must provide database credentials and `AUTH0_DOMAIN` / `AUTH0_AUDIENCE`.
- `apps/frontend/.env` must provide `VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID`, and `VITE_AUTH0_AUDIENCE`. Set `VITE_API_URL` only if the frontend is not using the Vite `/api` proxy.

Build the whole application using the same commands as CI:

```powershell
npm run build --workspace=@approval-workflow/backend
npm run build --workspace=frontend
npm run typecheck --workspace=@approval-workflow/backend
npm run lint --workspace=frontend
```

The backend build regenerates tsoa routes and Swagger output before running `tsc`. Do not hand-edit `apps/backend/src/generated/routes.ts` or `apps/backend/src/generated/swagger.json`; change a controller or DTO and regenerate with `npm run generate:api --workspace=@approval-workflow/backend`.

Database commands:

```powershell
npm run migration:show --workspace=@approval-workflow/backend
npm run migration:run --workspace=@approval-workflow/backend
npm run migration:revert --workspace=@approval-workflow/backend
```

There is currently no automated test suite or test runner. The root `npm test` command is only an error placeholder, and no single-test command exists.

## Backend architecture and conventions

- `src/server.ts` loads environment variables, initializes TypeORM, and starts Express.
- `src/app.ts` configures Helmet, CORS for `localhost:5173`, JSON parsing, tsoa routes, Swagger, and centralized error handling.
- Controllers live in `src/modules/**/*.controller.ts` and use tsoa decorators. Routes are derived from `@Route`, `@Get`, `@Post`, `@Security`, and related decorators.
- Follow the existing module split: controller for transport and tsoa metadata, service for application logic and status transitions, repository for TypeORM queries.
- Authenticated controllers receive the Express request and read the bearer token subject (`sub`) through the existing authentication setup. Map that Auth0 subject to an application `User` with `UserService.findOrCreate`.
- Request ownership is enforced in `RequestService`/`RequestRepository`; preserve the requester check rather than relying only on route protection.
- Use `RequestStatus` and `UserRole` enums rather than adding new status or role string literals.
- TypeScript uses NodeNext/ESM with strict type checking. Relative backend imports include the `.js` suffix even though the source files are `.ts`.
- Database configuration is in `src/config/database.config.ts`; supported `DB_TYPE` values are `postgres`, `mysql`, and `mssql`. Defaults include PostgreSQL port `5333` and database host `localhost`.

## Frontend architecture and conventions

- `src/main.tsx` is the application bootstrap and configures `Auth0Provider`.
- `src/App.tsx` owns authentication state and verifies the backend session through `GET /api/auth/me`.
- Feature UI belongs under `src/features/<feature>/`; the current request creation UI is in `src/features/requests/CreateRequestForm.tsx`.
- Obtain access tokens with `getAccessTokenSilently()` and send them as `Authorization: Bearer <token>`.
- For API calls, use the Vite `/api` proxy in local development. `VITE_API_URL` is an optional absolute base for deployments that do not expose `/api` through the frontend origin.
- Frontend linting is ESLint with React hooks and React refresh rules; only `dist` is globally ignored.
