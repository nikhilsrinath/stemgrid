# StemGrid codebase: end-to-end guide

This document describes the whole StemGrid repository so that an agent (or a new developer) can work on it without first reading every file. It covers what the products are, the URLs, the tech stack, every folder, how the pieces connect, data and auth, environment variables, how to run things, and the rules that are easy to break.

For deep detail on the main app, also read `apps/stemgrid/CLAUDE.md`, and `packages/simulator/README.md` for the simulator engine. They are the most detailed guides and are kept up to date. Also read `apps/stemgrid/AGENTS.md`, which warns that Next.js 16 differs from older versions.

---

## 1. What StemGrid is

StemGrid is an Indian STEM education company. It brings electronics, coding and robotics into schools through:
- **Quark Kits**: plug-and-play hardware with 13 modules, made by technical partner **QBITIO Technologies Pvt. Ltd.**
- **Trained tutors** placed in schools.
- **Lab on Wheels**: StemGrid brings the lab each week, so the school pays ₹0 for hardware.

Business background (services, programs, kit, pricing model, brand voice) is in `docs/StemGrid_Company_Profile.md`.

**StemGrid is the core product**: the fun, daily way to learn electronics, with Max the mascot. The 3D simulator of the StemGrid Quark kit is a tool inside it, not a separate product.

| App | What it is | Folder | Framework | Production URL | Dev URL |
|---|---|---|---|---|---|
| **StemGrid (main app)** | The core product: landing page, sign-up/login, onboarding, projects, profile, TinkerAI, course, and the simulator (from `packages/simulator`) | `apps/stemgrid` | Next.js 16 (App Router) + Supabase | https://stemgrid.in (landing only) and https://simulator.stemgrid.in (everything else; see section 7) | http://localhost:3001 |
| **Services site (Lab on Wheels)** | Marketing site for schools: who we are, services, programs, contact | `apps/lab` | Astro 7 (static) | https://lab.stemgrid.in | http://localhost:4321 |
| **Institute portal** | Portal for institutes plus the StemGrid console (section 9) | `apps/portal` | Next.js 16 + Supabase | https://learn.stemgrid.in, https://admin.stemgrid.in | http://localhost:3002 |
| **Simulator (stand-alone)** | Only the simulator, for building and testing it alone; no accounts; not deployed | `apps/simulator` | Next.js 16 | (none) | http://localhost:3003 |

