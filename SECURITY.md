# Security policy

## Protected assets

The application treats passwords, password hashes, signing secrets, database credentials, refresh tokens, subscriber addresses, unpublished articles, role assignments, and analytics exports as private.

Public article content and the frontend assets required to render it are not secrets and will remain visible through browser developer tools.

## Implemented controls

- PBKDF2-HMAC-SHA256 password hashing with 600,000 iterations and per-password salts
- HS256 JWTs with issuer, audience, token type, issue-time, expiry, and token-version validation
- Two-hour access tokens and fourteen-day rotating refresh sessions
- Server-side revocation and token-version invalidation after role changes
- HTTP-only, Secure-in-production, SameSite cookies
- Same-origin and CSRF checks for state changes
- Parameterized D1 and PostgreSQL queries
- Server-side Zod validation and request-size limits
- Role and record-ownership checks inside every protected API handler
- Database-backed rate limits:
  - Registration: 3/hour/IP
  - Login: 5/15 minutes/IP
  - Refresh: 30/hour/IP
  - Reader saves: 90/hour/IP
  - Newsletter: 5/hour/IP
  - Analytics events: 120/minute/IP
  - Article creation: 30/hour/IP
  - Article updates: 60/hour/IP
  - Role changes: 30/hour/IP
- CSP, HSTS, frame denial, MIME sniffing protection, restricted browser permissions, and no-store caching for protected routes
- Audit logs for registration, login attempts, article mutations, and role changes

## Deployment checklist

Before public launch:

1. Generate independent cryptographically random values for `JWT_SECRET` and `RATE_LIMIT_SECRET`.
2. Set the exact HTTPS `APP_ORIGIN`.
3. Use a managed PostgreSQL TLS connection with a least-privilege application user.
4. Apply all migrations and enable automated backups.
5. Register and promote the owner while access is restricted.
6. Confirm that a reader cannot reach publisher APIs and that an author cannot publish, delete, or edit another author's article.
7. Confirm that subscriber export and role management are limited to editor/admin and admin respectively.
8. Add provider-level DDoS/WAF rules and request-body limits in front of the Worker.
9. Configure monitoring for authentication failures, 429 responses, database errors, and unexpected role changes.
10. Rotate any secret that may have appeared in logs, screenshots, source control, support tickets, or chat.

## Reporting a vulnerability

Do not include passwords, tokens, database URLs, private subscriber data, or exploit payloads containing real user information in a public issue. Use a private security channel for the repository and rotate potentially exposed credentials immediately.
