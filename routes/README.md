# Routes Directory

**Current Version:** `v0.2.0-alpha (MVP)`

This directory defines the Express routers that expose the Weva REST API and bind URL paths and HTTP methods to controller handlers.

## Role in Open Core Architecture

In the Weva **Open Core** model, `routes/` represents the public HTTP contract mounted in `server.js`. Keeping routing separate from controller logic makes the public API surface easy to audit and extend.

- **Public layer (`routes/`):** REST endpoint definitions, path parameters, and middleware attachment points.
- **Protected layer (internal services):** Internal-only endpoints for reputation computation, escrow processing, and private webhook ingestion are hosted in separate internal services rather than exposed through these public routers.

## Modules in This Directory

- `userRoutes.js` — Mounted at `/api/users` in `server.js`. Maps developer profile routes to `controllers/userController.js`.
- `teamRoutes.js` — Mounted at `/api/teams` in `server.js`. Maps team discovery, details, creation, membership, and settings routes to `controllers/teamController.js`.

## Endpoint Reference

### Health Check (`/`)

| Method | Path | Handler | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | inline (`server.js`) | Service health-check returning status, service name, and active `NODE_ENV`. |

### Users (`/api/users`)

| Method | Path | Handler | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users` | `getAllUsers` | List users with strict public projection (for the Dev User Switcher). |
| `GET` | `/api/users/:githubHandle` | `getUserProfile` | Fetch a developer profile by GitHub handle (strict public projection). |
| `PUT` | `/api/users/:githubHandle` | `updateUserProfile` | Update whitelisted profile fields for a developer. |

### Teams (`/api/teams`)

| Method | Path | Handler | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/teams` | `getAllTeams` | List teams (supports `status` and `tech` query parameters). |
| `POST` | `/api/teams` | `createTeam` | Create a new team with creator and optional initial members. |
| `GET` | `/api/teams/:teamId` | `getTeamById` | Fetch single-team details with populated member summaries. |
| `POST` | `/api/teams/:teamId/join` | `joinTeam` | Add an eligible user to a recruiting team. |
| `PATCH` | `/api/teams/:teamId/settings` | `updateTeamSettings` | Update team settings (team admins only). |

## Development Roadmap and Progress

- [x] User profile routes (`/api/users/:githubHandle`).
- [x] Team discovery, single-team lookup, creation, join, and settings routes (`/api/teams`).
- [x] **Stage 1:** Add `GET /api/users` (for Dev User Switcher with strict field projection) and enable `GET /` health-check in `server.js`.
- [ ] **Stage 4:** Add `POST /api/teams/:teamId/leave` to complete the core team lifecycle.
- [ ] **Stage 5:** Attach route-level authentication and authorization middleware on mutating endpoints, plus onboarding routes.
