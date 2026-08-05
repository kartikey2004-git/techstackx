# Local Setup

## What this project is

A MERN authentication boilerplate:

- **`client/`** — React 18 + Redux + TypeScript, built with Vite (migrated from Create React App). Talks to the API with `axios` (`withCredentials: true`), so auth is **cookie/session based**, not JWT.
- **`server/`** — Node/Express + TypeScript. Uses `express-session` with a MongoDB-backed store (`connect-mongo`), `passport-local` for login, [Resend](https://resend.com/) for transactional email, `helmet`/`compression` in production, and a global rate limiter (20 req/min).
- **MongoDB** — required by both sessions and app data.
- **`e2e/`** — Playwright smoke tests that run against the Dockerized prod stack.

Node version pinned in `.nvmrc`: **22.12.0**. Package manager: **yarn** (both `yarn.lock` and a `package-lock.json` exist per package, but Dockerfiles/CI use yarn — stick with yarn).

## Option A — Docker Compose (recommended, matches CI)

This is the path the repo is built around: hot reload for both client and server, Mongo included.

1. Install Docker: <https://docs.docker.com/get-docker/>
2. Copy the env template and fill it in:
   ```bash
   cp server.example.env server.dev.env
   ```
   Edit `server.dev.env`:
   - `BREVO_SMTP_USER` and `BREVO_SMTP_KEY` — required, get them from Brevo → SMTP & API → SMTP tab (free account at <https://www.brevo.com/>). Without them, register/reset emails will fail (the register flow returns HTTP 503 if the email service is unavailable).
   - `SENDING_EMAIL` — the "from" address for those emails. It must be a sender you've verified in Brevo (Senders, Domains & Dedicated IPs → Senders) — Brevo rejects sends from unverified addresses.
   - `SESSION_KEY` — any long random string (used to sign the session cookie).
   - Leave `MONGO_URI=mongodb://mongo:27017/DEV`, `PORT=8081`, `HOST=localhost:3000` as-is — these match the Docker network.
3. `client.dev.env` already works out of the box (`REACT_APP_API_URL=http://localhost:8081`) — no changes needed.
4. From the repo root:
   ```bash
   docker compose up --build
   ```
5. Open:
   - Frontend: <http://localhost:3000>
   - Backend health check: <http://localhost:8081/healthcheck>

Both containers mount your local source (`./client`, `./server`) as volumes, so edits hot-reload. `node_modules` stays in an anonymous volume — if you add a new dependency, install it inside the container (`docker compose exec server yarn add <pkg>`) or bring the stack down/up again, otherwise the container won't see it.

## Option B — Run without Docker

Needs a local or remote MongoDB instance reachable by connection string.

**Server:**
```bash
cd server
yarn install
```
Create `server/.env` (or export vars in your shell) with:
```
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/DEV
PORT=8081
HOST=localhost:3000
BREVO_SMTP_HOST=smtp-relay.brevo.com
BREVO_SMTP_PORT=587
BREVO_SMTP_USER=<your_brevo_login_email>
BREVO_SMTP_KEY=<your_brevo_smtp_key>
SENDING_EMAIL=<your_verified_sender_email>
SESSION_KEY=<random_string>
```
Note: `server/index.ts` reads `process.env.*` directly — it does not call `dotenv.config()`, so a plain `.env` file won't be picked up automatically. Either export the variables in your shell before running, or run via `env $(cat .env | xargs) yarn dev` (bash) / set them in your terminal profile on Windows.
```bash
yarn dev   # ts-node-dev with hot reload, http://localhost:8081
```

**Client** (separate terminal):
```bash
cd client
yarn install
```
Create `client/.env`:
```
REACT_APP_API_URL=http://localhost:8081
```
```bash
yarn start   # http://localhost:3000
```

## API surface (for reference)

- `POST /api/user/register`, `POST /api/user/register/cancel`, `GET /api/user`
- `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/login/forgot`, `POST /api/auth/login/reset/:token`, `GET /api/auth/confirmation/:token`, `POST /api/auth/send-confirmation`
- `GET /healthcheck` — returns `OK`, no `/api` prefix

## Common gotchas

- **CORS is strict**: `server/startup/cors.ts` only allows origins built from the `HOST` env var (`http://HOST`, `https://HOST`, and the raw value). If the client is running on a different host/port than what `HOST` resolves to, requests will be blocked.
- **No Resend key → registration breaks**: the register endpoint returns a 500/503 if email sending fails, so you can't skip this even for local testing of the register flow.
- **Resend sandbox restriction**: until you verify a domain, Resend only delivers emails sent from `onboarding@resend.dev` to the email address on your own Resend account — register/reset with that same address locally, or verified emails to other addresses will silently not arrive.
- **Sessions are stored in Mongo**, not memory — if Mongo isn't reachable, login will silently fail to persist.
