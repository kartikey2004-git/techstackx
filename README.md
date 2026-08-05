# Holocron — a Star Wars character browser

**Holocron** is a searchable, filterable browser for [SWAPI](https://swapi.info)'s Star Wars character data, sitting behind a full email-verified authentication system. Browse characters, filter by species/homeworld/film, and dig into per-character details — all gated behind login, with session-based auth, Docker for dev and prod, and a typed MERN stack underneath.

## Project Overview

This started as a MERN authentication boilerplate (email verification, password reset, server-side sessions) and grew a real feature on top: a protected `/characters` page, plus a public data-driven preview on `/home`, both built against the public [SWAPI](https://swapi.info) API.

Target audience: developers who want a reference for wiring a non-trivial, cached, searchable data feature into an existing session-authenticated MERN app — search/filter/infinite-scroll state, a details modal with a secondary data fetch, and a tested integration path, without reaching for a second backend.

## Features

**Authentication**

- **Email Verification** — token-based sign-up confirmation via [Resend](https://resend.com/), with resend/cancel-and-retry flows.
- **Password Reset** — forgot-password email flow with a time-limited reset token.
- **Server-Side Sessions** — `express-session` + `connect-mongo`, not JWT; session persists in MongoDB.
- **Route Guards** — authenticated users are redirected away from `/login`/`/register`; unauthenticated users are redirected to `/login` from protected routes.

**Characters**

- **Search** — instant, debounced search by name.
- **Filters** — species, homeworld, and film, combinable, with active-filter chips and a one-click reset.
- **Infinite Scroll** — loads more characters as you scroll (with a manual "Load more" fallback), rather than paged clicks.
- **Character Modal** — height/mass/birth year/creation date/film count, plus a homeworld lookup (planet, terrain, climate, resident count) resolved from cached reference data — no extra network round-trip.
- **Cached & Cancellable** — TanStack Query caches all SWAPI resources (people/species/planets/films) and forwards `AbortSignal` so in-flight requests are cancelled on unmount.

## Tech Stack

### Frontend (`client/`)

- **React 18** + **Vite** — migrated off Create React App, kept the CRA-like dev experience (port 3000, `REACT_APP_*` env vars, `build/` output dir).
- **TypeScript**
- **Redux** (classic, not Redux Toolkit) + **React Redux** — session/user state only.
- **TanStack Query** — SWAPI data fetching/caching.
- **React Router v6**
- **Tailwind CSS v4** + **shadcn/ui** (`base-nova` style) on **Base UI** primitives — dialog, select, dropdown-menu, avatar, badge, skeleton, etc.
- **Aceternity UI** — parallax hero/scroll, typewriter/flip-words text, focus cards, floating dock, link preview, layered into the marketing-style pages (`motion`, `@tabler/icons-react`, `@radix-ui/react-hover-card`).
- **React Hook Form** + **Yup** — form validation.

### Backend (`server/`)

- **Express 4** + **TypeScript**
- **MongoDB** + **Mongoose**
- **Passport (local strategy)** + **express-session** + **connect-mongo**
- **Joi** — request validation
- **bcryptjs** — password hashing
- **Resend** — transactional email
- **Winston** — logging
- **helmet**, **compression**, **cors**, **express-rate-limit** — production hardening

### Testing

- **Vitest** + **React Testing Library** + **MSW** — client unit/integration tests (`client/src/pages/CharactersPage.test.tsx` mocks the four SWAPI endpoints and drives the card → modal → close flow).
- **Playwright** — end-to-end smoke test (`e2e/`).
- **CodeQL** — static security scanning (`.github/workflows/`).

### Infrastructure

- **Docker Compose** — separate dev (hot reload, bind mounts) and prod (Nginx-served static client, multi-stage builds) stacks.
- **MongoDB** container in dev; **MongoDB Atlas** in the deployment guide.

## Project Structure

```
techstackx/
├── client/                       # Vite + React frontend
│   ├── src/
│   │   ├── api/                  # Auth API calls (axios wrappers)
│   │   ├── components/           # Shared app components (NavBar, Footer, AuthLayout, route guards)
│   │   │   └── ui/               # shadcn/Base UI + Aceternity primitives
│   │   ├── hooks/                # App-wide hooks (useDebounce, useInView, useServerError)
│   │   ├── modules/
│   │   │   └── characters/       # The Characters feature module
│   │   │       ├── components/   # CharacterCard, CharacterGrid, CharacterModal, FilterBar, SearchBar…
│   │   │       ├── hooks/        # React Query hooks + useCharacters/useCharacterFilters
│   │   │       ├── lib/          # swapi client, formatters, species-color map, constants
│   │   │       └── types/        # SWAPI resource types
│   │   ├── pages/                # One file per route (Home, Login, Register, Characters, Profile…)
│   │   ├── store/                # Redux (actions/reducers/thunks) — session/user state
│   │   └── test/                 # Vitest setup + MSW handlers/fixtures
│   └── vite.config.ts / vitest.config.ts
├── server/                       # Express backend
│   ├── controllers/              # Request handlers
│   ├── services/                 # Business logic (user, token, email, logger)
│   ├── models/                   # Mongoose schemas (user, token, session)
│   ├── routes/                   # Express routers
│   ├── validations/              # Joi schemas
│   ├── middlewares/               # Error handler
│   └── startup/                  # Composition root (db, cors, passport, rate-limit, prod)
├── e2e/                          # Playwright smoke tests
├── docs/                         # LOCAL_SETUP.md, DEPLOYMENT.md
├── docker-compose.yml            # Dev stack
└── docker-compose.prod.yml       # Prod stack
```

## Getting Started

### Prerequisites

- Node.js (see `.nvmrc`) or Docker
- A [Resend](https://resend.com/) API key (required — the app won't start meaningfully without it)
- Yarn (canonical package manager for this repo — see `docs/LOCAL_SETUP.md`)

### Installation (Docker — recommended)

1. Clone the repository:

   ```bash
   git clone https://github.com/kartikey2004-git/techstackx.git
   cd techstackx
   ```

2. Copy and fill in environment files:

   ```bash
   cp server.example.env server.dev.env
   ```

   Set `BREVO_SMTP_USER`, `BREVO_SMTP_KEY`, `SESSION_KEY`, `SENDING_EMAIL` — see [Environment variables](#environment-variables) below.

3. Run the dev stack:

   ```bash
   docker compose up --build
   ```

4. Open [http://localhost:3000](http://localhost:3000).

### Installation (without Docker)

See [`docs/LOCAL_SETUP.md`](docs/LOCAL_SETUP.md) for running MongoDB, the server, and the client directly — including the `.env` loading gotcha (`server/index.ts` doesn't call `dotenv.config()`, so plain `.env` files aren't picked up outside Docker without exporting the vars yourself).

## Environment variables

Set these in `server.dev.env` (rename from `server.example.env`):

| Variable | Description |
|---|---|
| `BREVO_SMTP_HOST` | SMTP relay host, defaults to `smtp-relay.brevo.com` if unset. |
| `BREVO_SMTP_PORT` | SMTP relay port, defaults to `587` if unset. |
| `BREVO_SMTP_USER` | Your [Brevo](https://www.brevo.com/) account login email — required, the app can't send verification/reset emails without it. |
| `BREVO_SMTP_KEY` | SMTP key generated in Brevo → SMTP & API → SMTP tab. |
| `SESSION_KEY` | Secret used to sign session hashes. Use a long random string. |
| `SENDING_EMAIL` | The "from" address for confirmation/reset emails. Must be a sender you've verified in Brevo (Senders, Domains & Dedicated IPs → Senders). |

## Available Scripts

**Client** (`client/`)

- `yarn dev` — start the Vite dev server
- `yarn build` — type-check and build for production
- `yarn preview` — preview the production build
- `yarn test` — run the Vitest suite once
- `yarn test:watch` — run Vitest in watch mode

**Server** (`server/`)

- `yarn dev` — start with `ts-node-dev` (hot reload)
- `yarn build` — compile TypeScript + resolve path aliases
- `yarn start` — build, then run the compiled output

**E2E** (`e2e/`)

- `yarn test:e2e` — run Playwright locally (debug mode)
- `yarn test:ci` — run Playwright headless (used in CI against the full Docker prod stack)

## Docs

| Doc | Covers |
|---|---|
| [`docs/LOCAL_SETUP.md`](docs/LOCAL_SETUP.md) | Running the app without Docker, the canonical-package-manager note, the full API surface. |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | Deploying client (Vercel) + server (Render), including the cross-domain session-cookie fix that deployment requires and doesn't yet have applied. |

## Development & Contribution

### Code style

- **TypeScript strict mode** on both `client/` and `server/` (`noUnusedLocals`, `strictNullChecks`, etc.) is the enforced quality gate — there's no separate ESLint/Prettier config in this repo, so `tsc --noEmit` is what CI-equivalent checking relies on.
- Server files export named functions **and** a default object aggregating them; new server modules should follow that pattern.
- Client feature code lives under `src/modules/<feature>/{components,hooks,lib,types}`; shared cross-feature UI stays in `src/components`.

### Workflow

1. Branch from `master`.
2. Match the existing patterns in the file/folder you're touching before introducing a new one.
3. Run `yarn tsc --noEmit`, `yarn test`, and `yarn build` in `client/` (and the server equivalents) before committing.
4. Keep commits scoped — one logical change per commit, Conventional Commits style (`feat:`, `fix:`, `refactor:`, …).

## Security

This repository is scanned with CodeQL for vulnerabilities.