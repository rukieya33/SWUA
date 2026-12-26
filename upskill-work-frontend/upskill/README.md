# Upskill and Work: auth starter

    npm install
    npm run dev      # expects your API on http://localhost:4000
    npm audit

## API the frontend expects

| Endpoint | Behaviour |
|---|---|
| GET /api/auth/csrf | `{ csrfToken }`, tied to a cookie/session |
| POST /api/auth/register | 2xx with the same response whether or not the email exists |
| POST /api/auth/login | Sets a session cookie; 401 on bad details, 429 when limited |
| GET /api/auth/me | `{ name, ... }` or 401 |
| POST /api/auth/logout | Destroys the session |

## The server must

- Set the cookie `HttpOnly; Secure; SameSite=Lax` and issue a new session ID at login.
- Hash passwords with Argon2id, and reject common or breached ones.
- Verify CSRF tokens, validate all input and rate limit auth routes.
- Require email verification and expire idle sessions itself.
- Check permissions on every request.

## Hosting

Use HTTPS. Serve `index.html` for all app routes and put `/api` on the same origin.
Send these headers: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
and `Content-Security-Policy: frame-ancestors 'none'` (this cannot go in a meta tag).

Never put secrets in frontend code or `VITE_` variables. Avoid `dangerouslySetInnerHTML`.
