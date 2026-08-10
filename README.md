# The Curated Pin

A full-stack editorial and affiliate publication for pets, jewelry, nails, home decor, digital products, and other Pinterest-friendly niches.

The repository contains the public site, reader accounts, synced favorites/read-later lists, the newsletter funnel, analytics, and a role-protected publishing dashboard.

## What is included

- Public multi-category editorial website
- Registration, login, logout, and session refresh
- PostgreSQL production schema and migration runner
- Cloudflare D1 adapter for the current Sites deployment
- RBAC with `reader`, `author`, `editor`, and `admin` roles
- Article create/edit/publish/delete workflows
- User-role management for administrators
- Synced favorites and read-later lists for signed-in readers
- Newsletter capture and subscriber CSV export
- Page-view, search, referral, save, and outbound-link analytics
- Docker-based local PostgreSQL setup
- Responsive login, account, saved-library, and admin interfaces

## Roles

| Role | Permissions |
| --- | --- |
| Reader | Read articles and sync favorites/read-later lists |
| Author | Reader permissions plus create and edit their own drafts |
| Editor | Publish, edit, and delete all articles; export subscribers |
| Admin | Editor permissions plus user and role management |

All authorization is enforced again on the server. Hiding a button is never treated as a security boundary.

## Security model

- Passwords are hashed with PBKDF2-HMAC-SHA256 and unique salts.
- Short-lived JWT access tokens and rotating refresh tokens are stored in `HttpOnly`, `SameSite=Lax` cookies.
- Refresh sessions are hashed in the database and can be revoked.
- Role changes invalidate active sessions.
- All database values use bound parameters; user input is never concatenated into SQL.
- Zod validates authentication, content, newsletter, analytics, save, and role-management input.
- State-changing requests require a same-origin browser context; authenticated JSON writes also require a CSRF token.
- Durable per-IP rate limits protect login, registration, refresh, saves, analytics, newsletter, and publishing routes.
- Security headers include CSP, HSTS on HTTPS, frame denial, MIME sniffing protection, a restrictive permissions policy, and a strict referrer policy.
- Password hashes, JWT secrets, database credentials, and full user records are server-only.

The browser's Inspect/Developer Tools can always show public HTML, CSS, JavaScript, network requests, and any public article content. Security comes from never sending secrets or unauthorized data to the browser—not from trying to hide public frontend code.

See [SECURITY.md](./SECURITY.md) for the threat model and operational checklist.

## Local setup with PostgreSQL

Requirements: Node.js 22+, npm, Docker, and Docker Compose.

1. Copy `.env.example` to `.env.local` and replace every placeholder.
2. Start PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

3. Install dependencies and apply the PostgreSQL schema:

   ```bash
   npm ci
   DATABASE_URL="postgresql://curated_pin:change-me@localhost:5432/curated_pin" npm run db:migrate:postgres
   ```

4. Start the application:

   ```bash
   npm run dev -- --host 0.0.0.0 --port 3000
   ```

5. Register the intended owner account. On a generic PostgreSQL host, promote that already-registered account from the server:

   ```bash
   DATABASE_URL="postgresql://curated_pin:change-me@localhost:5432/curated_pin" npm run user:promote -- owner@example.com
   ```

The promotion command is intentionally server-side. A public registration request cannot assign itself a privileged role.

To run both services through Docker during development:

```bash
docker compose --profile app up --build
```

Change the example passwords and secrets in `docker-compose.yml` before using it outside a local machine.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | For PostgreSQL | PostgreSQL connection string. If absent on Sites, the app uses the bound D1 database. |
| `JWT_SECRET` | Yes | HMAC key for access and refresh JWTs; use at least 32 random bytes. |
| `RATE_LIMIT_SECRET` | Yes | Independent secret used when hashing client identifiers. |
| `ADMIN_EMAIL` | Recommended | Owner email allowed to bootstrap through a verified platform identity. |
| `APP_ORIGIN` | Yes in production | Exact public HTTPS origin used by same-origin checks. |
| `NODE_ENV` | Yes in production | Set to `production` so cookies are always marked Secure. |

Never commit `.env.local`, production connection strings, passwords, or signing secrets.

## Database migrations

- PostgreSQL migrations: `postgres/migrations/`
- Cloudflare D1/SQLite migrations: `drizzle/`

Run PostgreSQL migrations with:

```bash
DATABASE_URL="your-postgres-url" npm run db:migrate:postgres
```

Generate a new D1 migration after editing `db/schema.ts` with:

```bash
npm run db:generate
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
npm audit --omit=dev
```

## Push to your own GitHub repository

After downloading the source ZIP:

```bash
git init
git add .
git commit -m "Initial secure full-stack site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/the-curated-pin.git
git push -u origin main
```

If you cloned an existing Git repository instead, rename its current remote before adding yours:

```bash
git remote rename origin sites-origin
git remote add origin https://github.com/YOUR_USERNAME/the-curated-pin.git
git push -u origin main
```

Use a private GitHub repository until production secrets are configured and the security checklist has been reviewed.

## Hosting

The checked-in build targets Cloudflare Workers through Vinext and is already compatible with the Sites lifecycle. For an independent deployment:

1. Create a managed PostgreSQL database (for example Neon, Supabase Postgres, or managed PostgreSQL).
2. Run `npm run db:migrate:postgres` against it.
3. Configure the five production variables above in the hosting provider—not in Git.
4. Build with `npm run build` and deploy the generated Worker artifact.
5. Keep the site private for the first registration, establish the admin account, test RBAC, then make the publication public.

Do not expose PostgreSQL directly to the public internet without provider-level TLS, authentication, backups, and network controls.
