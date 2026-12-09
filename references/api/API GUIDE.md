# Fragments API Guide

Reference for the PHP backend. What each endpoint does, what it expects, and what it sends back. The live code runs from Laragon's `www/fragments-api/`; this is a reference mirror (see the note in `references/REFERENCES.md`).

## How auth works (๑ᵔ⤙ᵔ๑)

There's no token to pass around—it's a plain PHP sessions, carried by a cookie the browser sends automatically once you're logged in.

1. `POST /login.php` with an admin's email + password = success, the server starts a session and the browser stores the session cookie.
2. Every request after that (from the same browser) automatically includes that cookie—as long as `fetch()` calls are made with `credentials: 'include'` (this is baked into `src/lib/api.js`, so it's automatic from the frontend).
3. Endpoints that require an admin call `require_admin()` internally, which checks for that session. No session resulted in `401 Not authenticated`.
4. `POST /logout.php` destroys the session.
5. `GET /me.php` is how the frontend checks "am I still logged in?" on page load. They returns the current admin, or `401` if not.

**Public vs. admin-only, per endpoint:** `characters.php`, `aus.php`, and `posts.php` each split by HTTP method. `GET` is always public (no login needed), `POST` / `PUT` / `DELETE` always require an admin session.

## Response shape ٩(ˋᗣˊ*)و

Every response is JSON. Success responses vary by endpoint (see below). Errors always look like:

```json
{ "error": "Some message here ... (ㆆ_ㆆ)" }
```

with an appropriate HTTP status code (`400` bad input, `401` not logged in, `404` not found, `405` wrong method, `500` server/DB error).

## Shared files (not endpoints themselves) ( ˶˘³˘(ˊᗜˋ*)!♡

- **`config.php`**  every endpoint loads this first. It returns JSON, allows requests from `http://localhost:5173`, handles `OPTIONS` with `204`, loads `DB_HOST` / `DB_NAME` / `DB_USER` / `DB_PASS` from `.env` (with local defaults), opens the PDO/MySQL connection, and defines `json_body()`, `respond()`, `respond_error()`, and `uuidv4()`.
- **`auth.php`**  every protected endpoint loads this after `config.php`. It configures the session cookie and starts the session, then exposes `current_admin()` and `require_admin()`; unauthenticated admin requests end with `401` through `respond_error()`.

## Endpoints 𐔌:

### `POST /login.php`
**Body:** `{ "email": "...", "password": "..." }` <br>
**Success (200):** `{ "admin": { "id": 1, "name": "...", "email": "..." } }` <br>
**Errors:** `400` missing email/password, `401` wrong credentials.

### `POST /logout.php`
No body needed. <br>
**Success (200):** `{ "success": true }`

### `GET /me.php`
No params. <br> **Success (200):** `{ "admin": { "id": 1, "name": "...", "email": "..." } }`. <br> **Error:** `401` if no session.

### `GET /characters.php`
- No params → full list, ordered by `created_at` (oldest first).
- `?slug=some-slug` → single character, **with an extra `aus` array** attached (the AUs this character is filed under, via the `character_aus` join table). `404` if the slug doesn't exist.
- `tags`, `skills`, `tools` always come back as real JSON arrays (decoded server-side from the DB's JSON columns), not stringified.

### `POST /characters.php` *(admin)*
**Body:** all the character fields (`slug`, `name`, `short_bio`, `tags`, `avatar`, `generation`, `fate_number`, `family_name`, `branding`, `status`, `age`, `birthplace`, `current_residence`, `hair_color`, `highlight`, `eye_color`, `height`, `skills`, `tools`) <br> **Plus `au_ids`: an array of AU id strings**, this is how a character gets filed under one or more AUs.
<br> **What happens:** inserts the character row (server generates the `id`), then replaces that character's `character_aus` links to match exactly what's in `au_ids` (deletes old links, inserts new ones — not a merge).
**Success (201):** `{ "id": "new-uuid" }`

### `PUT /characters.php?id=xxx` *(admin)*
Same body shape as `POST`. Updates the character row by `id`, then re-syncs `character_aus` the same way. <br> **Success (200):** `{ "success": true }`

### `DELETE /characters.php?id=xxx` *(admin)*
Deletes the character. Its `character_aus` rows get cleaned up automatically by the database (`ON DELETE CASCADE`)—no extra step needed.

### `GET /aus.php`
- No params → full list.
- `?slug=some-slug` → single AU, **with an extra `characters` array** attached (everyone filed under it). `404` if not found.

### `POST` / `PUT /aus.php?id=xxx` / `DELETE /aus.php?id=xxx` *(admin)*
**Body (POST/PUT):** `slug`, `title`, `description`, `cover_image`. Plain CRUD, no join-table syncing involved (AUs don't own that relationship, characters do, via `au_ids`).

### `GET /posts.php`
- No params → full list, ordered **newest first** (`date DESC`). This is the admin view.
- `?au_id=xxx` → posts for one AU, ordered **oldest first** (`date ASC`) This is what the public AU page uses. (Yes, the two orderings are intentionally different — see the note below.)

### `POST` / `PUT /posts.php?id=xxx` / `DELETE /posts.php?id=xxx` *(admin)*
**Body (POST/PUT):** `au_id`, `type`, `date`, `title`, `content`, `source_link`.

## A couple of things that look like bugs but aren't (っ- ‸ - ς)

- **`posts.php`'s two different sort orders** (`DESC` with no filter, `ASC` with `?au_id=`) — this was actually a real bug once, caught and fixed during the migration. It's intentional now: admins want newest-first when scanning everything; the public AU page wants a story told in order.
- **`characters.php` and `aus.php` returning nested data** (`.aus` / `.characters`) only on the single-item (`?slug=`) lookup, never on the full list. This keeps the list endpoints cheap (no unnecessary joins) while still giving detail pages what they need in one request.
