# Weva | Core API

> *We are the people, We are the value.*

**Current Version:** `v0.2.0-alpha (MVP)`

Welcome to the **Weva Core API** repository (`weva-core-mvp`). This is the public Node.js, Express, and MongoDB backend powering the Weva platform, which connects developers into small, balanced teams to build open-source software products and establish verifiable proof of work.

## Architecture and Open Core Model

Weva follows an **Open Core** architecture. This repository contains the transparent, open-source backend layer that contributors and integrators can inspect, run locally, and extend:

- [`config/`](config/README.md) — Environment loading and MongoDB connection bootstrap.
- [`models/`](models/README.md) — Mongoose schemas (`User`, `Team`, `ScoreEvent`) defining the platform data contract.
- [`controllers/`](controllers/README.md) — Request validation, Open Core domain rules, and database operations.
- [`routes/`](routes/README.md) — Express routers mapping REST endpoints to controllers.
- `scripts/seed.js` — Production-guarded demo data seeder (4 demo users and 2 recruiting teams).
- `server.js` — Express application entry point, middleware setup (`cors`, `express.json`), health-check (`GET /`), and route mounting (`/api/users`, `/api/teams`).

**Frontend Repository (Planned — Stage 2):** The web client will be developed in a separate repository (`weva-client` under `weva-team`) built with React, Vite, and Tailwind CSS, connecting directly to this API.

**Protected Internal Services:** Proprietary reputation scoring algorithms, 14-day escrow vesting workers, anti-gaming heuristics, and GitHub webhook verification/processing are maintained in separate internal services to protect platform integrity.

## API Overview

The server currently mounts the following REST route groups:

- `/api/users` — List users for the Dev User Switcher, retrieve developer profiles, and update whitelisted profile fields by GitHub handle (strict public projection, hiding `email` and internal fields).
- `/api/teams` — Browse recruiting teams, fetch single-team details, create new teams, join teams, and update team settings.

See [`routes/README.md`](routes/README.md) for the full endpoint reference.

## Development Roadmap (Backend + Client)

Weva is developed in sequential vertical slices combining backend and client progress so each milestone produces a testable, end-to-end flow.

### Completed Foundations
- [x] **Core Data Models** — `User`, `Team`, and `ScoreEvent` Mongoose schemas with compound indexes.
- [x] **Server & Database Bootstrap** — Express 5 server (`server.js`) and fail-fast MongoDB connection (`config/db.js`).
- [x] **Core Team & User Endpoints** — `GET/PUT /api/users/:githubHandle`, `GET/POST /api/teams`, `GET /api/teams/:teamId`, `POST /api/teams/:teamId/join`, and `PATCH /api/teams/:teamId/settings`.

### Active Sequential Roadmap (Stages 1–6)
- [x] **Stage 1: Minimal Server Readiness (Backend)** — Standalone `seed` script for demo users and teams, `GET /api/users` with strict field projection (hiding `email` and internal fields across user read endpoints), `GET /` health-check endpoint, and `npm run dev` script. Any dev-only utilities must be guarded by `NODE_ENV !== 'production'`.
- [ ] **Stage 2: Client Bootstrap & Discovery Lobby (`weva-client`)** — Initialize `weva-client` (React + Vite + Tailwind) with a Dev User Switcher, live Discovery Lobby (`GET /api/teams` with `status`/`tech` filters), and Team Detail page (`GET /api/teams/:teamId`).
- [ ] **Stage 3: Core Active Team Flows (`weva-client`)** — Create Team form (`POST /api/teams`), Join Team flow (`POST /api/teams/:teamId/join` with `409` duplicate-role handling), and Admin Team Settings (`PATCH /api/teams/:teamId/settings`).
- [ ] **Stage 4: Complete Team Lifecycle & Profile (Backend -> Client)** — Add `POST /api/teams/:teamId/leave` and `ObjectId` validation hardening in `updateTeamSettings`; wire Leave Team and Developer Profile view/edit (`GET/PUT /api/users/:githubHandle`) in `weva-client`. *(MVP Validation Milestone)*
- [ ] **Stage 5: Authentication & Onboarding (Backend -> Client)** — Real GitHub OAuth and auth middleware (`req.user`), replacing body-supplied IDs (`userId`/`creatorId`), plus user onboarding (`onboarding_pending` -> `available`).
- [ ] **Stage 6: GitHub Automation, Reputation & V2 Features** — GitHub Apps automation, webhooks, `ScoreEvent` escrow ledger endpoints, and post-MVP product features.

> **Scope Freeze:** Real OAuth, GitHub Apps automation, webhooks/`ScoreEvent` endpoints, and experimental product flags remain out of scope for Stages 1–3 and will only be introduced starting in Stages 5–6 after validating the Stage 4 MVP milestone.

## Local Development Setup

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas connection string)

### Steps

1. **Clone the repository:**

   ```bash
   git clone https://github.com/weva-team/weva-core.git
   cd weva-core
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env` file in the repository root (based on `.env.example`) and set your values:

   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/weva
   ```

   Never commit `.env` to version control.

4. **Seed demo data (development only):**

   ```bash
   npm run seed
   ```

   *(Guarded against running when `NODE_ENV=production`.)*

5. **Start the server:**

   ```bash
   npm run dev
   ```

   Or without auto-restart:

   ```bash
   node server.js
   ```

   When started successfully, the console logs `MongoDB Connected` and `Server is running on port 5000`. Verify via `GET http://localhost:5000/`.

---

#### _built with ❤️ by weva community_
