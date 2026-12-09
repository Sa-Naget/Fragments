# Database and API References (•˕ •マⳊ

A side drawer, not a working part of the app ✦—

Nothing in here is imported, run, or referenced by anything in `src/`. It exists purely as a reference shelf. Copies and leftovers from building the MySQL/PHP migration, kept around in case future-you (or anyone poking around the repo) needs to remember how some pieces was built. (˶ᵔ ᵕ ᵔ˶)

## What's filed here (•̀ᴗ•́ )و

```text
references/
├── api/
    ├── .env.example     ← fill this in with you local environment settings
│   ├── API GUIDE.md     ← walkthrough of each PHP endpoint: what it does, how auth works
│   ├── config.php       ← reference copy — the LIVE version runs from Laragon's www/, not here
│   ├── auth.php
│   ├── login.php
│   ├── logout.php
│   ├── me.php
│   ├── characters.php
│   ├── aus.php
│   └── posts.php
└── database/
    ├── 01_schema.sql    ← the CREATE TABLE statements for the fragments MySQL database
    └── 02_seed.sql      ← the original data, carried over from the Supabase export
```

### `api/` ( ◡̀_◡́)ᕤ

A mirror of the PHP backend, kept here so the whole story of how the frontend talks to MySQL lives in one repo instead of being scattered between here and Laragon's folder. **This copy is not live hehe**, editing a file in here does nothing to the actual running API. If you need to change backend behavior, the real files are at Laragon's `www/fragments-api/`. Once changed there, it's worth copying the update back into this folder too, so the reference copy doesn't quietly drift out of date.

`API GUIDE.md` is the place to look if you (or anyone else) forgets what an endpoint expects or returns six months from now.

### `database/` ٩(^ᗜ^ )و ´-

The schema and seed data used to make the `fragments` MySQL database stand up the first time via phpMyAdmin. Useful if the database ever needs rebuilding from scratch. Run `01_schema.sql` first, then `02_seed.sql`.

## Why keep any of this around (っ- ‸ - ς)?

Because "how did I set this up again" is a question you and me will ask eventually, and a drawer full of the actual files beats trying to reconstruct it from memory or old logs. Nothing here needs to stay perfectly in sync forever after all, it's a reference, not a second source of truth. ⋆.𐙚 ̊
