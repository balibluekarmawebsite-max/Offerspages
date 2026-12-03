# Blue Karma — Offers Pages

A multi-property, Linktree-style offers system for Blue Karma properties. One
Next.js codebase serves many property pages via a dynamic route
(`/at/<slug>`), styled with an elegant glassmorphism design. Content is editable
from a CMS (Directus) — no code deploy needed to change buttons or pages.

See [`PROJECT_PLAN.md`](./PROJECT_PLAN.md) for the full plan.

## Status

**Phase 2 (frontend) — built.** The `/at/[slug]` route, glass components, and
the pages + buttons data model are done, running against local **seed data**
(`lib/data.ts`) that mirrors the approved Blue Karma Seminyak sample. The data
layer (`lib/directus.ts`) is ready to switch to the live Directus API by setting
`DIRECTUS_URL` — no component changes needed.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /at/bluekarmaseminyak
```

```bash
npm run build && npm run start
```

## Project structure

```
app/
  layout.tsx              # fonts (Cormorant Garamond + DM Sans), base metadata
  globals.css             # glass design system (oklch tokens, tiles, fallback)
  page.tsx                # "/" → redirect to first published property
  not-found.tsx           # branded 404
  at/[slug]/page.tsx      # property page: SSG + ISR, generateMetadata, notFound
  api/revalidate/route.ts # on-demand ISR webhook (Directus → revalidate on save)
components/
  OffersPage.tsx          # composes the full page + per-page theme overrides
  PageHeader.tsx          # top bar + brand header
  LinkButton.tsx          # a glass tile (link or "coming soon")
  ComingSoonButton.tsx    # client modal for buttons without a URL
  SocialBar.tsx           # round glass social chips
lib/
  types.ts                # Page, Button, Section, SocialLink
  data.ts                 # local seed (Seminyak) — used when DIRECTUS_URL unset
  directus.ts             # data access: seed OR live Directus; getPageBySlug/...
  visibility.ts           # active + schedule-window + sort logic
  icons.ts                # icon-name → lucide icon mapping
public/assets/            # property photo, Blue Karma mark, Dijiwa logo
```

## Design

Faithful to the approved sample: edge-to-edge property photo with a dark shade,
frosted-glass tiles (`backdrop-filter`, hairline borders, hover lift), an
inverted cream "featured" tile, champagne-gold accents, Cormorant Garamond
display + DM Sans body. A solid-color tile fallback is provided where
`backdrop-filter` is unsupported, and motion respects `prefers-reduced-motion`.

Per-page overrides: `themePrimary` (hex) → gold accent, `themeBg` (hex) →
backdrop base. Set on the page record; the glass system stays consistent.

## Data model (Directus collections)

Matches `PROJECT_PLAN.md` §3, with a few presentation fields the design needs.

**`pages`** — `slug` (unique), `title`, `subtitle`, `brand_name`,
`brand_suffix`, `location`, `tagline`, `logo` (file), `backdrop` (file),
`footer_title`, `footer_logo` (file), `footer_caption`, `theme_primary`,
`theme_bg`, `status` (draft/published), `sections` (json:
`[{key,label,tag?}]`), `social_links` (json: `[{type,url,label?}]`).

**`buttons`** — relation → `pages`, `section` (matches a section key), `label`,
`subtitle`, `url` (optional → "Coming soon"), `icon` (name), `sort`, `active`,
`featured`, `starts_at`, `ends_at`.

**Visibility rule:** show a button when `active` AND (`starts_at` null or passed)
AND (`ends_at` null or not passed), ordered by `sort` within its section.

## Environment

Copy `.env.example` → `.env.local`. With `DIRECTUS_URL` empty the app uses seed
data. Set `DIRECTUS_URL` / `DIRECTUS_TOKEN` to use the live CMS, and
`REVALIDATE_SECRET` to secure the `POST /api/revalidate` webhook.
