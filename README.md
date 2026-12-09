# Fragments

A little archive room for stray lore, filed characters, alternate universes, and the occasional sticky-note of a world that refuses to stay tidy XD.

Built with React, Vite, and a local MySQL database behind a small PHP API (served through Laragon), this project turns a pile of scattered fragments into something browsable, searchable, and just a tiiiny bit dramatic. (˶˃𐃷˂˶)

## Structure ✦｡°✩

```text
fragments/
├── src/
│   ├── components/            ← cards, layouts, admin UI, visual flourishes
│   ├── data/                  ← local JSON seed data
│   ├── lib/                   ← api.js (fetch wrapper) + auth context
│   ├── pages/                 ← landing, archive, character pages, admin routes
│   ├── utils/                 ← tiny helpers and odd little fixes
│   ├── App.jsx                ← route wiring and app shell
│   ├── main.jsx               ← app bootstrap
│   └── index.css              ← base styles and theme tokens
├── public/
│   └── images/                ← static imagery and media assets
├── references/                    ← reference copies of the PHP API + DB schema/seed (not live code — see references/REFERENCES.md)
├── exports/                   ← one-time JSON snapshot taken during the Supabase migration (kept for reference)
├── .env.example               ← optional VITE_API_URL override; unset uses the Vite dev proxy
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── README.md
└── public/
```

The app is intentionally split into a few clean layers:
The archive pages read from the API, the admin area edits the same data behind a restricted route, and the data itself lives in MySQL rather than scattered across the frontend.

> Pst, the backend isn't in this repo (• ᴗ - ) ✧ it's a separate PHP API (`config.php`, `auth.php`, `login.php`/`logout.php`/`me.php`, `characters.php`, `aus.php`, `posts.php`) served by Laragon alongside the `fragments` MySQL database. Running the frontend locally assumes Laragon's Apache + MySQL are already up and that API is reachable at `http://localhost/fragments-api`.
>
> A reference copy of that API, plus the SQL that built the database, is kept in this repo under `references/` — see `references/REFERENCES.md` for what's there and why. (•̀ᴗ•́ )و

## Usage (๑ > ᴗ < ๑)

```bash
npm install
npm run dev
```

No `.env` setup required for a normal local run — the app talks to the PHP API through Vite's dev-server proxy (see `vite.config.js`), which forwards `/api/*` requests straight to `fragments-api`.

Open the archive in the browser:

```text
http://localhost:5173
```

### Environment values (optional) (ᵕ—ᴗ—)

`.env.example` documents one optional variable:

```env
# VITE_API_URL=http://localhost/fragments-api
```

Only needed if you ever point the frontend at an API living somewhere other than the local Laragon proxy default.

## What this project does (˶°ㅁ°) !!

- Shows a landing page and an archive room for browsing entries
- Lets readers explore characters and their related alternate universes
- Displays pinned posts and archived fragments in a searchable interface
- Gives admins a private dashboard for managing characters, AUs, and posts
- Keeps the data layer centralized in MySQL, behind one small API, instead of scattering it across random components

## Routes ✧ <(•_•<)

``` text
- /                 → landing entrance
- /archive          → searchable archive of characters
- /character/:slug  → detailed character page
- /au/:slug         → alternate universe detail page
- /admin            → admin login
- /admin/dashboard  → protected cataloging dashboard
```

## How it works ( ᵕᴗᵕ )

- `src/lib/api.js` is the shared fetch wrapper every page and admin tab calls through (`apiGet`, `apiPost`, `apiPut`, `apiDelete`)
- `src/lib/AuthContent.jsx` tracks the current admin session via the API's `/me.php`
- `src/pages/home.jsx` fetches character and archive stats from the database
- `src/pages/AdminDashboard.jsx` and the three admin tabs (`CharacterTab`, `AUTab`, `PostTab`) handle full CRUD against the API, including syncing a character's linked AUs
- `exports/*.json` is a frozen snapshot from the old Supabase days :D useful as a backup reference, not something the app reads from anymore

This means the project is easy to extend: if a field or table changes, you update the MySQL schema and the API, and the frontend follows along like a dog.

## Scripts

```bash
npm run dev      # run the local Vite dev server
npm run build    # production build
npm run preview  # preview the production build locally
```

## Stack 三三ᕕ( ᐛ )ᕗ

- React 19
- Vite
- MySQL + a small PHP API (via Laragon)
- React Router
- JavaScript / JSX
- ESLint for code hygiene

## Roadmap ⋆.˚ (ᵕ—ᴗ—)

Right now the archive is already doing the heavy lifting: browsing, searching, and admin management, all running on the new MySQL/PHP backend. The next best upgrades would be:

- richer filtering and sorting for archive entries
- better validation and admin form UX
- a cleaner backup / restore flow for the database
- optional content moderation or publishing states for drafts

## Notes for the curious 𐔌՞ . .՞𐦯

This project has a very specific mood: a cataloged universe where every fragment feels gently preserved, like a library of half-remembered worlds. If you're here to build on it, the main things to watch are:

- the MySQL schema (`characters`, `aus`, `posts`, `character_aus`, `admin_users`)
- the shared client in `src/lib/api.js`
- the admin dashboard workflow in `src/pages/AdminDashboard.jsx`

Everything else is mostly atmosphere, paper labels, and a few well-placed dusts.

---

If you want, this repo can also be expanded with a more formal project-specific guide for data schema, admin usage, and contributor setup. Have fun looking around ♡ ̆̈⋆˙⟡
