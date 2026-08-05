# Deploying to Production — Vercel (client) + Render (server)

## Why this isn't a drop-in deploy

Auth in this app is **session-cookie based** (`express-session` + `passport-local`), not JWT. The client (`axios`, `withCredentials: true`) and server exchange a `connect.sid` cookie. Once client and server live on **different domains** (`*.vercel.app` and `*.onrender.com`), the cookie becomes a **cross-site cookie**, which browsers block unless it's explicitly marked `Secure; SameSite=None`. The codebase currently doesn't set that, so the code change in [Step 4](#step-4--required-code-change-for-cross-domain-cookies) is not optional polish — **without it, login will appear to succeed but the session won't persist** (every subsequent request looks logged-out).

You'll also need external services the local Docker setup doesn't require:
- **MongoDB Atlas** (Render has no managed Mongo) — free M0 cluster is fine.
- **Resend** — already required even locally. For production you must **verify a sending domain** in the Resend dashboard (Domains → Add Domain, then add the SPF/DKIM DNS records it gives you) — the sandbox `onboarding@resend.dev` sender only delivers to your own Resend account email, not real users.

## Order of operations

1. Create MongoDB Atlas cluster.
2. Verify a sending domain in Resend and set `SENDING_EMAIL` to an address on it (e.g. `noreply@yourdomain.com`).
3. Deploy the server to Render → note its URL.
4. Apply the cross-domain cookie fix (below).
5. Deploy the client to Vercel, pointing at the Render URL → note its URL.
6. Go back to Render and set `HOST` to the real Vercel domain, redeploy.

---

## Step 1 — MongoDB Atlas

1. Create a free cluster at <https://www.mongodb.com/cloud/atlas>.
2. Database Access → create a user/password.
3. Network Access → add `0.0.0.0/0` (Render's outbound IPs aren't static on standard plans, so an IP allowlist isn't practical here).
4. Copy the connection string, e.g.:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/production?retryWrites=true&w=majority
   ```

## Step 2 — Verify a sending domain in Resend

1. Resend dashboard → Domains → Add Domain (a subdomain like `mail.yourdomain.com` is fine and recommended over the root domain).
2. Add the SPF and DKIM DNS records it gives you at your domain registrar. Verification can take up to 72 hours but is usually much faster.
3. Once verified, `SENDING_EMAIL` can be any address on that domain, e.g. `noreply@mail.yourdomain.com`.

Until this is done, keep using `SENDING_EMAIL=onboarding@resend.dev` for testing — just know it will only deliver to your own Resend account email, not real users.

## Step 3 — Server on Render

Create a **Web Service** pointing at this repo, root directory `server`.

| Setting | Value |
|---|---|
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `yarn install --frozen-lockfile && yarn build` |
| Start Command | `node build/index.js` |
| Health Check Path | `/healthcheck` |

Render also detects `server/Dockerfile` if you'd rather deploy it as a Docker service (`CMD ["yarn", "start:prod"]`, exposes `8081`) — either works; native Node is simpler to iterate on.

Environment variables (Render → Environment):

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGO_URI` | your Atlas connection string |
| `SESSION_KEY` | a long random string (e.g. `openssl rand -hex 32`) |
| `BREVO_SMTP_HOST` | `smtp-relay.brevo.com` |
| `BREVO_SMTP_PORT` | `587` |
| `BREVO_SMTP_USER` | your Brevo account login email |
| `BREVO_SMTP_KEY` | your Brevo SMTP key (Brevo → SMTP & API → SMTP tab) |
| `SENDING_EMAIL` | an address on your **verified** Brevo sender (e.g. `noreply@yourdomain.com`) |
| `HOST` | the frontend domain, **no protocol, no trailing slash** — e.g. `your-app.vercel.app` (placeholder until Step 5) |

Don't set `PORT` — Render injects it, and `server/index.ts` already reads `process.env.PORT`.

Deploy, then confirm `https://<your-service>.onrender.com/healthcheck` returns `OK`.

## Step 4 — Required code change for cross-domain cookies

Render terminates TLS in front of your app, so Express needs `trust proxy` set for `secure` cookies to work, and the session cookie needs `sameSite: "none"` + `secure: true` to be sent cross-site.

In `server/index.ts`, before the session middleware:

```ts
app.set("trust proxy", 1); // required behind Render's proxy for secure cookies
```

And update the session config:

```ts
app.use(
  session({
    secret: process.env.SESSION_KEY!,
    resave: false,
    saveUninitialized: false,
    proxy: true,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    },
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI || "mongodb://localhost:27017/test",
    }),
  })
);
```

Keeping the conditional on `NODE_ENV` means local dev (plain HTTP, same-site) is unaffected.

> This change isn't in the current source — apply it before deploying, or ask me to make the edit directly. (`server/services/email.service.ts` already picks `http`/`https` based on `NODE_ENV` for the reset/verification links, so no change is needed there.)

## Step 5 — Client on Vercel

Import the repo into Vercel, with:

| Setting | Value |
|---|---|
| Root Directory | `client` |
| Framework Preset | Vite (auto-detected) |
| Build Command | `yarn build` (default — runs `tsc && vite build`) |
| Output Directory | `build` (configured in `vite.config.ts`, not Vite's default `dist`) |

Environment variable (Vercel → Settings → Environment Variables, add for **Production**):

| Key | Value |
|---|---|
| `REACT_APP_API_URL` | `https://<your-service>.onrender.com` |

Vite bakes `REACT_APP_*` vars in at build time (via the `envPrefix`/`define` config in `vite.config.ts`, kept for CRA compatibility) — if you change this later you must **redeploy**, not just restart. Vercel handles the SPA fallback (`try_files ... /index.html` equivalent) automatically, so client-side routes like `/login/reset/:token` work without extra config.

## Step 6 — Close the loop

Go back to the Render service, set `HOST` to your actual Vercel domain (e.g. `your-app.vercel.app`, or your custom domain if you attach one), and redeploy. This value drives both:
- `server/startup/cors.ts` — which origins are allowed to call the API with credentials.
- `server/services/email.service.ts` — the domain used in reset/verification email links.

## Verifying it works

1. `https://<render-service>.onrender.com/healthcheck` → `OK`.
2. Load the Vercel URL, register a test account — check the email arrives with an `https://<vercel-domain>/account/confirm/...` link.
3. Log in, refresh the page — you should stay logged in (this is the check that confirms the cross-site cookie fix in Step 4 actually worked).
4. Check browser devtools → Application → Cookies: the `connect.sid` cookie should show `Secure` and `SameSite=None`.

## Notes / gotchas

- **Render free tier spins down on idle** — the first request after inactivity can take 30–60s; not a bug, just cold start.
- **Rate limiting** (`server/startup/rate-limit.ts`) is 20 req/min per IP globally — fine for testing, but be aware if you're behind Render's proxy without `trust proxy` set, all requests may appear to come from the same IP and hit the limit faster. Step 4's `trust proxy` fix addresses this too.
- **CORS `HOST`** must be the bare domain — `cors.ts` builds allowed origins as `https://${HOST}`, `http://${HOST}`, and `${HOST}` itself, so including `https://` in the env var itself produces a malformed origin and CORS will fail.
