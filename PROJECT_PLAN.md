# Dynamic Linktree / Offers Pages — Project Plan

A multi-property, Linktree-style page system for Blue Karma properties. Buttons and
content are editable from a CMS (no code deploy). Served from a dedicated domain,
e.g. `offers.bluekarmasecrets.com/` with per-property pages at
`offers.bluekarmasecrets.com/at/<slug>`.

---

## 1. Goal

- One codebase serves many property pages via a dynamic route: `/at/[slug]`.
- Buttons, logo, colors, and social links are editable from an admin UI.
- Staff can **add new pages** and **edit existing pages** without touching code.
- Buttons can be reordered, toggled on/off, and scheduled (start/end date).

## 2. Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js (App Router) | Already in use; dynamic routing + ISR |
| CMS / Admin | Directus (self-hosted) | Auto admin UI + REST/GraphQL API over Postgres |
| Database | Postgres | Already running on VPS |
| Hosting | VPS (same box as other projects) | Self-hosted alongside existing apps |
| Caching | Next.js ISR + on-demand revalidate webhook | Fast pages, near-instant updates |

> Alternative if staff editing is not needed: skip Directus, store data in a
> `config/pages/*.json` file and redeploy. Not recommended here since buttons
> change often.

## 2.5 Design Direction (UI/UX)

**Aesthetic:** elegant, glassy, professional, sophisticated — a premium hospitality
feel, not a generic Linktree. Glassmorphism done with restraint.

**Core look**
- **Background:** deep, layered gradient (navy → near-black) or a soft blurred hero
  image of the property behind a dark overlay. Not flat white.
- **Glass buttons/cards:** frosted panels — semi-transparent fill, `backdrop-blur`,
  1px hairline border (white at ~15% opacity), soft shadow, generous rounding
  (pill or ~16–20px radius).
- **Accent:** warm gold/champagne (ties to the Dijiwa/Blue Karma mark) for icons,
  hover states, and dividers — used sparingly for a luxe touch.
- **Depth:** subtle elevation on hover (slight lift + brighter border + glow),
  smooth 150–250ms transitions. No harsh color changes.

**Typography**
- Elegant serif or high-contrast display for the property title (e.g. Cormorant,
  Playfair, or a refined sans like Marcellus).
- Clean, legible sans for button labels (e.g. Inter / Geist) — letter-spaced,
  medium weight.

**Layout & motion**
- Mobile-first, centered single column, comfortable spacing (feels calm, not
  crowded).
- Logo fades/scales in on load; buttons stagger-reveal; respect
  `prefers-reduced-motion`.
- Social icons as small glass chips in a row.

**Design tokens (defaults, overridable per page)**
```
--bg-gradient: linear-gradient(160deg, #0B1F33, #060D15);
--glass-fill: rgba(255,255,255,0.08);
--glass-border: rgba(255,255,255,0.15);
--glass-blur: 16px;
--accent: #C9A24B;      /* champagne gold */
--text: #F5F7FA;
--text-muted: rgba(245,247,250,0.7);
--radius: 18px;
```
> These are the **default theme**. The `theme_primary` / `theme_bg` fields in the
> `pages` collection override them per property, so each page can shift palette
> while keeping the glass system consistent.

**Accessibility:** keep text contrast ≥ 4.5:1 over the glass; glass panels need a
dark-enough backdrop so blur doesn't wash out labels. Provide a solid-color
fallback for browsers without `backdrop-filter`.

## 3. Data Model (Directus collections)

### `pages`
| Field | Type | Notes |
|---|---|---|
| id | uuid / auto | PK |
| slug | string (unique) | e.g. `bluekarmaseminyak` → `/at/bluekarmaseminyak` |
| title | string | Property name shown under logo |
| subtitle | string | e.g. "SEMINYAK" |
| logo | file | Header logo |
| footer_logo | file | e.g. Dijiwa logo |
| theme_primary | string | Button color (hex) |
| theme_bg | string | Page background (hex) |
| status | enum | `draft` / `published` |
| social_links | json | `[{ type, url }]` (whatsapp, instagram, facebook, maps, email, phone) |