Shared packages: `packages/simulator` (`@stemgrid/simulator`, the one copy of the 3D engine, used by the main app, the portal and the stand-alone simulator), `packages/mascot` (`@stemgrid/mascot`, Max's source; builds the landing page's `public/mascot/stage.js`), `packages/tokens` (brand CSS tokens), `packages/circuit` (`@stemgrid/circuit`, the real circuit solver, breadboard grid and part catalog for real-electronics lessons, with the repo's only automated tests: `pnpm test`) and `packages/parts` (`@stemgrid/parts`, the hobby-electronics parts in 3D, built in code at real size). The parts and solver are shown at http://localhost:3001/dev/parts (development only). Design: `docs/superpowers/specs/2026-12-04-electronics-parts-design.md`.

The main app and the Lab site link to each other:
- `apps/lab` → main app: the "Simulator" link in the header and footer uses `SIMULATOR_URL` from `apps/lab/src/lib/site.ts`. It reads `PUBLIC_SIMULATOR_URL`, defaulting to `http://localhost:3001` in dev and `https://simulator.stemgrid.in` in production.
- main app → Lab site: `SITE_URL` in `apps/stemgrid/src/app/page.tsx` and `LINKS.site` in `apps/stemgrid/src/lib/links.ts` read `NEXT_PUBLIC_SITE_URL`, defaulting to `http://localhost:4321` in dev and `https://lab.stemgrid.in` in production.

Shared contact details: phone **+91 89251 72636** (`tel:+918925172636`).

Git remote: `https://github.com/nikhilsrinath/stemgrid.git`, default branch `main`.

---

## 2. Monorepo layout

This is a **pnpm workspace** (`pnpm-workspace.yaml` includes `apps/*` and `packages/*`).

```
Stemgrid/
├── package.json                  root scripts (name: stemgrid-workspace)
├── pnpm-workspace.yaml           apps/* and packages/*; allows esbuild's install step
├── pnpm-lock.yaml
├── CODEBASE.md                   this file
├── docs/                         company profile; superpowers/ holds design specs and plans
├── StemGrid Brochure (1).pdf     product brochure; the source for module specs and copy
├── StemGrid_Membership.pdf       membership programme; source for membership copy (advantages only, never prices)
├── Duolingo_Onboarding_Teardown.pdf   research for the onboarding
├── packages/
│   ├── simulator/                @stemgrid/simulator: the 3D engine, its part pictures (assets/) and copy-assets script
│   ├── mascot/                   @stemgrid/mascot: Max (source/, exports/*.glb, build-stage.mjs → apps/stemgrid/public/mascot/stage.js)
│   ├── circuit/                  @stemgrid/circuit: circuit solver, breadboard grid, part catalog (pure TS, node --test)
│   ├── parts/                    @stemgrid/parts: breadboard, LED, resistor, capacitor, button, 9 V battery, jumpers in 3D
│   └── tokens/                   @stemgrid/tokens: shared brand CSS tokens
└── apps/
    ├── stemgrid/                 the main app (Next.js), see section 5
    ├── lab/                      Lab on Wheels site (Astro), see section 4
    ├── portal/                   institute portal + console (Next.js), see section 9
    └── simulator/                the simulator on its own (Next.js, :3003); legacy/ holds the original prototype
```

### Root scripts (`package.json`)

| Command | What it does |
|---|---|
| `pnpm install` | Install everything (run once at the root) |
| `pnpm dev` | Run the main app (:3001) and the Lab site (:4321) together |
| `pnpm dev:app` / `dev:lab` / `dev:sim` / `dev:portal` | Run one app |
| `pnpm build` | Build lab, stemgrid, simulator and portal |
| `pnpm build:app` / `build:lab` / `build:sim` / `build:portal` | Build one app |
| `pnpm preview` | Preview the built Lab site |
| `pnpm portal:local` / `portal:reset` | The portal's local test mode (see section 9) |

There is **no linter**, and the only automated tests are `packages/circuit`'s and `packages/parts`'s (`pnpm test` at the root). `pnpm build` in the Next.js apps also type-checks. Verify changes by hand in the browser. Every app that shows the simulator copies its part pictures from `packages/simulator/assets` into `public/assets/` from its `next.config.ts` (`copyAssets()`, on every dev start and build; gitignored).

---

## 3. Shared brand tokens (`packages/tokens`)

`packages/tokens/tokens.css` is a Tailwind v4 `@theme` block, imported by the services site (`@import "@stemgrid/tokens/tokens.css"` in `apps/lab/src/styles/global.css`).

| Token | Value | Use |
|---|---|---|
| `--color-red` | `#E3121B` | Primary red (also `theme-color`) |
| `--color-red-dark` | `#B20912` | Depth, shadows |
| `--color-cream` | `#FFF3E0` | Background |
| `--color-ink` | `#111111` | Text, outlines |
| `--color-coral` | `#F0574D` | Accents on **dark backgrounds only** |
| `--font-display` | Bagel Fat One | Logo, headlines, stickers |
| `--font-label` | Archivo Variable (Expanded Black: weight 900, `font-stretch: 125%`) | Labels, pills, the "GRID" in the wordmark. `font-label` utility. |
| `--font-body` | Poppins | Body copy |
| `--radius-card` | 1.25rem | |
| `--shadow-offset` / `-sm` | `6px 6px 0 #111` / `3px 3px 0 #111` | Hard offset shadows (services site look) |

Wordmark: "stem" in Bagel Fat One (red) + "GRID" in Archivo Expanded Black, with a 3×3 dot "grid" mark.

The simulator app does **not** import this package. It uses CSS Modules with its own values (same red), and fonts from Google Fonts (see 5.2).

---

## 4. Lab on Wheels site: `apps/lab` (lab.stemgrid.in)

### 4.1 Stack
- **Astro 7**, fully static output (`astro build` → `apps/lab/dist/`). No server adapter, no API.
- **Tailwind CSS v4** via `@tailwindcss/vite`; most component styling is in scoped `<style>` blocks inside each `.astro` file.
- **GSAP 3 + ScrollTrigger** for scroll animations; **Lenis** for smooth scrolling.
- **@astrojs/sitemap** generates `sitemap-index.xml`.
- Fonts self-hosted through **@fontsource** (Bagel Fat One, Archivo variable, Poppins 400–700).
- TypeScript strict (`astro/tsconfigs/strict`).

### 4.2 Config
`apps/lab/astro.config.mjs`: `site: "https://lab.stemgrid.in"`, dev server on port **4321** and opens the browser, sitemap integration, Tailwind Vite plugin.

### 4.3 Pages and routes
There is **one page**: `/` (`src/pages/index.astro`). It is a single scrolling page with in-page anchors:

| Anchor | Section | Component |
|---|---|---|
| `#top` | Hero | `src/components/Hero.astro` |
| `#who` | Who we are | `src/components/WhoWeAre.astro` |
| `#services` | What we do (three ways to work with StemGrid) | `src/components/Services.astro` |
| `#programs` | Programs (nested inside `#services`) | `src/components/Services.astro` |
| `#contact` | Footer: final call to action, phone, links | `src/components/Footer.astro` |

Other static files: `/robots.txt` (allows all, points to the sitemap), `/sitemap-index.xml`, `/favicon.svg`, logo PNGs, stock photos under `/img/stock/`.

### 4.4 Folder map
```
apps/lab/
├── astro.config.mjs
├── package.json              name "web"
├── tsconfig.json
├── public/
│   ├── favicon.svg, robots.txt
│   ├── StemGrid_logo_square_{black,cream,red}.png
│   └── img/stock/*.jpg       classroom and kit photos
└── src/
    ├── pages/index.astro     the only page: Base > Header, Hero, WhoWeAre, Services, Footer
    ├── layouts/Base.astro    <html lang="en-IN">, SEO meta, canonical, Open Graph, Twitter card, imports global.css
    ├── styles/global.css     Tailwind + tokens + fontsource imports, base body/heading styles
    ├── lib/site.ts           SIMULATOR_URL and PHONE (shared by header and footer)
    ├── scripts/motion.ts     shared motion engine: GSAP + ScrollTrigger + Lenis, smooth anchor links, top progress bar
    └── components/
        ├── Header.astro      fixed pill nav: hides on scroll down, sliding active pill, mobile sheet, "Book a demo" (#contact), Simulator link
        ├── Hero.astro
        ├── WhoWeAre.astro
        ├── Services.astro    services + programs (largest component, ~900 lines)
        ├── Footer.astro      "circuit board" footer: pin-hole grid that lights around the pointer, LED links, animated wordmark
        └── art/              hand-built SVG illustrations used as decoration:
                              QuarkBoard, ModuleArt, Mod, Jst, Pin, X1, Van, Suitcase, Tutor, Flask, Stamp, Sticker, Doodle
```

### 4.5 Look and conventions
- Cream background, ink outlines (2–2.5px), **hard offset shadows**, chunky rounded cards, playful SVG art. (This differs from the simulator landing page; see 5.4.)
- Every animation respects `prefers-reduced-motion`; Lenis is skipped when reduced motion is on.
- `Base.astro` adds a `js` class to `<html>` before paint, so CSS can hide content that JS will animate in.

---

## 5. The main app: `apps/stemgrid` (stemgrid.in + simulator.stemgrid.in)

### 5.1 Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16.4.6**, App Router, Turbopack | `reactStrictMode: true`. Next 16 renamed middleware to **`proxy.ts`**. Check `node_modules/next/dist/docs/` before using Next APIs. |
| UI | **React 19.3.1** | Server Components + Server Actions; client components where needed |
| 3D | **Three.js 0.160.0**, through `@stemgrid/simulator` | **Keep it pinned at 0.160.0.** Max's scenes carry their own newer three.js in `public/mascot/stage.js` |
| Backend | **Supabase** (Postgres, Auth, Storage) | `@supabase/ssr` 0.12 + `@supabase/supabase-js` 2.x |
| Email (optional) | **Resend** HTTP API | Only for institution enquiry notifications |
| Styling | CSS Modules (`*.module.css`) | The simulator's own CSS is a JS string (in `packages/simulator`) |
| Language | TypeScript strict; the engine is plain JS with a `.d.ts` | Path alias `@/*` → `src/*` |
| Runtime | Node.js 20.9+ | |

Scripts (in `apps/stemgrid`): `pnpm dev` (`next dev --port 3001`), `pnpm build`, `pnpm start` (port 3001).

### 5.2 Fonts
Loaded **by name from Google Fonts** in `src/app/layout.tsx`: Plus Jakarta Sans (landing page), Poppins (the simulator, which also draws "Poppins" onto canvas textures), Big Shoulders Display and Lexend (account pages). **Don't switch to `next/font`**: canvas text needs the real family name.

### 5.3 Routes

| URL | File | Access | What it is |
|---|---|---|---|
| `/` | `src/app/page.tsx` | public | Marketing landing page for the simulator |
| `/simulator` | `src/app/simulator/page.tsx` | public | A new build. Guests keep a draft in `localStorage`; signed-in users get a project row on their first change, and the URL becomes `/simulator/<id>`. |
| `/simulator?demo` | same | public | Scripted demo mode (the old landing scroll demo used it in an iframe; see `packages/simulator/README.md`) |
| `/simulator?claim=1` | same | signed in | After sign-in, turns the guest draft into a saved project |
| `/simulator/[id]` | `src/app/simulator/[id]/page.tsx` | owner only | Open a saved project (UUID). Signed out → `/login?next=…`; not yours or missing → 404 (RLS makes them look the same). |
| `/login` | `src/app/(auth)/login/page.tsx` | guests | Email + password, Google (if enabled) |
| `/signup` | `src/app/(auth)/signup/page.tsx` | guests | Individual / Institution switch |
| `/signup?as=institution` | same | anyone | Three-step institution enquiry form (not an account). Open to signed-in users too. |
| `/forgot-password` | `src/app/(auth)/forgot-password/page.tsx` | guests | Sends a reset email |
| `/reset-password` | `src/app/(auth)/reset-password/page.tsx` | via email link | Set a new password |
| `/auth/callback` | `src/app/auth/callback/route.ts` | — | Route handler: exchanges the one-time `code` for a session (email confirmation, password reset; Google sign-in signs in with an ID token in the browser instead), then redirects to a safe `next` |
| `/onboarding` | `src/app/(app)/onboarding/page.tsx` | signed in | Pick username, display name, role (student / teacher / maker), avatar; sets `onboarded = true` |
| `/projects` | `src/app/(app)/projects/page.tsx` | signed in + onboarded | Saved builds grid: open, rename, duplicate, delete |
| `/profile` | `src/app/(app)/profile/page.tsx` | signed in + onboarded | Edit profile, change password, delete account |

`(auth)` and `(app)` are route groups; they don't appear in the URL.

#### Request gatekeeping: `src/proxy.ts`
Runs before every page request (static assets and images are excluded by the matcher):
1. Refreshes the Supabase session cookie (`supabase.auth.getClaims()`; don't put code between `createServerClient` and this call).
2. Signed out on `/projects`, `/profile`, `/onboarding` → `/login?next=<path>`.
3. Signed in on `/login`, `/signup`, `/forgot-password` → `/projects` (except `/signup?as=institution`).
4. Signed in but not onboarded on `/projects`, `/profile`, `/simulator/<id>` → `/onboarding?next=<path>`.

`src/lib/safe-next.ts` (`safeNext`) only allows same-site relative paths for `next`, which prevents open redirects. Use it for every post-login redirect.

### 5.4 Landing page (`/`)

The landing page is built around Max: one full screen per section (Hero, Meet, Hop, Streak, Leagues, Fly, Finale, Footer), with his 3D scenes loaded from `public/mascot/stage.js` (built from `packages/mascot`). See "What this is" in `apps/stemgrid/CLAUDE.md` for each section.

### 5.5 Folder map

See `apps/stemgrid/README.md` ("What's in the folder").

### 5.6 How the simulator is hosted

`src/simulator/SimulatorHost.tsx` hosts the engine from `@stemgrid/simulator` and owns saving. The engine itself, the rules for editing it and its architecture are in `packages/simulator/README.md`.

### 5.8 Data: Supabase
- Project **StemGrid Testing** (ref `zypjfcqsdghofsulpvoh`, region ap-northeast-2, Supabase account info@stemgrid.in; moved from `otynoieladqnxrhkfhfs` on 7 Dec 2026). Postgres 17.
- Schema lives in `supabase/migrations/`; apply with `supabase db push`. Auth settings in `supabase/config.toml`; apply with `supabase config push` (CLI 2.106 fails on the storage section: set `[storage] enabled = false` temporarily, push, then restore).
- Auth: email + password (confirmation on, min length 8) and Google (Google Identity Services button + One Tap → `signInWithIdToken`, `src/ui/GoogleSignIn.tsx`; only shown when enabled in Supabase and `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set). Redirect URLs allowed: `http://localhost:3001/**` and `https://simulator.stemgrid.in/**`. Before launch, set up custom SMTP: the built-in mailer only sends a few emails an hour.

Tables (all with Row Level Security):

| Table | Purpose | Key columns | Access |
|---|---|---|---|
| `profiles` | One per auth user, created by trigger `handle_new_user` | `username` (citext, `^[a-z0-9_]{3,20}$`, unique), `display_name`, `avatar_url`, `role` (student/teacher/maker), `bio`, `onboarded` | Owner read/update only |
| `projects` | Saved builds | `owner_id`, `name` (1–80), `data` jsonb (= `serialize()`, <1 MB), `thumbnail_path`, `module_count` | Owner CRUD only |
| `institution_enquiries` | Institution sign-up enquiries | `ref` (`SG-XXXXXX`), org details, contact, interests, timeline, `status` (new/contacted/meeting/proposal/won/lost/spam), `notes` | **Insert only** (anon + authenticated); nobody reads through the API. The team reads rows in the Supabase dashboard. |

RPCs: `username_available(u)` (live check during onboarding), `delete_my_account()` (deletes the auth user; profile and projects cascade; the `deleteAccount` server action deletes storage files first).

Storage buckets (public read, write only under `<user id>/…`): `avatars` (2 MB) and `thumbnails` (1 MB; path `<uid>/<projectId>.webp`).

Migrations:
1. `20261122160000_accounts_projects.sql`: profiles, projects, storage buckets and policies, RPCs.
2. `20261122170000_delete_account_no_storage.sql`: `delete_my_account` no longer touches `storage.objects`.
3. `20261125120000_institution_enquiries.sql`: the enquiries table (currently uncommitted).

### 5.9 Saving (in `SimulatorHost.tsx`)
- **Signed in**: autosave ~1.5 s after a change, plus a 5 s poll (3D knob drags don't always fire `changed()`), with retry and backoff. Ctrl/⌘+S saves. Thumbnails upload at most every 30 s and on leave. The first change to a new build creates the row and `history.replaceState`s to `/simulator/<id>`.
- **Guests**: draft in `localStorage['sg:draft']`. "Save / Sign in" goes to `/login?next=/simulator?claim=1`. A plain `/simulator` visit with a draft offers to restore it.
- The app bar's account menu is a React portal into `#acct`; its styles (`.acct-*`, `.sg-modal`, `#saveState`) are in `styles.js`.

### 5.10 Institution enquiry flow
`/signup?as=institution` → three steps (institution, point of contact, needs) → `submitEnquiry` server action inserts into `institution_enquiries`, returns a reference like `SG-7KQ2MX`, and, if `RESEND_API_KEY`, `ENQUIRY_NOTIFY_TO` and `ENQUIRY_NOTIFY_FROM` are set, emails the team through Resend. It does not create an account.

### 5.11 Environment variables (`apps/stemgrid/.env.local`, see `.env.example`)

| Variable | Required | Use |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | yes | Supabase publishable (anon) key |
| `NEXT_PUBLIC_APP_URL` | production | This app's public origin, for email links (falls back to request headers) |
| `NEXT_PUBLIC_SITE_URL` | optional | Services site URL (defaults to localhost:4321 in dev, https://stemgrid.in in prod) |
| `SUPABASE_DB_PASSWORD` | CLI only | For `supabase db push` |
| `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID` / `_SECRET` | CLI only | Google provider, used by `config.toml` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | for Google sign-in | Google OAuth Web client ID for the Google Identity Services button and One Tap; must also be listed in Supabase's Google provider. Without it the button is hidden in production |
| `RESEND_API_KEY`, `ENQUIRY_NOTIFY_TO`, `ENQUIRY_NOTIFY_FROM` | optional | Enquiry notification emails |

Services site: `PUBLIC_SIMULATOR_URL` (optional; defaults as described in section 1).

Never commit `.env.local` or any `.env*` other than `.env.example`.

---

## 6. Request and data flow, end to end

```
Visitor ── lab.stemgrid.in (Astro static HTML/CSS/JS, no backend)
   │          "Simulator" link ─────────────────────────────┐
   │          "Book a demo" → #contact (phone CTA)          │
   ▼                                                        ▼
simulator.stemgrid.in (Next.js 16)
   proxy.ts ── refresh Supabase session cookie, guard routes
   │
   ├─ /                 landing (Server Component + client scroll effects)
   │    └─ iframe /simulator?demo  (engine DEMO DRIVER, scrubbed by scroll)
   ├─ /simulator[/id]   SimulatorHost (client) → engine.js (Three.js)
   │    ├─ guest: localStorage draft
   │    └─ signed in: supabase-js (browser) → projects table + thumbnails bucket (RLS)
   ├─ /login /signup …  Server Actions → Supabase Auth → email links → /auth/callback; Google → GIS ID token → signInWithIdToken (browser)
   ├─ /signup?as=institution → submitEnquiry → institution_enquiries (+ Resend email)
   └─ /onboarding /projects /profile → Server Components + Server Actions → profiles / projects
```

---

## 7. Hosting and deployment

- `apps/lab` (Lab on Wheels) deploys to **lab.stemgrid.in** (static `dist/`).
- `apps/stemgrid` deploys once (a Node host for Next.js, since it uses Server Actions, a route handler and the proxy) and gets **two domains**: **stemgrid.in** (the main site: only the landing page `/`) and **simulator.stemgrid.in** (login, signup, simulator, projects, profile). `splitHosts()` in `apps/stemgrid/src/proxy.ts` redirects every other path on stemgrid.in to simulator.stemgrid.in, and `/` on simulator.stemgrid.in back to stemgrid.in, so logins and the session cookie stay on one host. Links between them use `apps/stemgrid/src/lib/hosts.ts`.
- Main app env vars for production: `NEXT_PUBLIC_APP_URL=https://simulator.stemgrid.in`, `NEXT_PUBLIC_HOME_URL=https://stemgrid.in`, `NEXT_PUBLIC_SITE_URL=https://lab.stemgrid.in` (plus the rest of 5.11). Unset `NEXT_PUBLIC_HOME_URL` turns the host routing off. Supabase's redirect allow-list only needs simulator.stemgrid.in (already in `config.toml`).
- No hosting provider config (e.g. `vercel.json`) is committed.

---

## 8. Rules and gotchas (read before editing)

1. **Next.js 16 is newer than most training data.** Middleware is `src/proxy.ts` (exported function `proxy`). Read `node_modules/next/dist/docs/` before using unfamiliar APIs. `next dev` rewrites `AGENTS.md`; that's expected.
2. **Three.js stays at 0.160.0.**
3. **Don't move fonts to `next/font`** in the simulator.
4. **Simulator CSS is global and string-injected** only while the simulator is mounted. Don't import it elsewhere.
5. **Engine globals must be cleaned up in `stop()`**; use the engine's listener helpers.
6. **On-demand rendering:** call `kick()` after visual-only changes.
7. **New persistent engine state** → add to `PERSIST` (and snap in `load` if smoothed).
8. **Demo mode:** keep `S` (engine) and `STEP_AT` (`BuildDemo.tsx`) in sync; steps must reverse; no `.focus()`; keep `.stage` and the iframe at exactly 1280×800.
9. **Landing renders** in `public/assets/landing/` are real simulator captures; re-capture them if the 3D look changes.
10. **Membership section:** advantages only, never pricing.
11. **Redirects:** always pass user-supplied `next` through `safeNext()`.
12. **RLS is the security boundary.** Every table has it; keep new tables the same, and keep files under `<uid>/` in storage.
13. **Student-facing error messages** (interpreter, forms) are friendly and plain. Keep that tone.
14. **Module realism:** match real part behaviour and cite the brochure. The RGB LED is the only simulator-only module.
15. **Two visual languages:** services site = hard outlines and offset shadows; simulator landing = soft shadows, frosted glass, no outlines.
16. **No tests or linter.** Run `pnpm build` (type-check) and check changes in the browser at the dev URLs.

### Known loose ends (as of 25 Nov 2026)
- The services site header and footer link to `#kit` ("Quark Kit"), but no element has `id="kit"`, so that link goes nowhere.
- `Base.astro` defaults the Open Graph image to `/og.png`, which doesn't exist in `apps/lab/public/`.
- Uncommitted in the working tree: the split-screen auth pages (`AuthSplit.tsx`, `auth.module.css`, `asides.ts`), the institution enquiry flow and its migration, and `StemGrid_Membership.pdf`.
- Custom SMTP isn't set up in Supabase yet (needed before launch).

---

## 9. Institute Portal: `apps/portal` (learn.stemgrid.in + admin.stemgrid.in)

Added Nov 2026 from `PORTAL_BUILD_BRIEF.md`. One Next.js 16 app serving two hosts: the institute portal (`learn.stemgrid.in`: institute admins, teachers, students) and the StemGrid console (`admin.stemgrid.in`: approve enquiries, payments, onboarding, members). It uses the **same Supabase project as the simulator** (`stemgrid`; owner decision, 25 Nov 2026): portal tables sit next to `profiles`/`projects`, the migrations live in `apps/stemgrid/supabase/migrations/` (`20261126*`), and admins/teachers share the auth user pool (an existing simulator account signs in with the same password). Cookies stay host-only, so signing in on one site never signs you in on another. The console reads `institution_enquiries` and updates only its `status`/`notes`. Applied to the live project on 25 Nov 2026.

| | |
|---|---|
| Dev | `pnpm portal:local` (local Supabase in Docker + demo data, port 3002) — see `apps/portal/TESTING.md` |
| Build | `pnpm build:portal` (also part of `pnpm build`) |
| Guide | `apps/portal/CLAUDE.md`, deploying: `apps/portal/DEPLOYMENT.md` |
| Simulator engine | imported from `@stemgrid/simulator` (`packages/simulator`); part pictures copied into `public/assets/` at dev/build time |

Root scripts added: `dev:portal`, `build:portal`, `portal:local`, `portal:reset`. `pnpm dev` runs only the main app and the Lab site.