### `buttons`
| Field | Type | Notes |
|---|---|---|
| id | uuid / auto | PK |
| page | relation → pages | Which page it belongs to |
| label | string | e.g. "Book Direct & Save More" |
| url | string | Destination link |
| icon | string | Icon name (lucide/emoji) or uploaded file |
| sort | integer | Drag-to-order in Directus |
| active | boolean | Toggle visible without deleting |
| starts_at | datetime (nullable) | Optional schedule start |
| ends_at | datetime (nullable) | Optional schedule end |

**Visibility rule (frontend):** show button if `active = true` AND
(`starts_at` is null OR now ≥ starts_at) AND (`ends_at` is null OR now ≤ ends_at),
ordered by `sort`.

## 4. Routes (Next.js App Router)

```
app/
  at/
    [slug]/
      page.tsx          # fetch page + buttons by slug, render; 404 if not found/draft
  api/
    revalidate/route.ts # on-demand ISR, called by Directus webhook on save
components/
  LinkButton.tsx
  SocialBar.tsx
  PageHeader.tsx
lib/
  directus.ts           # API client + queries
```

- `page.tsx` uses `generateStaticParams` for published slugs + ISR
  (`export const revalidate = 60`).
- Unknown or `draft` slug → `notFound()`.

## 5. Content Editing Flow

**Add a page:** Directus → `pages` → create → set slug, logo, colors, social
links → add rows in `buttons` → set status `published`. Live at `/at/<slug>`.

**Edit a page:** open the entry, change fields / add / remove / reorder / toggle
buttons → save → page revalidates (webhook or within 60s).

**Permissions:** create a Directus "Editor" role limited to `pages` + `buttons`
content only (no schema/settings access) for non-technical staff.

## 6. Build Phases

### Phase 1 — Backend / CMS
- [ ] Install Directus on VPS, point at Postgres
- [ ] Create `pages` and `buttons` collections + relation
- [ ] Configure file storage for logos/icons
- [ ] Create Editor role with content-only permissions
- [ ] Seed one page (Blue Karma Seminyak) with sample buttons

### Phase 2 — Frontend
- [ ] Next.js app + Directus API client (`lib/directus.ts`)
- [ ] `/at/[slug]` route with page + buttons fetch
- [ ] Components: header, link button, social bar, footer logo — glass style (see §2.5)
- [ ] Implement design tokens + glassmorphism (backdrop-blur, hairline borders, gold accent)
- [ ] Apply per-page theme colors as overrides on the default glass theme
- [ ] Load fonts (serif display + clean sans); hover lift + staggered reveal (reduced-motion safe)
- [ ] Solid-color fallback where `backdrop-filter` is unsupported
- [ ] Visibility + ordering logic (active / schedule / sort)
- [ ] 404 handling for unknown/draft slugs

### Phase 3 — Live updates & polish
- [ ] On-demand revalidate API route
- [ ] Directus "flow" webhook → calls revalidate on save
- [ ] Mobile-first responsive styling to match reference
- [ ] SEO/meta per page (title, OG image = logo)
- [ ] Optional: click tracking per button (analytics or simple counter)

### Phase 4 — Deploy
- [ ] Reverse proxy (Nginx) + subdomain `offers.bluekarmasecrets.com` (CMS on `cms.bluekarmasecrets.com`)
- [ ] SSL
- [ ] Build + run Next.js (PM2 or Docker) on VPS
- [ ] Verify add-page and edit-page flows end to end

## 7. Environment Variables

```
# Next.js
SITE_URL=https://offers.bluekarmasecrets.com
DIRECTUS_URL=https://cms.bluekarmasecrets.com
DIRECTUS_TOKEN=<read-only static token>
REVALIDATE_SECRET=<shared secret for webhook>

# Directus
DB_CLIENT=pg
DB_HOST=...
DB_DATABASE=...
DB_USER=...
DB_PASSWORD=...
PUBLIC_URL=https://cms.bluekarmasecrets.com
```

## 8. Future Enhancements
- Per-button click analytics dashboard
- A/B testing of button order
- QR code per page (ties into existing QR platform)
- Scheduled campaign banners ("Limited Time Deal") driven by `starts_at`/`ends_at`
- Multi-language page variants (ID / EN)

---

**First task for Claude Code:** scaffold Phase 2 frontend (`/at/[slug]` route +
components) against the Directus schema in Section 3, with mock data, then wire to
the live API.
